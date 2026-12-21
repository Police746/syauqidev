'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Link from 'next/link';
import WhatsAppLiveChat from '@/components/WhatsAppLiveChat';
import SmoothScrollReveal from '@/components/SmoothScrollReveal';
import ProPagination from '@/components/ProPagination';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Rocket,
  Globe,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  TrendingUp,
  ShieldCheck,
  Lightbulb,
  Users,
  CloudUpload,
  Settings,
  Headset,
  Star,
  Sparkles,
  Plus,
  Minus,
  Link2,
  HelpCircle,
  CreditCard,
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  ArrowUp,
  Menu,
  X,
  LayoutDashboard,
  Code2,
  Database,
  BookOpen,
  Terminal,
  Cpu,
  Layers,
  Search,
  QrCode,
  Calendar,
  Award,
  ExternalLink,
  Check,
  Zap,
  MonitorSmartphone,
  Shield,
  RotateCcw,
  FileText
} from 'lucide-react';
import { DatabaseSchema, PortfolioItem, PricingPlan, SimpusBookItem } from '@/types/company';

const STRIVE_IMG = 'https://bootstrapmade.com/content/demo/Strive/assets/img';

interface CompanyProfileViewProps {
  initialData: DatabaseSchema;
}

const INITIAL_SIMPUS_BOOKS: SimpusBookItem[] = [
  {
    id: 'bk-1',
    code: 'WEB-PRO-01',
    title: 'KOPINARY CAFE – Artisan Coffee & Eatery | Company Profile + Admin CMS',
    author: 'Next.js 14 + React Js + MySQL (2026)',
    category: 'Company Profile & Bisnis',
    year: 2026,
    stock: 5,
    shelf: 'Full-Stack (Frontend + Backend)',
    rating: '5.0',
    image: '/uploads/1792821008636-Screenshot-2026-10-24-080518.png',
    link: '/#pricing'
  },
  {
    id: 'bk-2',
    code: 'WEB-PRO-02',
    title: 'LAVENSA STORE – Modern E-Commerce Fashion & Toko Online + Midtrans',
    author: 'Next.js App Router + Node.js API + MySQL (2026)',
    category: 'E-Commerce & Toko Online',
    year: 2026,
    stock: 4,
    shelf: 'Katalog Produk, Cart & Invoice Otomatis',
    rating: '5.0',
    image: '/uploads/ecommerce-store-lavensa.jpg',
    link: '/#pricing'
  },
  {
    id: 'bk-3',
    code: 'WEB-PRO-03',
    title: 'CAREWELL CLINIC – Website Profil Klinik Medis & Booking Dokter Online',
    author: 'Next.js + Tailwind + WhatsApp Booking API (2026)',
    category: 'Landing Page & UMKM',
    year: 2026,
    stock: 6,
    shelf: 'High-Converting Appointment & Fast Load',
    rating: '4.9',
    image: '/uploads/carewell-clinic-landing.jpg',
    link: '/#pricing'
  },
  {
    id: 'bk-4',
    code: 'WEB-PRO-04',
    title: 'SYNERGY OS – Enterprise SaaS Admin Dashboard & Role-Based Access',
    author: 'Next.js 14 + PostgreSQL / MySQL RBAC (2026)',
    category: 'Custom Web App & API',
    year: 2026,
    stock: 3,
    shelf: 'Multi-Role, Analitik & Audit Log',
    rating: '5.0',
    image: '/uploads/synergy-admin-dashboard.jpg',
    link: '/#pricing'
  },
  {
    id: 'bk-5',
    code: 'WEB-PRO-05',
    title: 'AXIS ARCHITECT – Corporate Construction & Interior Architecture',
    author: 'Next.js 14 + Tailwind + MySQL (2026)',
    category: 'Company Profile & Bisnis',
    year: 2026,
    stock: 4,
    shelf: 'Corporate Profile & Project Showcase',
    rating: '4.9',
    image: '/uploads/axis-architect-corporate.jpg',
    link: '/#pricing'
  },
  {
    id: 'bk-6',
    code: 'WEB-PRO-06',
    title: 'PERPUSERAJAYA – Sistem Perpustakaan Sekolah Digital & Portal E-Katalog',
    author: 'Next.js + TypeScript + Database Relasional (2026)',
    category: 'Custom Web App & API',
    year: 2026,
    stock: 5,
    shelf: 'Digital Library & PPDB Portal',
    rating: '5.0',
    image: '/uploads/1792806664315-Screenshot-2026-10-24-085051.png',
    link: '/#pricing'
  }
];

export default function CompanyProfileView({ initialData }: CompanyProfileViewProps) {
  const [data, setData] = useState<DatabaseSchema>(initialData);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNav, setActiveNav] = useState('hero');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Hero Carousel & Interactive Showcase State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroShowcaseTab, setHeroShowcaseTab] = useState<'simpus' | 'stack' | 'database'>('simpus');

  // About Section Interactive Tab Index
  const [aboutTabIdx, setAboutTabIdx] = useState<number>(0);

  // Skills Category Filter & Automatic Pagination State
  const [skillFilter, setSkillFilter] = useState<string>('Semua');
  const [skillPage, setSkillPage] = useState<number>(1);
  const [skillPerPage, setSkillPerPage] = useState<number>(6);
  const [skillAnim, setSkillAnim] = useState<
    'idle' | 'exit-next' | 'exit-prev' | 'exit-filter' | 'enter-next' | 'enter-prev' | 'enter-filter'
  >('idle');
  const [skillRenderKey, setSkillRenderKey] = useState<number>(0);
  const skillTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skillsGridTopRef = useRef<HTMLDivElement | null>(null);

  // Interactive Live Web Package & Project Estimator Simulator State
  const [simpusBooks, setSimpusBooks] = useState<SimpusBookItem[]>(
    initialData.simpusBooks && initialData.simpusBooks.length > 0
      ? initialData.simpusBooks
      : INITIAL_SIMPUS_BOOKS
  );
  const [simpusSearch, setSimpusSearch] = useState('');
  const [simpusCat, setSimpusCat] = useState<string>('Semua');
  const [simpusPage, setSimpusPage] = useState<number>(1);
  const [simpusPerPage, setSimpusPerPage] = useState<number>(4);
  const [simpusAnim, setSimpusAnim] = useState<
    'idle' | 'exit-next' | 'exit-prev' | 'exit-filter' | 'enter-next' | 'enter-prev' | 'enter-filter'
  >('idle');
  const [simpusRenderKey, setSimpusRenderKey] = useState<number>(0);
  const [simpusAutoPlay, setSimpusAutoPlay] = useState<boolean>(false);
  const [simpusHovered, setSimpusHovered] = useState<boolean>(false);
  const [simpusAutoCycleKey, setSimpusAutoCycleKey] = useState<number>(0);
  const simpusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const simpusCatalogTopRef = useRef<HTMLDivElement | null>(null);
  const [removingReceiptIds, setRemovingReceiptIds] = useState<string[]>([]);
  const [borrowedReceipts, setBorrowedReceipts] = useState<
    Array<{ id: string; bookId?: string; title: string; code: string; borrower: string; dueDate: string }>
  >([
    {
      id: 'ORD-8901',
      bookId: 'bk-1',
      title: 'Website Company Profile Eksekutif + Admin CMS Dinamis',
      code: 'WEB-PKG-01',
      borrower: 'PT Nusantara Karya Mandiri',
      dueDate: 'Estimasi 5-7 Hari Kerja'
    }
  ]);
  const [lateDaysSim, setLateDaysSim] = useState<number>(2);
  const [simpusToast, setSimpusToast] = useState<string | null>(null);
  const [simpusToastExiting, setSimpusToastExiting] = useState<boolean>(false);
  const simpusToastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const simpusToastExitRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Services Slider State
  const [serviceStartIndex, setServiceStartIndex] = useState(0);

  // Portfolio Filter, Automatic Pagination & Lightbox State
  const [portfolioFilter, setPortfolioFilter] = useState<string>('All');
  const [portfolioPage, setPortfolioPage] = useState<number>(1);
  const [portfolioPerPage, setPortfolioPerPage] = useState<number>(3);
  const [portfolioAnim, setPortfolioAnim] = useState<
    'idle' | 'exit-next' | 'exit-prev' | 'exit-filter' | 'enter-next' | 'enter-prev' | 'enter-filter'
  >('idle');
  const [portfolioRenderKey, setPortfolioRenderKey] = useState<number>(0);
  const [portfolioAutoPlay, setPortfolioAutoPlay] = useState<boolean>(true);
  const [portfolioHovered, setPortfolioHovered] = useState<boolean>(false);
  const [portfolioAutoCycleKey, setPortfolioAutoCycleKey] = useState<number>(0);
  const portfolioTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const portfolioGridTopRef = useRef<HTMLDivElement | null>(null);
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [lightboxClosing, setLightboxClosing] = useState<boolean>(false);

  // FAQ Tabs & Accordion State
  const [faqTab, setFaqTab] = useState<'general' | 'pricing' | 'support'>('general');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-g1');

  // Order Modal State
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [orderModalClosing, setOrderModalClosing] = useState<boolean>(false);
  const [orderForm, setOrderForm] = useState({ name: '', email: '' });
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  const closeLightbox = useCallback(() => {
    setLightboxClosing(true);
    setTimeout(() => {
      setLightboxItem(null);
      setLightboxClosing(false);
    }, 210);
  }, []);

  const closeOrderModal = useCallback(() => {
    setOrderModalClosing(true);
    setTimeout(() => {
      setSelectedPlan(null);
      setOrderModalClosing(false);
    }, 210);
  }, []);

  // Keyboard Escape handler for modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxItem && !lightboxClosing) closeLightbox();
        if (selectedPlan && !orderModalClosing) closeOrderModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, lightboxClosing, selectedPlan, orderModalClosing, closeLightbox, closeOrderModal]);

  // Cleanup animation timers on unmount
  useEffect(() => {
    return () => {
      if (skillTimerRef.current) clearTimeout(skillTimerRef.current);
      if (simpusTimerRef.current) clearTimeout(simpusTimerRef.current);
      if (portfolioTimerRef.current) clearTimeout(portfolioTimerRef.current);
      if (simpusToastTimerRef.current) clearTimeout(simpusToastTimerRef.current);
      if (simpusToastExitRef.current) clearTimeout(simpusToastExitRef.current);
    };
  }, []);

  const showSimpusToast = useCallback((message: string) => {
    if (simpusToastTimerRef.current) clearTimeout(simpusToastTimerRef.current);
    if (simpusToastExitRef.current) clearTimeout(simpusToastExitRef.current);
    setSimpusToastExiting(false);
    setSimpusToast(message);
    simpusToastTimerRef.current = setTimeout(() => {
      setSimpusToastExiting(true);
      simpusToastExitRef.current = setTimeout(() => {
        setSimpusToast(null);
        setSimpusToastExiting(false);
      }, 220);
    }, 4200);
  }, []);

  const dismissSimpusToast = useCallback(() => {
    if (simpusToastTimerRef.current) clearTimeout(simpusToastTimerRef.current);
    if (simpusToastExitRef.current) clearTimeout(simpusToastExitRef.current);
    setSimpusToastExiting(true);
    simpusToastExitRef.current = setTimeout(() => {
      setSimpusToast(null);
      setSimpusToastExiting(false);
    }, 220);
  }, []);

  const scrollToElementIfAbove = (el: HTMLElement | null, offset = 104) => {
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 0 || rect.top > window.innerHeight * 0.65) {
      const targetY = window.scrollY + rect.top - offset;
      window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
    }
  };

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [contactLoading, setContactLoading] = useState(false);
  const [contactStatus, setContactStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterMsg, setNewsletterMsg] = useState<string | null>(null);

  // Sync live data from Backend Database API
  useEffect(() => {
    fetch('/api/company')
      .then((r) => r.json())
      .then((res) => {
        if (res.success && res.data) {
          setData(res.data);
          if (Array.isArray(res.data.simpusBooks) && res.data.simpusBooks.length > 0) {
            setSimpusBooks(res.data.simpusBooks);
          }
        }
      })
      .catch(() => {});
  }, []);

  // Scroll Progress & Active Section Spy
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (y / docHeight) * 100)));
      }

      const sections = [
        'hero',
        'about',
        'skills',
        'simpus-live',
        'services',
        'portfolio',
        'pricing',
        'contact'
      ];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveNav(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hero Auto-Carousel
  useEffect(() => {
    if (!data.heroSlides.length) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % data.heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [data.heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % data.heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + data.heroSlides.length) % data.heroSlides.length
    );
  };

  const nextServiceSlide = () => {
    if (!data.services.length) return;
    setServiceStartIndex((prev) => (prev + 1) % data.services.length);
  };

  const prevServiceSlide = () => {
    if (!data.services.length) return;
    setServiceStartIndex(
      (prev) => (prev - 1 + data.services.length) % data.services.length
    );
  };

  const visibleServices = () => {
    if (data.services.length <= 3) return data.services;
    const result = [];
    for (let i = 0; i < 3; i++) {
      result.push(data.services[(serviceStartIndex + i) % data.services.length]);
    }
    return result;
  };

  const renderServiceIcon = (icon: string) => {
    switch (icon) {
      case 'BarChart3':
        return <BookOpen className="w-7 h-7" />;
      case 'TrendingUp':
        return <TrendingUp className="w-7 h-7" />;
      case 'ShieldCheck':
        return <Database className="w-7 h-7" />;
      case 'Lightbulb':
        return <Lightbulb className="w-7 h-7" />;
      case 'Users':
        return <Users className="w-7 h-7" />;
      case 'CloudUpload':
        return <CloudUpload className="w-6 h-6" />;
      case 'Settings':
        return <Settings className="w-6 h-6" />;
      case 'Headset':
        return <Code2 className="w-6 h-6" />;
      default:
        return <BarChart3 className="w-7 h-7" />;
    }
  };

  // ==================== SKILLS: FILTER & AUTOMATIC PAGINATION ====================
  const skillCategories = useMemo(
    () =>
      Array.from(
        new Set([
          'Semua',
          ...(data.skills || []).map((s) => s.category).filter(Boolean),
          'Frontend & Web Modern',
          'Backend & Programming',
          'Database & Tools'
        ])
      ),
    [data.skills]
  );

  const filteredSkills = useMemo(
    () =>
      skillFilter === 'Semua'
        ? data.skills || []
        : (data.skills || []).filter((s) => s.category === skillFilter),
    [data.skills, skillFilter]
  );

  const skillEffectivePerPage = skillPerPage <= 0 ? Math.max(filteredSkills.length, 1) : skillPerPage;
  const skillTotalPages = Math.max(1, Math.ceil(filteredSkills.length / skillEffectivePerPage));
  const safeSkillPage = Math.min(Math.max(1, skillPage), skillTotalPages);
  const paginatedSkills = useMemo(() => {
    if (skillPerPage <= 0) return filteredSkills;
    const start = (safeSkillPage - 1) * skillPerPage;
    return filteredSkills.slice(start, start + skillPerPage);
  }, [filteredSkills, safeSkillPage, skillPerPage]);

  const handleSkillFilterChange = (cat: string) => {
    if (cat === skillFilter) return;
    if (skillTimerRef.current) clearTimeout(skillTimerRef.current);
    setSkillAnim('exit-filter');
    skillTimerRef.current = setTimeout(() => {
      setSkillFilter(cat);
      setSkillPage(1);
      setSkillRenderKey((k) => k + 1);
      setSkillAnim('enter-filter');
    }, 190);
  };

  const handleSkillPageChange = (page: number, direction: 'next' | 'prev' = 'next') => {
    const clamped = Math.min(Math.max(1, page), skillTotalPages);
    if (clamped === safeSkillPage) return;
    if (skillTimerRef.current) clearTimeout(skillTimerRef.current);
    setSkillAnim(direction === 'next' ? 'exit-next' : 'exit-prev');
    skillTimerRef.current = setTimeout(() => {
      setSkillPage(clamped);
      setSkillRenderKey((k) => k + 1);
      setSkillAnim(direction === 'next' ? 'enter-next' : 'enter-prev');
      scrollToElementIfAbove(skillsGridTopRef.current, 110);
    }, 200);
  };

  const handleSkillPerPageChange = (count: number) => {
    if (count === skillPerPage) return;
    if (skillTimerRef.current) clearTimeout(skillTimerRef.current);
    setSkillAnim('exit-filter');
    skillTimerRef.current = setTimeout(() => {
      setSkillPerPage(count);
      setSkillPage(1);
      setSkillRenderKey((k) => k + 1);
      setSkillAnim('enter-filter');
    }, 190);
  };

  // ==================== KATALOG PAKET WEBSITE: FILTER & AUTOMATIC PAGINATION ====================
  const simpusCategories = useMemo(
    () =>
      Array.from(
        new Set(['Semua', ...simpusBooks.map((b) => b.category).filter(Boolean)])
      ),
    [simpusBooks]
  );

  const filteredSimpusBooks = useMemo(() => {
    const q = simpusSearch.trim().toLowerCase();
    return simpusBooks.filter((b) => {
      const matchCat = simpusCat === 'Semua' || b.category === simpusCat;
      if (!q) return matchCat;
      const matchSearch =
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [simpusBooks, simpusCat, simpusSearch]);

  const simpusEffectivePerPage =
    simpusPerPage <= 0 ? Math.max(filteredSimpusBooks.length, 1) : simpusPerPage;
  const simpusTotalPages = Math.max(1, Math.ceil(filteredSimpusBooks.length / simpusEffectivePerPage));
  const safeSimpusPage = Math.min(Math.max(1, simpusPage), simpusTotalPages);
  const paginatedSimpusBooks = useMemo(() => {
    if (simpusPerPage <= 0) return filteredSimpusBooks;
    const start = (safeSimpusPage - 1) * simpusPerPage;
    return filteredSimpusBooks.slice(start, start + simpusPerPage);
  }, [filteredSimpusBooks, safeSimpusPage, simpusPerPage]);

  // Clamp page automatically when data shrinks
  useEffect(() => {
    if (simpusPage > simpusTotalPages) {
      setSimpusPage(simpusTotalPages);
    }
  }, [simpusPage, simpusTotalPages]);

  const handleSimpusCatChange = (cat: string) => {
    if (cat === simpusCat) return;
    if (simpusTimerRef.current) clearTimeout(simpusTimerRef.current);
    setSimpusAnim('exit-filter');
    simpusTimerRef.current = setTimeout(() => {
      setSimpusCat(cat);
      setSimpusPage(1);
      setSimpusRenderKey((k) => k + 1);
      setSimpusAnim('enter-filter');
    }, 190);
  };

  const handleSimpusSearchChange = (value: string) => {
    setSimpusSearch(value);
    setSimpusPage(1);
    setSimpusRenderKey((k) => k + 1);
    setSimpusAnim('enter-filter');
  };

  const handleSimpusPageChange = useCallback(
    (page: number, direction: 'next' | 'prev' = 'next', shouldScroll = true) => {
      const clamped = Math.min(Math.max(1, page), simpusTotalPages);
      if (clamped === safeSimpusPage) return;
      if (simpusTimerRef.current) clearTimeout(simpusTimerRef.current);
      setSimpusAnim(direction === 'next' ? 'exit-next' : 'exit-prev');
      simpusTimerRef.current = setTimeout(() => {
        setSimpusPage(clamped);
        setSimpusRenderKey((k) => k + 1);
        setSimpusAutoCycleKey((c) => c + 1);
        setSimpusAnim(direction === 'next' ? 'enter-next' : 'enter-prev');
        if (shouldScroll) {
          scrollToElementIfAbove(simpusCatalogTopRef.current, 108);
        }
      }, 200);
    },
    [safeSimpusPage, simpusTotalPages]
  );

  const handleSimpusPerPageChange = (count: number) => {
    if (count === simpusPerPage) return;
    if (simpusTimerRef.current) clearTimeout(simpusTimerRef.current);
    setSimpusAnim('exit-filter');
    simpusTimerRef.current = setTimeout(() => {
      setSimpusPerPage(count);
      setSimpusPage(1);
      setSimpusRenderKey((k) => k + 1);
      setSimpusAnim('enter-filter');
    }, 190);
  };

  // Optional Auto-Slide for Catalog (pauses on hover, search, or single page)
  useEffect(() => {
    if (!simpusAutoPlay || simpusHovered || simpusTotalPages <= 1 || simpusSearch.trim().length > 0) {
      return;
    }
    const timer = setTimeout(() => {
      const next = safeSimpusPage >= simpusTotalPages ? 1 : safeSimpusPage + 1;
      handleSimpusPageChange(next, 'next', false);
    }, 6800);
    return () => clearTimeout(timer);
  }, [simpusAutoPlay, simpusHovered, simpusTotalPages, simpusSearch, safeSimpusPage, handleSimpusPageChange]);

  const handleBorrowSimpusBook = (book: SimpusBookItem) => {
    if (book.stock <= 0) return;
    setSimpusBooks((prev) =>
      prev.map((item) =>
        item.id === book.id ? { ...item, stock: item.stock - 1 } : item
      )
    );
    const trxId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    setBorrowedReceipts((prev) => [
      {
        id: trxId,
        bookId: book.id,
        title: book.title,
        code: book.code,
        borrower: 'Klien Demo (Konsultasi & Booking Slot)',
        dueDate: 'Estimasi 5-14 Hari Kerja'
      },
      ...prev
    ]);
    showSimpusToast(
      `Berhasil memilih paket "${book.title}" (${trxId})! Slot pengerjaan otomatis tercatat di simulasi order.`
    );
  };

  const handleRemoveReceipt = (receiptId: string) => {
    const target = borrowedReceipts.find((r) => r.id === receiptId);
    if (!target || removingReceiptIds.includes(receiptId)) return;

    setRemovingReceiptIds((prev) => [...prev, receiptId]);
    setTimeout(() => {
      setSimpusBooks((prev) =>
        prev.map((item) =>
          (target.bookId && item.id === target.bookId) ||
          item.code === target.code ||
          item.title === target.title
            ? { ...item, stock: item.stock + 1 }
            : item
        )
      );
      setBorrowedReceipts((prev) => prev.filter((r) => r.id !== receiptId));
      setRemovingReceiptIds((prev) => prev.filter((id) => id !== receiptId));
      showSimpusToast(
        `Pilihan paket "${target.title}" (${target.id}) telah dibatalkan / dihapus dari simulasi order.`
      );
    }, 200);
  };

  const handleToggleSimpusBook = (book: SimpusBookItem) => {
    const existing = borrowedReceipts.find(
      (r) => (r.bookId && r.bookId === book.id) || r.code === book.code || r.title === book.title
    );
    if (existing) {
      handleRemoveReceipt(existing.id);
    } else {
      handleBorrowSimpusBook(book);
    }
  };

  const handleClearAllReceipts = () => {
    if (borrowedReceipts.length === 0) return;
    setSimpusBooks((prev) =>
      prev.map((item) => {
        const count = borrowedReceipts.filter(
          (r) => (r.bookId && r.bookId === item.id) || r.code === item.code || r.title === item.title
        ).length;
        return count > 0 ? { ...item, stock: item.stock + count } : item;
      })
    );
    setBorrowedReceipts([]);
    setRemovingReceiptIds([]);
    showSimpusToast('Semua pilihan paket di simulasi order berhasil dibatalkan.');
  };

  // ==================== PORTFOLIO: FILTER & AUTOMATIC PAGINATION ====================
  const portfolioCategories = useMemo(
    () =>
      Array.from(
        new Set(['All', ...data.portfolio.map((p) => p.category).filter(Boolean)])
      ),
    [data.portfolio]
  );

  const matchPortfolioCategory = useCallback((itemCatRaw: string, filterRaw: string) => {
    if (filterRaw === 'All') return true;
    const itemCat = (itemCatRaw || '').toLowerCase().trim();
    const filterCat = filterRaw.toLowerCase().trim();
    return itemCat === filterCat || itemCat.includes(filterCat) || filterCat.includes(itemCat);
  }, []);

  const filteredPortfolio = useMemo(
    () => data.portfolio.filter((item) => matchPortfolioCategory(item.category, portfolioFilter)),
    [data.portfolio, portfolioFilter, matchPortfolioCategory]
  );

  const portfolioEffectivePerPage =
    portfolioPerPage <= 0 ? Math.max(filteredPortfolio.length, 1) : portfolioPerPage;
  const portfolioTotalPages = Math.max(1, Math.ceil(filteredPortfolio.length / portfolioEffectivePerPage));
  const safePortfolioPage = Math.min(Math.max(1, portfolioPage), portfolioTotalPages);
  const paginatedPortfolio = useMemo(() => {
    if (portfolioPerPage <= 0) return filteredPortfolio;
    const start = (safePortfolioPage - 1) * portfolioPerPage;
    return filteredPortfolio.slice(start, start + portfolioPerPage);
  }, [filteredPortfolio, safePortfolioPage, portfolioPerPage]);

  useEffect(() => {
    if (portfolioPage > portfolioTotalPages) {
      setPortfolioPage(portfolioTotalPages);
    }
  }, [portfolioPage, portfolioTotalPages]);

  const handlePortfolioFilterChange = (cat: string) => {
    if (cat === portfolioFilter) return;
    if (portfolioTimerRef.current) clearTimeout(portfolioTimerRef.current);
    setPortfolioAnim('exit-filter');
    portfolioTimerRef.current = setTimeout(() => {
      setPortfolioFilter(cat);
      setPortfolioPage(1);
      setPortfolioRenderKey((k) => k + 1);
      setPortfolioAutoCycleKey((c) => c + 1);
      setPortfolioAnim('enter-filter');
    }, 190);
  };

  const handlePortfolioPageChange = useCallback(
    (page: number, direction: 'next' | 'prev' = 'next', shouldScroll = true) => {
      const clamped = Math.min(Math.max(1, page), portfolioTotalPages);
      if (clamped === safePortfolioPage) return;
      if (portfolioTimerRef.current) clearTimeout(portfolioTimerRef.current);
      setPortfolioAnim(direction === 'next' ? 'exit-next' : 'exit-prev');
      portfolioTimerRef.current = setTimeout(() => {
        setPortfolioPage(clamped);
        setPortfolioRenderKey((k) => k + 1);
        setPortfolioAutoCycleKey((c) => c + 1);
        setPortfolioAnim(direction === 'next' ? 'enter-next' : 'enter-prev');
        if (shouldScroll) {
          scrollToElementIfAbove(portfolioGridTopRef.current, 112);
        }
      }, 200);
    },
    [safePortfolioPage, portfolioTotalPages]
  );

  const handlePortfolioPerPageChange = (count: number) => {
    if (count === portfolioPerPage) return;
    if (portfolioTimerRef.current) clearTimeout(portfolioTimerRef.current);
    setPortfolioAnim('exit-filter');
    portfolioTimerRef.current = setTimeout(() => {
      setPortfolioPerPage(count);
      setPortfolioPage(1);
      setPortfolioRenderKey((k) => k + 1);
      setPortfolioAutoCycleKey((c) => c + 1);
      setPortfolioAnim('enter-filter');
    }, 190);
  };

  // Gentle automatic pagination for Portfolio (pauses on hover, lightbox open, or single page)
  useEffect(() => {
    if (!portfolioAutoPlay || portfolioHovered || Boolean(lightboxItem) || portfolioTotalPages <= 1) {
      return;
    }
    const timer = setTimeout(() => {
      const next = safePortfolioPage >= portfolioTotalPages ? 1 : safePortfolioPage + 1;
      handlePortfolioPageChange(next, 'next', false);
    }, 7000);
    return () => clearTimeout(timer);
  }, [portfolioAutoPlay, portfolioHovered, lightboxItem, portfolioTotalPages, safePortfolioPage, handlePortfolioPageChange]);

  const getGridAnimClass = (
    state: 'idle' | 'exit-next' | 'exit-prev' | 'exit-filter' | 'enter-next' | 'enter-prev' | 'enter-filter'
  ) => {
    if (state === 'exit-next') return 'paginated-grid-exit-next';
    if (state === 'exit-prev') return 'paginated-grid-exit-prev';
    if (state === 'exit-filter') return 'paginated-grid-exit-filter';
    return '';
  };

  const getCardAnimClass = (
    state: 'idle' | 'exit-next' | 'exit-prev' | 'exit-filter' | 'enter-next' | 'enter-prev' | 'enter-filter'
  ) => {
    if (state === 'enter-next') return 'paginated-card-enter-next';
    if (state === 'enter-prev') return 'paginated-card-enter-prev';
    if (state === 'enter-filter') return 'paginated-card-enter-filter';
    return '';
  };

  const filteredFaqs = data.faqs.filter((f) => f.category === faqTab);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactLoading(true);
    setContactStatus(null);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      const json = await res.json();
      if (json.success) {
        setContactStatus({
          type: 'success',
          text: 'Pesan Anda berhasil dikirim ke Database & Inbox AppDashboard!'
        });
        setContactForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setContactStatus({
          type: 'error',
          text: json.message || 'Gagal mengirim pesan.'
        });
      }
    } catch {
      setContactStatus({
        type: 'error',
        text: 'Terjadi gangguan jaringan.'
      });
    } finally {
      setContactLoading(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterLoading(true);
    setNewsletterMsg(null);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail })
      });
      const json = await res.json();
      setNewsletterMsg(json.message || 'Terima kasih telah berlangganan!');
      if (json.success) setNewsletterEmail('');
    } catch {
      setNewsletterMsg('Gagal berlangganan.');
    } finally {
      setNewsletterLoading(false);
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    setOrderSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: orderForm.name,
          customerEmail: orderForm.email,
          product: selectedPlan.name,
          amount: `Rp ${selectedPlan.price}`
        })
      });
      const json = await res.json();
      if (json.success) {
        setOrderSuccess(
          `Order ${json.data.orderNumber} berhasil tercatat di Database AppDashboard (/admin)!`
        );
        setOrderForm({ name: '', email: '' });
      }
    } finally {
      setOrderSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-[#334155] font-sans selection:bg-[#ea7c00] selection:text-white overflow-x-hidden">
      {/* Automatic GPU Scroll Reveal Controller (Smooth Entrance & Exit) */}
      <SmoothScrollReveal />

      {/* Top Scroll Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[60] bg-black/20">
        <div
          className="h-full bg-gradient-to-r from-[#ea7c00] via-amber-400 to-[#8b5cf6] transition-all duration-150 shadow-[0_0_12px_#ea7c00]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ==================== HEADER (PRO GLASSMORPHIC NAVBAR) ==================== */}
      <header
        id="header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0d0b1c]/95 backdrop-blur-xl py-2.5 sm:py-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] border-b border-white/10'
            : 'bg-gradient-to-b from-black/85 via-black/50 to-transparent py-3 sm:py-5 border-b border-white/10'
        }`}
      >
        <div className="max-w-[1536px] w-full mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            {data.company.logoUrl ? (
              <img
                src={data.company.logoUrl}
                alt={data.company.sitename}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl object-cover border border-[#ea7c00]/50 shadow-lg shadow-[#ea7c00]/30 group-hover:scale-105 transition-transform shrink-0"
              />
            ) : (
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#ea7c00] to-amber-600 flex items-center justify-center text-white font-extrabold text-base sm:text-lg shadow-lg shadow-[#ea7c00]/30 group-hover:scale-105 transition-transform shrink-0">
                <Code2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            )}
            <div className="flex flex-col">
              <div className="flex items-center leading-none">
                <span className="text-lg sm:text-2xl font-extrabold text-white tracking-tight font-display whitespace-nowrap">
                  {data.company.sitename}
                </span>
                <span className="text-xl sm:text-2xl font-black text-[#ea7c00] ml-0.5">.</span>
                <span className="ml-2 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded-full bg-[#ea7c00]/20 text-amber-300 border border-[#ea7c00]/40 hidden 2xl:inline-block whitespace-nowrap">
                  Jasa Web &amp; Backend
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium hidden 2xl:block mt-0.5 whitespace-nowrap">
                Jasa Pembuatan Website • Owner: {data.company.fullName}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Menu (Pro Single-Line Pill with No-Wrap) */}
          <nav className="hidden xl:flex items-center bg-white/[0.06] border border-white/10 backdrop-blur-md rounded-full p-1.5 text-xs 2xl:text-[13px] font-semibold text-slate-200 shrink-0 gap-0.5 2xl:gap-1 shadow-lg shadow-black/20">
            {[
              { id: 'hero', label: 'Home' },
              { id: 'about', label: 'Profil IT' },
              { id: 'services', label: 'Jasa Website' },
              { id: 'skills', label: 'Skills' },
              { id: 'simpus-live', label: 'Simulasi Order' },
              { id: 'portfolio', label: 'Portofolio' },
              { id: 'pricing', label: 'Paket Harga' }
            ].map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-3 py-1.5 2xl:px-3.5 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#ea7c00] to-amber-500 text-white font-bold shadow-md shadow-[#ea7c00]/30'
                      : 'hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {/* Dropdown Lainnya */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1 px-3 py-1.5 2xl:px-3.5 rounded-full hover:text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Lainnya</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {dropdownOpen && (
                <ul className="absolute right-0 top-full mt-2 w-64 bg-[#131026] text-white rounded-2xl shadow-2xl py-2.5 text-xs font-semibold z-50 border border-white/15 backdrop-blur-xl">
                  <li>
                    <a
                      href="#services"
                      className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-amber-400 transition-colors"
                    >
                      <Globe className="w-4 h-4 text-[#ea7c00] shrink-0" />
                      <span>Jasa Pembuatan Website &amp; Backend</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#simpus-live"
                      className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-amber-400 transition-colors"
                    >
                      <Layers className="w-4 h-4 text-[#ea7c00] shrink-0" />
                      <span>Katalog Paket Web &amp; Kalkulator Proyek</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/10 hover:text-amber-400 transition-colors"
                    >
                      <HelpCircle className="w-4 h-4 text-[#ea7c00] shrink-0" />
                      <span>Tanya Jawab (FAQ Jasa Web)</span>
                    </a>
                  </li>
                </ul>
              )}
            </div>

            <a
              href="#contact"
              className={`px-3 py-1.5 2xl:px-3.5 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 ${
                activeNav === 'contact'
                  ? 'bg-gradient-to-r from-[#ea7c00] to-amber-500 text-white font-bold shadow-md shadow-[#ea7c00]/30'
                  : 'hover:text-white hover:bg-white/10'
              }`}
            >
              Kontak
            </a>
          </nav>

          {/* Right CTA Button + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <a
              href="#pricing"
              className="group relative inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#ea7c00] via-amber-500 to-[#ea7c00] bg-[length:200%_auto] hover:bg-right text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#ea7c00]/30 hover:shadow-xl hover:shadow-[#ea7c00]/50 border border-amber-300/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 whitespace-nowrap overflow-hidden shrink-0 cursor-pointer"
            >
              {/* Shimmer sweep light effect on hover */}
              <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />

              {/* Icon with smooth hover animation */}
              <Rocket className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:rotate-12 transition-transform duration-300 shrink-0" />

              <span className="whitespace-nowrap">Pesan Website</span>

              {/* Pulsing online indicator dot */}
              <span className="relative flex h-2 w-2 ml-0.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="xl:hidden text-white p-2 sm:p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/10 shrink-0 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        {mobileNavOpen && (
          <div className="xl:hidden fixed inset-0 top-[56px] sm:top-[68px] bg-black/85 backdrop-blur-md z-50 p-4">
            <div className="bg-[#110f24] border border-white/15 rounded-2xl p-4 sm:p-5 text-white space-y-1.5 sm:space-y-2 shadow-2xl max-h-[82vh] overflow-y-auto">
              {[
                { label: 'Home', href: '#hero' },
                { label: 'Profil & Spesialisasi IT', href: '#about' },
                { label: 'Jasa Pembuatan Website (Frontend & Backend)', href: '#services' },
                { label: 'Skills & Keahlian Pemrograman', href: '#skills' },
                { label: 'Simulasi Katalog Paket Web & Estimasi Proyek', href: '#simpus-live' },
                { label: 'Portofolio Karya Website', href: '#portfolio' },
                { label: 'Paket Harga Jasa Pembuatan Web', href: '#pricing' },
                { label: 'FAQ Jasa Website', href: '#faq' },
                { label: 'Kontak & Konsultasi', href: '#contact' }
              ].map((nav) => (
                <a
                  key={nav.href}
                  href={nav.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="block py-2.5 px-4 rounded-xl text-sm font-semibold hover:text-[#ea7c00] hover:bg-white/5 transition-colors"
                >
                  {nav.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ==================== 1. HERO SECTION (PRO SPLIT + INTERACTIVE SHOWCASE) ==================== */}
        <section
          id="hero"
          className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#080711] text-white pt-24 pb-8 sm:pt-28 sm:pb-12"
        >
          {/* Background Slides with Pro Gradient Overlay */}
          <div className="absolute inset-0">
            {data.heroSlides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-1000 ${
                  index === currentSlide
                    ? 'opacity-100 scale-100 z-10'
                    : 'opacity-0 scale-105 z-0'
                }`}
              >
                <img
                  src={slide.image}
                  alt="Hero Slide"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#080711]/95 via-[#0d0b1c]/85 to-[#080711]/75" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(234,124,0,0.18),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.18),transparent_50%)]" />
              </div>
            ))}
          </div>

          {/* Main Hero Grid: Left Executive Pitch + Right Live Interactive Engineering Card */}
          <div className="relative z-20 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 my-auto py-6 sm:py-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column (7 cols) */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
                {/* Top Status & Identity Badge with Uploaded Avatar Photo */}
                <div className="inline-flex flex-wrap items-center gap-2 bg-white/[0.07] backdrop-blur-md border border-white/15 p-1.5 sm:pl-2 sm:pr-4 sm:py-1.5 rounded-2xl sm:rounded-full max-w-full">
                  <a
                    href={data.company.avatarImage || `${STRIVE_IMG}/person/person-m-8.webp`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Lihat Foto Profil Developer (_blank)"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border-2 border-[#ea7c00] shrink-0 block"
                  >
                    <img
                      src={data.company.avatarImage || `${STRIVE_IMG}/person/person-m-8.webp`}
                      alt={data.company.fullName}
                      className="w-full h-full object-cover"
                    />
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
                    Open Order Jasa Website
                  </span>
                  <span className="text-white/30 hidden xs:inline">•</span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-amber-400 truncate max-w-[210px] sm:max-w-none">
                    <Code2 className="w-3.5 h-3.5 text-[#ea7c00] shrink-0" />
                    <span className="truncate">{data.company.fullName} • Owner &amp; Developer</span>
                  </span>
                </div>

                {/* High-Impact Pro Headline */}
                <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-[52px] font-extrabold text-white leading-tight sm:leading-[1.12] tracking-tight font-display break-words">
                  {data.company.heroTitle || (
                    <>
                      Jasa Pembuatan Website Pro{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ea7c00] via-amber-400 to-orange-400">
                        (Frontend &amp; Backend)
                      </span>{' '}
                      &amp; Sistem Informasi
                    </>
                  )}
                </h1>

                {/* Subtitle Description */}
                <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
                  {data.company.heroDescription}
                </p>

                {/* Key Highlights Pills */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                  {[
                    { icon: <Globe className="w-3.5 h-3.5 text-[#ea7c00] shrink-0" />, text: 'Jasa Website Full-Stack (Frontend + Backend)' },
                    { icon: <Layers className="w-3.5 h-3.5 text-amber-400 shrink-0" />, text: 'Company Profile, Toko Online & Sistem' },
                    { icon: <Database className="w-3.5 h-3.5 text-purple-400 shrink-0" />, text: 'Backend Admin CMS, REST API & MySQL' }
                  ].map((pill, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-[11px] sm:text-xs font-semibold text-slate-200"
                    >
                      {pill.icon}
                      <span>{pill.text}</span>
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 w-full sm:w-auto">
                  <a
                    href="#pricing"
                    className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#ea7c00] to-amber-500 hover:from-[#d46f00] hover:to-[#ea7c00] text-white font-bold text-sm sm:text-[15px] px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl shadow-xl shadow-[#ea7c00]/30 hover:-translate-y-0.5 active:scale-98 transition-all duration-300 w-full sm:w-auto text-center"
                  >
                    <Rocket className="w-4 h-4 shrink-0" />
                    <span>Pesan Jasa Pembuatan Website</span>
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm sm:text-[15px] px-5 sm:px-6 py-3.5 sm:py-4 rounded-2xl backdrop-blur-md hover:-translate-y-0.5 active:scale-98 transition-all duration-300 w-full sm:w-auto text-center"
                  >
                    <Layers className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Layanan Frontend &amp; Backend</span>
                  </a>
                </div>

                {/* Carousel Slide Indicators & Manual Controls */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous Slide"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-[#ea7c00] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next Slide"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-[#ea7c00] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {data.heroSlides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === currentSlide
                            ? 'w-6 sm:w-8 bg-[#ea7c00]'
                            : 'w-2 sm:w-2.5 bg-white/30 hover:bg-white/60'
                        }`}
                        aria-label={`Slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] sm:text-xs text-slate-400 font-mono">
                    0{currentSlide + 1} / 0{data.heroSlides.length} • Web Studio
                  </span>
                </div>
              </div>

              {/* Right Column (5 cols): Interactive Engineering & System Preview Card */}
              <div className="lg:col-span-5 w-full mt-6 lg:mt-0">
                <div className="rounded-2xl sm:rounded-3xl bg-[#110f24]/90 backdrop-blur-2xl border border-white/15 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)] overflow-hidden">
                  {/* Window Top Bar */}
                  <div className="px-3.5 sm:px-5 py-3 bg-[#181432] border-b border-white/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 sm:gap-2 truncate">
                      <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-rose-500 shrink-0" />
                      <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-400 shrink-0" />
                      <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-400 shrink-0" />
                      <span className="ml-1 sm:ml-2 text-[11px] sm:text-xs font-mono text-slate-300 font-semibold truncate">
                        syauqi-dev://jasa-website
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
                      FULL-STACK
                    </span>
                  </div>

                  {/* Interactive Switcher Tabs inside Card */}
                  <div className="grid grid-cols-3 gap-1 p-1.5 sm:p-2 bg-[#0d0b1c]/60 border-b border-white/10 text-[11px] sm:text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setHeroShowcaseTab('simpus')}
                      className={`py-2 px-1.5 sm:px-3 rounded-xl flex items-center justify-center gap-1 sm:gap-1.5 transition-all cursor-pointer ${
                        heroShowcaseTab === 'simpus'
                          ? 'bg-[#ea7c00] text-white shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Jasa Web</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroShowcaseTab('stack')}
                      className={`py-2 px-1.5 sm:px-3 rounded-xl flex items-center justify-center gap-1 sm:gap-1.5 transition-all cursor-pointer ${
                        heroShowcaseTab === 'stack'
                          ? 'bg-[#ea7c00] text-white shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Terminal className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Backend</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroShowcaseTab('database')}
                      className={`py-2 px-1.5 sm:px-3 rounded-xl flex items-center justify-center gap-1 sm:gap-1.5 transition-all cursor-pointer ${
                        heroShowcaseTab === 'database'
                          ? 'bg-[#ea7c00] text-white shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Database className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">DB &amp; Security</span>
                    </button>
                  </div>

                  {/* Card Body Content */}
                  <div className="p-3.5 sm:p-6 space-y-3 sm:space-y-4">
                    {heroShowcaseTab === 'simpus' && (
                      <div className="space-y-3 sm:space-y-4">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-400">
                              Layanan Unggulan • Terima Beres
                            </span>
                            <h3 className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                              Jasa Pembuatan Website &amp; Backend
                            </h3>
                          </div>
                          <span className="px-2.5 py-1 rounded-xl bg-[#ea7c00]/20 text-amber-300 text-[11px] sm:text-xs font-bold border border-[#ea7c00]/30 shrink-0">
                            Full-Stack
                          </span>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed">
                          Melayani pembuatan berbagai jenis website modern lengkap dengan sistem
                          Backend Dashboard Admin, API, &amp; Database SQL:
                        </p>

                        <div className="grid grid-cols-2 gap-2 sm:gap-2.5 text-xs">
                          {[
                            { title: 'Web Company Profile', sub: 'Frontend + Admin CMS' },
                            { title: 'Toko Online / E-Commerce', sub: 'Katalog, Cart & Order' },
                            { title: 'Landing Page Bisnis', sub: 'UI/UX Pro & SEO Cepat' },
                            { title: 'Sistem Backend & API', sub: 'RBAC User & MySQL' }
                          ].map((item) => (
                            <div
                              key={item.title}
                              className="p-2.5 sm:p-3 rounded-2xl bg-white/[0.04] border border-white/10"
                            >
                              <div className="font-bold text-white text-[11px] sm:text-xs leading-snug">{item.title}</div>
                              <div className="text-[10px] sm:text-[11px] text-amber-400 mt-0.5">{item.sub}</div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-1">
                          <a
                            href="#pricing"
                            className="block w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#ea7c00] to-amber-500 hover:from-[#d46f00] hover:to-[#ea7c00] text-white text-xs font-bold text-center shadow-lg hover:opacity-95 transition-opacity"
                          >
                            Lihat Paket Jasa Website ↓
                          </a>
                        </div>
                      </div>
                    )}

                    {heroShowcaseTab === 'stack' && (
                      <div className="space-y-3 sm:space-y-3.5">
                        <div className="p-3 sm:p-3.5 rounded-2xl bg-[#090814] border border-white/10 font-mono text-[11px] sm:text-xs text-slate-200 space-y-1 sm:space-y-1.5 overflow-x-auto">
                          <div className="text-emerald-400">
                            $ syauqi-web-service --fullstack
                          </div>
                          <div>
                            <span className="text-purple-400">Frontend:</span> Next.js 14, React 18,
                            TypeScript, Tailwind
                          </div>
                          <div>
                            <span className="text-amber-400">Backend:</span> Node.js / Laravel, REST
                            API, RBAC
                          </div>
                          <div>
                            <span className="text-cyan-400">Database:</span> MySQL / PostgreSQL
                            Cloud + Admin CMS
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:gap-2.5 text-xs">
                          {(data.skills || []).slice(0, 4).map((sk) => (
                            <div
                              key={sk.id}
                              className="p-2.5 sm:p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between"
                            >
                              <span className="font-semibold text-white truncate pr-2 text-[11px] sm:text-xs">
                                {sk.name.split('(')[0]}
                              </span>
                              <span className="text-amber-400 font-extrabold text-[11px] sm:text-xs">{sk.level}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {heroShowcaseTab === 'database' && (
                      <div className="space-y-2.5 sm:space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] sm:text-xs font-bold text-purple-300">
                            Arsitektur Database &amp; Keamanan Sistem
                          </span>
                          <span className="text-[10px] sm:text-[11px] font-mono text-emerald-400 shrink-0">
                            PROTECTED
                          </span>
                        </div>
                        <div className="space-y-1.5 text-xs">
                          {[
                            {
                              t: '1. Manajemen User & Role (RBAC)',
                              d: 'Pemisahan akses Owner, Admin & Staff'
                            },
                            {
                              t: '2. CMS Kelola Konten Mandiri',
                              d: 'Update produk, harga & foto tanpa coding'
                            },
                            {
                              t: '3. Database SQL / Cloud Terenkripsi',
                              d: 'Data tersimpan rapi, cepat & aman'
                            },
                            {
                              t: '4. Integrasi API & WhatsApp',
                              d: 'Notifikasi order otomatis & real-time'
                            },
                            {
                              t: '5. Auto Backup & SSL Security',
                              d: 'Perlindungan data + garansi bug 30 hari'
                            }
                          ].map((row) => (
                            <div
                              key={row.t}
                              className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2"
                            >
                              <strong className="text-amber-400 text-[11px] sm:text-xs shrink-0">
                                {row.t}
                              </strong>
                              <span className="text-slate-300 sm:text-right text-[10px] sm:text-[11px] leading-snug">
                                {row.d}
                              </span>
                            </div>
                          ))}
                        </div>
                        <a
                          href="#contact"
                          className="block w-full py-2.5 rounded-xl bg-gradient-to-r from-[#ea7c00] to-amber-500 hover:from-[#d46f00] hover:to-[#ea7c00] text-white text-center text-xs font-bold transition-all shadow-md"
                        >
                          Konsultasikan Kebutuhan Sistem &amp; Database Anda →
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Hero Glass Bento KPI Bar */}
          <div className="relative z-20 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 w-full pt-4 sm:pt-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/[0.05] backdrop-blur-xl border border-white/10 shadow-2xl">
              {[
                {
                  val: `${data.company.yearsExperience}+ Thn`,
                  label: 'Pengalaman Web Pro',
                  sub: 'Full-Stack Frontend & Backend'
                },
                {
                  val: data.company.projectsCount || '28+ Proyek',
                  label: 'Portofolio Website',
                  sub: 'Company Profile, Toko & Sistem'
                },
                {
                  val: `${data.skills?.length || 12}+ Skill`,
                  label: 'Teknik Informatika',
                  sub: 'Frontend, Backend & SQL'
                },
                {
                  val: '100% Aman',
                  label: 'Database & SSL Cloud',
                  sub: 'Enkripsi, RBAC & CMS Mandiri'
                }
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#ea7c00]/40 transition-colors"
                >
                  <div className="text-xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-amber-300 font-display">
                    {stat.val}
                  </div>
                  <div className="text-[11px] sm:text-sm font-bold text-amber-400 mt-0.5 sm:mt-1 leading-snug">
                    {stat.label}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 hidden sm:block">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 2. ABOUT SECTION (PROFIL TEKNIK INFORMATIKA BENTO) ==================== */}
        <section id="about" className="py-20 sm:py-28 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between pb-14 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ea7c00]/10 text-[#ea7c00] text-xs font-extrabold uppercase tracking-wider mb-3">
                  <Award className="w-4 h-4" />
                  <span>
                    {data.company.aboutSectionBadge ||
                      'Personal Company Profile • Teknik Informatika'}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight font-display">
                  {data.company.aboutSectionTitle ||
                    'Rekayasa Perangkat Lunak & Solusi Web Era Baru'}
                </h2>
              </div>
              <p className="text-slate-600 text-sm sm:text-base max-w-md">
                {data.company.aboutSectionSubtitle ||
                  'Menggabungkan fondasi ilmu komputer, algoritma, dan perancangan basis data dengan estetika UI/UX kelas profesional.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Portrait + Floating Engineering Cards */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#f8fafc] group">
                  <a
                    href={data.company.aboutImage || `${STRIVE_IMG}/about/about-portrait-2.webp`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Buka Foto Profil IT di Tab Baru (_blank)"
                    className="block w-full h-[460px]"
                  >
                    <img
                      src={data.company.aboutImage || `${STRIVE_IMG}/about/about-portrait-2.webp`}
                      alt="Profil Teknik Informatika"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </a>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b1c]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6 text-white flex items-end justify-between gap-3">
                    <div>
                      <span className="px-3 py-1 rounded-full bg-[#ea7c00] text-white text-xs font-bold inline-block">
                        {data.company.major}
                      </span>
                      <div className="flex items-center gap-2.5 mt-2.5">
                        <a
                          href={data.company.avatarImage || `${STRIVE_IMG}/person/person-m-8.webp`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Lihat Foto Avatar Developer (_blank)"
                          className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#ea7c00] shrink-0 block"
                        >
                          <img
                            src={data.company.avatarImage || `${STRIVE_IMG}/person/person-m-8.webp`}
                            alt={data.company.fullName}
                            className="w-full h-full object-cover"
                          />
                        </a>
                        <div>
                          <h3 className="text-2xl font-extrabold leading-tight">
                            {data.company.fullName}
                          </h3>
                          <p className="text-xs text-slate-300">
                            Full-Stack Web Developer &amp; Information Systems Architect
                          </p>
                        </div>
                      </div>
                    </div>
                    <a
                      href={data.company.aboutImage || `${STRIVE_IMG}/about/about-portrait-2.webp`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Lihat Gambar Penuh (_blank)"
                      className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#ea7c00] text-white flex items-center justify-center shrink-0 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Floating Badge Top-Right */}
                <div className="absolute -top-5 -right-3 sm:right-4 bg-[#0d0b1c] text-white px-5 py-4 rounded-2xl shadow-2xl border border-white/10">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#ea7c00] leading-none">
                    {data.company.projectsCount}
                  </div>
                  <div className="text-xs font-semibold text-slate-300 mt-1">
                    Proyek Web &amp; Sistem
                  </div>
                </div>
              </div>

              {/* Right Content + Interactive Tabs (Synced from db.aboutTabs) */}
              <div className="lg:col-span-7 space-y-6">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] leading-tight font-display">
                  {data.company.aboutHeading}
                </h3>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {data.company.aboutLead}
                </p>

                {/* Interactive Profile Tabs */}
                {(() => {
                  const tabs =
                    data.aboutTabs && data.aboutTabs.length > 0
                      ? data.aboutTabs
                      : [
                          {
                            id: 'abt-1',
                            tabLabel: 'Jasa Website Full-Stack',
                            title:
                              'Layanan Pembuatan Website Profesional (Frontend UI/UX + Backend CMS)',
                            description:
                              'Membangun website dari nol hingga siap online: mulai dari Company Profile Perusahaan, Website Toko Online (E-Commerce), Landing Page Bisnis/UMKM, hingga Portal Akademik & Sistem Informasi Custom.',
                            badge: 'Terima Beres: Desain Modern, Panel Admin CMS & Gratis Deploy'
                          },
                          {
                            id: 'abt-2',
                            tabLabel: 'Backend & REST API',
                            title: 'Rekayasa Sistem Backend, Autentikasi RBAC & Integrasi API',
                            description:
                              'Menguasai pengembangan mesin belakang website menggunakan Next.js App Router, Node.js, PHP/Laravel, RESTful API, serta manajemen hak akses multi-role (Admin & User) yang cepat dan aman.',
                            badge: '100% Responsif di Smartphone, Tablet/iPad, & Desktop'
                          },
                          {
                            id: 'abt-3',
                            tabLabel: 'Database & Admin CMS',
                            title: 'Integrasi Penuh dengan Database SQL Cloud & Dashboard Admin CMS',
                            description:
                              'Setiap website dilengkapi panel kendali AppDashboard (/admin) dengan 5 tabel utama RBAC serta CMS dinamis untuk menambah/mengedit layanan, portofolio, harga, dan pesanan klien secara real-time.',
                            badge: 'Clean Architecture, RESTful API, & Keamanan Data Terjamin'
                          }
                        ];
                  const safeIdx = aboutTabIdx < tabs.length ? aboutTabIdx : 0;
                  const activeTabItem = tabs[safeIdx];

                  return (
                    <>
                      <div className="flex flex-wrap gap-2 pt-1 border-b border-slate-200 pb-3">
                        {tabs.map((t, idx) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setAboutTabIdx(idx)}
                            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                              safeIdx === idx
                                ? 'bg-[#0d0b1c] text-white shadow-md'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {idx + 1}. {t.tabLabel}
                          </button>
                        ))}
                      </div>

                      {activeTabItem && (
                        <div className="p-6 rounded-2xl bg-[#f8fafc] border border-slate-200/80 space-y-3">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#ea7c00]/15 text-[#ea7c00] flex items-center justify-center shrink-0">
                              {safeIdx % 3 === 0 ? (
                                <Globe className="w-6 h-6" />
                              ) : safeIdx % 3 === 1 ? (
                                <Cpu className="w-6 h-6" />
                              ) : (
                                <Database className="w-6 h-6" />
                              )}
                            </div>
                            <div className="space-y-2">
                              <h4 className="text-lg font-extrabold text-[#0f172a]">
                                {activeTabItem.title}
                              </h4>
                              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                {activeTabItem.description}
                              </p>
                              {activeTabItem.badge && (
                                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ea7c00] bg-orange-50 px-3 py-1 rounded-lg">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>{activeTabItem.badge}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  );
                })()}

                {/* Action Row */}
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#simpus-live"
                    className="inline-flex items-center gap-2 bg-[#ea7c00] hover:bg-[#d46f00] text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-[#ea7c00]/25"
                  >
                    <Layers className="w-4 h-4" />
                    <span>Lihat Katalog Paket Website</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Poin Keunggulan Rekayasa Perangkat Lunak (Synced from db.features) */}
            {data.features && data.features.length > 0 && (
              <div className="mt-16 pt-12 border-t border-slate-200/80">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.features.map((feat) => (
                    <div
                      key={feat.id}
                      className="p-6 rounded-2xl bg-[#fcfbf9] hover:bg-white border border-slate-200/80 hover:border-[#ea7c00]/50 shadow-sm hover:shadow-lg transition-all flex items-start gap-4"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#ea7c00]/15 text-[#ea7c00] flex items-center justify-center shrink-0">
                        {renderServiceIcon(feat.icon)}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-[#0f172a] text-base">{feat.title}</h4>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ==================== 2B. SKILLS SECTION (PRO DARK TECH MATRIX) ==================== */}
        <section
          id="skills"
          className="py-20 sm:py-28 bg-[#0b0918] text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,124,0,0.12),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.14),transparent_45%)]" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-7 pb-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ea7c00]/20 border border-[#ea7c00]/40 text-amber-300 text-xs font-extrabold uppercase tracking-wider mb-3">
                    <Terminal className="w-4 h-4" />
                    <span>Technical Skills • Spesialis Jasa Pembuatan Website</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
                    Keahlian Pemrograman Frontend, Backend &amp; Database
                  </h2>
                  <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
                    Seluruh daftar keahlian teknologi di bawah ini tersimpan di database dan dapat ditambah atau
                    diperbarui secara langsung melalui menu{' '}
                    <strong className="text-white">Skills Frontend &amp; Backend</strong> di AppDashboard.
                  </p>
                </div>

                <div className="inline-flex items-center gap-2.5 self-start lg:self-auto px-4 py-2.5 rounded-2xl bg-white/[0.06] border border-white/10 text-xs font-bold text-slate-200 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{(data.skills || []).length} Keahlian Terverifikasi</span>
                </div>
              </div>

              {/* Filter Kategori Skill dengan Badge Jumlah */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {skillCategories.map((cat) => {
                  const active = skillFilter === cat;
                  const count =
                    cat === 'Semua'
                      ? (data.skills || []).length
                      : (data.skills || []).filter((s) => s.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleSkillFilterChange(cat)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 ${
                        active
                          ? 'bg-gradient-to-r from-[#ea7c00] to-amber-500 text-white shadow-lg shadow-[#ea7c00]/30'
                          : 'bg-white/[0.06] text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white hover:border-[#ea7c00]/40'
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold tabular-nums ${
                          active ? 'bg-black/25 text-white' : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div ref={skillsGridTopRef} className="scroll-mt-28" />

            {/* Skills Progress Grid with Smooth Directional Enter/Exit */}
            {paginatedSkills.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.03] p-12 text-center space-y-3">
                <Terminal className="w-8 h-8 text-amber-400 mx-auto opacity-80" />
                <p className="text-base font-extrabold text-white">
                  Belum ada skill di kategori &ldquo;{skillFilter}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => handleSkillFilterChange('Semua')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ea7c00] hover:bg-amber-500 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Tampilkan Semua Skill</span>
                </button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ${getGridAnimClass(
                  skillAnim
                )}`}
              >
                {paginatedSkills.map((sk, idx) => (
                  <div
                    key={`${skillRenderKey}-${sk.id}`}
                    style={{
                      animationDelay:
                        skillAnim.startsWith('enter-') ? `${idx * 55}ms` : undefined
                    }}
                    className={`bg-[#131026]/90 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-[#ea7c00]/60 shadow-xl transition-all duration-300 group hover:-translate-y-1 flex flex-col justify-between ${getCardAnimClass(
                      skillAnim
                    )}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div>
                          <span className="inline-block text-[10.5px] font-extrabold uppercase tracking-wider text-amber-400 bg-[#ea7c00]/15 border border-[#ea7c00]/20 px-2.5 py-0.5 rounded-md">
                            {sk.category}
                          </span>
                          <h4 className="font-extrabold text-base sm:text-lg text-white mt-2.5 group-hover:text-amber-300 transition-colors">
                            {sk.name}
                          </h4>
                          {sk.description && sk.description.trim() && (
                            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                              {sk.description}
                            </p>
                          )}
                        </div>
                        <span className="px-3 py-1 rounded-xl text-xs font-extrabold tabular-nums bg-white/10 text-amber-300 border border-white/10 shrink-0">
                          {sk.level}%
                        </span>
                      </div>

                      {/* Progress Track */}
                      <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          key={`bar-${skillRenderKey}-${sk.id}`}
                          className="h-full bg-gradient-to-r from-[#ea7c00] via-amber-400 to-[#8b5cf6] rounded-full skill-bar-animate"
                          style={{
                            width: `${sk.level}%`,
                            animationDelay: `${idx * 65 + 100}ms`
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10 text-xs text-slate-400">
                      <span>Tingkat Penguasaan:</span>
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {sk.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Automatic Pro Pagination Bar (Skills) */}
            {filteredSkills.length > 0 && (
              <div className="mt-8">
                <ProPagination
                  currentPage={safeSkillPage}
                  totalItems={filteredSkills.length}
                  itemsPerPage={skillPerPage}
                  onPageChange={handleSkillPageChange}
                  onItemsPerPageChange={handleSkillPerPageChange}
                  perPageOptions={[6, 9, 0]}
                  itemLabel="keahlian"
                  variant="dark"
                />
              </div>
            )}
          </div>
        </section>

        {/* ==================== 2C. SPECIAL INTERACTIVE SECTION: LIVE KATALOG PAKET WEBSITE & ESTIMATOR PROYEK ==================== */}
        <section
          id="simpus-live"
          className="py-20 sm:py-28 bg-gradient-to-b from-[#f8fafc] via-white to-[#f8fafc]/60 border-b border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ea7c00]/12 border border-[#ea7c00]/25 text-[#ea7c00] text-xs font-extrabold uppercase tracking-wider mb-3">
                  <Sparkles className="w-4 h-4" />
                  <span>Interactive Showcase • Layanan Jasa Pembuatan Website (Frontend &amp; Backend)</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight font-display">
                  Simulasi Live: Katalog Paket Website &amp; Kalkulator Estimasi Proyek
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2.5 max-w-2xl leading-relaxed">
                  Pilih langsung paket &amp; template website siap pakai (Company Profile, Toko Online /
                  E-Commerce, Landing Page, hingga Custom Web App), simulasi booking pengerjaan, serta
                  hitung estimasi biaya modul tambahan secara real-time.
                </p>
              </div>

              <div className="flex items-center gap-3 self-start lg:self-auto">
                <div className="px-4 py-2.5 rounded-2xl bg-[#0d0b1c] text-white text-xs font-bold flex items-center gap-2.5 shadow-lg shadow-slate-900/15 border border-white/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span>
                    Katalog Aktif • <strong className="text-amber-400 tabular-nums">{simpusBooks.length}</strong> Paket
                  </span>
                </div>
              </div>
            </div>

            {simpusToast && (
              <div
                className={`mb-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-bold flex items-center justify-between shadow-xl shadow-emerald-600/20 ${
                  simpusToastExiting ? 'animate-toast-banner-out' : 'animate-toast-banner-in'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>{simpusToast}</span>
                </div>
                <button
                  type="button"
                  onClick={dismissSimpusToast}
                  aria-label="Tutup notifikasi"
                  className="w-7 h-7 rounded-full hover:bg-white/20 flex items-center justify-center text-white/90 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 8 Cols: Interactive Web Package Catalog & Booking Grid */}
              <div
                ref={simpusCatalogTopRef}
                onMouseEnter={() => setSimpusHovered(true)}
                onMouseLeave={() => setSimpusHovered(false)}
                className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 shadow-[0_20px_60px_-24px_rgba(15,23,42,0.16)] overflow-hidden scroll-mt-24"
              >
                {/* Header Panel */}
                <div className="p-5 sm:p-6 bg-gradient-to-r from-[#0d0b1c] via-[#131029] to-[#0d0b1c] text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#ea7c00] to-amber-500 flex items-center justify-center text-white shadow-lg shadow-[#ea7c00]/30 shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-base sm:text-lg leading-snug">
                        Katalog Paket &amp; Template Website Siap Pakai
                      </h3>
                      <p className="text-xs text-slate-300/90 mt-0.5">
                        Frontend + Backend • Cari jenis web, stack, atau kode lalu klik Pilih Paket Web
                      </p>
                    </div>
                  </div>

                  {/* Search Input with Clear Button */}
                  <div className="relative w-full md:w-64 shrink-0">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Cari paket website / stack..."
                      value={simpusSearch}
                      onChange={(e) => handleSimpusSearchChange(e.target.value)}
                      className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs font-medium text-white placeholder-slate-400 focus:outline-none focus:border-[#ea7c00] focus:bg-white/15 transition-all"
                    />
                    {simpusSearch && (
                      <button
                        type="button"
                        onClick={() => handleSimpusSearchChange('')}
                        aria-label="Hapus pencarian"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white/15 hover:bg-[#ea7c00] text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Sleek Single-Row Scrollable Category Filter Bar with Count Badges */}
                <div className="px-5 sm:px-6 py-3.5 bg-slate-50/90 border-b border-slate-200/80 flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {simpusCategories.map((c) => {
                    const active = simpusCat === c;
                    const count =
                      c === 'Semua'
                        ? simpusBooks.length
                        : simpusBooks.filter((b) => b.category === c).length;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => handleSimpusCatChange(c)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 ${
                          active
                            ? 'bg-gradient-to-r from-[#ea7c00] to-amber-500 text-white shadow-md shadow-[#ea7c00]/25'
                            : 'bg-white text-slate-600 border border-slate-200 hover:border-[#ea7c00]/60 hover:text-[#ea7c00]'
                        }`}
                      >
                        <span>{c}</span>
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold tabular-nums ${
                            active ? 'bg-black/20 text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Web Package List with Smooth Directional Enter & Exit */}
                <div className="p-5 sm:p-6">
                  {paginatedSimpusBooks.length === 0 ? (
                    <div className="py-14 px-6 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-3 animate-toast-banner-in">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-orange-50 border border-orange-200 text-[#ea7c00] flex items-center justify-center">
                        <Search className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-[#0f172a] text-base">
                          Paket website tidak ditemukan
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                          Tidak ada paket yang cocok dengan filter{' '}
                          <strong className="text-slate-700">{simpusCat}</strong>
                          {simpusSearch.trim() ? (
                            <>
                              {' '}
                              dan kata kunci{' '}
                              <strong className="text-slate-700">&ldquo;{simpusSearch}&rdquo;</strong>
                            </>
                          ) : null}
                          .
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSimpusSearch('');
                          handleSimpusCatChange('Semua');
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0d0b1c] hover:bg-[#ea7c00] text-white text-xs font-bold transition-all cursor-pointer active:scale-95"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Pencarian &amp; Filter</span>
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${getGridAnimClass(
                        simpusAnim
                      )}`}
                    >
                      {paginatedSimpusBooks.map((book, idx) => {
                        const isSelected = borrowedReceipts.some(
                          (r) =>
                            (r.bookId && r.bookId === book.id) ||
                            r.code === book.code ||
                            r.title === book.title
                        );
                        const selectedCount = borrowedReceipts.filter(
                          (r) =>
                            (r.bookId && r.bookId === book.id) ||
                            r.code === book.code ||
                            r.title === book.title
                        ).length;

                        return (
                          <div
                            key={`${simpusRenderKey}-${book.id}`}
                            style={{
                              animationDelay: simpusAnim.startsWith('enter-')
                                ? `${idx * 60}ms`
                                : undefined
                            }}
                            className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between gap-4 group hover:-translate-y-1 ${
                              isSelected
                                ? 'border-[#ea7c00] ring-2 ring-[#ea7c00]/20 bg-gradient-to-b from-orange-50/40 to-white shadow-lg shadow-orange-500/10'
                                : 'border-slate-200/90 hover:border-[#ea7c00]/70 bg-white shadow-sm hover:shadow-xl hover:shadow-slate-900/10'
                            } ${getCardAnimClass(simpusAnim)}`}
                          >
                            <div>
                              {book.image && (
                                <div className="relative h-40 rounded-xl overflow-hidden mb-3.5 bg-slate-100">
                                  <a
                                    href={book.image}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="Lihat Preview Website di Tab Baru (_blank)"
                                    className="block w-full h-full"
                                  >
                                    <img
                                      src={book.image}
                                      alt={book.title}
                                      loading="lazy"
                                      decoding="async"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                    />
                                  </a>
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b1c]/65 via-transparent to-black/15 pointer-events-none" />
                                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                                    <span className="px-2.5 py-1 rounded-full bg-[#0d0b1c]/85 backdrop-blur-md text-amber-300 border border-white/15 text-[10.5px] font-extrabold shadow-sm">
                                      {book.code}
                                    </span>
                                    {isSelected && (
                                      <span className="px-2 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold inline-flex items-center gap-1 shadow-sm">
                                        <Check className="w-2.5 h-2.5" /> Dipilih ({selectedCount})
                                      </span>
                                    )}
                                  </div>
                                  <a
                                    href={book.link || book.image}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="Buka Link / Preview Website (_blank)"
                                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/65 hover:bg-[#ea7c00] backdrop-blur-md text-white flex items-center justify-center transition-all hover:scale-110 shadow-md"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-bold text-white pointer-events-none">
                                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 truncate max-w-[75%]">
                                      {book.category}
                                    </span>
                                    <span className="px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md text-amber-300 inline-flex items-center gap-1 shrink-0">
                                      ★ {book.rating}
                                    </span>
                                  </div>
                                </div>
                              )}

                              <h4 className="font-extrabold text-[#0f172a] text-[15px] leading-snug line-clamp-2 group-hover:text-[#ea7c00] transition-colors">
                                {book.title}
                              </h4>
                              <p className="text-xs text-slate-500 mt-1.5 line-clamp-1">
                                Stack: <strong className="text-slate-700">{book.author}</strong> ({book.year})
                              </p>
                              <div className="mt-2.5 flex items-center gap-2 text-[11.5px] text-slate-600 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
                                <Zap className="w-3.5 h-3.5 text-[#ea7c00] shrink-0" />
                                <span className="truncate font-medium">{book.shelf}</span>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 text-[11.5px] font-extrabold px-2.5 py-1.5 rounded-lg ${
                                  book.stock > 0
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                                    : 'bg-rose-50 text-rose-700 border border-rose-200/70'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    book.stock > 0 ? 'bg-emerald-500' : 'bg-rose-500'
                                  }`}
                                />
                                {book.stock > 0 ? `Slot: ${book.stock}` : 'Penuh'}
                              </span>

                              <div className="flex items-center gap-1.5">
                                {isSelected && (
                                  <button
                                    type="button"
                                    onClick={() => handleToggleSimpusBook(book)}
                                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-500 text-rose-600 hover:text-white border border-rose-200 text-xs font-bold transition-all cursor-pointer active:scale-95"
                                    title="Batal pilih / hapus paket ini dari simulasi order"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                    <span className="hidden sm:inline">Batal</span>
                                  </button>
                                )}

                                <button
                                  type="button"
                                  disabled={book.stock <= 0}
                                  onClick={() => handleBorrowSimpusBook(book)}
                                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-white text-xs font-bold transition-all cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 active:scale-95 shadow-sm ${
                                    isSelected
                                      ? 'bg-gradient-to-r from-[#ea7c00] to-amber-500 hover:brightness-105'
                                      : 'bg-[#0d0b1c] hover:bg-[#ea7c00]'
                                  }`}
                                  title={isSelected ? 'Tambah slot pilihan lagi' : 'Pilih paket web ini'}
                                >
                                  {isSelected ? (
                                    <>
                                      <Plus className="w-3.5 h-3.5" />
                                      <span>Tambah</span>
                                    </>
                                  ) : (
                                    <>
                                      <Rocket className="w-3.5 h-3.5" />
                                      <span>Pilih Paket</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Automatic Pro Pagination Bar (Catalog) */}
                  {filteredSimpusBooks.length > 0 && (
                    <div className="mt-6">
                      <ProPagination
                        currentPage={safeSimpusPage}
                        totalItems={filteredSimpusBooks.length}
                        itemsPerPage={simpusPerPage}
                        onPageChange={(page, dir) => handleSimpusPageChange(page, dir, true)}
                        onItemsPerPageChange={handleSimpusPerPageChange}
                        perPageOptions={[4, 6, 0]}
                        itemLabel="paket"
                        variant="light"
                        compact
                        autoPlay={simpusAutoPlay && simpusSearch.trim().length === 0}
                        isAutoPaused={simpusHovered}
                        autoPlayIntervalMs={6800}
                        autoPlayCycleKey={simpusAutoCycleKey}
                        onToggleAutoPlay={() => {
                          setSimpusAutoPlay((prev) => !prev);
                          setSimpusAutoCycleKey((c) => c + 1);
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Right 4 Cols: Sticky Live Booking Log & Custom Module Cost Estimator */}
              <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
                {/* Kalkulator Estimasi Modul Tambahan */}
                <div className="bg-gradient-to-br from-[#0d0b1c] via-[#131029] to-[#0d0b1c] text-white rounded-3xl p-6 border border-white/10 shadow-[0_20px_50px_-20px_rgba(13,11,28,0.65)] space-y-5 relative overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#ea7c00]/15 blur-2xl pointer-events-none" />
                  <div className="relative flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                      <Cpu className="w-3.5 h-3.5" />
                      Kalkulator Proyek
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-purple-500/20 text-purple-200 border border-purple-400/25 tabular-nums">
                      Rp {(data.company.simpusFinePerDay || 500000).toLocaleString('id-ID')} / Modul
                    </span>
                  </div>
                  <div className="relative">
                    <h4 className="text-lg font-extrabold leading-snug">
                      Simulasi Kalkulator Modul &amp; Fitur Tambahan
                    </h4>
                    <p className="text-xs text-slate-300/90 leading-relaxed mt-1.5">
                      Geser jumlah modul custom (Payment Gateway, Export PDF/Excel, Multi-Role RBAC,
                      atau Integrasi API) untuk melihat estimasi biaya:
                    </p>
                  </div>

                  <div className="relative space-y-3 pt-1">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-400">Modul Tambahan:</span>
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setLateDaysSim((v) => Math.max(0, v - 1))}
                          disabled={lateDaysSim <= 0}
                          aria-label="Kurangi modul"
                          className="w-7 h-7 rounded-lg bg-white/10 hover:bg-[#ea7c00] disabled:opacity-35 text-white flex items-center justify-center transition-colors cursor-pointer active:scale-90"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-amber-400 font-extrabold tabular-nums min-w-[68px] text-center">
                          {lateDaysSim} Modul
                        </span>
                        <button
                          type="button"
                          onClick={() => setLateDaysSim((v) => Math.min(10, v + 1))}
                          disabled={lateDaysSim >= 10}
                          aria-label="Tambah modul"
                          className="w-7 h-7 rounded-lg bg-white/10 hover:bg-[#ea7c00] disabled:opacity-35 text-white flex items-center justify-center transition-colors cursor-pointer active:scale-90"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      value={lateDaysSim}
                      onChange={(e) => setLateDaysSim(Number(e.target.value))}
                      className="pro-range-slider"
                      style={{
                        background: `linear-gradient(to right, #ea7c00 0%, #f59e0b ${
                          lateDaysSim * 10
                        }%, rgba(255,255,255,0.16) ${lateDaysSim * 10}%, rgba(255,255,255,0.16) 100%)`
                      }}
                    />
                    <div className="flex justify-between text-[10px] font-semibold text-slate-500 tabular-nums">
                      <span>0</span>
                      <span>5</span>
                      <span>10 Modul</span>
                    </div>
                  </div>

                  <div className="relative p-4 rounded-2xl bg-white/[0.07] border border-white/12 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-300 font-medium">Estimasi Biaya Modul:</span>
                    <span
                      key={lateDaysSim}
                      className="text-xl font-black text-amber-400 tabular-nums animate-price-pop"
                    >
                      Rp{' '}
                      {(
                        lateDaysSim * (data.company.simpusFinePerDay || 500000)
                      ).toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                {/* Log Simulasi Booking & Order Website */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-[0_16px_44px_-22px_rgba(15,23,42,0.16)] space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-extrabold text-[#0f172a] text-base leading-snug">
                        Log Simulasi Booking &amp; Order
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Klik <strong className="text-rose-500 font-bold">✕</strong> jika ingin membatalkan pilihan
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span className="text-xs font-extrabold text-[#ea7c00] px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 tabular-nums">
                        {borrowedReceipts.length} Order
                      </span>
                      {borrowedReceipts.length > 0 && (
                        <button
                          type="button"
                          onClick={handleClearAllReceipts}
                          className="text-[11px] font-bold text-slate-400 hover:text-rose-600 hover:underline cursor-pointer transition-colors"
                          title="Hapus / batalkan semua pilihan paket"
                        >
                          Hapus Semua ✕
                        </button>
                      )}
                    </div>
                  </div>

                  {borrowedReceipts.length === 0 ? (
                    <div className="p-6 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-2 animate-receipt-in">
                      <p className="text-xs font-extrabold text-slate-700">Belum ada paket yang dipilih</p>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Klik tombol <strong className="text-[#ea7c00]">&ldquo;Pilih Paket&rdquo;</strong> di
                        katalog sebelah kiri untuk menambahkan simulasi order.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                      {borrowedReceipts.map((rc) => {
                        const isRemoving = removingReceiptIds.includes(rc.id);
                        return (
                          <div
                            key={rc.id}
                            className={`p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 text-xs space-y-1.5 transition-all hover:border-slate-300 hover:bg-white shadow-xs relative group ${
                              isRemoving ? 'animate-receipt-out' : 'animate-receipt-in'
                            }`}
                          >
                            <div className="flex items-center justify-between font-bold text-[#0f172a]">
                              <span className="text-[#ea7c00] font-mono font-bold tracking-wide">
                                {rc.id}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-[10px] font-extrabold">
                                  DIPILIH
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveReceipt(rc.id)}
                                  className="w-5 h-5 rounded-full bg-rose-100 hover:bg-rose-500 text-rose-600 hover:text-white flex items-center justify-center transition-all cursor-pointer active:scale-90"
                                  title="Batal pilih / hapus paket ini"
                                  aria-label="Engga jadi pilih"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            </div>

                            <div className="font-bold text-slate-800 line-clamp-1 pr-2">
                              {rc.title}
                            </div>

                            <div className="text-slate-500 flex items-center justify-between gap-2 pt-0.5 text-[11px]">
                              <span className="truncate">{rc.borrower}</span>
                              <span className="font-semibold text-slate-700 shrink-0">{rc.dueDate}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 3. SERVICES SECTION ==================== */}
        <section id="services" className="py-20 sm:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ea7c00]/10 text-[#ea7c00] text-xs font-extrabold uppercase tracking-wider mb-3">
                <Layers className="w-4 h-4" />
                <span>{data.company.servicesSubtitle}</span>
              </div>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight font-display max-w-2xl">
                  {data.company.servicesHeading}
                </h2>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[#0d0b1c] hover:bg-[#ea7c00] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all shrink-0 self-start lg:self-auto"
                >
                  <span>Diskusikan Kebutuhan Sistem Anda</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Services Slider Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {visibleServices().map((srv) => (
                <div
                  key={srv.id}
                  className="bg-[#fcfbf9] hover:bg-white border border-slate-200/90 rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:border-[#ea7c00]/50 transition-all duration-300 relative group flex flex-col justify-between hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#ea7c00]/15 group-hover:bg-[#ea7c00] text-[#ea7c00] group-hover:text-white flex items-center justify-center transition-all shadow-sm">
                        {renderServiceIcon(srv.icon)}
                      </div>
                      <span className="text-3xl font-black text-slate-200 group-hover:text-[#ea7c00]/30 transition-colors font-display">
                        {srv.number}
                      </span>
                    </div>
                    <h4 className="text-xl font-extrabold text-[#0f172a] group-hover:text-[#ea7c00] transition-colors">
                      {srv.title}
                    </h4>
                    <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200/70 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">
                      Full-Stack &amp; Database Ready
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#ea7c00] group-hover:translate-x-1 transition-transform"
                    >
                      <span>Konsultasi</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider Navigation Arrows */}
            <div className="flex items-center justify-center gap-3 mt-10">
              <button
                type="button"
                onClick={prevServiceSlide}
                className="w-11 h-11 rounded-full border border-slate-300 hover:bg-[#ea7c00] hover:border-[#ea7c00] hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextServiceSlide}
                className="w-11 h-11 rounded-full border border-slate-300 hover:bg-[#ea7c00] hover:border-[#ea7c00] hover:text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* ==================== 4. CALL TO ACTION SECTION (DARK PRO) ==================== */}
        <section
          id="call-to-action"
          className="py-20 sm:py-24 bg-[#0d0b1c] text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,124,0,0.16),transparent_65%)]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-12 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 bg-[#ea7c00]/20 text-amber-300 border border-[#ea7c00]/30 px-4 py-1.5 rounded-full text-xs font-bold">
                  <Rocket className="w-4 h-4" />
                  <span>{data.company.ctaBadge}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight font-display">
                  {data.company.ctaHeading}
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  {data.company.ctaDescription}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-2.5">
                  {[
                    'Website Company Profile, Toko Online (E-Commerce) & Landing Page',
                    'Dashboard Admin CMS + Database SQL Cloud & Manajemen Role (RBAC)',
                    'Desain UI/UX Pro Responsif di HP, Tablet & Desktop + Gratis Deploy'
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="w-5 h-5 text-[#ea7c00] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href="#portfolio"
                    className="bg-gradient-to-r from-[#ea7c00] to-amber-500 hover:from-[#d46f00] hover:to-[#ea7c00] text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-[#ea7c00]/30"
                  >
                    Lihat Karya Portofolio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 5. PORTFOLIO SECTION (JASA PEMBUATAN WEBSITE & SISTEM BACKEND) ==================== */}
        <section id="portfolio" className="py-20 sm:py-28 bg-gradient-to-b from-[#f8fafc] to-white border-b border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-7 pb-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ea7c00]/12 border border-[#ea7c00]/25 text-[#ea7c00] text-xs font-extrabold uppercase tracking-wider mb-3">
                    <Code2 className="w-4 h-4" />
                    <span>Showcase Karya • Jasa Pembuatan Website</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight font-display">
                    Portofolio Website Bisnis, E-Commerce &amp; Sistem Backend
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base mt-2.5 max-w-2xl leading-relaxed">
                    Klik pada kartu proyek untuk melihat rincian arsitektur website, fitur unggulan
                    Frontend &amp; Backend, serta skema database yang digunakan.
                  </p>
                </div>

                <div className="inline-flex items-center gap-2.5 self-start lg:self-auto px-4 py-2.5 rounded-2xl bg-[#0d0b1c] text-white text-xs font-bold shadow-lg shadow-slate-900/15 border border-white/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span>
                    Total <strong className="text-amber-400 tabular-nums">{data.portfolio.length}</strong> Proyek Live
                  </span>
                </div>
              </div>

              {/* Clean Single-Row Scrollable Filter Pills with Count Badges */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {portfolioCategories.map((cat) => {
                  const active = portfolioFilter === cat;
                  const count = data.portfolio.filter((item) =>
                    matchPortfolioCategory(item.category, cat)
                  ).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handlePortfolioFilterChange(cat)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 ${
                        active
                          ? 'bg-gradient-to-r from-[#0d0b1c] to-[#1e1b36] text-white shadow-lg shadow-slate-900/20'
                          : 'bg-white text-slate-600 border border-slate-200 hover:border-[#ea7c00]/70 hover:text-[#ea7c00] hover:bg-orange-50/40'
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold tabular-nums ${
                          active ? 'bg-[#ea7c00] text-white' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              ref={portfolioGridTopRef}
              onMouseEnter={() => setPortfolioHovered(true)}
              onMouseLeave={() => setPortfolioHovered(false)}
              className="scroll-mt-28"
            >
              {/* Portfolio Grid with Smooth Directional Staggered Entrance & Exit */}
              {paginatedPortfolio.length === 0 ? (
                <div className="rounded-3xl bg-white border border-dashed border-slate-300 p-14 text-center space-y-3 shadow-sm">
                  <Code2 className="w-9 h-9 text-[#ea7c00] mx-auto opacity-80" />
                  <h4 className="font-extrabold text-[#0f172a] text-base">
                    Belum ada proyek di kategori &ldquo;{portfolioFilter}&rdquo;
                  </h4>
                  <button
                    type="button"
                    onClick={() => handlePortfolioFilterChange('All')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0d0b1c] hover:bg-[#ea7c00] text-white text-xs font-bold transition-all cursor-pointer active:scale-95"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Tampilkan Semua Proyek</span>
                  </button>
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 ${getGridAnimClass(
                    portfolioAnim
                  )}`}
                >
                  {paginatedPortfolio.map((item, idx) => {
                    const targetUrl = item.link || item.image || '/#portfolio';
                    return (
                      <div
                        key={`${portfolioRenderKey}-${item.id}`}
                        style={{
                          animationDelay: portfolioAnim.startsWith('enter-')
                            ? `${idx * 65}ms`
                            : undefined
                        }}
                        onClick={() => {
                          setLightboxClosing(false);
                          setLightboxItem(item);
                        }}
                        className={`cursor-pointer bg-white rounded-3xl overflow-hidden shadow-[0_12px_36px_-18px_rgba(15,23,42,0.18)] hover:shadow-[0_24px_56px_-18px_rgba(234,124,0,0.22)] border border-slate-200/90 hover:border-[#ea7c00] group transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 ${getCardAnimClass(
                          portfolioAnim
                        )}`}
                      >
                        <div>
                          <div className="relative h-56 overflow-hidden bg-slate-100">
                            <a
                              href={item.image}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              title="Buka gambar penuh di tab baru (_blank)"
                              className="block w-full h-full"
                            >
                              <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                              />
                            </a>
                            {/* Stronger bottom scrim for sharp text contrast on bright screenshots */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b1c]/95 via-[#0d0b1c]/30 to-black/15 pointer-events-none" />
                            <span className="absolute top-4 left-4 bg-[#0d0b1c]/90 backdrop-blur-md text-amber-300 border border-white/15 text-[11px] font-extrabold px-3 py-1.5 rounded-full shadow-md">
                              {item.category}
                            </span>
                            <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3 text-white">
                              <span className="text-[11.5px] font-bold text-amber-300 line-clamp-2 drop-shadow-sm">
                                {item.subtitle}
                              </span>
                              <a
                                href={targetUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                title="Buka Link Proyek di Tab Baru (_blank)"
                                className="w-9 h-9 rounded-full bg-[#ea7c00] hover:bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-black/30 group-hover:scale-110 transition-transform shrink-0"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            </div>
                          </div>

                          <div className="p-6">
                            <a
                              href={targetUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-start gap-1.5 text-lg font-extrabold text-[#0f172a] hover:text-[#ea7c00] transition-colors leading-snug line-clamp-2"
                            >
                              <span>{item.title}</span>
                              <ExternalLink className="w-4 h-4 shrink-0 mt-1 text-[#ea7c00]" />
                            </a>
                            {item.description && (
                              <p className="text-xs sm:text-sm text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="px-6 pb-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex flex-wrap gap-1.5">
                            {item.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-orange-50 group-hover:text-[#ea7c00] transition-colors"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <a
                            href={targetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#ea7c00] hover:underline shrink-0"
                          >
                            <span>Buka Link</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Automatic Pro Pagination Bar (Portfolio) */}
              {filteredPortfolio.length > 0 && (
                <div className="mt-9">
                  <ProPagination
                    currentPage={safePortfolioPage}
                    totalItems={filteredPortfolio.length}
                    itemsPerPage={portfolioPerPage}
                    onPageChange={(page, dir) => handlePortfolioPageChange(page, dir, true)}
                    onItemsPerPageChange={handlePortfolioPerPageChange}
                    perPageOptions={[3, 6, 0]}
                    itemLabel="proyek"
                    variant="light"
                    autoPlay={portfolioAutoPlay && !lightboxItem}
                    isAutoPaused={portfolioHovered}
                    autoPlayIntervalMs={7000}
                    autoPlayCycleKey={portfolioAutoCycleKey}
                    onToggleAutoPlay={() => {
                      setPortfolioAutoPlay((prev) => !prev);
                      setPortfolioAutoCycleKey((c) => c + 1);
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ==================== 6. PRICING SECTION ==================== */}
        <section id="pricing" className="py-20 sm:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto pb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ea7c00]/10 text-[#ea7c00] text-xs font-extrabold uppercase tracking-wider mb-3">
                <Sparkles className="w-4 h-4" />
                <span>Investasi Jasa Pembuatan Website</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight font-display">
                Paket Harga Jasa Pembuatan Website (Frontend &amp; Backend)
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                Pilihan paket transparan mulai dari Landing Page &amp; Company Profile, Website Full-Stack +
                Admin CMS, hingga Toko Online (E-Commerce) &amp; Sistem Informasi Custom.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {data.pricing.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all ${
                    plan.featured
                      ? 'bg-[#0d0b1c] text-white border-2 border-[#ea7c00] shadow-2xl md:-translate-y-3'
                      : 'bg-[#fcfbf9] text-[#0f172a] border border-slate-200 shadow-lg'
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-[#ea7c00] to-amber-500 text-white text-xs font-extrabold uppercase px-4 py-1 rounded-full shadow-md">
                      {plan.badge}
                    </div>
                  )}

                  <div>
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${
                        plan.featured
                          ? 'bg-[#ea7c00] text-white'
                          : 'bg-[#ea7c00]/15 text-[#ea7c00]'
                      }`}
                    >
                      {plan.icon === 'stars' ? (
                        <Sparkles className="w-7 h-7" />
                      ) : (
                        <Star className="w-7 h-7 fill-current" />
                      )}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold font-display">
                      {plan.name}
                    </h3>
                    <div className="mt-4 flex items-baseline">
                      <span className="text-base font-extrabold text-[#ea7c00] mr-1">Rp</span>
                      <span className="text-4xl font-black tracking-tight">{plan.price}</span>
                      <span
                        className={`text-xs ml-1.5 ${
                          plan.featured ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>

                    <p
                      className={`text-sm mt-4 leading-relaxed ${
                        plan.featured ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {plan.description}
                    </p>

                    {plan.suitableFor && (
                      <div
                        className={`mt-4 p-3.5 rounded-2xl text-xs transition-all ${
                          plan.featured
                            ? 'bg-blue-500/15 border border-blue-400/30 text-blue-100 shadow-sm'
                            : 'bg-blue-50 border border-blue-200 text-blue-950 shadow-sm'
                        }`}
                      >
                        <span className="font-extrabold flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wider text-blue-500 dark:text-blue-400">
                          <span>🎯 Cocok untuk:</span>
                        </span>
                        <p className={`text-xs leading-relaxed font-medium ${plan.featured ? 'text-blue-100/95' : 'text-slate-700'}`}>
                          {plan.suitableFor}
                        </p>
                      </div>
                    )}

                    {plan.note && (
                      <div
                        className={`mt-3 p-3.5 rounded-2xl text-xs transition-all ${
                          plan.featured
                            ? 'bg-amber-500/15 border border-amber-400/25 text-amber-200 shadow-sm'
                            : 'bg-amber-50 border border-amber-200 text-amber-950 shadow-sm'
                        }`}
                      >
                        <span className="font-extrabold flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wider text-[#ea7c00]">
                          <span>📝 Catatan:</span>
                        </span>
                        <p className={`text-[11.5px] leading-relaxed italic ${plan.featured ? 'text-amber-100/85' : 'text-slate-600'}`}>
                          {plan.note}
                        </p>
                      </div>
                    )}

                    <ul
                      className={`space-y-3 mt-6 pt-6 border-t text-sm ${
                        plan.featured ? 'border-white/10' : 'border-slate-200'
                      }`}
                    >
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#ea7c00] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPlan(plan);
                      setOrderSuccess(null);
                    }}
                    className={`w-full mt-8 py-4 rounded-2xl font-extrabold text-sm transition-all cursor-pointer ${
                      plan.featured
                        ? 'bg-gradient-to-r from-[#ea7c00] to-amber-500 hover:from-[#d46f00] hover:to-[#ea7c00] text-white shadow-lg shadow-[#ea7c00]/30'
                        : 'bg-[#0d0b1c] hover:bg-[#ea7c00] text-white'
                    }`}
                  >
                    Pesan Paket Ini Sekarang
                  </button>
                </div>
              ))}
            </div>

            {/* Bento Box: Kebijakan Revisi & Biaya Tambahan Menu (Scope Add-On) */}
            <div className="mt-14 pt-12 border-t border-slate-200">
              <div className="bg-gradient-to-br from-[#0d0b1c] via-[#15122b] to-[#0d0b1c] rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden border border-white/10 shadow-2xl">
                {/* Decorative background glows */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-[#ea7c00]/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
                    <div className="max-w-2xl">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ea7c00]/20 text-[#ea7c00] text-xs font-extrabold uppercase tracking-wider mb-3">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Transparansi Biaya &amp; Standar Mutu SyauqiDev</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white tracking-tight">
                        Kebijakan Revisi &amp; Biaya Penambahan Menu / Halaman
                      </h3>
                      <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
                        Kami menjamin kepuasan hasil dengan jatah revisi gratis yang terstruktur dan biaya penambahan menu (add-on) yang transparan tanpa biaya siluman.
                      </p>
                    </div>

                    <a
                      href={`https://wa.me/${(
                        data.company.whatsappNumber ||
                        data.company.phone ||
                        '6282315695466'
                      ).replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        'Halo SyauqiDev, saya ingin konsultasi mengenai paket website dan penambahan menu khusus'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#ea7c00] to-amber-500 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-[#ea7c00]/30 hover:brightness-110 transition-all shrink-0 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Konsultasi Custom Add-On via WhatsApp</span>
                    </a>
                  </div>

                  {/* 4 Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
                    {/* Card 1: 3x Revisi Gratis */}
                    <div className="bg-white/5 hover:bg-white/[0.08] backdrop-blur-sm rounded-2xl p-5 border border-white/10 flex flex-col justify-between transition-all">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                            <RotateCcw className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">
                            100% Gratis
                          </span>
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">Maksimal 3x Revisi Gratis</h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Penyesuaian teks konten, pergantian foto/gambar portofolio, perapihan warna tema brand, dan koreksi tata letak halaman.
                        </p>
                      </div>
                      <div className="mt-4 pt-3.5 border-t border-white/10">
                        <span className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Tahap 1, 2 &amp; Final Approval</span>
                        </span>
                      </div>
                    </div>

                    {/* Card 2: Tambah Menu / Halaman Statis */}
                    <div className="bg-white/5 hover:bg-white/[0.08] backdrop-blur-sm rounded-2xl p-5 border border-white/10 flex flex-col justify-between transition-all">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                            <FileText className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/20">
                            Add-On Scope
                          </span>
                        </div>
                        <div className="mb-2">
                          <span className="text-xs text-slate-400 font-semibold block">Tambah Halaman Statis</span>
                          <span className="text-xl font-black text-white">Rp 150.000</span>
                          <span className="text-xs text-slate-400 ml-1">/halaman</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Contoh: Halaman Galeri Foto, Halaman FAQ Khusus, Kebijakan Privasi, Halaman Promo Baru, atau Profil Manajemen.
                        </p>
                      </div>
                      <div className="mt-4 pt-3.5 border-t border-white/10">
                        <span className="text-[11px] font-semibold text-blue-300 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Desain Responsif + SEO On-Page</span>
                        </span>
                      </div>
                    </div>

                    {/* Card 3: Tambah Menu Dinamis + Database CRUD */}
                    <div className="bg-white/5 hover:bg-white/[0.08] backdrop-blur-sm rounded-2xl p-5 border border-white/10 flex flex-col justify-between transition-all">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-[#ea7c00]/20 text-[#ea7c00] flex items-center justify-center">
                            <Database className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#ea7c00]/15 text-[#ea7c00] border border-[#ea7c00]/20">
                            Modul Full-Stack
                          </span>
                        </div>
                        <div className="mb-2">
                          <span className="text-xs text-slate-400 font-semibold block">Menu Dinamis + CRUD Admin</span>
                          <span className="text-xl font-black text-white">Rp 350.000</span>
                          <span className="text-xs text-slate-400 ml-1">/modul menu</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Tabel database baru, REST API backend, dan antarmuka input/edit/hapus (CRUD) mandiri pada Dashboard Admin CMS.
                        </p>
                      </div>
                      <div className="mt-4 pt-3.5 border-t border-white/10">
                        <span className="text-[11px] font-semibold text-[#ea7c00] flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Tersinkron ke Database &amp; Admin</span>
                        </span>
                      </div>
                    </div>

                    {/* Card 4: Garansi Bug 30 Hari & Revisi Ekstra */}
                    <div className="bg-white/5 hover:bg-white/[0.08] backdrop-blur-sm rounded-2xl p-5 border border-white/10 flex flex-col justify-between transition-all">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                            <Shield className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/20">
                            Garansi 30 Hari
                          </span>
                        </div>
                        <div className="mb-2">
                          <span className="text-xs text-slate-400 font-semibold block">Revisi Ekstra (Ke-4 dst)</span>
                          <span className="text-xl font-black text-white">Rp 75.000</span>
                          <span className="text-xs text-slate-400 ml-1">/putaran</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Garansi perbaikan bug &amp; error teknis 100% GRATIS selama 30 hari. Perubahan estetika tambahan di luar 3x gratis tetap sangat terjangkau.
                        </p>
                      </div>
                      <div className="mt-4 pt-3.5 border-t border-white/10">
                        <span className="text-[11px] font-semibold text-purple-300 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Bebas Khawatir Paska Serah Terima</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 7. FAQ & TEAM SECTION ==================== */}
        <section id="faq" className="py-20 sm:py-28 bg-[#f8fafc]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center pb-10">
              <h2 className="text-3xl font-extrabold text-[#0f172a] font-display">
                Pertanyaan Umum (FAQ Jasa Pembuatan Website)
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                Informasi lengkap seputar layanan pembuatan website Frontend, sistem Backend Admin, dan Database
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              {[
                { id: 'general', label: 'Umum & Skills', icon: <HelpCircle className="w-4 h-4" /> },
                { id: 'pricing', label: 'Proyek & Database', icon: <CreditCard className="w-4 h-4" /> },
                { id: 'support', label: 'CMS & Dukungan', icon: <Headset className="w-4 h-4" /> }
              ].map((tab) => {
                const active = faqTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFaqTab(tab.id as 'general' | 'pricing' | 'support');
                      const first = data.faqs.find((f) => f.category === tab.id);
                      setOpenFaqId(first?.id || null);
                    }}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0d0b1c] text-white shadow-lg'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-[#ea7c00]'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              {filteredFaqs.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <span className="w-8 h-8 rounded-xl bg-[#ea7c00]/15 text-[#ea7c00] font-extrabold text-xs flex items-center justify-center shrink-0">
                          {item.number}
                        </span>
                        <span className="font-extrabold text-base sm:text-lg text-[#0f172a]">
                          {item.question}
                        </span>
                      </div>
                      <Plus
                        className={`w-5 h-5 text-[#ea7c00] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-2 text-sm sm:text-base text-slate-600 space-y-3 border-t border-slate-100 leading-relaxed">
                        <p>{item.answer}</p>
                        {item.answer2 && <p>{item.answer2}</p>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== 8. TEAM / SPESIALISASI SECTION ==================== */}
        <section id="team" className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-12">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#ea7c00]">
                Engineering Roles
              </span>
              <h2 className="text-3xl font-extrabold text-[#0f172a] mt-1 font-display">
                Profil Developer &amp; Peran Spesialisasi
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {(() => {
                const teamList = Array.isArray(data.team) ? data.team : [];
                const publicTeam = teamList.filter((member) => member.is_public !== false);
                const displayTeam = publicTeam.length > 0 ? publicTeam : teamList;
                return displayTeam.map((member) => (
                <div
                  key={member.id}
                  className="bg-[#fcfbf9] rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <a
                      href={member.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Lihat Foto Spesialis di Tab Baru (_blank)"
                      className="block w-full h-full"
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </a>
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-extrabold text-[#0f172a]">{member.name}</h4>
                    <span className="block text-xs font-bold text-[#ea7c00] mt-0.5">
                      {member.position}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ));
              })()}
            </div>
          </div>
        </section>


        {/* ==================== 10. CONTACT SECTION ==================== */}
        <section id="contact" className="py-20 sm:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-12">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#ea7c00]">
                Hubungi Developer
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] mt-1 font-display">
                Kontak &amp; Diskusi Proyek Sistem Informasi
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-1">
                Kirimkan pesan Anda—otomatis tersimpan ke Database &amp; tampil di AppDashboard Admin
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-lg border border-slate-200 min-h-[380px] bg-slate-100">
                <iframe
                  src={data.company.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '420px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi"
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                {/* Dynamic Contact Cards (Add / Edit / Delete in Admin) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {((data.contactInfo && data.contactInfo.length > 0)
                    ? data.contactInfo.filter((item) => item.is_active !== 0)
                    : [
                        { id: '1', title: 'Lokasi', value: data.company.location, icon: 'map-pin' },
                        { id: '2', title: 'Email', value: data.company.email, icon: 'mail', link: `mailto:${data.company.email}` },
                        { id: '3', title: 'WhatsApp / Telepon', value: data.company.phone, icon: 'phone', link: `https://wa.me/${data.company.phone.replace(/[^0-9]/g, '')}` },
                        { id: '4', title: 'Jam Aktif', value: data.company.openHours, icon: 'clock' },
                      ]
                  ).map((contact) => {
                    const iconElement =
                      contact.icon === 'mail' ? (
                        <Mail className="w-5 h-5" />
                      ) : contact.icon === 'phone' ? (
                        <Phone className="w-5 h-5" />
                      ) : contact.icon === 'clock' ? (
                        <Clock className="w-5 h-5" />
                      ) : contact.icon === 'globe' ? (
                        <Globe className="w-5 h-5" />
                      ) : (
                        <MapPin className="w-5 h-5" />
                      );

                    const card = (
                      <div className="bg-[#f8fafc] hover:bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-orange-300 transition-all shadow-sm hover:shadow-md flex items-start gap-4 group h-full">
                        <div className="w-11 h-11 rounded-xl bg-[#ea7c00]/15 text-[#ea7c00] group-hover:bg-[#ea7c00] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                          {iconElement}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-extrabold text-[#0f172a] text-sm group-hover:text-[#ea7c00] transition-colors">
                            {contact.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 mt-0.5 break-words whitespace-pre-line">
                            {contact.value}
                          </p>
                        </div>
                      </div>
                    );

                    if (contact.link) {
                      return (
                        <a
                          key={contact.id}
                          href={contact.link}
                          target={contact.link.startsWith('http') ? '_blank' : undefined}
                          rel={contact.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="block"
                        >
                          {card}
                        </a>
                      );
                    }

                    return <div key={contact.id}>{card}</div>;
                  })}
                </div>

                {/* Get in Touch Form */}
                <div className="bg-[#fcfbf9] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-lg">
                  <h3 className="text-2xl font-extrabold text-[#0f172a] font-display">
                    Kirim Pesan Langsung ke Database
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 mb-6">
                    Tertarik memesan pembuatan Website Company Profile, Toko Online (E-Commerce),
                    Sistem Backend, atau Custom Web App? Kirim pesan di bawah ini.
                  </p>

                  {contactStatus && (
                    <div
                      className={`p-4 rounded-xl mb-5 text-sm font-bold ${
                        contactStatus.type === 'success'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      {contactStatus.text}
                    </div>
                  )}

                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="Nama Lengkap Anda"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:border-[#ea7c00] focus:outline-none text-sm"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Alamat Email"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:border-[#ea7c00] focus:outline-none text-sm"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Subjek (Misal: Pembuatan Website Company Profile / Toko Online)"
                      value={contactForm.subject}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, subject: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:border-[#ea7c00] focus:outline-none text-sm"
                    />
                    <textarea
                      rows={4}
                      required
                      placeholder="Tuliskan detail kebutuhan proyek atau pesan Anda..."
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:border-[#ea7c00] focus:outline-none text-sm"
                    />
                    <button
                      type="submit"
                      disabled={contactLoading}
                      className="bg-gradient-to-r from-[#ea7c00] to-amber-500 hover:from-[#d46f00] hover:to-[#ea7c00] text-white font-bold text-sm px-8 py-4 rounded-xl transition-all shadow-lg shadow-[#ea7c00]/25 disabled:opacity-50 cursor-pointer"
                    >
                      {contactLoading ? 'Menyimpan ke Database...' : 'Kirim Pesan Sekarang'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER (DARK PRO FOOTER) ==================== */}
      <footer id="footer" className="bg-[#080711] text-white pt-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
            <div className="lg:col-span-4 space-y-4">
              <a href="#hero" className="inline-flex items-center gap-2.5 text-2xl font-extrabold text-white font-display group">
                {data.company.logoUrl && (
                  <img
                    src={data.company.logoUrl}
                    alt={data.company.sitename}
                    className="w-8 h-8 rounded-lg object-cover border border-[#ea7c00]/50 shadow-md shadow-[#ea7c00]/20 group-hover:scale-105 transition-transform shrink-0"
                  />
                )}
                <span>{data.company.sitename}</span>
                <span className="text-[#ea7c00]">.</span>
              </a>
              <p className="text-sm text-slate-400 leading-relaxed">
                Layanan Jasa Pembuatan Website Profesional (Frontend &amp; Backend) —{' '}
                <strong className="text-white">{data.company.fullName}</strong> ({data.company.major}
                ). Spesialis Website Company Profile, E-Commerce, Sistem Informasi &amp; Database SQL.
              </p>
              <div className="pt-2">
                <h5 className="font-bold text-sm mb-3 text-slate-200">
                  Berlangganan Promo &amp; Info Jasa Website
                </h5>
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex rounded-xl overflow-hidden bg-white/[0.07] border border-white/10"
                >
                  <input
                    type="email"
                    required
                    placeholder="Masukkan email Anda"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 bg-transparent px-4 py-3 text-sm text-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={newsletterLoading}
                    className="bg-[#ea7c00] hover:bg-[#d46f00] text-white px-5 py-3 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
                {newsletterMsg && (
                  <p className="text-xs text-emerald-400 mt-2">{newsletterMsg}</p>
                )}
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-400">
                Navigasi
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                {[
                  { label: 'Profil IT', href: '#about' },
                  { label: 'Jasa Website', href: '#services' },
                  { label: 'Simulasi Order Web', href: '#simpus-live' },
                  { label: 'Portofolio', href: '#portfolio' },
                  { label: 'Kontak', href: '#contact' }
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="flex items-center gap-1.5 hover:text-[#ea7c00] transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#ea7c00]" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-400">
                Layanan Utama
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                {[
                  'Web Company Profile',
                  'Web Toko Online',
                  'Next.js & React',
                  'Backend & MySQL',
                  'AppDashboard CMS'
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#services"
                      className="flex items-center gap-1.5 hover:text-[#ea7c00] transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#ea7c00]" />
                      <span>{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-400">
                Informasi Kontak
              </h4>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#ea7c00]/15 text-[#ea7c00] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <p>{data.company.footerAddress}</p>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#ea7c00]/15 text-[#ea7c00] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <p>{data.company.phone}</p>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#ea7c00]/15 text-[#ea7c00] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <p>{data.company.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/[0.03] border-t border-white/10 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © Copyright <strong className="text-white">{data.company.fullName}</strong> (
              {data.company.major}) — All Rights Reserved
            </p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a href="#services" className="hover:text-[#ea7c00] transition-colors">
                Layanan Web
              </a>
              <a href="#simpus-live" className="hover:text-[#ea7c00] transition-colors">
                Katalog Paket
              </a>
              <a href="#pricing" className="hover:text-[#ea7c00] transition-colors">
                Paket Harga
              </a>
              <a href="#contact" className="hover:text-[#ea7c00] transition-colors">
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll Top Button (compact, neatly tucked above WhatsApp trigger) */}
      {scrolled && (
        <a
          href="#hero"
          aria-label="Kembali ke atas"
          className="fixed right-4 sm:right-5 bottom-[76px] sm:bottom-[84px] z-40 w-10 h-10 rounded-full bg-gradient-to-br from-[#ea7c00] to-amber-500 text-white flex items-center justify-center shadow-lg shadow-[#ea7c00]/30 hover:-translate-y-0.5 active:scale-95 transition-all border border-white/20"
        >
          <ArrowUp className="w-4 h-4" />
        </a>
      )}

      {/* Floating WhatsApp Live Chat Widget (API Key + Direct WA) */}
      <WhatsAppLiveChat
        companyName={data.company.sitename}
        whatsappNumber={data.company.whatsappNumber || data.company.phone}
        apiConfigured={data.company.whatsappApiConfigured}
        pricing={data.pricing}
      />

      {/* Portfolio Lightbox Modal with Smooth Entrance & Exit */}
      {lightboxItem && (
        <div
          onClick={closeLightbox}
          className={`fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 ${
            lightboxClosing ? 'animate-modal-backdrop-out' : 'animate-modal-backdrop-in'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto ${
              lightboxClosing ? 'animate-modal-card-out' : 'animate-modal-card-in'
            }`}
          >
            <div className="relative h-64">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup preview proyek"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-[#ea7c00] transition-colors cursor-pointer active:scale-90"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <span className="inline-block text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-orange-50 text-[#ea7c00]">
                {lightboxItem.category} — {lightboxItem.subtitle}
              </span>
              <h3 className="text-2xl font-extrabold text-[#0f172a] font-display">
                {lightboxItem.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {lightboxItem.description}
              </p>

              {lightboxItem.demoFeatures && lightboxItem.demoFeatures.length > 0 && (
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0f172a]">
                    Fitur Unggulan Sistem &amp; Database:
                  </h4>
                  {lightboxItem.demoFeatures.map((df, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#ea7c00] shrink-0" />
                      <span>{df}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-2">
                {lightboxItem.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-bold px-3 py-1 rounded-lg bg-[#ea7c00]/10 text-[#ea7c00]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pricing Order Modal with Smooth Entrance & Exit */}
      {selectedPlan && (
        <div
          onClick={closeOrderModal}
          className={`fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 ${
            orderModalClosing ? 'animate-modal-backdrop-out' : 'animate-modal-backdrop-in'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 shadow-2xl ${
              orderModalClosing ? 'animate-modal-card-out' : 'animate-modal-card-in'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#0f172a]">
                Pesan Paket: {selectedPlan.name} (Rp {selectedPlan.price})
              </h3>
              <button
                type="button"
                onClick={closeOrderModal}
                aria-label="Tutup form pemesanan"
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer active:scale-90 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {orderSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-sm font-semibold space-y-3 animate-toast-in">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <p>{orderSuccess}</p>
                </div>
                <Link
                  href="/admin"
                  className="inline-block bg-[#0d0b1c] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow hover:bg-slate-800 transition-colors"
                >
                  Lihat di AppDashboard →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="space-y-3.5">
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs">
                  <p className="font-bold flex items-center gap-1.5 text-[#ea7c00]">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Jaminan Layanan:</span>
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">
                    Paket ini sudah mencakup kuota <strong>Maksimal 3x Revisi Gratis</strong> dan <strong>Garansi Bebas Bug 30 Hari</strong>.
                  </p>
                </div>
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap / Instansi"
                  value={orderForm.name}
                  onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-[#ea7c00] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Alamat Email Aktif"
                  value={orderForm.email}
                  onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-[#ea7c00] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={orderSubmitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#ea7c00] to-amber-500 text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all hover:brightness-105"
                >
                  {orderSubmitting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin shrink-0" />
                      <span>Menyimpan ke Database...</span>
                    </>
                  ) : (
                    <span>Konfirmasi Pemesanan</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
