import type { Store } from '../store';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Reviews from '../components/Reviews';
import About from '../components/About';
import Booking from '../components/Booking';
import Footer from '../components/Footer';
import Toast from '../components/Toast';

interface HomePageProps {
  store: Store;
  onUpdate: (store: Store) => void;
  toastMsg: string;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

export default function HomePage({ store, onUpdate, toastMsg, showToast, clearToast }: HomePageProps) {
  const handleAddReview = (name: string, rating: number, text: string) => {
    onUpdate({ ...store, reviews: [...store.reviews, { id: Date.now(), name, rating, text }] });
    showToast('Thank you for your review! ✨');
  };

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--cream)', minHeight: '100vh' }}>
      <Navbar siteName={store.theme.siteName} />
      <Hero eyebrow={store.content.eyebrow} title={store.content.title} sub={store.content.sub} />
      <Marquee />
      <Services services={store.services} />
      <Gallery items={store.gallery} />
      <Reviews reviews={store.reviews} onAddReview={handleAddReview} />
      <About aboutText={store.content.about} />
      <Booking services={store.services} onToast={showToast} />
      <Footer
        siteName={store.theme.siteName}
        tagline={store.content.footer}
        wa={store.content.wa}
        insta={store.content.insta}
      />

      <a href={`https://wa.me/${store.content.wa}`} target="_blank" rel="noreferrer" title="Chat on WhatsApp"
        style={{
          position: 'fixed', bottom: '2rem', left: '2rem', width: '52px', height: '52px',
          background: '#25D366', borderRadius: '50%', display: 'flex', alignItems: 'center',
          justifyContent: 'center', color: '#fff', fontSize: '1.4rem', zIndex: 900,
          boxShadow: '0 4px 20px rgba(37,211,102,.4)', textDecoration: 'none', transition: 'transform .3s',
        }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'none')}>
        💬
      </a>

      <Toast message={toastMsg} onDone={clearToast} />
    </div>
  );
}
