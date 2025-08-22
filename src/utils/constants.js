import { Package, Globe, Heart, Users, Star, Check } from 'lucide-react';

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Galeri', path: '/gallery' },
  { name: 'Kontak', path: '/contact' },
];

export const services = [
  {
    icon: Package,
    title: 'Ikan Hias Air Tawar',
    description: 'Koleksi lengkap ikan hias air tawar eksotis dan lokal dengan kualitas terjamin.',
  },
  {
    icon: Globe,
    title: 'Ikan Hias Air Laut',
    description: 'Berbagai jenis ikan hias air laut yang indah dan sehat, siap menghiasi akuarium Anda.',
  },
  {
    icon: Heart,
    title: 'Ikan Konsumsi Segar',
    description: 'Menyediakan ikan konsumsi segar harian, langsung dari sumber terpercaya.',
  },
];

export const testimonials = [
    {
        quote: "Kualitas ikannya luar biasa! Sehat dan aktif. Pelayanannya juga sangat ramah dan profesional. Sangat direkomendasikan!",
        name: "Andi Pratama",
        title: "Pecinta Aquascape",
        icon: Star
    },
    {
        quote: "Pilihan ikannya sangat beragam, dari yang umum sampai yang langka ada di sini. Harganya juga kompetitif.",
        name: "Siti Aminah",
        title: "Kolektor Ikan Hias",
        icon: Star
    },
    {
        quote: "Saya beli ikan konsumsi di sini, kesegarannya benar-benar terjamin. Beda dari yang lain. Pasti langganan.",
        name: "Budi Santoso",
        title: "Chef & Pemilik Restoran",
        icon: Star
    }
];

export const galleryImages = [
  { id: 1, src: '/images/fish-1.svg', alt: 'Ikan hias biru', category: 'Air Tawar' },
  { id: 2, src: '/images/fish-2.svg', alt: 'Ikan hias bulat', category: 'Air Laut' },
  { id: 3, src: '/images/fish-3.svg', alt: 'Ikan hias kerangka', category: 'Eksotis' },
  { id: 4, src: '/images/fish-4.svg', alt: 'Ikan hias geometris', category: 'Air Tawar' },
  { id: 5, src: '/images/fish-5.svg', alt: 'Ikan hias panjang', category: 'Air Laut' },
  { id: 6, src: '/images/fish-6.svg', alt: 'Ikan hias kuning', category: 'Eksotis' },
];

export const companyValues = [
    {
        icon: Check,
        title: "Kualitas",
        description: "Kami hanya menyediakan ikan dengan kualitas terbaik, sehat, dan terawat."
    },
    {
        icon: Heart,
        title: "Integritas",
        description: "Kejujuran dan transparansi adalah pondasi utama bisnis kami."
    },
    {
        icon: Users,
        title: "Pelayanan",
        description: "Kepuasan pelanggan adalah prioritas kami, dengan layanan yang ramah dan solutif."
    }
];

export const teamMembers = [
    { name: "Joko 'Kontol' Susilo", role: "Founder & CEO", image: "https://i.pravatar.cc/150?u=joko" },
    { name: "Siti Nurhaliza", role: "Kepala Perawatan Ikan", image: "https://i.pravatar.cc/150?u=siti" },
    { name: "Agus Wijaya", role: "Manajer Pemasaran", image: "https://i.pravatar.cc/150?u=agus" },
];

export const serviceDetails = [
    {
        title: "Paket Pemula",
        price: "Rp 500.000",
        features: ["5 Jenis Ikan Air Tawar", "Pakan Ikan 1 Bulan", "Konsultasi Dasar"],
        isFeatured: false,
    },
    {
        title: "Paket Kolektor",
        price: "Rp 1.500.000",
        features: ["3 Jenis Ikan Langka", "Pakan Premium", "Konsultasi Lanjutan", "Garansi 1 Minggu"],
        isFeatured: true,
    },
    {
        title: "Paket Air Laut",
        price: "Rp 2.500.000",
        features: ["4 Jenis Ikan Air Laut", "Live Rock & Coral Frag", "Konsultasi Ahli", "Garansi 2 Minggu"],
        isFeatured: false,
    }
];