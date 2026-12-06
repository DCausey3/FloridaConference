'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, Church, BookOpen, Users, FileText, Images } from 'lucide-react';
import Logo from './Logo';

export default function Header() {
  const pathname = usePathname();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileLearnOpen, setMobileLearnOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const learnDropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(path + '/');

  const isAboutActive =
    pathname.startsWith('/about') ||
    pathname === '/churches' ||
    pathname === '/constitution';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        !dropdownRef.current?.contains(e.target as Node) &&
        !learnDropdownRef.current?.contains(e.target as Node)
      ) {
        setAboutOpen(false);
        setLearnOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setAboutOpen(false);
    setLearnOpen(false);
    setMobileAboutOpen(false);
    setMobileLearnOpen(false);
  }, [pathname]);

  const aboutItems = [
    { path: '/about/ame-church', label: 'About the AME Churches', icon: Church },
    { path: '/about/lay-mission', label: 'About the Lay Mission', icon: Users },
    { path: '/churches', label: 'Churches Directory', icon: BookOpen },
    { path: '/constitution', label: 'Florida Conference Constitution', icon: FileText },
      {path: '/officers', label: 'Conference Officers', icon: Users},
  ];

  const learnItems = [
    { path: '/resources', label: 'Resources', icon: BookOpen },
    { path: '/documentation', label: 'Documentation', icon: FileText },
    { path: '/gallery', label: 'Gallery', icon: Images },
  ];

  const mainLinks = [
    { path: '/elections', label: 'Elections' },
    { path: '/events', label: 'Events' },
    // { path: '/get-involved', label: 'Get Involved' }, // COMMENTED OUT
    { path: '/contact', label: 'Contact' },
  ];

  const isLearnActive = learnItems.some((item) => isActive(item.path));

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5">
            <Link
              href="/"
              className={`text-sm transition-colors ${
                pathname === '/'
                  ? 'text-[#0B214A] font-medium'
                  : 'text-gray-600 hover:text-[#0B214A]'
              }`}
            >
              Home
            </Link>

            {/* About Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => {
                  setAboutOpen(!aboutOpen);
                  setLearnOpen(false);
                }}
                aria-expanded={aboutOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 text-sm transition-colors ${
                  isAboutActive
                    ? 'text-[#0B214A] font-medium'
                    : 'text-gray-600 hover:text-[#0B214A]'
                }`}
              >
                About
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    aboutOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {aboutOpen && (
                <div className="absolute top-full left-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {aboutItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`flex items-center gap-3 px-5 py-3.5 hover:bg-[#F5F5F5] transition-colors border-b border-gray-50 last:border-0 ${
                        pathname === item.path
                          ? 'bg-[#F5F5F5] text-[#0B214A] font-medium'
                          : 'text-gray-700'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#0B214A]/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-[#0B214A]" />
                      </div>
                      <span className="text-sm">{item.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Learn Dropdown */}
            <div className="relative" ref={learnDropdownRef}>
              <button
                onClick={() => {
                  setLearnOpen(!learnOpen);
                  setAboutOpen(false);
                }}
                aria-expanded={learnOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 text-sm transition-colors ${
                  isLearnActive
                    ? 'text-[#0B214A] font-medium'
                    : 'text-gray-600 hover:text-[#0B214A]'
                }`}
              >
                Learn
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    learnOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {learnOpen && (
                <div className="absolute top-full left-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {learnItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`flex items-center gap-3 px-5 py-3.5 hover:bg-[#F5F5F5] transition-colors border-b border-gray-50 last:border-0 ${
                        isActive(item.path)
                          ? 'bg-[#F5F5F5] text-[#0B214A] font-medium'
                          : 'text-gray-700'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#0B214A]/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-[#0B214A]" />
                      </div>
                      <span className="text-sm">{item.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {mainLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-sm transition-colors ${
                  isActive(link.path)
                    ? 'text-[#0B214A] font-medium'
                    : 'text-gray-600 hover:text-[#0B214A]'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/donate"
              className="bg-[#0B214A] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#1a3a6b] transition-colors"
            >
              Donate
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-gray-600 hover:text-[#0B214A] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-100 pt-4 space-y-1">
            <Link
              href="/"
              className={`block px-4 py-2.5 rounded-xl text-sm transition-colors ${
                pathname === '/'
                  ? 'bg-[#F5F5F5] text-[#0B214A] font-medium'
                  : 'text-gray-700 hover:bg-[#F5F5F5]'
              }`}
            >
              Home
            </Link>

            {/* Mobile About Accordion */}
            <div>
              <button
                onClick={() => {
                  setMobileAboutOpen(!mobileAboutOpen);
                  setMobileLearnOpen(false);
                }}
                aria-expanded={mobileAboutOpen}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition-colors ${
                  isAboutActive
                    ? 'bg-[#F5F5F5] text-[#0B214A] font-medium'
                    : 'text-gray-700 hover:bg-[#F5F5F5]'
                }`}
              >
                About
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileAboutOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAboutOpen && (
                <div className="ml-4 mt-1 space-y-1 border-l-2 border-[#0B214A]/20 pl-3">
                  {aboutItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                        pathname === item.path
                          ? 'bg-[#F5F5F5] text-[#0B214A] font-medium'
                          : 'text-gray-600 hover:bg-[#F5F5F5]'
                      }`}
                    >
                      <item.icon className="w-4 h-4 text-[#0B214A]" />
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => {
                  setMobileLearnOpen(!mobileLearnOpen);
                  setMobileAboutOpen(false);
                }}
                aria-expanded={mobileLearnOpen}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm transition-colors ${
                  isLearnActive
                    ? 'bg-[#F5F5F5] text-[#0B214A] font-medium'
                    : 'text-gray-700 hover:bg-[#F5F5F5]'
                }`}
              >
                Learn
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileLearnOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileLearnOpen && (
                <div className="ml-4 mt-1 space-y-1 border-l-2 border-[#0B214A]/20 pl-3">
                  {learnItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                        isActive(item.path)
                          ? 'bg-[#F5F5F5] text-[#0B214A] font-medium'
                          : 'text-gray-600 hover:bg-[#F5F5F5]'
                      }`}
                    >
                      <item.icon className="w-4 h-4 text-[#0B214A]" />
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {mainLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`block px-4 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive(link.path)
                    ? 'bg-[#F5F5F5] text-[#0B214A] font-medium'
                    : 'text-gray-700 hover:bg-[#F5F5F5]'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-2">
              <Link
                href="/donate"
                className="block text-center bg-[#0B214A] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#1a3a6b] transition-colors"
              >
                Donate
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}


