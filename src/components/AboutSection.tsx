import { motion, useInView } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useRef, useState } from "react";
import aboutPhoto from "@/assets/about-photo.jpg";
import galleryTemple from "@/assets/gallery-temple.jpg";
import artworkShiva from "@/assets/artwork-shiva.jpg";
import artworkKrishna from "@/assets/artwork-krishna.jpg";
import vectorArrow from "@/assets/vector-arrow.png";

const ease = [0.22, 1, 0.36, 1] as const;

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [imgHovered, setImgHovered] = useState(false);

  return (
    <section id="about" className="py-20 px-6 md:px-16 lg:px-24 bg-about-bg" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <h2 className="font-handwritten text-3xl text-foreground">About me</h2>
          <img src={vectorArrow} alt="" className="w-10 opacity-50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-[1.9fr_1fr] gap-8 md:gap-16 items-start"
        >
          {/* Text Card */}
          <div className="flex-1 bg-card border border-dashed border-work-card-stroke rounded-2xl p-6 md:p-8">
            <h3 className="font-handwritten font-bold text-xl text-foreground mb-4 italic">
              The Mind Behind the Pixels and the Process
            </h3>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                My approach to UX is strongly shaped by my early professional
                experience in the BPO industry, where I spent three years working
                closely with customers, systems, and high-pressure business workflows.
              </p>
              <p>
                That experience taught me how real users behave when they're
                frustrated, short on time, or confused. Insights that now guide how I
                design interfaces, flows, and dashboards.
              </p>
              <p>
                As a UI/UX Designer, I enjoy working on structured, system-driven
                products like SaaS platforms and dashboards, where clarity, hierarchy,
                and usability directly impact business outcomes. I'm detail-oriented,
                collaborative with developers, and focused on building designs that work
                in real-world conditions.
              </p>
            </div>
          </div>

          {/* Photo Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease, delay: 0.5 }}
            className="flex justify-center md:justify-end mt-8 md:mt-0"
          >
            <div className="relative group">
              <motion.div
                className="w-72 h-96 overflow-hidden shadow-lg"
                onMouseEnter={() => setImgHovered(true)}
                onMouseLeave={() => setImgHovered(false)}
                animate={{
                  borderRadius: imgHovered ? "50% 50% 50% 50%" : "16px",
                  scale: imgHovered ? 1.05 : 1,
                  rotate: imgHovered ? 3 : 0,
                  boxShadow: imgHovered
                    ? "0 25px 50px rgba(0,0,0,0.15)"
                    : "0 10px 30px rgba(0,0,0,0.08)",
                }}
                transition={{ duration: 0.6, ease }}
                style={{ cursor: "pointer" }}
              >
                <motion.img
                  src={aboutPhoto}
                  alt="Akanksha Soni"
                  className="w-full h-full object-cover object-[center_20%]"
                  animate={{
                    scale: imgHovered ? 1.15 : 1,
                    filter: imgHovered ? "grayscale(0%)" : "grayscale(100%)",
                  }}
                  transition={{ duration: 0.6, ease }}
                />
              </motion.div>

              {/* Decorative ring on hover */}
              <motion.div
                className="absolute inset-x-0 inset-y-0 w-72 h-96 rounded-full border-2 border-accent pointer-events-none"
                animate={{
                  opacity: imgHovered ? 1 : 0,
                  scale: imgHovered ? 1.12 : 0.9,
                  rotate: imgHovered ? -6 : 0,
                }}
                transition={{ duration: 0.5, ease, delay: 0.05 }}
              />

              {/* Info overlay */}
              <motion.div
                className="absolute bottom-4 left-4 right-4 bg-foreground/70 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center justify-center z-10"
                animate={{
                  opacity: imgHovered ? 0 : 1,
                  y: imgHovered ? 20 : 0,
                  scale: imgHovered ? 0.9 : 1,
                }}
                transition={{ duration: 0.35, ease }}
              >
                <div className="text-center">
                  <p className="text-primary-foreground font-serif font-medium text-sm">
                    Akanksha Soni
                  </p>
                  <p className="text-primary-foreground/70 text-xs">
                    akanksha06soni@gmail.com
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 relative"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="rounded-xl overflow-hidden border border-dashed border-work-card-stroke">
              <img src={galleryTemple} alt="Temple architecture" className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="rounded-xl overflow-hidden border border-dashed border-work-card-stroke row-span-2 flex items-center justify-center bg-card p-4">
              <div className="text-center">
                <div className="font-handwritten text-lg text-warm-gray mb-2">✦ ✦ ✦</div>
                <img src={artworkKrishna} alt="Krishna artwork" className="w-full h-64 object-cover grayscale rounded-lg hover:grayscale-0 transition-all duration-500" />
                <p className="font-handwritten text-sm text-warm-gray mt-2">@_pureartistry_</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden border border-dashed border-work-card-stroke">
              <img src={artworkShiva} alt="Shiva Parvati artwork" className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
