import { NextRequest, NextResponse } from 'next/server';
import {
  clearAdminSession,
  getAdminIdentity,
  matchesAdminCredentials,
  setAdminSession
} from '@/lib/adminAuth';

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
    const body = await req.json();
    const email = String(body?.email || '');
    const password = String(body?.password || '');
    if (!matchesAdminCredentials(email, password)) {
      return NextResponse.json(
        { success: false, message: 'Email atau kata sandi salah.' },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
      message: 'Login admin berhasil.',
      user: {
        username: process.env.ADMIN_NAME?.trim() || email.trim().split('@')[0],
        email: process.env.ADMIN_EMAIL?.trim(),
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
