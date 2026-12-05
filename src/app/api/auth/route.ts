import { NextRequest, NextResponse } from 'next/server';
import {
  clearAdminSession,
  getAdminIdentity,
  matchesAdminCredentials,
  setAdminSession
} from '@/lib/adminAuth';

interface AuthAttemptEntry {
  failedCount: number;
  resetAt: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __adminLoginAttempts: Map<string, AuthAttemptEntry> | undefined;
}

const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 menit
const MAX_FAILED_ATTEMPTS = 5;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown';
}

function getAttemptStore() {
  if (!globalThis.__adminLoginAttempts) {
    globalThis.__adminLoginAttempts = new Map();
  }
  return globalThis.__adminLoginAttempts;
}

function checkLoginLock(ip: string): { locked: boolean; retryMinutes: number } {
  const store = getAttemptStore();
  const entry = store.get(ip);
  const now = Date.now();
  if (!entry || now > entry.resetAt) {
    store.delete(ip);
    return { locked: false, retryMinutes: 0 };
  }
  if (entry.failedCount >= MAX_FAILED_ATTEMPTS) {
    return {
      locked: true,
      retryMinutes: Math.max(1, Math.ceil((entry.resetAt - now) / 60000))
    };
  }
  return { locked: false, retryMinutes: 0 };
}

function recordFailedLogin(ip: string): number {
  const store = getAttemptStore();
  const now = Date.now();
  const entry = store.get(ip);
  if (!entry || now > entry.resetAt) {
    store.set(ip, { failedCount: 1, resetAt: now + LOGIN_WINDOW_MS });
    return MAX_FAILED_ATTEMPTS - 1;
  }
  entry.failedCount += 1;
  store.set(ip, entry);
  return Math.max(0, MAX_FAILED_ATTEMPTS - entry.failedCount);
}

function clearFailedLogins(ip: string) {
  getAttemptStore().delete(ip);
}

export async function GET(req: NextRequest) {
  try {
    const user = getAdminIdentity(req);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Sesi admin tidak ditemukan.' },
        { status: 401 }
      );
    }
    return NextResponse.json({ success: true, user });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Konfigurasi autentikasi admin belum lengkap.', error: String(error) },
      { status: 503 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req);
    const lock = checkLoginLock(clientIp);
    if (lock.locked) {
      return NextResponse.json(
        {
          success: false,
          message: `Terlalu banyak percobaan login gagal. Coba lagi dalam ${lock.retryMinutes} menit.`
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const email = String(body?.email || '');
    const password = String(body?.password || '');
    if (!matchesAdminCredentials(email, password)) {
      const remaining = recordFailedLogin(clientIp);
      return NextResponse.json(
        {
          success: false,
          message:
            remaining > 0
              ? `Email atau kata sandi salah. Sisa percobaan: ${remaining}x.`
              : 'Terlalu banyak percobaan login gagal. Akses login dikunci sementara selama 15 menit.'
        },
        { status: remaining > 0 ? 401 : 429 }
      );
    }

    clearFailedLogins(clientIp);

    const response = NextResponse.json({
      success: true,
      message: 'Login admin berhasil.',
      user: {
        username: process.env.ADMIN_NAME?.trim() || email.trim().split('@')[0],
        email: process.env.ADMIN_EMAIL?.trim() || email.trim(),
        role: 'Admin'
      }
    });
    setAdminSession(response);
    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Konfigurasi autentikasi admin belum lengkap.', error: String(error) },
      { status: 503 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: 'Logout berhasil.' });
  clearAdminSession(response);
  return response;
}
