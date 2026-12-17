import { motion } from "framer-motion";
import uniformDesigner from "@/assets/uniform-designer.png";
import tableVenue from "@/assets/table-venue.png";
import paperBg from "@/assets/paper-bg.png";

const HeroSection = () => {
  return (
    <section
      id="overview"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundImage: `url(${paperBg})`, backgroundSize: "cover" }}
    >
      {/* background gradient */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/20 to-transparent" />
      </div>

      <div className="container mx-auto px-6 lg:px-16 relative z-10 py-20">

        {/* TEXT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mb-12"
        >

          {/* label */}
          <p className="text-[#bd5930] font-bold tracking-widest uppercase text-xs mb-4">
            UX Case Study
          </p>

          {/* hero title */}
          <h1 className="font-handwritten text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
            KIREIZ FORM <span className="opacity-50">&</span> SPACE
          </h1>

          {/* description */}
          <p className="text-muted-foreground text-base leading-relaxed max-w-xl">
            Designing a visual simulation platform to reduce ordering errors in
            bulk uniforms and event rentals.
          </p>

          {/* meta info */}
          <div className="flex flex-wrap gap-6 mt-10">

            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-wider">
                Role
              </p>
              <p className="text-foreground text-sm mt-1">
                UX/UI Designer
              </p>
            </div>

            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-wider">
                Timeline
              </p>
              <p className="text-foreground text-sm mt-1">
                4 Months
              </p>
            </div>

            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-wider">
                Platform
              </p>
              <p className="text-foreground text-sm mt-1">
                Web (Responsive)
              </p>
            </div>

            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-wider">
                Type
              </p>
              <p className="text-foreground text-sm mt-1">
                B2B / B2C SaaS
              </p>
            </div>

          </div>
        </motion.div>

        {/* IMAGES */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl"
        >

          <div className="rounded-xl overflow-hidden shadow-lg border border-dashed border-work-card-stroke">
            <img
              src={uniformDesigner}
              alt="KIREIZ FORM - Uniform Designer Interface"
              className="w-full h-auto"
            />
          </div>

          <div className="rounded-xl overflow-hidden shadow-lg border border-dashed border-work-card-stroke">
            <img
              src={tableVenue}
              alt="KIREIZ SPACE - Table Venue Simulation"
              className="w-full h-auto"
            />
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;