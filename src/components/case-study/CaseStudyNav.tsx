import { useState, useEffect } from "react";

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "impact", label: "Impact" },
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "user-flow", label: "User Flow" },
  { id: "kireiz-form", label: "FORM" },
  { id: "kireiz-space", label: "SPACE" },
  { id: "dashboard", label: "Dashboard" },
  { id: "reflection", label: "Reflection" },

];

const CaseStudyNav = () => {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const handleScroll = () => {
      for (const item of navItems) {
        const el = document.getElementById(item.id);

        if (!el) continue;

        const rect = el.getBoundingClientRect();

        if (
          rect.top <= window.innerHeight * 0.4 &&
          rect.bottom >= window.innerHeight * 0.4
        ) {
          setActive(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3 items-end">

      {navItems.map((item) => {
        const isActive = active === item.id;

        return (
          <button
            key={item.id}
            onClick={() => handleClick(item.id)}
            className="group flex items-center gap-3 justify-end"
          >
            {/* Label */}
            <span
              className={`
                text-[11px] text-muted-foreground whitespace-nowrap
                transition-all duration-300
                ${isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"}
                group-hover:opacity-100 group-hover:translate-x-0
              `}
            >
              {item.label}
            </span>

            {/* Dot */}
            <span
              className={`
                w-2.5 h-2.5 rounded-full transition-all duration-300
                ${isActive ? "bg-foreground scale-125" : "bg-border"}
                group-hover:scale-125
              `}
            />
          </button>
        );
      })}

    </div>
  );
};

export default CaseStudyNav;
