import { Service, Order, OrderStatus } from './types';

// Kamus foto berkualitas tinggi per kategori untuk memastikan visual relevan
const CATEGORY_IMAGES: Record<string, string[]> = {
  'Desain Grafis': [
    'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1572044162444-ad60f128bde2?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1561070791-26c11d69963d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1541462608141-ad601633582a?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=600'
  ],
  'Digital Marketing': [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1533750516457-a7f992034fce?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1551288049-bbbda536639a?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600'
  ],
  'Website & IT': [
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=600'
  ],
  'Video & Animasi': [
    'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1524673401712-4f3643714652?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600'
  ],
  'Penulisan & Terjemahan': [
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&q=80&w=600'
  ],
  'Social Media': [
    'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&q=80&w=600'
  ]
};

const SERVICE_TITLES: Record<string, string[]> = {
  'Desain Grafis': [
    'Desain Logo Minimalis Modern',
    'Branding Identity UMKM Paket Lengkap',
    'Desain Feed Instagram Aesthetic',
    'Ilustrasi Karakter Custom',
    'Desain Banner & Brosur Promosi'
  ],
  'Digital Marketing': [
    'Audit SEO Website Mendalam',
    'Optimasi Google Ads (Leads Berlimpah)',
    'Strategi Email Marketing Sales',
    'Jasa Iklan Facebook & Instagram',
    'Riset Keyword Kompetitor'
  ],
  'Website & IT': [
    'Landing Page Konversi Tinggi (React)',
    'Pembuatan Toko Online Shopify/WP',
    'Custom Dashboard Admin Perusahaan',
    'Optimasi Kecepatan Website',
    'Integrasi API & Payment Gateway'
  ],
  'Video & Animasi': [
    'Video Explainer 2D Profesional',
    'Video Ads Produk TikTok/Reels',
    'Video Animasi Logo 3D',
    'Video Editing Cinematic Pernikahan',
    'Motion Graphics Kompany Profile'
  ],
  'Penulisan & Terjemahan': [
    'Penulisan Artikel SEO 2000 Kata',
    'Copywriting Landing Page Cuan',
    'Terjemahan Dokumen Resmi (Eng-Indo)',
    'Ghostwriter Buku & Biografi',
    'Pembuatan Script Video YouTube'
  ],
  'Social Media': [
    'Admin Sosmed Bulanan (Full Managed)',
    'Strategi Content Plan 30 Hari',
    'Jasa Optimasi Akun TikTok Bisnis',
    'Kolaborasi Influencer Management',
    'Engagement Booster Instagram Organik'
  ]
};

const generateMockServices = (): Service[] => {
  const categories = Object.keys(CATEGORY_IMAGES);
  const freelancers = [
    'Budi Kreatif', 'Dewi Sosmed', 'Rian Designer', 'Hadi Marketing', 
    'Siti Digital', 'Andi Code', 'Lina Writer', 'Fikri Studio', 
    'Maya Branding', 'Eko Tech', 'Siska Visual', 'Doni Dev', 
    'Putra Animasi', 'Rina Copywriter', 'Tono SEO'
  ];
  
  const services: Service[] = [];

  // Generate 54 services (9 from each of the 6 categories)
  categories.forEach((cat) => {
    for (let i = 0; i < 9; i++) {
      const fl = freelancers[Math.floor(Math.random() * freelancers.length)];
      const titleTemplate = SERVICE_TITLES[cat][i % SERVICE_TITLES[cat].length];
      const imageList = CATEGORY_IMAGES[cat];
      const thumb = imageList[i % imageList.length];
      const price = 150000 + (Math.floor(Math.random() * 30) * 50000);
      
      services.push({
        id: `gen-${cat}-${i}`,
        title: `${titleTemplate} - Profesional`,
        freelancerName: fl,
        freelancerId: `f-${i}-${cat}`,
        category: cat,
        rating: 4.6 + (Math.random() * 0.4),
        reviewCount: 15 + Math.floor(Math.random() * 250),
        startingPrice: price,
        thumbnail: thumb,
        description: `Layanan jasa ${cat} terbaik untuk meningkatkan value brand dan performa bisnis Anda secara digital. Dikerjakan oleh tenaga ahli profesional dengan hasil terjamin kualitasnya.`,
        packages: {
          basic: { name: 'Lite', price: price, description: 'Layanan dasar esensial dengan kualitas standar.', deliveryTime: 3, revisions: 1 },
          standard: { name: 'Standard', price: price * 2, description: 'Layanan lengkap paling populer untuk bisnis berkembang.', deliveryTime: 5, revisions: 3 },
          premium: { name: 'Pro', price: price * 4, description: 'Layanan eksklusif prioritas dengan fitur terlengkap.', deliveryTime: 7, revisions: 99 }
        }
      });
    }
  });

  // Sort randomized services for variety
  return services.sort(() => Math.random() - 0.5);
};

export const MOCK_SERVICES: Service[] = generateMockServices();

export const MOCK_ORDERS: Order[] = [
  { id: 'ORD-001', serviceTitle: 'Desain Logo UMKM', clientName: 'Soto Berkah', freelancerName: 'Budi Kreatif', status: OrderStatus.IN_PROGRESS, amount: 250000, date: '2023-10-25' },
  { id: 'ORD-002', serviceTitle: 'SEO Website', clientName: 'Toko Jaya', freelancerName: 'Siti Digital', status: OrderStatus.REVISION, amount: 2000000, date: '2023-10-22' },
  { id: 'ORD-003', serviceTitle: 'Landing Page React', clientName: 'Startup Indo', freelancerName: 'Andi Code', status: OrderStatus.COMPLETED, amount: 1500000, date: '2023-10-15' },
];