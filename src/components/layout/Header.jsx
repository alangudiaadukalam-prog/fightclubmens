import { useEffect, useRef, useState } from 'react';
import TopBar from './TopBar';
import Navbar from './Navbar';
import MobileMenu from './MobileMenu';
import SearchOverlay from '../common/SearchOverlay';

export default function Header() {
  const [isStuck, setIsStuck] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const sentinelRef = useRef(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="site-header">
        <TopBar
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
      </header>
      <div ref={sentinelRef} style={{ height: '1px', width: '100%' }} aria-hidden="true" />
      <Navbar isStuck={isStuck} onOpenSearch={() => setIsSearchOpen(true)} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
