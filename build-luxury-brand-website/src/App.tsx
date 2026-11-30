import { useEffect, useState } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { LangProvider } from "@/lib/i18n";
import { Curtain, Footer, Header, Preloader, Progress } from "@/components/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Products from "@/pages/Products";
import Services from "@/pages/Services";
import Factory from "@/pages/Factory";
import Quality from "@/pages/Quality";
import Media from "@/pages/Media";
import Contact from "@/pages/Contact";

function Shell() {
  const loc = useLocation();
  const [shown, setShown] = useState(loc);
  const [cid, setCid] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
    (window as unknown as { __lenis: Lenis }).__lenis = lenis;
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  useEffect(() => {
    if (loc.pathname === shown.pathname) { setShown(loc); return; }
    setCid((c) => c + 1);
    const id = setTimeout(() => {
      setShown(loc);
      window.scrollTo(0, 0);
      (window as unknown as { __lenis?: Lenis }).__lenis?.scrollTo(0, { immediate: true });
    }, 520);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc]);

  return (
    <>
      {loading && <Preloader onDone={() => setLoading(false)} />}
      <Progress />
      <Header />
      {cid > 0 && <Curtain id={String(cid)} />}
      <main key={shown.pathname}>
        <Routes location={shown}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/factory" element={<Factory />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/media" element={<Media />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </LangProvider>
  );
}
