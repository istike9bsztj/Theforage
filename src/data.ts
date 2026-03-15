import { Product } from './types';

export const products: Product[] = [
  // PC Alkatrészek
  {
    id: 'gpu-1',
    name: 'NVIDIA GeForce RTX 4080 Super',
    category: 'PC Alkatrészek',
    subCategory: 'Videókártya',
    price: 459900,
    description: 'Brutális teljesítmény 4K gaminghez és sugárkövetéshez.',
    image: 'https://images.unsplash.com/photo-1624701928517-44c8ac49d93c?auto=format&fit=crop&q=80&w=800',
    specs: { 'VRAM': '16GB GDDR6X', 'Órajel': '2550 MHz', 'TDP': '320W' }
  },
  {
    id: 'cpu-1',
    name: 'AMD Ryzen 7 7800X3D',
    category: 'PC Alkatrészek',
    subCategory: 'Processzor',
    price: 165000,
    description: 'A világ legjobb gaming processzora 3D V-Cache technológiával.',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800',
    specs: { 'Magok': '8', 'Szálak': '16', 'Cache': '96MB L3' }
  },
  {
    id: 'ram-1',
    name: 'Corsair Vengeance RGB 32GB DDR5',
    category: 'PC Alkatrészek',
    subCategory: 'Memória',
    price: 48000,
    description: 'Gyors DDR5 memória látványos RGB világítással.',
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800',
    specs: { 'Kapacitás': '32GB (2x16)', 'Sebesség': '6000 MHz', 'Késleltetés': 'CL30' }
  },

  // Épített PC-k
  {
    id: 'pc-gamer-1',
    name: 'TechForge Apex Predator Gamer PC',
    category: 'Épített PC-k',
    subCategory: 'Gamer',
    price: 899000,
    description: 'Készen áll a legújabb AAA játékokra Ultra beállítások mellett.',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800',
    specs: { 'CPU': 'Ryzen 7 7800X3D', 'GPU': 'RTX 4080 Super', 'RAM': '32GB DDR5' },
    isGaming: true
  },
  {
    id: 'pc-office-1',
    name: 'TechForge Workstation Pro',
    category: 'Épített PC-k',
    subCategory: 'Irodai',
    price: 245000,
    description: 'Megbízható és gyors számítógép irodai munkára és multitaskingra.',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800',
    specs: { 'CPU': 'Intel i5-13400', 'RAM': '16GB DDR4', 'SSD': '1TB NVMe' },
    isGaming: false
  },

  // Perifériák
  {
    id: 'mon-1',
    name: 'ASUS ROG Swift 27" OLED Monitor',
    category: 'Perifériák',
    subCategory: 'Monitor',
    price: 320000,
    description: '240Hz OLED panel a leggyorsabb válaszidőért.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800',
    specs: { 'Felbontás': '2560x1440', 'Frissítés': '240Hz', 'Panel': 'OLED' }
  },
  {
    id: 'kb-1',
    name: 'Logitech G Pro X TKL',
    category: 'Perifériák',
    subCategory: 'Billentyűzet',
    price: 65000,
    description: 'Vezeték nélküli mechanikus billentyűzet profiknak.',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800',
    specs: { 'Kapcsolók': 'GX Brown', 'Kapcsolat': 'Lightspeed', 'Méret': 'TKL' }
  },

  // Kábelek
  {
    id: 'cab-hdmi-1',
    name: 'Premium 8K HDMI 2.1 Kábel',
    category: 'Kábelek',
    subCategory: 'HDMI',
    price: 8900,
    description: 'Támogatja a 4K@120Hz és 8K@60Hz felbontást.',
    image: 'https://images.unsplash.com/photo-1621155346337-1d19476ba7d6?auto=format&fit=crop&q=80&w=800',
    specs: { 'Hossz': '2m', 'Verzió': '2.1', 'Anyag': 'Fonott nylon' }
  },
  {
    id: 'cab-usb-c-1',
    name: 'USB-C 100W Töltő és Adatkábel',
    category: 'Kábelek',
    subCategory: 'USB-C',
    price: 5500,
    description: 'Gyors töltés és 10Gbps adatátvitel.',
    image: 'https://images.unsplash.com/photo-1619130730567-f5975c0f53f9?auto=format&fit=crop&q=80&w=800',
    specs: { 'Hossz': '1.5m', 'Teljesítmény': '100W', 'Szabvány': 'USB 3.2' }
  },
  {
    id: 'cab-lan-1',
    name: 'CAT7 Ethernet Kábel',
    category: 'Kábelek',
    subCategory: 'Internet',
    price: 3200,
    description: 'Stabil és gyors vezetékes internetkapcsolat.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
    specs: { 'Hossz': '5m', 'Sebesség': '10Gbps', 'Árnyékolás': 'S/FTP' }
  },
  {
    id: 'cab-vga-1',
    name: 'VGA - VGA Kábel',
    category: 'Kábelek',
    subCategory: 'VGA',
    price: 2500,
    description: 'Analóg videókapcsolat régebbi monitorokhoz.',
    image: 'https://images.unsplash.com/photo-1591489378430-ef2f4c626b35?auto=format&fit=crop&q=80&w=800',
    specs: { 'Hossz': '1.8m', 'Csatlakozó': 'D-Sub', 'Szín': 'Fekete' }
  }
];
