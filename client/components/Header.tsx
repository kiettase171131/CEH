import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="font-bold text-lg text-primary hidden sm:inline">CEH Software</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Trang chủ
            </Link>
            <Link
              to="/employee-stats"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Thống kê nhân viên
            </Link>
            <a
              href="https://cehsoft.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Về chúng tôi
            </a>
          </nav>

          {/* Contact Button */}
          <div className="hidden md:block">
            <a
              href="https://cehsoft.com/lien-he"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition-colors"
            >
              Liên hệ
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Trang chủ
            </Link>
            <Link
              to="/employee-stats"
              className="text-gray-700 hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Thống kê nhân viên
            </Link>
            <a
              href="https://cehsoft.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-primary transition-colors font-medium py-2"
            >
              Về chúng tôi
            </a>
            <a
              href="https://cehsoft.com/lien-he"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-full font-medium transition-colors inline-block mt-2"
            >
              Liên hệ
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
