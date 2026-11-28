import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { FULLBLEED_ROUTES } from "../lib/routes";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  const { pathname } = useLocation();
  const fullBleed = FULLBLEED_ROUTES.includes(pathname);
  return (
    <div id="top">
      <ScrollManager />
      <Navbar />
      <main style={{ paddingTop: fullBleed ? 0 : "var(--header-h, 68px)" }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}