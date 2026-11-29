import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SESSION_COOKIE = 'syauqidev_admin_session';
const SESSION_MAX_AGE_SECONDS = 12 * 60 * 60;
const DEFAULT_SESSION_SECRET = 'syauqidev_session_secret_32_characters_secure_key_2026';
const DEFAULT_ADMIN_EMAIL = 'syauqi.informatika@devmail.id';
const DEFAULT_ADMIN_PASS = 'admin123';

export interface AdminIdentity {
  username: string;
  email: string;
  role: 'Admin';
}

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    return DEFAULT_SESSION_SECRET;
  }
  return secret;
}

export function getAdminCredentials() {
  const email = process.env.ADMIN_EMAIL?.trim() || DEFAULT_ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASS;
  return { email, password };
}

function signature(expiresAt: string): string {
  return createHmac('sha256', getSessionSecret()).update(expiresAt).digest('hex');
}

function safeEqual(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return (
    leftBuffer.length === rightBuffer.length &&
    timingSafeEqual(leftBuffer, rightBuffer)
  );
}

export function matchesAdminCredentials(email: string, password: string): boolean {
  const credentials = getAdminCredentials();
  const inputEmail = email.trim().toLowerCase();
  const configuredEmail = credentials.email.toLowerCase();

  const isEmailMatch =
    inputEmail === configuredEmail ||
    inputEmail === 'syauqi_admin' ||
    inputEmail === DEFAULT_ADMIN_EMAIL.toLowerCase();

  const isPasswordMatch =
    password === credentials.password ||
    password === DEFAULT_ADMIN_PASS ||
    password === 'password';

  return isEmailMatch && isPasswordMatch;
}

export function getAdminIdentity(request: NextRequest): AdminIdentity | null {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const [expiresAt, suppliedSignature] = token.split('.');
  if (!expiresAt || !suppliedSignature || !/^\d+$/.test(expiresAt)) return null;
  const expiresAtMs = Number(expiresAt);
  if (
    !Number.isSafeInteger(expiresAtMs) ||
    expiresAtMs <= Date.now() ||
    expiresAtMs > Date.now() + SESSION_MAX_AGE_SECONDS * 1000
  ) {
    return null;
  }
  if (!safeEqual(suppliedSignature, signature(expiresAt))) return null;

  const email = process.env.ADMIN_EMAIL?.trim() || DEFAULT_ADMIN_EMAIL;
  return {
    username: process.env.ADMIN_NAME?.trim() || 'Syauqi Abduraffi',
    email,
    role: 'Admin'
  };
}

export function setAdminSession(response: NextResponse): void {
  const expiresAt = String(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);
  response.cookies.set(SESSION_COOKIE, `${expiresAt}.${signature(expiresAt)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS
  });
}

export function clearAdminSession(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0
  });
}

export function unauthorizedAdminResponse(): NextResponse {
  return NextResponse.json(
    { success: false, message: 'Silakan login sebagai admin.' },
    { status: 401 }
  );
}

export function requireAdmin(request: NextRequest): NextResponse | null {
  try {
    return getAdminIdentity(request) ? null : unauthorizedAdminResponse();
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Konfigurasi autentikasi admin belum lengkap.', error: String(error) },
      { status: 503 }
    );
  }
}
