import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ContentProvider } from './context/ContentContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Corporate from './pages/Corporate';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <ContentProvider>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kurumsal" element={<Corporate />} />
            <Route path="/hizmetlerimiz" element={<Services />} />
            <Route path="/projeler" element={<Projects />} />
            <Route path="/iletisim" element={<Contact />} />
          </Routes>
        </Layout>
      </HashRouter>
    </ContentProvider>
  );
};

export default App;
