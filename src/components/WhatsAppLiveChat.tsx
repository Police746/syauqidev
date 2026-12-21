'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCheck,
  ExternalLink,
  KeyRound,
  MessageCircle,
  Send,
  Sparkles,
  User,
  Phone,
  X
} from 'lucide-react';
import { PricingPlan } from '@/types/company';

interface WhatsAppLiveChatProps {
  companyName: string;
  whatsappNumber?: string;
  apiConfigured?: boolean;
  pricing?: PricingPlan[];
}

interface ChatBubble {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  waUrl?: string;
  badge?: string;
}

interface QuickTopic {
  id: string;
  label: string;
  emoji: string;
  topic: string;
  userQuestion: string;
  draftMessage: string;
  botReply: string;
}

function getCurrentTimeStr() {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

function normalizeWaDigits(raw?: string): string {
  const digits = (raw || '+62 823-1569-5466').replace(/[^0-9]/g, '');
  if (!digits) return '6282315695466';
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

export default function WhatsAppLiveChat({
  companyName,
  whatsappNumber = '+62 823-1569-5466',
  apiConfigured = false,
  pricing = []
}: WhatsAppLiveChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [showTeaser, setShowTeaser] = useState(true);
  const [teaserExiting, setTeaserExiting] = useState(false);

  const dismissTeaser = () => {
    if (!showTeaser || teaserExiting) return;
    setTeaserExiting(true);
    setTimeout(() => {
      setShowTeaser(false);
      setTeaserExiting(false);
    }, 220);
  };

  // Auto-hide teaser after 6.5s so it never blocks pagination buttons or content
  useEffect(() => {
    if (!showTeaser || isOpen) return;
    const hideTimer = setTimeout(() => {
      dismissTeaser();
    }, 6500);
    return () => clearTimeout(hideTimer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showTeaser, isOpen]);

  // Also gently dismiss teaser once user scrolls deep into the page
  useEffect(() => {
    if (!showTeaser || isOpen) return;
    const onScroll = () => {
      if (window.scrollY > 520) {
        dismissTeaser();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showTeaser, isOpen]);

  const handleCloseChat = () => {
    if (!isOpen || isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 220);
  };

  const handleToggleChat = () => {
    setShowTeaser(false);
    setTeaserExiting(false);
    if (isOpen) {
      handleCloseChat();
    } else {
      setIsClosing(false);
      setIsOpen(true);
    }
  };
  const [name, setName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('Konsultasi Website');
  const [messageInput, setMessageInput] = useState('');
  const [sending, setSending] = useState(false);
  const [isApiActive, setIsApiActive] = useState(apiConfigured);
  const [targetDisplay, setTargetDisplay] = useState(whatsappNumber || '+62 823-1569-5466');
  const [targetDigits, setTargetDigits] = useState(normalizeWaDigits(whatsappNumber));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const pricingSummary = useMemo(() => {
    if (!pricing || pricing.length === 0) {
      return '• Landing Page / Frontend: Rp 1.9 Jt\n• Full-Stack (Frontend + Backend CMS): Rp 3.5 Jt\n• Sistem Informasi & Custom Backend: mulai Rp 6.5 Jt';
    }
    return pricing
      .slice(0, 4)
      .map((p) => `• ${p.name}: Rp ${p.price} ${p.period || ''}`.trim())
      .join('\n');
  }, [pricing]);

  const quickTopics: QuickTopic[] = useMemo(
    () => [
      {
        id: 'harga-paket',
        emoji: '💰',
        label: 'Tanya Harga Paket',
        topic: 'Harga Paket Website',
        userQuestion: 'Halo, mau tanya daftar harga paket pembuatan website-nya dong?',
        draftMessage:
          'Halo SyauqiDev, saya ingin bertanya detail harga paket pembuatan website (Frontend / Full-Stack / Custom) beserta fitur yang didapatkan.',
        botReply: `Berikut estimasi paket di ${companyName}:\n${pricingSummary}\n\nSemua paket sudah termasuk 3x revisi gratis & garansi bug 30 hari. Langsung klik kirim untuk diskusi detail sesuai budget Anda!`
      },
      {
        id: 'hosting-domain',
        emoji: '🌐',
        label: 'Hosting & Domain',
        topic: 'Hosting, Domain & Perpanjangan',
        userQuestion: 'Untuk biaya hosting, domain, dan perpanjangannya bagaimana ya?',
        draftMessage:
          'Halo SyauqiDev, saya mau tanya soal biaya domain (.com/.id), hosting/cloud, dan sistem perpanjangan tahunannya seperti apa?',
        botReply:
          'Biaya jasa pembuatan website di luar biaya domain & hosting tahunan (transparan atas nama klien agar tidak ada biaya tersembunyi). Kami bantu setup deploy sampai online! Kirim pesan ini ke WhatsApp untuk estimasi domain & hosting paling hemat.'
      },
      {
        id: 'toko-company',
        emoji: '🛒',
        label: 'Company Profile / Toko Online',
        topic: 'Pembuatan Company Profile / Toko Online',
        userQuestion: 'Bisa buat website Company Profile bisnis atau Toko Online?',
        draftMessage:
          'Halo SyauqiDev, saya berencana membuat website Company Profile / Toko Online untuk usaha saya. Boleh konsultasi konsep & fiturnya?',
        botReply:
          'Bisa banget! Kami mengerjakan Company Profile modern, Landing Page UMKM, hingga Toko Online + Dashboard Admin CMS untuk kelola produk & pesanan sendiri. Ceritakan kebutuhan bisnis Anda lewat WhatsApp sekarang!'
      },
      {
        id: 'backend-cms',
        emoji: '⚙️',
        label: 'Fitur Backend & Admin CMS',
        topic: 'Backend, Admin CMS & Database',
        userQuestion: 'Apakah dapat Dashboard Admin CMS & Database untuk edit konten sendiri?',
        draftMessage:
          'Halo SyauqiDev, saya tertarik dengan fitur Backend, Dashboard Admin CMS, dan Database SQL. Bagaimana alur penggunaannya?',
        botReply:
          'Ya! Untuk paket Full-Stack & Custom, Anda mendapatkan Dashboard Admin CMS lengkap (edit teks, foto, portofolio, layanan, inbox pesan, & manajemen user RBAC) yang terhubung ke Database SQL/Cloud.'
      },
      {
        id: 'estimasi-revisi',
        emoji: '⏱️',
        label: 'Lama Pengerjaan & Revisi',
        topic: 'Estimasi Pengerjaan & Revisi',
        userQuestion: 'Berapa lama proses pengerjaan website dan bagaimana sistem revisinya?',
        draftMessage:
          'Halo SyauqiDev, kira-kira berapa hari estimasi pengerjaan website saya dan bagaimana tahapan pembayaran/DP serta revisinya?',
        botReply:
          'Estimasi pengerjaan:\n• Landing Page / Company Profile: 3–7 hari kerja\n• Website Full-Stack + CMS: 7–14 hari kerja\n• Sistem Custom: 2–4 minggu\nSudah termasuk 3x revisi gratis & panduan penggunaan.'
      },
      {
        id: 'custom-lainnya',
        emoji: '✨',
        label: 'Tanya Lainnya / Custom',
        topic: 'Konsultasi Custom Proyek',
        userQuestion: 'Saya punya kebutuhan proyek website / aplikasi khusus.',
        draftMessage:
          'Halo SyauqiDev, saya ingin konsultasi pembuatan website / sistem aplikasi custom dengan kebutuhan sebagai berikut: ',
        botReply:
          'Silakan tulis detail kebutuhan atau ide sistem Anda di kolom bawah, lalu klik Kirim ke WhatsApp agar langsung dibalas oleh Syauqi Abduraffi!'
      }
    ],
    [companyName, pricingSummary]
  );

  const [messages, setMessages] = useState<ChatBubble[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `Halo! 👋 Selamat datang di Live Chat ${companyName}.\nMau tanya soal harga paket website, hosting & domain, atau konsultasi proyek custom?\n\nPilih topik cepat di bawah atau langsung ketik pesan Anda — terhubung ke WhatsApp ${whatsappNumber}.`,
      time: 'Online'
    }
  ]);

  useEffect(() => {
    let active = true;
    fetch('/api/whatsapp-chat')
      .then((r) => r.json())
      .then((res) => {
        if (!active || !res?.success) return;
        setIsApiActive(Boolean(res.configured));
        if (res.targetDisplay) setTargetDisplay(res.targetDisplay);
        if (res.targetDigits) setTargetDigits(res.targetDigits);
      })
      .catch(() => {
        // Keep initial props fallback
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSelectQuickTopic = (item: QuickTopic) => {
    const now = getCurrentTimeStr();
    setSelectedTopic(item.topic);
    setMessageInput(item.draftMessage);
    setMessages((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: item.userQuestion,
        time: now
      },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: item.botReply,
        time: now
      }
    ]);
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = messageInput.trim();
    if (!trimmed || sending) return;

    const now = getCurrentTimeStr();
    const visitorName = name.trim() || 'Pengunjung Website';
    const visitorPhone = senderPhone.trim();
    const directText = [
      `Halo ${companyName} 👋`,
      `Nama: ${visitorName}`,
      visitorPhone ? `No. WA: ${visitorPhone}` : '',
      `Topik: ${selectedTopic}`,
      '',
      `Pertanyaan / Pesan:`,
      trimmed
    ]
      .filter(Boolean)
      .join('\n');

    const instantWaUrl = `https://api.whatsapp.com/send?phone=${targetDigits}&text=${encodeURIComponent(
      directText
    )}`;

    // Jika API Key server belum dikonfigurasi, buka WhatsApp (Business / Biasa) SECARA SINKRON
    // agar tidak diblokir oleh popup blocker browser (Chrome/Edge/Safari)
    if (!isApiActive && typeof window !== 'undefined') {
      window.open(instantWaUrl, '_blank', 'noopener,noreferrer');
    }

    setSending(true);
    setMessageInput('');

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: trimmed,
        time: now
      }
    ]);

    try {
      const res = await fetch('/api/whatsapp-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          name: visitorName,
          senderPhone: visitorPhone,
          topic: selectedTopic,
          message: trimmed
        })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: 'bot',
            text:
              data.message ||
              'Pesan siap dilanjutkan langsung melalui WhatsApp resmi kami:',
            time: getCurrentTimeStr(),
            waUrl: instantWaUrl
          }
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ok-${Date.now()}`,
          sender: 'bot',
          text: data.deliveredViaApi
            ? `✅ Pesan Anda terkirim otomatis ke WhatsApp ${data.targetDisplay} via API Gateway (${String(
                data.provider || 'API'
              ).toUpperCase()}) dan tercatat di sistem kami! Anda juga bisa langsung buka WhatsApp untuk chat 2 arah:`
            : `✅ Pesan Anda tercatat di sistem & diarahkan ke WhatsApp ${data.targetDisplay}. Jika WhatsApp belum terbuka otomatis, klik tombol hijau di bawah:`,
          time: getCurrentTimeStr(),
          waUrl: data.waUrl || instantWaUrl,
          badge: data.deliveredViaApi ? 'Terkirim via API Key' : 'Terhubung ke WhatsApp'
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `net-${Date.now()}`,
          sender: 'bot',
          text: `Koneksi server sedang sibuk, tetapi Anda tetap bisa langsung kirim pesan ke WhatsApp ${targetDisplay}:`,
          time: getCurrentTimeStr(),
          waUrl: instantWaUrl
        }
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 sm:right-5 sm:bottom-5 z-50 flex flex-col items-end gap-2.5 pointer-events-none">
      {/* Live Chat Popup Box */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Live Chat WhatsApp SyauqiDev"
          className={`pointer-events-auto w-[calc(100vw-2rem)] sm:w-[395px] max-h-[80dvh] bg-white rounded-3xl shadow-2xl shadow-black/25 border border-emerald-900/15 overflow-hidden flex flex-col ${
            isClosing ? 'animate-modal-card-out' : 'animate-modal-card-in'
          }`}
        >
          {/* WhatsApp Header */}
          <div className="bg-gradient-to-r from-[#075E54] via-[#0e7a6d] to-[#128C7E] px-4 py-3.5 text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-inner">
                  <svg
                    viewBox="0 0 32 32"
                    className="w-6 h-6 fill-[#25D366]"
                    aria-hidden="true"
                  >
                    <path d="M16.002 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.589 4.457 1.707 6.398L3.2 28.8l6.582-1.725A12.743 12.743 0 0 0 16.002 28.8c7.058 0 12.8-5.742 12.8-12.8s-5.742-12.8-12.8-12.8zm0 23.433a10.6 10.6 0 0 1-5.405-1.482l-.388-.23-3.906 1.024 1.043-3.808-.252-.401A10.577 10.577 0 0 1 5.369 16c0-5.864 4.769-10.633 10.633-10.633 5.864 0 10.633 4.769 10.633 10.633 0 5.864-4.769 10.633-10.633 10.633zm5.832-7.96c-.319-.16-1.89-.933-2.183-1.039-.292-.106-.505-.16-.718.16-.213.319-.824 1.039-1.01 1.252-.186.213-.372.24-.691.08-.319-.16-1.348-.497-2.568-1.584-.949-.846-1.59-1.892-1.776-2.211-.186-.319-.02-.492.14-.651.143-.143.319-.372.479-.558.16-.186.213-.319.319-.532.106-.213.053-.399-.027-.558-.08-.16-.718-1.73-.984-2.369-.259-.622-.522-.538-.718-.548-.186-.009-.399-.011-.612-.011s-.558.08-.851.399c-.292.319-1.117 1.092-1.117 2.663s1.143 3.089 1.303 3.302c.16.213 2.25 3.435 5.45 4.817.761.329 1.356.525 1.819.672.765.243 1.46.209 2.01.127.613-.092 1.89-.773 2.156-1.519.266-.746.266-1.385.186-1.519-.08-.133-.292-.213-.612-.372z" />
                  </svg>
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#25D366] border-2 border-[#075E54] animate-pulse" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-extrabold text-sm leading-tight truncate">
                    {companyName} Live Chat
                  </h4>
                  <span
                    className={`inline-flex items-center gap-1 text-[9.5px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isApiActive
                        ? 'bg-emerald-400/25 text-emerald-100 border border-emerald-300/40'
                        : 'bg-white/15 text-white/90 border border-white/25'
                    }`}
                  >
                    <KeyRound className="w-2.5 h-2.5" />
                    {isApiActive ? 'API Key Aktif' : 'WA Direct'}
                  </span>
                </div>
                <p className="text-[11px] text-emerald-100/95 truncate mt-0.5">
                  Online • {targetDisplay}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseChat}
              aria-label="Tutup Live Chat"
              className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Body */}
          <div
            className="flex-1 overflow-y-auto p-3.5 space-y-3 min-h-[240px] max-h-[340px]"
            style={{
              backgroundColor: '#efeae2',
              backgroundImage:
                'radial-gradient(rgba(7, 94, 84, 0.08) 1px, transparent 1px)',
              backgroundSize: '16px 16px'
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[12.5px] leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#d9fdd3] text-slate-900 rounded-tr-sm border border-emerald-200/80'
                      : 'bg-white text-slate-800 rounded-tl-sm border border-slate-200/80'
                  }`}
                >
                  {msg.badge && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full mb-1.5">
                      <Sparkles className="w-2.5 h-2.5" />
                      {msg.badge}
                    </span>
                  )}
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {msg.waUrl && (
                    <a
                      href={msg.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-[11.5px] shadow-sm transition-colors"
                    >
                      <span>Buka Chat di WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-slate-400">
                    <span>{msg.time}</span>
                    {msg.sender === 'user' && (
                      <CheckCheck className="w-3.5 h-3.5 text-sky-500" />
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Quick Question Chips */}
            <div className="pt-1">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500 mb-2 px-1">
                Pilih Contoh Pertanyaan Cepat:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickTopics.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectQuickTopic(item)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer border shadow-sm ${
                      selectedTopic === item.topic
                        ? 'bg-[#075E54] text-white border-[#075E54]'
                        : 'bg-white hover:bg-emerald-50 text-slate-700 border-emerald-900/15 hover:border-emerald-500/50'
                    }`}
                  >
                    <span>{item.emoji}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div ref={messagesEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSend}
            className="bg-[#f8fafc] border-t border-slate-200 p-3 space-y-2 shrink-0"
          >
            {/* Compact Identity Row */}
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda (opsional)"
                  className="w-full pl-8 pr-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#128C7E]"
                />
              </div>
              <div className="relative">
                <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder="No. WA Anda (opsional)"
                  className="w-full pl-8 pr-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#128C7E]"
                />
              </div>
            </div>

            {/* Active Topic Badge */}
            <div className="flex items-center justify-between text-[10.5px] px-1">
              <span className="text-slate-500">
                Topik: <strong className="text-[#075E54]">{selectedTopic}</strong>
              </span>
              <a
                href={`https://api.whatsapp.com/send?phone=${targetDigits}&text=${encodeURIComponent(
                  `Halo ${companyName}, saya ingin konsultasi mengenai ${selectedTopic}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:underline font-bold inline-flex items-center gap-1"
              >
                <span>Chat Langsung</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>

            {/* Message Input + Send Button */}
            <div className="flex items-end gap-2">
              <textarea
                rows={2}
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ketik pertanyaan Anda (contoh: harga paket, domain, custom web)..."
                className="flex-1 resize-none px-3 py-2 rounded-2xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#128C7E] leading-relaxed"
              />
              <button
                type="submit"
                disabled={sending || !messageInput.trim()}
                title="Kirim ke WhatsApp"
                className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#25D366] to-[#128C7E] hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed text-white flex items-center justify-center shadow-md shadow-emerald-600/25 transition-all cursor-pointer shrink-0"
              >
                {sending ? (
                  <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Bottom Action Row: Teaser sits neatly inline to the LEFT so it never covers pagination */}
      <div className="flex items-center justify-end gap-2.5 pointer-events-none">
        {!isOpen && showTeaser && (
          <div
            className={`pointer-events-auto hidden sm:flex items-center gap-2 bg-white/95 backdrop-blur-md text-slate-800 px-3.5 py-2 rounded-2xl shadow-xl shadow-slate-900/15 border border-emerald-500/25 text-xs font-bold ${
              teaserExiting ? 'animate-toast-out' : 'animate-toast-in'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setIsOpen(true);
                setShowTeaser(false);
                setTeaserExiting(false);
              }}
              className="flex items-center gap-2 cursor-pointer text-left hover:text-emerald-700 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#25D366] shrink-0 animate-pulse" />
              <span className="whitespace-nowrap">Tanya Harga Paket?</span>
            </button>
            <button
              type="button"
              onClick={dismissTeaser}
              aria-label="Tutup pesan sambutan"
              className="text-slate-400 hover:text-slate-600 cursor-pointer ml-0.5 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Floating WhatsApp Trigger Button */}
        <button
          type="button"
          onClick={handleToggleChat}
          aria-label="Buka Live Chat WhatsApp"
          className="pointer-events-auto group relative inline-flex items-center gap-2.5 px-4 sm:px-5 h-12 sm:h-[52px] rounded-full bg-gradient-to-r from-[#128C7E] via-[#1ea855] to-[#25D366] text-white font-extrabold text-xs sm:text-sm shadow-2xl shadow-emerald-600/35 hover:scale-105 active:scale-95 transition-all cursor-pointer border-2 border-white/25"
        >
          <span className="relative flex items-center justify-center">
            {isOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <>
                <MessageCircle className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-300 border border-emerald-800 animate-ping" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-300 border border-emerald-800" />
              </>
            )}
          </span>
          <span className="hidden sm:inline whitespace-nowrap">
            {isOpen ? 'Tutup Live Chat' : 'Live Chat WA'}
          </span>
        </button>
      </div>
    </div>
  );
}
