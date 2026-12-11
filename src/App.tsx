import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { PortalPage } from './pages/PortalPage';
import { TicketVerifyPage } from './pages/TicketVerifyPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';

function AppRouter() {
  const { currentPath, loading } = useApp();
  const cleanPath = currentPath.split('?')[0];

  if (cleanPath === '/admin' || cleanPath.startsWith('/admin/')) {
    return <AdminDashboard />;
  }

  if (cleanPath === '/portal' || cleanPath.startsWith('/portal/')) {
    return <PortalPage />;
  }

  if (cleanPath === '/lupa-password' || cleanPath.startsWith('/lupa-password/')) {
    return <ForgotPasswordPage />;
  }

  let pageContent: React.ReactNode = <HomePage />;

  if (cleanPath === '/verifikasi-tiket') {
    pageContent = <TicketVerifyPage />;
  } else if (cleanPath === '/jelajah') {
    pageContent = <ExplorePage />;
  } else if (cleanPath.startsWith('/jelajah/')) {
    const slug = cleanPath.replace('/jelajah/', '').replace(/\/$/, '');
    pageContent = <ServiceDetailPage slug={slug} />;
  } else if (cleanPath === '/tentang-kami') {
    pageContent = <AboutPage />;
  } else if (cleanPath === '/galeri') {
    pageContent = <GalleryPage />;
  } else if (cleanPath === '/berita') {
    pageContent = <ArticlesPage />;
  } else if (cleanPath.startsWith('/berita/')) {
    const slug = cleanPath.replace('/berita/', '').replace(/\/$/, '');
    pageContent = <ArticleDetailPage slug={slug} />;
  } else if (cleanPath === '/kontak') {
    pageContent = <ContactPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#123B67]">
      <Navbar />
      <main className="flex-1">
        {loading ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-6">
            <div className="h-10 w-72 bg-slate-100 rounded-lg animate-pulse" />
            <div className="h-64 w-full bg-slate-100 rounded-2xl animate-pulse" />
          </div>
        ) : (
          pageContent
        )}
      </main>
      <Footer />
      <BookingModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
