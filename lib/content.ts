export type Review = {
  id: string;
  name: string;
  initials: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  accent: string;
};

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Ayu Pratiwi",
    initials: "AP",
    location: "Bekasi Selatan",
    rating: 5,
    text: "Kopi Susu Siku-nya juara! Gula arennya pas, susunya creamy, tempatnya juga nyaman buat kerja. Langganan tiap minggu.",
    date: "2 weeks ago",
    accent: "#C89F72",
  },
  {
    id: "r2",
    name: "Bagus Saputra",
    initials: "BS",
    location: "Jakarta Timur",
    rating: 5,
    text: "Pandan Latte favorit saya. Aromanya harum banget dan rasanya balanced. Barista-nya ramah dan paham banget soal kopi.",
    date: "1 month ago",
    accent: "#E8C89C",
  },
  {
    id: "r3",
    name: "Dewi Lestari",
    initials: "DL",
    location: "Bekasi Barat",
    rating: 5,
    text: "Suasananya cozy banget, aesthetic. Cocok buat nongkrong sama kerja. WiFi-nya kenceng, colokan juga banyak.",
    date: "3 weeks ago",
    accent: "#A36D45",
  },
  {
    id: "r4",
    name: "Rizky Ramadhan",
    initials: "RR",
    location: "Depok",
    rating: 4,
    text: "Caramelised Cold Latte-nya enak, manisnya pas. Harga juga bersahabat untuk kualifikasi specialty coffee. Recommended!",
    date: "2 months ago",
    accent: "#8B5E3C",
  },
  {
    id: "r5",
    name: "Siti Nurhaliza",
    initials: "SN",
    location: "Bekasi Selatan",
    rating: 5,
    text: "Red Velvet Latte terbaik di Bekasi menurut saya. Textur-nya creamy dan nggak terlalu manis. Pasti balik lagi.",
    date: "1 week ago",
    accent: "#C89F72",
  },
  {
    id: "r6",
    name: "Andi Wijaya",
    initials: "AW",
    location: "Bekasi",
    rating: 5,
    text: "Tempatnya tenang, musiknya enak, kopinya konsisten enak. Barista-nya friendly dan fast respon. Bintang lima!",
    date: "1 month ago",
    accent: "#E8C89C",
  },
  {
    id: "r7",
    name: "Maya Anggraini",
    initials: "MA",
    location: "Tambun",
    rating: 5,
    text: "Rum Regal Espresso unik banget, bikin nagih. Tempatnya instagramable, cocok buat healing sore-sore.",
    date: "3 months ago",
    accent: "#A36D45",
  },
];

export type FaqItem = { q: string; a: string };

export const FAQS: FaqItem[] = [
  {
    q: "Where is Kopi Siku located?",
    a: "We are at Jl. Bintang Raya No. A117, Jaka Setia, Bekasi Selatan. You can find the embedded map and directions in the Location section above.",
  },
  {
    q: "What are your opening hours?",
    a: "We are open every day from 10.00 to 22.00, including weekends and most public holidays.",
  },
  {
    q: "Do you serve non-coffee drinks?",
    a: "Absolutely. Alongside our specialty coffee we have a full range of non-coffee lattes, refreshments and teas — from Red Velvet Latte to Berry Mojito.",
  },
  {
    q: "Can I order for takeaway or delivery?",
    a: "Yes. You can order directly through the Order Now button to reach us on WhatsApp, or visit us in-store. Dine-in, takeaway and delivery are all available.",
  },
  {
    q: "Is the cafe comfortable for working or studying?",
    a: "Very. We designed Kopi Siku with comfortable seating, plenty of power outlets and fast WiFi, making it a favourite spot to work and study.",
  },
  {
    q: "Do you have vegetarian and non-dairy options?",
    a: "Yes. Most of our drinks can be made with alternative milk on request — just ask our barista and we will be happy to help.",
  },
];

export const GALLERY_IMAGES: { src: string; alt: string; span?: boolean }[] = [
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
    alt: "Barista pouring latte art into a cup",
    span: true,
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80",
    alt: "Two cups of coffee on a wooden table",
  },
  {
    src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=700&q=80",
    alt: "Cozy coffee shop interior with warm lighting",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80",
    alt: "Latte art top view",
    span: true,
  },
  {
    src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=700&q=80",
    alt: "Espresso machine extraction",
  },
  {
    src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=80",
    alt: "Cappuccino with foam art on saucer",
  },
  {
    src: "https://images.unsplash.com/photo-1559305289-4c31700ba9cb?auto=format&fit=crop&w=900&q=80",
    alt: "Coffee beans close up",
    span: true,
  },
  {
    src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=700&q=80",
    alt: "People enjoying coffee together",
  },
];

export const INSTAGRAM_IMAGES: string[] = [
  "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1559305289-4c31700ba9cb?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=500&q=80",
];
