import React, { useState, useEffect, useRef, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/img/logo.png';
import { ProductsContext } from '../context/ProductContext.jsx';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSubmenuOpen, setIsMobileSubmenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const lastScrollYRef = useRef(0);
  const mobileMenuRef = useRef(null);
  const mobileMenuBtnRef = useRef(null);
  const searchContainerRef = useRef(null);

  // --- حالات البحث الذكي ---
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  // جلب المنتجات من الكونتكست
  const { products } = useContext(ProductsContext);
  const allProducts = Array.isArray(products) ? products : [];

  const categories = [
    'العناية بالشعر',
    'العناية بالبشرة',
    'العناية بالجسم',
    'العناية الشخصية',
    'المكياج والاكسسوارات',
    'العناية بالأطفال',
    'المستلزمات والمكملات',
  ];

  // دالة البحث الذكي مع تقنية الـ Debounce
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
      setIsSearchOpen(false);
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      const query = searchTerm.toLowerCase();

      const matched = allProducts.filter((p) => {
        const title = p?.title || p?.name || '';
        return String(title).toLowerCase().includes(query);
      });

      matched.sort((a, b) => {
        const titleA = String(a?.title || a?.name || '').toLowerCase();
        const titleB = String(b?.title || b?.name || '').toLowerCase();

        const aStarts = titleA.startsWith(query);
        const bStarts = titleB.startsWith(query);
        if (aStarts && !bStarts) return -1;
        if (!aStarts && bStarts) return 1;
        return 0;
      });

      setSearchResults(matched);
      setIsSearchOpen(true);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, allProducts]);

  // إغلاق قوائم البحث عند الضغط خارج حاوية البحث
  useEffect(() => {
    if (!isSearchOpen && !isMobileSearchOpen) return;

    function handleClickOutsideSearch(event) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsSearchOpen(false);
        setIsMobileSearchOpen(false);
      }
    }

    document.addEventListener('click', handleClickOutsideSearch);
    return () => {
      document.removeEventListener('click', handleClickOutsideSearch);
    };
  }, [isSearchOpen, isMobileSearchOpen]);

  // إغلاق قائمة الموبايل عند الضغط خارجها
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    function handleClickOutsideMenu(event) {
      const clickedInsideMenu =
        mobileMenuRef.current && mobileMenuRef.current.contains(event.target);
      const clickedMenuButton =
        mobileMenuBtnRef.current && mobileMenuBtnRef.current.contains(event.target);

      if (!clickedInsideMenu && !clickedMenuButton) {
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener('click', handleClickOutsideMenu);
    return () => {
      document.removeEventListener('click', handleClickOutsideMenu);
    };
  }, [isMobileMenuOpen]);

  // إظهار وإخفاء الهيدر المثبت مع التمرير
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const controlNavbar = () => {
      if (isMobileMenuOpen || isMobileSearchOpen) {
        setShowNavbar(true);
        lastScrollYRef.current = window.scrollY;
        return;
      }

      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      if (currentScrollY < 50) {
        setShowNavbar(true);
      } else if (currentScrollY < lastScrollYRef.current) {
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollYRef.current) {
        setShowNavbar(false);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', controlNavbar, { passive: true });
    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [isMobileMenuOpen, isMobileSearchOpen]);

  const navLinkClass =
    'relative py-1 hover:text-blue-600 transition-colors duration-300 after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-blue-600 after:scale-x-0 after:origin-right after:transition-transform after:duration-500 hover:after:scale-x-100 hover:after:origin-left';

  return (
    <div
      lang="ar"
      dir="rtl"
      className={`bg-gradient-to-b from-[#659287] to-[#CFECF3] w-full font-['Cairo',sans-serif] sticky top-0 z-[999] transition-all duration-500 ease-in-out ${
        showNavbar ? 'translate-y-0 opacity-100' : '-translate-y-[120%] opacity-0'
      } ${isScrolled ? 'shadow-[0_10px_40px_rgba(0,0,0,0.08)]' : ''}`}
    >
      {/* Main Navbar */}
      <header className="bg-transparent relative z-[999]">
        <div className="w-full px-0 lg:px-8">
          <div className="w-full flex items-center justify-between h-20 px-1">
            {/* Mobile Menu Button */}
            <div className="flex items-center xl:hidden">
              <button
                ref={mobileMenuBtnRef}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMobileMenuOpen((prev) => !prev);
                }}
                className="text-gray-800 hover:text-blue-600 focus:outline-none p-2 transition-colors duration-300"
              >
                <i
                  className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl transition-transform duration-300`}
                ></i>
              </button>
            </div>

            {/* Logo */}
            <div className="flex items-center">
              <Link
                to="/"
                className="text-2xl font-bold tracking-tight text-blue-900 flex items-center gap-1"
              >
                <span className="text-gray-800 mt-1">Store</span>
                <img src={logo} className="h-15 w-13 rounded-md" alt="Mekkah Logo" />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center space-x-6 space-x-reverse text-sm font-semibold text-gray-800">
              <Link to="/" className={navLinkClass}>
                الرئيسية
              </Link>
              <a href="#" className={navLinkClass}>
                قائمة الشركات
              </a>
              <Link to="/all-products" className={navLinkClass}>
                كل المنتجات
              </Link>

              {/* قائمة الأقسام بحركة الدوران المنظوري 3D */}
              <div className="relative group cursor-pointer py-2">
                <div className="flex items-center gap-1 hover:text-blue-600 transition-colors duration-300">
                  <span>الأقسام</span>
                  <i className="fa-solid fa-chevron-down text-xs transition-transform duration-300 group-hover:rotate-180"></i>
                </div>

                <div className="absolute top-full right-0 w-56 bg-white shadow-[0_10px_60px_rgba(0,0,0,0.08)] rounded-b-xl py-2 border border-gray-100 z-[999] opacity-0 invisible translate-y-1 [perspective:500px] [transform:rotateX(-20deg)] origin-top transition-all duration-300 ease-linear group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:[transform:rotateX(0deg)]">
                  {categories.map((category) => (
                    <a
                      key={category}
                      href="#"
                      className="flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50/70 hover:text-blue-600 hover:pr-5 transition-all duration-200 border-b last:border-b-0 border-gray-100/80"
                    >
                      <span>{category}</span>
                      <i className="fa-solid fa-angle-left text-[11px] opacity-60"></i>
                    </a>
                  ))}
                </div>
              </div>

              <Link to="/about" className={navLinkClass}>
                من نحن
              </Link>
              <Link to="/returnpolicy" className={navLinkClass}>
                سياسة الاستبدال والاسترجاع
              </Link>
              <Link to="/contact" className={`${navLinkClass} mr-3`}>
                اتصل بنا
              </Link>
            </nav>

            {/* Search Bar (Desktop) */}
            <div
              className="hidden md:flex items-center flex-1 max-w-xs mx-6 relative"
              ref={searchContainerRef}
            >
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="البحث عن المنتجات"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={() => searchTerm.trim() && setIsSearchOpen(true)}
                  className="w-full bg-white/20 backdrop-blur-sm text-sm text-gray-800 rounded-full py-2 pr-4 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-white/50 transition"
                />
                <button
                  type="button"
                  onClick={() => searchTerm.trim() && setIsSearchOpen(true)}
                  className="absolute left-3 top-2 text-blue-600 hover:text-blue-800 transition"
                >
                  <i className="fa-solid fa-magnifying-glass"></i>
                </button>
              </div>

              {/* القائمة المنسدلة للديسكتوب */}
              {isSearchOpen && (
                <div className="absolute top-full right-0 left-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-[999] max-h-80 overflow-y-auto transition-all duration-300">
                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                      {searchResults.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchTerm('');
                            navigate(`/product/${product.id}`);
                          }}
                          className="flex items-center gap-3 p-2.5 hover:bg-blue-50 cursor-pointer transition"
                        >
                          <img
                            src={product.thumbnail || product.image}
                            alt={product.title || product.name}
                            className="w-10 h-10 object-cover rounded-lg border"
                          />
                          <div className="flex-1 text-right">
                            <h4 className="text-xs font-bold text-gray-800 line-clamp-1">
                              {product.title || product.name}
                            </h4>
                            <span className="text-xs font-extrabold text-blue-600">
                              ${product.price}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-500">
                      <p className="text-xs font-bold text-gray-600">لا يوجد نتائج</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Action Icons */}
            <div className="flex items-center space-x-1 space-x-reverse">
              <Link
                to="/cart"
                className="flex items-center gap-1 bg-white/20 backdrop-blur-sm border border-white/50 rounded-md px-2.5 py-1.5 cursor-pointer hover:bg-white transition duration-300"
              >
                <span className="text-xs font-semibold text-gray-800">EGP 00.00</span>
                <div className="relative bg-blue-600 text-white rounded p-1">
                  <i className="fa-solid fa-cart-shopping text-xs"></i>
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    3
                  </span>
                </div>
              </Link>

              <Link
                to="/Login"
                className="sm:flex text-gray-800 hover:text-blue-600 p-2 items-center justify-center rounded-full hover:bg-white/60 transition duration-300"
              >
                <i className="fa-regular fa-user text-lg"></i>
              </Link>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMobileSearchOpen((prev) => !prev);
                }}
                className="xl:hidden text-gray-800 hover:text-blue-600 p-2 transition"
              >
                <i className="fa-solid fa-magnifying-glass text-lg"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar Expanded */}
        {isMobileSearchOpen && (
          <div
            className="md:hidden px-4 pb-3 bg-white/95 backdrop-blur-md shadow-md border-t border-gray-100 relative z-[999]"
            ref={searchContainerRef}
          >
            <div className="relative w-full" style={{ marginTop: '9px' }}>
              <input
                type="text"
                placeholder="البحث عن المنتجات"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-100 text-base text-gray-800 rounded-full py-2 pr-4 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => searchTerm.trim() && setIsSearchOpen(true)}
                className="absolute left-3 top-1.5 text-blue-600"
              >
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </div>

            {isSearchOpen && (
              <div className="absolute right-4 left-4 mt-1 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-[999] max-h-60 overflow-y-auto">
                {searchResults.length > 0 ? (
                  <div className="divide-y divide-gray-100">
                    {searchResults.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setIsMobileSearchOpen(false);
                          setSearchTerm('');
                          navigate(`/product/${product.id}`);
                        }}
                        className="flex items-center gap-3 p-2.5 hover:bg-blue-50 cursor-pointer"
                      >
                        <img
                          src={product.thumbnail || product.image}
                          alt={product.title || product.name}
                          className="w-9 h-9 object-cover rounded-lg border"
                        />
                        <div className="flex-1 text-right">
                          <h4 className="text-xs font-bold text-gray-800 line-clamp-1">
                            {product.title || product.name}
                          </h4>
                          <span className="text-xs font-extrabold text-blue-600">
                            ${product.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-gray-500">
                    <p className="text-xs font-bold text-gray-600">لا يوجد نتائج</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </header>

      {/* Mobile Drawer Menu with Slide & Backdrop Animation */}
      <div
        className={`fixed inset-0 z-[1000] xl:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'visible opacity-100 pointer-events-auto'
            : 'invisible opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop Overlay */}
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className={`fixed inset-0 bg-black/50 transition-opacity duration-500 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Sliding Drawer */}
        <div
          ref={mobileMenuRef}
          className={`fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-[#1C1C1C] text-white shadow-2xl p-5 overflow-y-auto transition-transform duration-500 ease-in-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 text-lg font-bold text-white"
            >
              <img src={logo} className="h-9 w-9 rounded-md" alt="Mekkah Logo" />
              <span>Store</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white/80 hover:text-orange-400 p-1.5 transition"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>

          <div className="space-y-1 divide-y divide-white/10">
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              to="/"
              className="block py-2.5 text-sm font-medium text-white hover:text-orange-400 transition"
            >
              الرئيسية
            </Link>
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              to="/Companies"
              className="block py-2.5 text-sm font-medium text-white hover:text-orange-400 transition"
            >
              قائمة الشركات
            </Link>
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              to="/all-products"
              className="block py-2.5 text-sm font-medium text-white hover:text-orange-400 transition"
            >
              كل المنتجات
            </Link>
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              to="/About"
              className="block py-2.5 text-sm font-medium text-white hover:text-orange-400 transition"
            >
              من نحن
            </Link>

            {/* Submenu Accordion with Arrow Rotation */}
            <div className="py-1">
              <button
                type="button"
                onClick={() => setIsMobileSubmenuOpen((prev) => !prev)}
                className="w-full flex items-center justify-between py-2 text-sm font-medium text-white hover:text-orange-400 transition"
              >
                <span>الأقسام</span>
                <span
                  className={`w-7 h-7 rounded bg-orange-500 text-white flex items-center justify-center transition-transform duration-300 ${
                    isMobileSubmenuOpen ? 'rotate-90 bg-white text-orange-500' : 'rotate-0'
                  }`}
                >
                  <i className="fa-solid fa-chevron-left text-xs"></i>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isMobileSubmenuOpen ? 'max-h-96 opacity-100 pt-1 pb-2' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pr-3 space-y-1 border-r border-white/15">
                  {categories.map((category) => (
                    <a
                      key={category}
                      href="#"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1.5 px-2 text-xs text-white/85 hover:text-orange-400 rounded transition"
                    >
                      {category}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              to="/ReturnPolicy"
              className="block py-2.5 text-sm font-medium text-white hover:text-orange-400 transition"
            >
              سياسة الاستبدال والاسترجاع
            </Link>
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              to="/Contact"
              className="block py-2.5 text-sm font-medium text-white hover:text-orange-400 transition"
            >
              اتصل بنا
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}