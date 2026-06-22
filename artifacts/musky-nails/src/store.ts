export interface Service {
  id: number;
  name: string;
  price: string;
  desc: string;
  icon: string;
}

export interface GalleryItem {
  id: number;
  url: string;
  caption: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
}

export interface Content {
  eyebrow: string;
  title: string;
  sub: string;
  about: string;
  footer: string;
  wa: string;
  insta: string;
}

export interface Theme {
  rose: string;
  mauve: string;
  bg: string;
  cream: string;
  siteName: string;
}

export interface Store {
  services: Service[];
  gallery: GalleryItem[];
  reviews: Review[];
  content: Content;
  theme: Theme;
}

const DEFAULT_STORE: Store = {
  services: [
    { id: 1, name: 'Gel Polish on Hand', price: '₹499', desc: 'Long-lasting gel polish application for hands, chip-free shine.', icon: '💅' },
    { id: 2, name: 'Gel Polish on Feet', price: '₹499', desc: 'Salon-grade gel polish for feet, smooth and glossy finish.', icon: '🦶' },
    { id: 3, name: 'Temporary Extension', price: '₹799', desc: 'Flexible, natural-looking extensions for a short-term glam look.', icon: '✨' },
    { id: 4, name: 'Permanent Extension', price: '₹999', desc: 'Durable, long-lasting extensions built to last weeks.', icon: '💎' },
    { id: 5, name: 'Acrylic Extension', price: '₹999', desc: 'Strong, sculpted acrylic extensions for dramatic, defined length.', icon: '🎨' },
    { id: 6, name: 'Polygel Extension', price: '₹1,199', desc: 'Lightweight, flexible polygel for a natural yet sturdy finish.', icon: '🌸' },
    { id: 7, name: 'Dry Manicure', price: 'On request', desc: 'Classic nail shaping and grooming, no water needed.', icon: '🪞' },
    { id: 8, name: 'Hand Spa', price: 'On request', desc: 'Relaxing hand treatment to soften and rejuvenate skin.', icon: '🤲' },
    { id: 9, name: 'Polish Change', price: 'On request', desc: 'Quick refresh with a brand-new polish color.', icon: '🔄' },
    { id: 10, name: 'Dry Pedicure', price: 'On request', desc: 'Foot grooming and care treatment, no soak required.', icon: '👣' },
  ],
  gallery: [
    { id: 1, url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&auto=format&fit=crop&q=80', caption: 'Ombre Rose Set' },
    { id: 2, url: 'https://images.unsplash.com/photo-1604655855624-32a77d7b7f62?w=500&auto=format&fit=crop&q=80', caption: 'French Tips' },
    { id: 3, url: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&auto=format&fit=crop&q=80', caption: '3D Floral Art' },
    { id: 4, url: 'https://images.unsplash.com/photo-1583604941012-9a5f2fb8c6cc?w=500&auto=format&fit=crop&q=80', caption: 'Gel Manicure' },
    { id: 5, url: 'https://images.unsplash.com/photo-1604655280080-14f5ed396b09?w=600&auto=format&fit=crop&q=80', caption: 'Nude Extensions' },
    { id: 6, url: 'https://images.unsplash.com/photo-1604655856399-a459e5e44a74?w=500&auto=format&fit=crop&q=80', caption: 'Minimalist Whites' },
    { id: 7, url: 'https://images.unsplash.com/photo-1508626895491-6f6673c7d8a0?w=600&auto=format&fit=crop&q=80', caption: 'Classic Red Gel' },
    { id: 8, url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&auto=format&fit=crop&q=80', caption: 'Pastel Spring Set' },
    { id: 9, url: 'https://images.unsplash.com/photo-1604655855624-32a77d7b7f62?w=550&auto=format&fit=crop&q=80', caption: 'Acrylic Glam' },
  ],
  reviews: [
    { id: 1, name: 'Priya S.', rating: 5, text: 'Absolutely obsessed with my nails! The 3D floral art was beyond what I imagined. Musky Nails is my forever salon!' },
    { id: 2, name: 'Ria M.', rating: 5, text: 'The gel manicure lasted over 3 weeks without a single chip. The attention to detail is unmatched. Will definitely be back!' },
    { id: 3, name: 'Kavya T.', rating: 5, text: 'Such a relaxing experience. The spa pedicure was heavenly and my nails look like a work of art. Highly recommend!' },
  ],
  content: {
    eyebrow: '✦ Ahmedabad — Love Your Nails',
    title: 'Make Them Look Beautiful.',
    sub: "Your nails aren't going to change the world, but the woman who wears them will.",
    about: 'At Musky Nails, we believe every set of nails tells a story. Based in Ahmedabad, we bring salon-grade luxury to every client — from dry manicures and hand spas to permanent extensions and gel polish that lasts.',
    footer: 'Make them look beautiful. Luxury nail care in Ahmedabad.',
    wa: '918735001988',
    insta: 'musky_nails_9',
  },
  theme: { rose: '#1A1A1A', mauve: '#4D4D4D', bg: '#FAFAF8', cream: '#1A1A1A', siteName: 'Musky Nails' },
};

export function loadStore(): Store {
  try {
    const raw = localStorage.getItem('muskyStore');
    if (raw) return JSON.parse(raw);
  } catch {}
  return DEFAULT_STORE;
}

export function saveStore(store: Store): void {
  localStorage.setItem('muskyStore', JSON.stringify(store));
}
