import fs from 'fs';
import path from 'path';
import { DatabaseSchema } from '@/types/company';
import { initialDatabase } from './seedData';

declare global {
  // eslint-disable-next-line no-var
  var __companyDbCache: DatabaseSchema | undefined;
}

const isProduction = () => Boolean(process.env.VERCEL || process.env.NODE_ENV === 'production');
const SUPABASE_ROW_ID = 'main';

function getLocalStoragePath(): string {
  const localDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(localDir)) {
    fs.mkdirSync(localDir, { recursive: true });
  }
  return path.join(localDir, 'company_db.json');
}

function normalizeDatabase(data: DatabaseSchema): DatabaseSchema {
  if (
    !data ||
    !Array.isArray(data.user) ||
    !Array.isArray(data.user_role) ||
    !Array.isArray(data.user_menu) ||
    !Array.isArray(data.user_access_menu) ||
    !Array.isArray(data.user_sub_menu) ||
    !Array.isArray(data.skills) ||
    !Array.isArray(data.services)
  ) {
    throw new Error('Stored company database has an invalid shape.');
  }

  const normalized = data;
  normalized.company = { ...initialDatabase.company, ...normalized.company };
  normalized.aboutTabs ??= JSON.parse(JSON.stringify(initialDatabase.aboutTabs));
  normalized.simpusBooks ??= JSON.parse(JSON.stringify(initialDatabase.simpusBooks));
  normalized.pricing ??= JSON.parse(JSON.stringify(initialDatabase.pricing));
  normalized.blogPosts ??= JSON.parse(JSON.stringify(initialDatabase.blogPosts));
  normalized.features ??= JSON.parse(JSON.stringify(initialDatabase.features));
  normalized.contactInfo ??= JSON.parse(JSON.stringify(initialDatabase.contactInfo));
  if (!Array.isArray(normalized.heroSlides) || normalized.heroSlides.length === 0) {
    normalized.heroSlides = JSON.parse(JSON.stringify(initialDatabase.heroSlides));
  }
  if (Array.isArray(normalized.portfolio)) {
    normalized.portfolio = normalized.portfolio.map((item) => {
      const seedMatch = initialDatabase.portfolio.find((seed) => seed.id === item.id);
      return { ...item, link: item.link || seedMatch?.link || '/#portfolio' };
    });
  }
  return normalized;
}

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, '');
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error(
      'Production database is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.'
    );
  }
  return { url, serviceRoleKey };
}

async function supabaseRequest<T>(resource: string, init?: RequestInit): Promise<T> {
  const { url, serviceRoleKey } = getSupabaseConfig();
  const response = await fetch(`${url}/rest/v1/${resource}`, {
    ...init,
    cache: 'no-store',
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      'Content-Type': 'application/json',
      ...init?.headers
    }
  });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Supabase request failed (${response.status}): ${details}`);
  }
  const body = await response.text();
  return body ? (JSON.parse(body) as T) : (undefined as T);
}

async function getSupabaseDatabase(): Promise<DatabaseSchema> {
  const resource = `company_database?id=eq.${SUPABASE_ROW_ID}&select=data`;
  const rows = await supabaseRequest<{ data: DatabaseSchema }[]>(resource);
  if (rows.length > 0) return normalizeDatabase(rows[0].data);

  await supabaseRequest('company_database?on_conflict=id', {
    method: 'POST',
    headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
    body: JSON.stringify({ id: SUPABASE_ROW_ID, data: initialDatabase })
  });

  const initializedRows = await supabaseRequest<{ data: DatabaseSchema }[]>(resource);
  if (initializedRows.length === 0) {
    throw new Error('Supabase company database could not be initialized.');
  }
  return normalizeDatabase(initializedRows[0].data);
}

export async function getDatabase(): Promise<DatabaseSchema> {
  if (isProduction()) {
    const data = await getSupabaseDatabase();
    globalThis.__companyDbCache = data;
    return data;
  }

  const filePath = getLocalStoragePath();
  if (fs.existsSync(filePath)) {
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as DatabaseSchema;
    const normalized = normalizeDatabase(parsed);
    globalThis.__companyDbCache = normalized;
    return normalized;
  }

  const initial = normalizeDatabase(
    JSON.parse(JSON.stringify(initialDatabase)) as DatabaseSchema
  );
  await saveDatabase(initial);
  return initial;
}

export async function saveDatabase(data: DatabaseSchema): Promise<DatabaseSchema> {
  const normalized = normalizeDatabase(data);
  if (isProduction()) {
    await supabaseRequest('company_database?on_conflict=id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ id: SUPABASE_ROW_ID, data: normalized })
    });
  } else {
    fs.writeFileSync(getLocalStoragePath(), JSON.stringify(normalized, null, 2), 'utf-8');
  }
  globalThis.__companyDbCache = normalized;
  return normalized;
}

export async function resetDatabase(): Promise<DatabaseSchema> {
  const fresh = JSON.parse(JSON.stringify(initialDatabase)) as DatabaseSchema;
  return saveDatabase(fresh);
}

export function getPublicDatabase(data: DatabaseSchema): DatabaseSchema {
  return {
    ...data,
    user: [],
    user_role: [],
    user_menu: [],
    user_access_menu: [],
    user_sub_menu: [],
    messages: [],
    orders: [],
    activities: [],
    subscribers: []
  };
}
