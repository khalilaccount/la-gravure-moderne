"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Search, ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // Catégories locales
  const categories = [
    {
      name: "Tampons Trodat",
      slug: "trodat-stamps",
    },
    {
      name: "Tampons en Cuivre",
      slug: "copper-stamps",
    },
    {
      name: "Plexiglas",
      slug: "plexiglass",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-gray-900/95 backdrop-blur-sm border-b border-gray-800/50 shadow-xl"
            : "bg-gray-900 border-b border-gray-800 shadow-lg"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <Link
              href="/"
              className="text-lg sm:text-xl md:text-2xl font-semibold tracking-tight relative group"
            >
              <span className="relative z-10">
                <span className="bg-gradient-to-r from-emerald-400 via-green-300 to-teal-400 bg-clip-text text-transparent">
                  La Gravure Moderne
                </span>
              </span>

              <span
                className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-green-500/20 to-teal-500/20 
                blur-sm sm:blur-md rounded-full group-hover:scale-105 transition-transform duration-300"
              ></span>
            </Link>

            {/* Desktop Menu - Centered */}
            <div className="hidden lg:flex space-x-8 items-center absolute left-1/2 transform -translate-x-1/2">
              <Link
                href="/"
                className="text-gray-300 hover:text-emerald-300 text-base font-medium transition-colors px-2 py-1 rounded hover:bg-gray-800/30"
              >
                Accueil
              </Link>

              {/* Products Dropdown - FIXED */}
              <div
                className="relative group"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <button className="flex items-center gap-1 text-gray-300 hover:text-emerald-300 text-base font-medium transition-colors px-2 py-1 rounded hover:bg-gray-800/30">
                  Produits
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      productsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Menu déroulant */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="pt-2">
                    {" "}
                    {/* Padding top pour éviter l'écart */}
                    <div className="bg-gray-900/95 backdrop-blur-sm border border-emerald-500/30 rounded-lg shadow-2xl overflow-hidden">
                      {categories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/catalog/${cat.slug}`}
                          className="block px-4 py-3 hover:bg-emerald-900/40 text-gray-300 text-sm font-medium transition-colors hover:text-emerald-300 border-b border-gray-800 last:border-b-0"
                          onClick={() => setProductsOpen(false)}
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/about"
                className="text-gray-300 hover:text-emerald-300 text-base font-medium transition-colors px-2 py-1 rounded hover:bg-gray-800/30"
              >
                À propos
              </Link>

              <Link
                href="/contact"
                className="text-gray-300 hover:text-emerald-300 text-base font-medium transition-colors px-2 py-1 rounded hover:bg-gray-800/30"
              >
                Contact
              </Link>
            </div>

            {/* Search Bar - Right Side */}
            <div className="hidden lg:flex items-center space-x-3">
              {searchOpen ? (
                <div className="flex items-center space-x-2 animate-fadeIn">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-emerald-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Rechercher..."
                      className="pl-10 pr-4 py-2 bg-gray-800/80 backdrop-blur-sm border border-emerald-500/30 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-transparent transition-all w-56"
                      autoFocus
                    />
                  </div>
                  <button
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="text-gray-400 hover:text-emerald-300 transition-colors p-1.5 hover:bg-gray-800 rounded"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="text-gray-400 hover:text-emerald-300 transition-colors p-1.5 hover:bg-gray-800 rounded-lg"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-4 z-50">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-gray-400 hover:text-emerald-300 transition-colors p-1.5"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setOpen(!open)}
                className="text-gray-400 hover:text-emerald-300 transition-colors p-1.5"
              >
                {open ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          {searchOpen && (
            <div className="lg:hidden py-3 animate-fadeIn">
              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-emerald-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher..."
                    className="w-full pl-10 pr-4 py-2 bg-gray-800/80 backdrop-blur-sm border border-emerald-500/30 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="text-gray-400 hover:text-emerald-300 transition-colors p-1.5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Mobile Menu */}
          {open && (
            <div className="lg:hidden py-3 space-y-2 border-t border-gray-800/50 bg-gray-900/95 backdrop-blur-sm animate-fadeIn z-[45]">
              <Link
                href="/"
                className="block text-gray-300 hover:text-emerald-300 text-base font-medium transition-colors py-2 px-3 rounded hover:bg-gray-800/30"
                onClick={() => setOpen(false)}
              >
                Accueil
              </Link>

              {/* Mobile Products */}
              <div className="z-[45]">
                <button
                  onClick={() => setProductsOpen(!productsOpen)}
                  className="flex justify-between w-full items-center text-gray-300 hover:text-emerald-300 text-base font-medium transition-colors py-2 px-3 rounded hover:bg-gray-800/30"
                >
                  <span>Produits</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      productsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {productsOpen && (
                  <div className="pl-4 mt-1 space-y-1 border-l border-emerald-500/30 ml-3 z-[45]">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/catalog/${cat.slug}`}
                        className="block text-gray-400 hover:text-emerald-300 text-sm font-medium transition-colors py-1.5 px-3 rounded hover:bg-gray-800/30"
                        onClick={() => {
                          setOpen(false);
                          setProductsOpen(false);
                        }}
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/about"
                className="block text-gray-300 hover:text-emerald-300 text-base font-medium transition-colors py-2 px-3 rounded hover:bg-gray-800/30"
                onClick={() => setOpen(false)}
              >
                À propos
              </Link>

              <Link
                href="/contact"
                className="block text-gray-300 hover:text-emerald-300 text-base font-medium transition-colors py-2 px-3 rounded hover:bg-gray-800/30"
                onClick={() => setOpen(false)}
              >
                Contact
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Espace pour compenser la navbar fixe - SANS FOND NOIR */}
      <div className="h-16"></div>
    </>
  );
}
