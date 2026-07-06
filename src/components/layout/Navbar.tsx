import { useCartStore } from "@/store/useCartStore";
import { ShoppingCart, Heart, Search, User, Globe } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
   const { t, i18n } = useTranslation();

  const { cart } = useCartStore();
  const totalItems = cart.reduce(
      (sum, item) => sum + item.cartQuantity,
      0
  );

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(nextLang);
  };



  const links = [
    { title: "Products", url: "/products" },
    // { title: "من نحن", url: "/about" },
    // { title: "أطلب لوحتك", url: "/contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
  <>
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-500 bg px-3  ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl shadow-lg border-b border-gray-200/50"
          : "bg-dark/20 backdrop-blur-2xl border-white/10 shadow-md"
      }`}
    >
      <div
        className={`max-w-[1450px] mx-auto flex items-center justify-between px-2 transition-all duration-300 ${
          isScrolled ? "h-20" : "h-24"
        }`}
      >
        {/* Logo */}
        <Link to="/">
          <img
            src="/images/logo.webp"
            alt="Logo"
            className={`transition-all duration-300 ${
              isScrolled ? "w-12" : "w-16"
            } hover:scale-105`}
          />
        </Link>

        {/* Menu */}
        <ul className="hidden lg:flex items-center gap-10 text-[15px] font-medium text-primary">
          {links.map((item) => (
            <li key={item.title}>
              <Link
                to={item.url}
                className="relative after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:after:w-full hover:text-secondary"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSearchOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-gray-100 transition"
          >
            <Search size={20}   className="text-primary" />
          </button>

          <Link to={'/wishlist'} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-gray-100 transition">
            <Heart size={20} className="text-primary" />
          </Link>

          <Link to={'/shopping-cart'} className="relative flex h-11 w-11 items-center justify-center rounded-full hover:bg-gray-100 transition">
            <ShoppingCart size={20} className="text-primary" />
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white">
              {totalItems}
            </span>
          </Link>

            <Link to="login" className="hidden md:flex items-center gap-2 rounded-full  px-4 py-2  text-primary transition">
              <User size={18} />
              تسجيل الدخول
            </Link>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 text- font-semibold text-primary  cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{t('common.rtlToggle')}</span>
            </button>
        </div>

      </div>




      {/* Search */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          isSearchOpen ? "max-h-40 border-t" : "max-h-0"
        }`}
      >
        <div className="bg-white/90 backdrop-blur-xl">
          <div className="mx-auto max-w-5xl px-6 py-6">
            <div className="relative">
              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                autoFocus={isSearchOpen}
                type="text"
                placeholder="ابحث عن المنتجات..."
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-4 pl-14 pr-6 outline-none focus:border-primary focus:bg-white transition"
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  </>
);
};

export default Navbar;