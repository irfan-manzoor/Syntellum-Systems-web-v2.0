import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, useRouter } from '../router.tsx';
import { PRIMARY_NAV, MOBILE_NAV, SITE } from '../content/site.ts';
import { Logo } from './Logo.tsx';

export function Header() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isCapabilitiesActive =
    pathname === '/ai-consultancy' || pathname === '/ai-engineering';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-150 ${
        scrolled
          ? 'bg-[#080E18]/95 border-[#9BAEC1]/15 backdrop-blur-md'
          : 'bg-[#080E18]/90 border-[#9BAEC1]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Logo size="sm" />

        {/* Zone 2: Compact Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm"
        >
          {PRIMARY_NAV.map((item) => {
            if (item.children) {
              return (
                <div key={item.label} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((open) => !open)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    className={`inline-flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0 font-medium transition-colors duration-150 cursor-pointer ${
                      isCapabilitiesActive
                        ? 'text-[#F1F4F7]'
                        : 'text-[#9BAEC1] hover:text-[#F1F4F7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        dropdownOpen ? 'rotate-180 text-[#4DD5E5]' : ''
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div
                      role="menu"
                      aria-label="Capabilities"
                      className="absolute left-0 top-full mt-2 w-80 bg-[#101B2A] border border-[#9BAEC1]/20 rounded-md p-2 shadow-2xl shadow-black/50"
                    >
                      {item.children.map((child, idx) => {
                        const active = pathname === child.href;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            onClick={() => setDropdownOpen(false)}
                            className={`block p-3.5 rounded-sm transition-colors duration-150 ${
                              active
                                ? 'bg-[#142235] text-[#F1F4F7]'
                                : 'hover:bg-[#142235]/80 text-[#F1F4F7]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="text-sm font-semibold text-[#F1F4F7]">
                                0{idx + 1}. {child.label}
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#4DD5E5] shrink-0" />
                            </div>
                            <p className="text-xs text-[#9BAEC1] leading-relaxed">
                              {child.description}
                            </p>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-2 whitespace-nowrap shrink-0 font-medium transition-colors duration-150 relative ${
                  isActive
                    ? 'text-[#F1F4F7]'
                    : 'text-[#9BAEC1] hover:text-[#F1F4F7]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="block absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#4DD5E5]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href={SITE.primaryCta.href}
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-[#080E18] bg-[#4DD5E5] rounded-sm hover:bg-[#7DE2EE] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>{SITE.primaryCta.label}</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#F1F4F7] border border-[#9BAEC1]/20 rounded-sm hover:border-[#9BAEC1]/40 transition-colors duration-150 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#9BAEC1]/15 bg-[#080E18] px-6 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#9BAEC1]/10">
            {MOBILE_NAV.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-sm font-medium transition-colors ${
                    item.indent ? 'pl-4 text-[#9BAEC1]' : 'text-[#F1F4F7]'
                  } ${isActive ? 'text-[#4DD5E5]' : 'hover:text-[#4DD5E5]'}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-5">
            <Link
              href={SITE.primaryCta.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full py-3 px-4 text-sm font-semibold text-[#080E18] bg-[#4DD5E5] rounded-sm hover:bg-[#7DE2EE] transition-colors"
            >
              {SITE.primaryCta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
