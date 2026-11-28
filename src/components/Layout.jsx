import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  return (
    <div id="top">
      <ScrollManager />
      <Navbar />
      <main style={{ paddingTop: "var(--header-h, 68px)" }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}