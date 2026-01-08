import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { EditableText, EditableLink } from './Editable';
import { LinkEditorModal } from './LinkEditorModal';
import { ImageEditorModal } from './ImageEditorModal';
import { AirtableSettingsModal } from './AirtableSettingsModal';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path 
      ? "text-primary font-bold" 
      : "text-[#111418] dark:text-gray-200 font-medium hover:text-primary transition-colors";
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden font-display">
      <LinkEditorModal />
      <ImageEditorModal />
      <AirtableSettingsModal />
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-[#f0f2f4] dark:border-gray-800">
        <div className="layout-container flex justify-center w-full">
          <div className="flex items-center justify-between w-full max-w-[1280px] px-6 py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 text-[#111418] dark:text-white cursor-pointer">
              <div className="size-8 text-primary">
                <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 2v11h3v9l7-12h-4l4-8z"></path>
                </svg>
              </div>
              <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">Çiçek Elektrik</h2>
            </Link>

            {/* Links (Desktop) */}
            <div className="hidden md:flex items-center gap-8">
              <nav className="flex items-center gap-6 text-sm">
                <Link className={isActive("/")} to="/">Anasayfa</Link>
                <Link className={isActive("/kurumsal")} to="/kurumsal">Kurumsal</Link>
                <Link className={isActive("/hizmetlerimiz")} to="/hizmetlerimiz">Hizmetlerimiz</Link>
                <Link className={isActive("/projeler")} to="/projeler">Projeler</Link>
                <Link className={isActive("/iletisim")} to="/iletisim">İletişim</Link>
              </nav>
              <EditableLink 
                id="header_offer_link" 
                defaultHref="/iletisim"
                className="flex items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary text-white text-sm font-bold shadow-sm hover:bg-blue-600 transition-all"
              >
                <span className="truncate"><EditableText id="header_offer_text" defaultContent="Teklif Al" /></span>
              </EditableLink>
            </div>

            {/* Mobile Menu Icon */}
            <div className="md:hidden flex items-center">
              <span 
                className="material-symbols-outlined text-[#111418] dark:text-white cursor-pointer select-none"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                menu
              </span>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
            <div className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 flex flex-col gap-4">
                <Link onClick={() => setMobileMenuOpen(false)} className={isActive("/")} to="/">Anasayfa</Link>
                <Link onClick={() => setMobileMenuOpen(false)} className={isActive("/kurumsal")} to="/kurumsal">Kurumsal</Link>
                <Link onClick={() => setMobileMenuOpen(false)} className={isActive("/hizmetlerimiz")} to="/hizmetlerimiz">Hizmetlerimiz</Link>
                <Link onClick={() => setMobileMenuOpen(false)} className={isActive("/projeler")} to="/projeler">Projeler</Link>
                <Link onClick={() => setMobileMenuOpen(false)} className={isActive("/iletisim")} to="/iletisim">İletişim</Link>
            </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-background-dark border-t border-[#f0f2f4] dark:border-gray-800 pt-16 pb-8">
        <div className="layout-container flex justify-center w-full">
          <div className="w-full max-w-[1280px] px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
              {/* Company Info */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 text-[#111418] dark:text-white">
                  <div className="size-6 text-primary">
                    <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7 2v11h3v9l7-12h-4l4-8z"></path>
                    </svg>
                  </div>
                  <h2 className="text-lg font-bold leading-tight">Çiçek Elektrik</h2>
                </div>
                <div className="text-[#617589] dark:text-gray-400 text-sm leading-relaxed">
                  <EditableText id="footer_desc" defaultContent="Elektrik proje ve mühendislik hizmetlerinde 20 yılı aşkın tecrübe ile güvenilir çözümler üretiyoruz." />
                </div>
                <div className="flex gap-4 mt-2">
                  <a className="size-8 rounded-full bg-background-light dark:bg-gray-800 flex items-center justify-center text-[#617589] hover:text-primary hover:bg-primary/10 transition-colors" href="#">
                    <span className="material-symbols-outlined text-lg">public</span>
                  </a>
                  <a className="size-8 rounded-full bg-background-light dark:bg-gray-800 flex items-center justify-center text-[#617589] hover:text-primary hover:bg-primary/10 transition-colors" href="#">
                    <span className="material-symbols-outlined text-lg">group</span>
                  </a>
                  <a className="size-8 rounded-full bg-background-light dark:bg-gray-800 flex items-center justify-center text-[#617589] hover:text-primary hover:bg-primary/10 transition-colors" href="#">
                    <span className="material-symbols-outlined text-lg">mail</span>
                  </a>
                </div>
              </div>
              {/* Quick Links */}
              <div className="flex flex-col gap-4">
                <h3 className="text-[#111418] dark:text-white font-bold text-base">Hızlı Menü</h3>
                <div className="flex flex-col gap-2">
                  <Link className="text-[#617589] dark:text-gray-400 text-sm hover:text-primary transition-colors" to="/kurumsal">Kurumsal</Link>
                  <Link className="text-[#617589] dark:text-gray-400 text-sm hover:text-primary transition-colors" to="/hizmetlerimiz">Hizmetlerimiz</Link>
                  <Link className="text-[#617589] dark:text-gray-400 text-sm hover:text-primary transition-colors" to="/projeler">Projeler</Link>
                  <a className="text-[#617589] dark:text-gray-400 text-sm hover:text-primary transition-colors" href="#">Blog</a>
                  <a className="text-[#617589] dark:text-gray-400 text-sm hover:text-primary transition-colors" href="#">Kariyer</a>
                </div>
              </div>
              {/* Services Links */}
              <div className="flex flex-col gap-4">
                <h3 className="text-[#111418] dark:text-white font-bold text-base">Hizmetler</h3>
                <div className="flex flex-col gap-2">
                  <a className="text-[#617589] dark:text-gray-400 text-sm hover:text-primary transition-colors" href="#">Proje Tasarım</a>
                  <a className="text-[#617589] dark:text-gray-400 text-sm hover:text-primary transition-colors" href="#">Danışmanlık</a>
                  <a className="text-[#617589] dark:text-gray-400 text-sm hover:text-primary transition-colors" href="#">OG/AG Tesisleri</a>
                  <a className="text-[#617589] dark:text-gray-400 text-sm hover:text-primary transition-colors" href="#">Zayıf Akım Sistemleri</a>
                  <a className="text-[#617589] dark:text-gray-400 text-sm hover:text-primary transition-colors" href="#">Bakım Onarım</a>
                </div>
              </div>
              {/* Contact */}
              <div className="flex flex-col gap-4">
                <h3 className="text-[#111418] dark:text-white font-bold text-base">İletişim</h3>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3 text-[#617589] dark:text-gray-400 text-sm">
                    <span className="material-symbols-outlined text-primary mt-0.5 text-lg">location_on</span>
                    <EditableText id="footer_address" tag="span" defaultContent="İkitelli OSB Mahallesi, Metal İş Sanayi Sitesi, 34490 Başakşehir/İstanbul" />
                  </div>
                  <div className="flex items-center gap-3 text-[#617589] dark:text-gray-400 text-sm">
                    <span className="material-symbols-outlined text-primary text-lg">phone</span>
                    <EditableText id="footer_phone" tag="span" defaultContent="+90 (212) 555 00 00" />
                  </div>
                  <div className="flex items-center gap-3 text-[#617589] dark:text-gray-400 text-sm">
                    <span className="material-symbols-outlined text-primary text-lg">mail</span>
                    <EditableText id="footer_email" tag="span" defaultContent="info@cicekelektrik.net" />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t border-[#f0f2f4] dark:border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-[#9aa2ac] text-sm">© 2026 Çiçek Elektrik Mühendislik. Tüm hakları saklıdır.</p>
              <div className="flex gap-6">
                <a className="text-[#9aa2ac] text-sm hover:text-primary transition-colors" href="#">Gizlilik Politikası</a>
                <a className="text-[#9aa2ac] text-sm hover:text-primary transition-colors" href="#">Kullanım Şartları</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
