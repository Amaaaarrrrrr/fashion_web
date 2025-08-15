import React, { useState } from 'react';
import { Menu, X, Search, ShoppingBag, User } from 'lucide-react';

interface HeaderProps {
  onSearchChange: (search: string) => void;
}

export default function Header({ onSearchChange }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange(value);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-rose-600">LUXE</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="text-gray-700 hover:text-rose-600 transition-colors duration-200">
                Home
              </a>
              <a href="#gallery" className="text-gray-700 hover:text-rose-600 transition-colors duration-200">
                Gallery
              </a>
              <a href="#about" className="text-gray-700 hover:text-rose-600 transition-colors duration-200">
                About
              </a>
              <a href="#contact" className="text-gray-700 hover:text-rose-600 transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              />
            </div>
            <button className="p-2 text-gray-700 hover:text-rose-600 transition-colors duration-200">
              <ShoppingBag className="h-6 w-6" />
            </button>
            <button className="p-2 text-gray-700 hover:text-rose-600 transition-colors duration-200">
              <User className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-700 hover:text-rose-600 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <div className="pb-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>
              </div>
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-rose-600 transition-colors duration-200">
                Home
              </a>
              <a href="#gallery" className="block px-3 py-2 text-gray-700 hover:text-rose-600 transition-colors duration-200">
                Gallery
              </a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-rose-600 transition-colors duration-200">
                About
              </a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-rose-600 transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}