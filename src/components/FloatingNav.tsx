
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import profileImg from "@/assets/profile-illustration.jpg";

const navItems = [
  { id: "home", label: "Home", href: "/#hero", sectionId: "hero" },
  { id: "work", label: "Work", href: "/#work", sectionId: "work" },
  { id: "about", label: "About", href: "/#about", sectionId: "about" },
  { id: "contact", label: "Contact", href: "/#contact", sectionId: "contact" },
];

const icons: Record<string, JSX.Element | null> = {
  home: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  work: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  about: null,
  contact: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 5L2 7" />
    </svg>
  ),
};

const FloatingNav = () => {
  const [active, setActive] = useState("home");
  const [visible, setVisible] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!isHome) {
      setVisible(false);
      return;
    }

    const handleScroll = () => {
      // Hide navbar as soon as the user scrolls down from the top
      setVisible(window.scrollY < 50);

      // Active section detection
      let current = "home";
      navItems.forEach((item) => {
        const el = document.getElementById(item.sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            current = item.id;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleClick = (item: typeof navItems[0]) => {
    if (isHome) {
      const el = document.getElementById(item.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(item.href);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-6 sm:bottom-8 left-0 right-0 z-50 flex justify-center px-4 pb-safe"
        >
          <div className="flex items-center gap-2 sm:gap-3 bg-white/70 backdrop-blur-xl border border-neutral-300 rounded-full px-4 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">

            {navItems.map((item) => {
              const isActive = active === item.id;

              return (
                <div
                  key={item.id}
                  className="relative flex flex-col items-center group"
                >

                  {/* Label */}
                  {/* Label (show only on hover) */}
                  <span
                    className="absolute -top-7 text-[11px] text-neutral-600 whitespace-nowrap 
  opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    {item.label}
                  </span>

                  {/* Button */}
                  <button
                    onClick={() => handleClick(item)}
                    aria-label={item.label}
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300
                    ${isActive
                        ? "bg-black text-white"
                        : "border border-dashed border-neutral-400 text-black hover:bg-black hover:text-white"
                      }
                    ${item.id === "about" ? "overflow-hidden" : ""}
                    `}
                  >
                    {item.id === "about" ? (
                      <img
                        src={profileImg}
                        alt=""
                        className={`w-full h-full object-cover ${isActive ? "" : "grayscale"
                          }`}
                      />
                    ) : (
                      icons[item.id]
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingNav;
