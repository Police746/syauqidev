import fs from 'fs';
import path from 'path';
import os from 'os';
import { DatabaseSchema } from '@/types/company';
import { initialDatabase } from './seedData';

declare global {
  // eslint-disable-next-line no-var
  var __companyDbCache: DatabaseSchema | undefined;
}

const SUPABASE_ROW_ID = 'main';

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

function getStoragePath(): string {
  if (process.env.VERCEL || process.env.NODE_ENV === 'production') {
    return path.join(os.tmpdir(), 'company_db.json');
  }
  const localDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(localDir)) {
    try {
      fs.mkdirSync(localDir, { recursive: true });
    } catch {
      return path.join(os.tmpdir(), 'company_db.json');
    }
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
  if (
    !normalized.company.phone ||
    normalized.company.phone === '+62 812-8899-7766'
  ) {
    normalized.company.phone = '+62 823-1569-5466';
  }
  if (
    !normalized.company.whatsappNumber ||
    normalized.company.whatsappNumber === '+62 812-8899-7766'
  ) {
    normalized.company.whatsappNumber = '+62 823-1569-5466';
  }
  normalized.company.whatsappApiProvider ??= 'fonnte';
  normalized.aboutTabs ??= JSON.parse(JSON.stringify(initialDatabase.aboutTabs));
  normalized.simpusBooks ??= JSON.parse(JSON.stringify(initialDatabase.simpusBooks));
  normalized.pricing ??= JSON.parse(JSON.stringify(initialDatabase.pricing));
  normalized.blogPosts ??= JSON.parse(JSON.stringify(initialDatabase.blogPosts));
  normalized.features ??= JSON.parse(JSON.stringify(initialDatabase.features));
  normalized.contactInfo ??= JSON.parse(JSON.stringify(initialDatabase.contactInfo));
  if (Array.isArray(normalized.contactInfo)) {
    normalized.contactInfo = normalized.contactInfo.map((ci) => {
      if (ci.value === '+62 812-8899-7766' || ci.link?.includes('6281288997766')) {
        return {
          ...ci,
          value: '+62 823-1569-5466',
          link: 'https://wa.me/6282315695466'
        };
      }
      return ci;
    });
  }
  if (!Array.isArray(normalized.team) || normalized.team.length === 0) {
    normalized.team = JSON.parse(JSON.stringify(initialDatabase.team));
  } else {
    const hasPublic = normalized.team.some((m) => m.is_public !== false);
    if (!hasPublic) {
      normalized.team = normalized.team.map((m) => ({ ...m, is_public: true }));
    }
  }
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

function readLocalDatabase(): DatabaseSchema | null {
  const candidatePaths = [
    path.join(process.cwd(), 'data', 'company_db.json'),
    path.join(os.tmpdir(), 'company_db.json')
  ];

  for (const filePath of candidatePaths) {
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf-8');
        const parsed = JSON.parse(raw) as DatabaseSchema;
        return normalizeDatabase(parsed);
      }
    } catch {
      // Continue to next candidate
    }
  }
  return null;
}

export async function getDatabase(): Promise<DatabaseSchema> {
  // 1. If Supabase is configured, attempt to use it
  if (isSupabaseConfigured()) {
    try {
      const data = await getSupabaseDatabase();
      globalThis.__companyDbCache = data;
      return data;
    } catch (err) {
      console.warn('Supabase getDatabase failed, falling back to local database:', err);
    }
  }

  // 2. Return memory cache if present and populated
  if (
    globalThis.__companyDbCache &&
    Array.isArray(globalThis.__companyDbCache.skills) &&
    Array.isArray(globalThis.__companyDbCache.portfolio)
  ) {
    return globalThis.__companyDbCache;
  }

  // 3. Try reading local JSON file
  const local = readLocalDatabase();
  if (local) {
    globalThis.__companyDbCache = local;
    return local;
  }

  // 4. Fallback to initial seed database
  const initial = normalizeDatabase(
    JSON.parse(JSON.stringify(initialDatabase)) as DatabaseSchema
  );
  globalThis.__companyDbCache = initial;
  return initial;
}

export async function saveDatabase(data: DatabaseSchema): Promise<DatabaseSchema> {
  const normalized = normalizeDatabase(data);
  globalThis.__companyDbCache = normalized;

  // 1. If Supabase is configured, sync to Supabase
  if (isSupabaseConfigured()) {
    try {
      await supabaseRequest('company_database?on_conflict=id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify({ id: SUPABASE_ROW_ID, data: normalized })
      });
    } catch (err) {
      console.warn('Supabase saveDatabase failed, cached in memory:', err);
    }
  }

  // 2. Attempt to save to local file
  try {
    const filePath = getStoragePath();
    fs.writeFileSync(filePath, JSON.stringify(normalized, null, 2), 'utf-8');
  } catch {
    // Ignore write errors on read-only serverless filesystems
  }

  return normalized;
}

export async function resetDatabase(): Promise<DatabaseSchema> {
  const fresh = JSON.parse(JSON.stringify(initialDatabase)) as DatabaseSchema;
  return saveDatabase(fresh);
}

export function getPublicDatabase(data: DatabaseSchema): DatabaseSchema {
  const apiConfigured = Boolean(
    process.env.WHATSAPP_API_KEY?.trim() || data.company.whatsappApiKey?.trim()
  );
  return {
    ...data,
    company: {
      ...data.company,
      whatsappApiKey: undefined,
      whatsappApiEndpoint: undefined,
      whatsappApiConfigured: apiConfigured
    },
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
