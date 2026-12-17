import { Instagram } from "lucide-react";
import { motion } from "framer-motion";
import profileImg from "@/assets/profile-illustration.jpg";
import paperBg from "@/assets/paper-bg.png";
import vectorArrow from "@/assets/vector-arrow.png";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen px-6 py-8 md:px-16 lg:px-24 overflow-hidden"
      style={{ backgroundImage: `url(${paperBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      {/* Nav */}
      <nav className="flex items-center justify-between mb-16">
        <span className="font-handwritten text-xl md:text-2xl text-nav-color">
          Akanksha Soni
        </span>

        <a
          href="/Akanksha_Soni_UIUX_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border border-dashed border-dashed-border px-5 py-2 text-sm font-medium text-nav-color transition-all hover:bg-foreground hover:text-primary-foreground"
        >
          Resume
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
        </a>
      </nav>

      {/* Hero Content */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 max-w-6xl mx-auto">
        <div className="flex-1 space-y-6">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
            >
              Hey! I'm
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="font-handwritten text-4xl md:text-5xl lg:text-6xl text-foreground mt-2"
            >
              {"{Akanksha "}
              <span className="font-bold">Soni</span>
              {"}"}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="text-muted-foreground max-w-md text-base leading-relaxed"
          >
            <span className="font-semibold text-sub-color">UI/UX designer</span> specialising in clear, scalable web products
            for complex, role-based platforms. I solve usability and clarity
            challenges through deep user understanding, structured UX
            thinking, and component-driven interface design.
          </motion.p>

          {/* Vector arrow decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <img src={vectorArrow} alt="" className="w-24 opacity-50" />
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center gap-4 pt-4"
          >
            <a
              href="https://www.instagram.com/uiux.akanksha?igsh=MTRvMHRpYXIycDNzdQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-[#C95A2E] border-dashed flex items-center justify-center text-[#C95A2E] hover:bg-[#C95A2E] hover:text-primary-foreground transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.behance.net/akankshasoni4?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAQdOeVleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAac-RHu50SuxDSrHpWqr9hR7KFYqTLSOlg2zCdeY4QnJI_-0tG0HXdQnZSSa2g_aem_jx1BakoffCPti3eMjc9rLw"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-dashed border-[#C95A2E] flex items-center justify-center text-[#C95A2E] hover:bg-[#C95A2E] hover:text-primary-foreground transition-colors"
              aria-label="Behance"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
              </svg>
            </a>
            <a
              href="https://dribbble.com/AKKU_09"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-dashed border-[#C95A2E] flex items-center justify-center text-[#C95A2E] hover:bg-[#C95A2E] hover:text-primary-foreground transition-colors"
              aria-label="Dribbble"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.375 0 0 5.375 0 12s5.375 12 12 12 12-5.375 12-12S18.625 0 12 0zm7.938 5.563a10.18 10.18 0 0 1 2.312 6.375c-.338-.063-3.725-.75-7.125-.325-.075-.175-.137-.363-.213-.55a26.1 26.1 0 0 0-.662-1.475c3.75-1.537 5.45-3.738 5.688-4.025zM12 1.75c2.675 0 5.113 1.038 6.938 2.725-.188.263-1.713 2.35-5.35 3.7A49.3 49.3 0 0 0 9.85 2.013 10.26 10.26 0 0 1 12 1.75zM8.025 2.7a47 47 0 0 1 3.725 6.1C7.55 9.95 3.625 9.925 3.125 9.913A10.3 10.3 0 0 1 8.025 2.7zM1.75 12v-.313c.488.013 5.063.075 9.55-1.188.263.513.513 1.038.75 1.563-.125.038-.263.075-.388.113-4.675 1.5-7.15 5.613-7.4 6.025A10.17 10.17 0 0 1 1.75 12zm3.738 7.75c.163-.275 2.013-3.35 7.013-5.025.013 0 .025-.013.038-.013a43.5 43.5 0 0 1 1.925 6.838A10.2 10.2 0 0 1 12 22.25a10.18 10.18 0 0 1-6.512-2.5zm8.488 1.663a45.2 45.2 0 0 0-1.813-6.488c2.975-.475 5.575.313 5.925.425a10.24 10.24 0 0 1-4.112 6.063z" />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Profile Image with dashed peach border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="relative flex-shrink-0"
        >
          <div className="relative w-56 h-64 md:w-72 md:h-80">
            <div className="absolute 
              w-[103%] h-[103%] 
              border-2 border-[#C95A2E] 
              border-dashed 
              bg-[#e9e7e4]
              rounded-xl 
              rotate-[-9deg] 
              top-0 left-0" />
            <img
              src={profileImg}
              alt="Akanksha Soni"
              className="relative w-full h-full object-cover rounded grayscale"
            />
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default HeroSection;
