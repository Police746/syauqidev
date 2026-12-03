import { NextRequest, NextResponse } from 'next/server';
import { getAdminIdentity, unauthorizedAdminResponse } from '@/lib/adminAuth';
import { getDatabase, saveDatabase } from '@/lib/db';

export const dynamic = 'force-dynamic';

const DEFAULT_WA_DISPLAY = '+62 823-1569-5466';
const DEFAULT_WA_DIGITS = '6282315695466';

type ProviderType = 'fonnte' | 'wablas' | 'callmebot' | 'meta' | 'custom';

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __waChatRateLimit: Map<string, RateLimitEntry> | undefined;
}

const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000; // 5 menit
const RATE_LIMIT_MAX = 12;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  if (!globalThis.__waChatRateLimit) {
    globalThis.__waChatRateLimit = new Map();
  }
  const store = globalThis.__waChatRateLimit;
  const now = Date.now();
  const entry = store.get(ip);

  if (!entry || now > entry.resetAt) {
    store.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000))
    };
  }

  entry.count += 1;
  store.set(ip, entry);
  return { allowed: true, retryAfterSec: 0 };
}

function normalizePhoneDigits(raw?: string): string {
  const digits = (raw || '').replace(/[^0-9]/g, '');
  if (!digits) return DEFAULT_WA_DIGITS;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

async function resolveWhatsAppConfig(overrides?: {
  provider?: string;
  apiKey?: string;
  endpoint?: string;
  targetNumber?: string;
}) {
  const db = await getDatabase();
  const targetDisplay =
    overrides?.targetNumber?.trim() ||
    process.env.WHATSAPP_TARGET_NUMBER?.trim() ||
    db.company.whatsappNumber?.trim() ||
    db.company.phone?.trim() ||
    DEFAULT_WA_DISPLAY;

  const targetDigits = normalizePhoneDigits(targetDisplay);

  const rawProvider = (
    overrides?.provider?.trim() ||
    process.env.WHATSAPP_API_PROVIDER?.trim() ||
    db.company.whatsappApiProvider ||
    'fonnte'
  ).toLowerCase();

  const provider: ProviderType = ['fonnte', 'wablas', 'callmebot', 'meta', 'custom'].includes(
    rawProvider
  )
    ? (rawProvider as ProviderType)
    : 'fonnte';

  const apiKey =
    overrides?.apiKey?.trim() ||
    process.env.WHATSAPP_API_KEY?.trim() ||
    db.company.whatsappApiKey?.trim() ||
    '';

  const endpoint =
    overrides?.endpoint?.trim() ||
    process.env.WHATSAPP_API_ENDPOINT?.trim() ||
    db.company.whatsappApiEndpoint?.trim() ||
    '';

  return {
    db,
    targetDisplay,
    targetDigits,
    provider,
    apiKey,
    endpoint,
    configured: Boolean(apiKey)
  };
}

async function sendViaWhatsAppGateway(params: {
  provider: ProviderType;
  apiKey: string;
  endpoint: string;
  targetDigits: string;
  text: string;
  metadata: { name: string; senderPhone: string; topic: string };
}): Promise<{ ok: boolean; detail: string }> {
  const { provider, apiKey, endpoint, targetDigits, text, metadata } = params;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    let response: Response;

    if (provider === 'fonnte') {
      const url = endpoint || 'https://api.fonnte.com/send';
      response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: apiKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          target: targetDigits,
          message: text,
          countryCode: '62'
        }),
        signal: controller.signal
      });
    } else if (provider === 'wablas') {
      const url = endpoint || 'https://pati.wablas.com/api/send-message';
      response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: apiKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          phone: targetDigits,
          message: text
        }),
        signal: controller.signal
      });
    } else if (provider === 'callmebot') {
      const base = endpoint || 'https://api.callmebot.com/whatsapp.php';
      const url = `${base}?phone=${encodeURIComponent(targetDigits)}&text=${encodeURIComponent(
        text
      )}&apikey=${encodeURIComponent(apiKey)}`;
      response = await fetch(url, {
        method: 'GET',
        signal: controller.signal
      });
    } else if (provider === 'meta') {
      if (!endpoint) {
        return {
          ok: false,
          detail: 'Phone Number ID Meta Cloud API belum diisi pada kolom Endpoint/ID.'
        };
      }
      const url = endpoint.startsWith('http')
        ? endpoint
        : `https://graph.facebook.com/v20.0/${endpoint}/messages`;
      response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: targetDigits,
          type: 'text',
          text: { body: text }
        }),
        signal: controller.signal
      });
    } else {
      if (!endpoint) {
        return {
          ok: false,
          detail: 'URL Endpoint API Custom belum diisi.'
        };
      }
      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'x-api-key': apiKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          to: targetDigits,
          target: targetDigits,
          message: text,
          senderName: metadata.name,
          senderPhone: metadata.senderPhone,
          topic: metadata.topic
        }),
        signal: controller.signal
      });
    }

    const rawBody = await response.text();
    if (!response.ok) {
      return {
        ok: false,
        detail: `Gateway HTTP ${response.status}: ${rawBody.slice(0, 180)}`
      };
    }

    return {
      ok: true,
      detail: `Terkirim via ${provider.toUpperCase()} API Gateway`
    };
  } catch (err) {
    return {
      ok: false,
      detail: `Koneksi gateway gagal: ${err instanceof Error ? err.message : String(err)}`
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function GET() {
  try {
    const config = await resolveWhatsAppConfig();
    return NextResponse.json({
      success: true,
      configured: config.configured,
      provider: config.provider,
      targetDisplay: config.targetDisplay,
      targetDigits: config.targetDigits
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        configured: false,
        provider: 'fonnte',
        targetDisplay: DEFAULT_WA_DISPLAY,
        targetDigits: DEFAULT_WA_DIGITS,
        error: String(error)
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const isTest = Boolean(body?.isTest);

    if (isTest) {
      if (!getAdminIdentity(req)) return unauthorizedAdminResponse();

      const config = await resolveWhatsAppConfig({
        provider: body?.provider,
        apiKey: body?.apiKey,
        endpoint: body?.endpoint,
        targetNumber: body?.targetNumber
      });

      if (!config.apiKey) {
        return NextResponse.json(
          {
            success: false,
            deliveredViaApi: false,
            message: 'WhatsApp API Key belum diisi. Silakan masukkan API Key terlebih dahulu.'
          },
          { status: 400 }
        );
      }

      const testText = [
        '✅ *TES KONEKSI LIVE CHAT WHATSAPP — SYAUQIDEV*',
        `Provider: ${config.provider.toUpperCase()}`,
        `Tujuan: ${config.targetDisplay}`,
        `Waktu: ${new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })}`,
        'API Key aktif dan siap menerima pertanyaan pengunjung website!'
      ].join('\n');

      const result = await sendViaWhatsAppGateway({
        provider: config.provider,
        apiKey: config.apiKey,
        endpoint: config.endpoint,
        targetDigits: config.targetDigits,
        text: testText,
        metadata: {
          name: 'Admin Test',
          senderPhone: config.targetDisplay,
          topic: 'Test Koneksi API Key'
        }
      });

      return NextResponse.json(
        {
          success: result.ok,
          deliveredViaApi: result.ok,
          provider: config.provider,
          message: result.ok
            ? `Berhasil! Pesan uji coba terkirim ke ${config.targetDisplay} via ${config.provider.toUpperCase()}.`
            : `Gagal mengirim via ${config.provider.toUpperCase()}: ${result.detail}`
        },
        { status: result.ok ? 200 : 502 }
      );
    }

    // Rate limiting berbasis IP untuk pengunjung publik
    const clientIp = getClientIp(req);
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: `Terlalu banyak permintaan dari IP Anda. Silakan coba lagi dalam ${rate.retryAfterSec} detik.`
        },
        { status: 429 }
      );
    }

    const name = String(body?.name || 'Pengunjung Website').trim().slice(0, 80);
    const senderPhone = String(body?.senderPhone || '').trim().slice(0, 30);
    const topic = String(body?.topic || 'Konsultasi Website').trim().slice(0, 100);
    const message = String(body?.message || '').trim().slice(0, 1500);

    if (!message) {
      return NextResponse.json(
        { success: false, message: 'Silakan tulis pertanyaan atau pesan Anda terlebih dahulu.' },
        { status: 400 }
      );
    }

    const config = await resolveWhatsAppConfig();
    const { db, targetDisplay, targetDigits, provider, apiKey, endpoint } = config;

    // 1. Format pesan untuk Direct WhatsApp (dibuka pengunjung)
    const visitorWaText = [
      `Halo SyauqiDev 👋`,
      `Nama: ${name}`,
      senderPhone ? `No. WA: ${senderPhone}` : '',
      `Topik: ${topic}`,
      '',
      `Pertanyaan / Pesan:`,
      message
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://api.whatsapp.com/send?phone=${targetDigits}&text=${encodeURIComponent(
      visitorWaText
    )}`;

    // 2. Simpan otomatis ke Inbox Pesan Admin Dashboard
    const savedMsgId = `wa-${Date.now()}`;
    db.messages.unshift({
      id: savedMsgId,
      name,
      email: senderPhone ? `WA: ${senderPhone}` : 'Live Chat WhatsApp',
      subject: `[WA Live Chat] ${topic}`,
      message,
      status: 'unread',
      createdAt: new Date().toISOString()
    });
    db.activities.unshift({
      id: `act-${Date.now()}`,
      type: 'success',
      text: `Live Chat WhatsApp (${topic}) dari`,
      highlight: name,
      time: 'Baru saja'
    });
    await saveDatabase(db);

    // 3. Jika API Key tersedia, kirim langsung via WhatsApp API Gateway ke nomor admin
    let deliveredViaApi = false;
    let apiDetail = 'Mode Direct WhatsApp (API Key belum diisi di Admin / ENV)';

    if (apiKey) {
      const adminNotifText = [
        '💬 *LIVE CHAT BARU — SYAUQIDEV WEB*',
        `👤 Nama: ${name}`,
        senderPhone ? `📱 No. WA Pengunjung: ${senderPhone}` : '📱 No. WA Pengunjung: (Langsung di chat WA)',
        `🏷️ Topik: ${topic}`,
        `🌐 IP: ${clientIp}`,
        '',
        `📝 Pesan:`,
        message
      ].join('\n');

      const gwResult = await sendViaWhatsAppGateway({
        provider,
        apiKey,
        endpoint,
        targetDigits,
        text: adminNotifText,
        metadata: { name, senderPhone, topic }
      });

      deliveredViaApi = gwResult.ok;
      apiDetail = gwResult.detail;
    }

    return NextResponse.json({
      success: true,
      deliveredViaApi,
      apiConfigured: Boolean(apiKey),
      provider,
      apiDetail,
      targetDisplay,
      waUrl,
      savedMessageId: savedMsgId,
      message: deliveredViaApi
        ? `Pesan berhasil dikirim otomatis via WhatsApp API Gateway ke ${targetDisplay}!`
        : `Pesan tercatat! Mengarahkan Anda ke WhatsApp ${targetDisplay}...`
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Terjadi kesalahan saat memproses Live Chat WhatsApp.',
        error: String(error)
      },
      { status: 500 }
    );
  }
}
