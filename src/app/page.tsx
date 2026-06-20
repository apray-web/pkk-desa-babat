"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Eye,
  Heart,
  Phone,
  Mail,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  ArrowRight,
  ExternalLink,
  House,
  BookOpen,
  UtensilsCrossed,
  GraduationCap,
  ShieldCheck,
  Heart as HeartIcon,
  Users,
  Leaf,
  Baby,
  HandHeart,
  Recycle,
  ZoomIn,
  ChevronUp,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

/* ═══════════════════════════════════════
   ANIMATION HELPERS
   ═══════════════════════════════════════ */

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScaleIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════
   HERO SLIDER DATA
   ═══════════════════════════════════════ */

const slides = [
  {
    image: "/kwt/kwt-bersama.jpeg",
    title: "Kebun Warung Toga (KWT) Desa Babat",
    description:
      "Tim Penggerak PKK Desa Babat mengembangkan Kebun Warung Toga sebagai sumber pangan sehat dan obat keluarga secara mandiri.",
    date: "2025",
    category: "Program Unggulan",
  },
  {
    image: "/pmt/pmt-balita-ibu-hamil.jpeg",
    title: "Pemberian Makanan Tambahan (PMT) Balita & Ibu Hamil",
    description:
      "Program PMT rutin dilaksanakan untuk mendukung tumbuh kembang balita dan kesehatan ibu hamil di Desa Babat.",
    date: "2025",
    category: "Kesehatan Keluarga",
  },
  {
    image: "/posbindu/posbindu-lansia.jpeg",
    title: "Posbindu Lansia Desa Babat",
    description:
      "Pos Pembinaan Terpadu (Posbindu) Lansia menyediakan pemeriksaan kesehatan rutin bagi warga lanjut usia Desa Babat.",
    date: "2025",
    category: "Kesehatan",
  },
  {
    image: "/hero-bg.png",
    title: "Tim Penggerak PKK Desa Babat, Kec. Babat, Kab. Lamongan",
    description:
      "Mewujudkan keluarga sehat, sejahtera, mandiri, dan harmonis melalui peran aktif perempuan dalam pembangunan desa.",
    date: "2025",
    category: "Tentang PKK",
  },
];

/* ═══════════════════════════════════════
   10 PROGRAM DATA
   ═══════════════════════════════════════ */

const programs = [
  {
    icon: <House className="w-6 h-6 text-white" />,
    label: "Penghayatan dan Pengamalan Pancasila",
    color: "bg-red-500",
  },
  {
    icon: <BookOpen className="w-6 h-6 text-white" />,
    label: "Gotong Royong",
    color: "bg-orange-500",
  },
  {
    icon: <UtensilsCrossed className="w-6 h-6 text-white" />,
    label: "Pangan",
    color: "bg-yellow-500",
  },
  {
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    label: "Sandang",
    color: "bg-green-500",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-white" />,
    label: "Perumahan dan Tata Ruang",
    color: "bg-teal-500",
  },
  {
    icon: <HeartIcon className="w-6 h-6 text-white" />,
    label: "Pendidikan dan Keterampilan",
    color: "bg-cyan-500",
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    label: "Kesehatan",
    color: "bg-blue-500",
  },
  {
    icon: <Leaf className="w-6 h-6 text-white" />,
    label: "Pengembangan Kehidupan Berkoperasi",
    color: "bg-emerald-500",
  },
  {
    icon: <Baby className="w-6 h-6 text-white" />,
    label: "Pelestarian Lingkungan Hidup",
    color: "bg-lime-500",
  },
  {
    icon: <HandHeart className="w-6 h-6 text-white" />,
    label: "Perencanaan Sehat",
    color: "bg-pink-500",
  },
];

/* ═══════════════════════════════════════
   BERITA / KEGIATAN DATA
   ═══════════════════════════════════════ */

const beritaList = [
  {
    image: "/kwt/kwt-bersama.jpeg",
    title: "KWT Desa Babat: Budidaya Tanaman Obat Keluarga",
    description:
      "Kebun Warung Toga (KWT) di Desa Babat dikembangkan oleh kader PKK untuk menyediakan tanaman obat keluarga yang bermanfaat bagi kesehatan masyarakat.",
    date: "15 Mei 2025",
    views: 85,
    category: "Kegiatan PKK",
  },
  {
    image: "/pmt/pmt-balita-ibu-hamil.jpeg",
    title: "Pemberian Makanan Tambahan (PMT) Balita dan Ibu Hamil",
    description:
      "Kegiatan PMT rutin dilaksanakan oleh PKK Desa Babat untuk mendukung pemulihan gizi balita dan menjaga kesehatan ibu hamil.",
    date: "10 Mei 2025",
    views: 72,
    category: "Kesehatan Keluarga",
  },
  {
    image: "/posbindu/posbindu-lansia.jpeg",
    title: "Posbindu Lansia: Pemeriksaan Kesehatan Rutin",
    description:
      "Pos Pembinaan Terpadu (Posbindu) Lansia menyediakan layanan pemeriksaan tekanan darah, gula darah, dan kolesterol bagi lansia.",
    date: "05 Mei 2025",
    views: 63,
    category: "Kesehatan",
  },
  {
    image: "/posyandu/posyandu-1.png",
    title: "Posyandu Melati: Pelayanan Kesehatan Ibu dan Anak",
    description:
      "Posyandu Melati Desa Babat aktif menyelenggarakan pelayanan kesehatan termasuk penimbangan balita, imunisasi, dan konsultasi gizi.",
    date: "01 Mei 2025",
    views: 91,
    category: "Kesehatan",
  },
  {
    image: "/senam-lansia/senam-lansia-1.png",
    title: "Senam Lansia Rutin: Menjaga Kebugaran Warga Tua",
    description:
      "Kegiatan senam lansia rutin diadakan PKK Desa Babat untuk menjaga kebugaran fisik dan kesehatan warga lanjut usia.",
    date: "25 Apr 2025",
    views: 54,
    category: "Kegiatan PKK",
  },
  {
    image: "/kwt/kwt-panen-1.jpeg",
    title: "Panen KWT: Hasil Budidaya Toga untuk Masyarakat",
    description:
      "Hasil panen Kebun Warung Toga dibagikan kepada masyarakat dan digunakan untuk kebutuhan obat-obatan herbal keluarga.",
    date: "20 Apr 2025",
    views: 78,
    category: "Program Unggulan",
  },
];

/* ═══════════════════════════════════════
   GALERI DATA (Grouped by Program)
   ═══════════════════════════════════════ */

const galleryCategories = [
  { id: "semua", label: "Semua" },
  { id: "kwt", label: "KWT" },
  { id: "pmt", label: "PMT Balita" },
  { id: "posbindu", label: "Posbindu" },
  { id: "posyandu", label: "Posyandu" },
  { id: "senam", label: "Senam Lansia" },
];

const galleryItems = [
  // KWT (6 photos)
  { image: "/kwt/kwt-bersama.jpeg", title: "KWT Bersama Kader PKK", date: "Mei 2025", category: "kwt" },
  { image: "/kwt/kwt-bibit.jpeg", title: "Pembibitan Tanaman Toga", date: "Mei 2025", category: "kwt" },
  { image: "/kwt/kwt-panen-1.jpeg", title: "Panen KWT Perdana", date: "Apr 2025", category: "kwt" },
  { image: "/kwt/kwt-panen-2.jpeg", title: "Proses Panen Toga", date: "Apr 2025", category: "kwt" },
  { image: "/kwt/kwt-panen-3.jpeg", title: "Panen Labu KWT", date: "Apr 2025", category: "kwt" },
  { image: "/kwt/kwt-hasil-panen.jpeg", title: "Hasil Panen Toga", date: "Apr 2025", category: "kwt" },
  // PMT (2 photos)
  { image: "/pmt/pmt-balita-ibu-hamil.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-penimbangan.jpeg", title: "Penimbangan Balita", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt9.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt8.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt7.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt6.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt5.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt4.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt3.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt21.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt20.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt19.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt18.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt17.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt16.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt15.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt14.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt13.jpeg", title: "PMT Balita & Ibu Hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt12.jpeg", title: "gerebek posyandu", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt11.jpeg", title: "susu untuk ibu hamil", date: "Mei 2025", category: "pmt" },
  { image: "/pmt/pmt-pmt10.jpeg", title: "susu untuk ibu hamil", date: "Mei 2025", category: "pmt" },
// Posbindu (2 photos)
  { image: "/posbindu/posbindu-lansia.jpeg", title: "Pemeriksaan Kesehatan Lansia", date: "Mei 2025", category: "posbindu" },
  { image: "/posbindu/posbindu-2.jpeg", title: "Cek Tekanan Darah Lansia", date: "Apr 2025", category: "posbindu" },
  { image: "/posbindu/pb3.jpeg", title: "Pemeriksaan Kesehatan Lansia", date: "Mei 2025", category: "posbindu" },
  { image: "/posbindu/pb4.jpeg", title: "Pemeriksaan Kesehatan Lansia", date: "Mei 2025", category: "posbindu" },
  { image: "/posbindu/pb5.jpeg", title: "Pemeriksaan Kesehatan Lansia", date: "Mei 2025", category: "posbindu" },
  { image: "/posbindu/pb6.jpeg", title: "Pemeriksaan Kesehatan Lansia", date: "Mei 2025", category: "posbindu" },
  { image: "/posbindu/pb7.jpeg", title: "Pemeriksaan Kesehatan Lansia", date: "Mei 2025", category: "posbindu" },


  // Posyandu (2 photos)
  { image: "/posyandu/posyandu-1.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/posyandu-2.jpeg", title: "Penimbangan Balita di Posyandu", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py1.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py2.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py3.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py5.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py6.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py7.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py8.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py9.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py10.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py11.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py12.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py13.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py14.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py15.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py16.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py17.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },
  { image: "/posyandu/py18.jpeg", title: "Posyandu Melati Desa Babat", date: "Mei 2025", category: "posyandu" },



  // Senam Lansia (2 photos)
  { image: "/senam-lansia/senam-lansia-1.jpeg", title: "Senam Lansia Rutin", date: "Mei 2025", category: "senam" },
  { image: "/senam-lansia/senam-lansia-2.jpeg", title: "Senam Pagi Bersama Warga", date: "Apr 2025", category: "senam" },
  { image: "/senam-lansia/sl3.jpeg", title: "Senam Lansia Rutin", date: "Mei 2025", category: "senam" },
  { image: "/senam-lansia/sl4.jpeg", title: "Senam Lansia Rutin", date: "Mei 2025", category: "senam" },
  { image: "/senam-lansia/sl5.jpeg", title: "Senam Lansia Rutin", date: "Mei 2025", category: "senam" },
];

/* ═══════════════════════════════════════
   MAIN PAGE COMPONENT
   ═══════════════════════════════════════ */

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeGalleryCategory, setActiveGalleryCategory] = useState("semua");
  const slideInterval = useRef<ReturnType<typeof setInterval>>();
  const slideTimeout = useRef<ReturnType<typeof setTimeout>>();

  // Auto-advance slider
  const resetSlideshow = useCallback(() => {
    if (slideInterval.current) clearInterval(slideInterval.current);
    if (slideTimeout.current) clearTimeout(slideTimeout.current);
    slideInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
  }, []);

  const stopSlideshow = useCallback(() => {
    if (slideInterval.current) clearInterval(slideInterval.current);
    if (slideTimeout.current) clearTimeout(slideTimeout.current);
  }, []);

  useEffect(() => {
    resetSlideshow();
    return () => stopSlideshow();
  }, [resetSlideshow, stopSlideshow]);

  // Scroll detection for navbar shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close mobile menu on escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Beranda", href: "#beranda" },
    { label: "Profil", href: "#profil" },
    { label: "Berita", href: "#berita" },
    { label: "Galeri", href: "#galeri" },
    { label: "Kontak", href: "#kontak" },
  ];

  const goSlide = (index: number) => {
    stopSlideshow();
    setCurrentSlide(index);
    slideTimeout.current = setTimeout(() => resetSlideshow(), 10000);
  };

  const prevSlide = () => {
    stopSlideshow();
    setCurrentSlide((s) => (s - 1 + slides.length) % slides.length);
    slideTimeout.current = setTimeout(() => resetSlideshow(), 10000);
  };

  const nextSlide = () => {
    stopSlideshow();
    setCurrentSlide((s) => (s + 1) % slides.length);
    slideTimeout.current = setTimeout(() => resetSlideshow(), 10000);
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  // Filtered gallery based on active category
  const filteredGallery =
    activeGalleryCategory === "semua"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeGalleryCategory);

  const lightboxPrev = () =>
    setLightboxIndex((i) => (i - 1 + filteredGallery.length) % filteredGallery.length);
  const lightboxNext = () =>
    setLightboxIndex((i) => (i + 1) % filteredGallery.length);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ═══════ TOP BAR ═══════ */}
      <div className="bg-[#a72583] text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between">
          <span className="hidden sm:inline">
            Website Resmi PKK Desa Babat, Kecamatan Legok, Kabupaten Tangerang
          </span>
          <span className="sm:hidden text-xs">PKK Desa Babat</span>
          <div className="flex items-center gap-3 text-xs">
            <a
              href="#kontak"
              className="hover:underline flex items-center gap-1"
            >
              <Phone className="w-3 h-3" /> Hubungi
            </a>
            <a
              href="#kontak"
              className="hover:underline flex items-center gap-1"
            >
              <Mail className="w-3 h-3" /> Email
            </a>
          </div>
        </div>
      </div>

      {/* ═══════ NAVBAR ═══════ */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <a href="#beranda" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#a72583] flex-shrink-0">
              <Image
                src="/pkk-logo.png"
                alt="PKK Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#a72583] leading-tight">
                PKK-DESA BABAT
              </h1>
              <p className="text-[10px] text-gray-500 leading-tight hidden sm:block">
                Desa Babat, Kec. Legok, Kab. Tangerang
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#a72583] transition-colors rounded-md hover:bg-pink-50"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className="lg:hidden p-2 text-gray-700 hover:text-[#a72583]"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* ═══════ MOBILE MENU ═══════ */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-72 bg-white shadow-2xl p-6 pt-20"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:text-[#a72583] hover:bg-pink-50 rounded-lg font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════ MAIN CONTENT ═══════ */}
      <main className="flex-1">
        {/* ─────── HERO SLIDER ─────── */}
        <section id="beranda" className="relative">
          <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[560px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0"
              >
                <Image
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  fill
                  className="object-cover"
                  priority={currentSlide === 0}
                  sizes="100vw"
                />
                <div className="hero-overlay absolute inset-0" />
              </motion.div>
            </AnimatePresence>

            {/* Slide content overlay */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 md:p-16 text-white"
              >
                <div className="max-w-7xl mx-auto">
                  <span className="inline-block bg-[#a72583] text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {slides[currentSlide].category}
                  </span>
                  <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-tight max-w-3xl">
                    {slides[currentSlide].title}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-200 max-w-2xl line-clamp-2 hidden sm:block">
                    {slides[currentSlide].description}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-sm text-gray-300">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> {slides[currentSlide].date}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider controls */}
            <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 md:bottom-16 md:right-16 flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-sm transition-colors"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <div className="flex gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goSlide(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === currentSlide
                        ? "bg-white w-6"
                        : "bg-white/50 w-2"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={nextSlide}
                className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-sm transition-colors"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </section>

        {/* ─────── VISI & MISI ─────── */}
        <section id="profil" className="bg-[#fdf0f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Visi &amp; Misi
              </h2>
              <div className="w-20 h-1 bg-[#a72583] mx-auto rounded-full" />
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <FadeIn>
                <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-pink-100">
                  <div className="w-14 h-14 bg-[#a72583] rounded-xl flex items-center justify-center mb-4">
                    <Eye className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#a72583] mb-3">Visi</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Mewujudkan keluarga sehat, sejahtera, mandiri, dan harmonis
                    melalui peran aktif perempuan dalam pembangunan desa di
                    Kecamatan Legok, Kabupaten Tangerang, Banten.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-pink-100">
                  <div className="w-14 h-14 bg-[#a72583] rounded-xl flex items-center justify-center mb-4">
                    <Heart className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#a72583] mb-3">Misi</h3>
                  <ul className="text-gray-600 space-y-2 leading-relaxed">
                    {[
                      "Meningkatkan kualitas hidup keluarga melalui 10 Program Pokok PKK",
                      "Memperkuat peran perempuan dalam pembangunan desa dan masyarakat",
                      "Membangun sinergi antar kader, pemerintah, dan masyarakat untuk kesejahteraan",
                      "Melestarikan nilai-nilai budaya dan kearifan lokal Desa Babat",
                    ].map((misi, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-[#a72583] rounded-full mt-2 flex-shrink-0" />
                        {misi}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ─────── 10 PROGRAM PKK ─────── */}
        <section id="program" className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                10 Program PKK
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Program utama Pemberdayaan dan Kesejahteraan Keluarga yang menjadi
                landasan kegiatan PKK Desa Babat
              </p>
              <div className="w-20 h-1 bg-[#a72583] mx-auto rounded-full mt-4" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
              {programs.map((prog, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="group cursor-pointer">
                    <div className="bg-white border-2 border-gray-100 rounded-2xl p-4 md:p-5 text-center hover:border-[#a72583] hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                      <div
                        className={`w-12 h-12 ${prog.color} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}
                      >
                        {prog.icon}
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-gray-700 leading-tight">
                        {prog.label}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ─────── BERITA & KEGIATAN ─────── */}
        <section id="berita" className="py-16 md:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-[#a72583] font-semibold text-sm uppercase tracking-wider">
                  Berita &amp; Kegiatan
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">
                  Berita PKK Desa Babat
                </h2>
              </div>
              <a
                href="#berita"
                className="hidden sm:flex items-center gap-1 text-[#a72583] font-medium text-sm hover:underline"
              >
                Tampilkan Semua <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {beritaList.map((item, i) => (
                <FadeIn key={i} delay={i * 0.08}>
                  <article className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-[#a72583] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {item.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" /> {item.views}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#a72583] transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
            <div className="sm:hidden mt-6 text-center">
              <a
                href="#berita"
                className="inline-flex items-center gap-1 text-[#a72583] font-medium text-sm hover:underline"
              >
                Tampilkan Semua <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ─────── GALERI ─────── */}
        <section id="galeri" className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="text-[#a72583] font-semibold text-sm uppercase tracking-wider">
                Dokumentasi
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">
                Galeri Kegiatan
              </h2>
              <p className="text-gray-500 mt-2">
                Dokumentasi kegiatan PKK Desa Babat berdasarkan program
              </p>
              <div className="w-20 h-1 bg-[#a72583] mx-auto rounded-full mt-4" />
            </div>

            {/* Category Tabs */}
            <FadeIn>
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {galleryCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveGalleryCategory(cat.id);
                      setLightboxIndex(0);
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      activeGalleryCategory === cat.id
                        ? "bg-[#a72583] text-white shadow-md shadow-pink-200"
                        : "bg-gray-100 text-gray-600 hover:bg-pink-50 hover:text-[#a72583]"
                    }`}
                  >
                    {cat.label}
                    {cat.id !== "semua" && (
                      <span className="ml-1 text-xs opacity-70">
                        ({galleryItems.filter((g) => g.category === cat.id).length})
                      </span>
                    )}
                    {cat.id === "semua" && (
                      <span className="ml-1 text-xs opacity-70">
                        ({galleryItems.length})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </FadeIn>

            {/* Program label */}
            {activeGalleryCategory !== "semua" && (
              <FadeIn>
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-[#a72583] rounded-full" />
                    {galleryCategories.find((c) => c.id === activeGalleryCategory)?.label}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 ml-4">
                    {activeGalleryCategory === "kwt" && "Kebun Warung Toga — Budidaya tanaman obat keluarga untuk kesehatan mandiri warga Desa Babat"}
                    {activeGalleryCategory === "pmt" && "Pemberian Makanan Tambangan — Dukungan gizi bagi balita dan ibu hamil"}
                    {activeGalleryCategory === "posbindu" && "Pos Pembinaan Terpadu — Pemeriksaan kesehatan rutin warga lanjut usia"}
                    {activeGalleryCategory === "posyandu" && "Pos Pelayanan Terpadu — Pelayanan kesehatan ibu dan anak"}
                    {activeGalleryCategory === "senam" && "Senam Lansia — Aktivitas kebugaran rutin untuk warga lansia"}
                  </p>
                </div>
              </FadeIn>
            )}

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredGallery.map((item, i) => (
                <ScaleIn key={item.image} delay={i * 0.04}>
                  <div
                    className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                    onClick={() => openLightbox(i)}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <h4 className="text-white text-sm font-medium">
                        {item.title}
                      </h4>
                      <p className="text-gray-300 text-xs">{item.date}</p>
                    </div>
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ZoomIn className="w-5 h-5 text-white drop-shadow-lg" />
                    </div>
                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#a72583]/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-sm">
                        {galleryCategories.find((c) => c.id === item.category)?.label}
                      </span>
                    </div>
                  </div>
                </ScaleIn>
              ))}
            </div>

            {/* Empty state */}
            {filteredGallery.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <p className="text-lg">Belum ada foto untuk kategori ini.</p>
              </div>
            )}
          </div>
        </section>

        {/* ─────── CTA / QUOTE ─────── */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/hero-bg.png"
              alt="PKK Background"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[#a72583]/85" />
          </div>
          <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
            <FadeIn>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Recycle className="w-8 h-8" />
              </div>
              <blockquote className="text-2xl md:text-4xl font-bold mb-6 leading-tight">
                &ldquo;Mewujudkan Keluarga Sehat, Sejahtera, Mandiri, dan
                Harmonis melalui Peran Aktif Perempuan dalam Pembangunan
                Desa&rdquo;
              </blockquote>
              <p className="text-white/80 text-lg">
                &mdash; Visi PKK Desa Babat, Kecamatan Babat
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ─────── KONTAK ─────── */}
        <section id="kontak" className="py-16 md:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[#a72583] font-semibold text-sm uppercase tracking-wider">
                Hubungi Kami
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">
                Kontak &amp; Informasi
              </h2>
              <div className="w-20 h-1 bg-[#a72583] mx-auto rounded-full mt-4" />
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <FadeIn delay={0}>
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <MapPin className="w-6 h-6 text-[#a72583]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">Alamat</h3>
                  <p className="text-sm text-gray-500">
                    Desa Babat, Kecamatan Legok, Kabupaten Tangerang, Banten
                  </p>
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Phone className="w-6 h-6 text-[#a72583]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">Telepon</h3>
                  <p className="text-sm text-gray-500">PKK Desa Babat</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Kecamatan Legok, Tangerang
                  </p>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Mail className="w-6 h-6 text-[#a72583]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                  <p className="text-sm text-gray-500">
                    pkk.desababat@tangerangkab.go.id
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="bg-gray-900 text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-10 grid md:grid-cols-3 gap-8">
            {/* Column 1: Logo + Description */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#d457b5]">
                  <Image
                    src="/pkk-logo.png"
                    alt="PKK Logo"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#d457b5]">
                    PKK-DESA BABAT
                  </h3>
                  <p className="text-xs text-gray-400">
                    Desa Babat, Kec. Legok, Kab. Tangerang
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Website Resmi Tim Penggerak PKK Desa Babat, Kecamatan Babat,
                Kabupaten Lamongan, Jawa Timur. Mewujudkan keluarga sehat,
                sejahtera, mandiri, dan harmonis.
              </p>
            </div>

            {/* Column 2: Program Links */}
            <div>
              <h4 className="font-semibold mb-4 text-[#d457b5]">
                Program PKK
              </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {[
                  "Visi & Misi",
                  "10 Program Pokok",
                  "Kebun Warung Toga",
                  "PMT Balita & Ibu Hamil",
                  "Posbindu Lansia",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#program"
                      className="hover:text-[#d457b5] transition-colors flex items-center gap-2"
                    >
                      <ArrowRight className="w-3 h-3" /> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Tautan Penting */}
            <div>
              <h4 className="font-semibold mb-4 text-[#d457b5]">
                Tautan Penting
              </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {[
                  "Profil PKK",
                  "Posyandu Melati",
                  "Senam Lansia",
                  "Galeri Kegiatan",
                  "Kontak Kami",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#galeri"
                      className="hover:text-[#d457b5] transition-colors flex items-center gap-2"
                    >
                      <ExternalLink className="w-3 h-3" /> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Copyright bar */}
          <div className="border-t border-gray-800 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
            <p>
              Hak Cipta &copy; {new Date().getFullYear()} Tim Penggerak PKK Desa
              Babat, Kabupaten Tangerang. Semua Hak Dilindungi.
            </p>
            <p>PKK Desa Babat</p>
          </div>
        </div>
      </footer>

      {/* ═══════ LIGHTBOX ═══════ */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl w-full p-0 bg-black/95 border-none">
          <DialogTitle className="sr-only">
            {filteredGallery[lightboxIndex]?.title}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {lightboxIndex + 1} dari {filteredGallery.length} foto
          </DialogDescription>
          <div className="relative flex flex-col items-center justify-center min-h-[50vh] sm:min-h-[70vh]">
            <div className="relative w-full aspect-[4/3] max-h-[70vh]">
              <Image
                src={filteredGallery[lightboxIndex]?.image}
                alt={filteredGallery[lightboxIndex]?.title}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 896px"
              />
            </div>
            <div className="flex items-center justify-between w-full mt-4 px-2">
              <button
                onClick={lightboxPrev}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="text-center">
                <p className="text-white font-medium text-sm">
                  {filteredGallery[lightboxIndex]?.title}
                </p>
                <p className="text-gray-400 text-xs">
                  {lightboxIndex + 1} / {filteredGallery.length}
                </p>
              </div>
              <button
                onClick={lightboxNext}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ═══════ BACK TO TOP ═══════ */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#a72583] text-white shadow-lg hover:bg-[#8a1d6c] transition-all duration-300 ${
          scrolled
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Kembali ke atas"
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </div>
  );
}