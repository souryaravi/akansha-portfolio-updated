import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import vectorArrow from "@/assets/vector-arrow.png";

const experiences = [
  {
    period: "Feb 2026 - Present",
    title: "UI/UX Designer at Mxpertz Infolabs",
    points: [
      "Design web, mobile, SaaS and game interfaces, translating client requirements into user flows, wireframes, responsive layouts and high-fidelity prototypes.",
      "Create reusable Figma components, variants and design patterns for consistent product experiences.",
      "Design complex dashboards, data-heavy interfaces and gameplay UI systems, including HUDs, character management and progression screens.",
      "Create graphic design assets, logos, illustrations, custom icons and supporting visual assets.",
      "Collaborate with clients and developers, refine designs based on feedback and prepare implementation-ready assets.",
    ],
  },
  {
    period: "June 2025 - Jan 2026",
    title: "UI/UX designer at DigiPrima Technology",
    points: [
      "Led end-to-end UI/UX design for multiple web and mobile client projects, from requirement gathering to final delivery.",
      "Designed dashboards and responsive interfaces aligned with client requirements and business goals.",
      "Created logos, brochures, and business cards for consistent brand identity.",
      "Collaborated directly with clients to gather feedback, iterate designs, and deliver user-centred solutions.",
    ],
  },
  {
    period: "Nov 2021 - Oct 2023",
    title: "Risk Analyst at TaskUs",
    points: [
      "Examined user-generated content for patterns to enhance usability of the platform with a more empathetic view of users to direct the solution.",
      "Identified risks and optimized workflows, essential pillars of UX research and usability testing.",
    ],
  },
];

const ExperienceSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-20 px-6 md:px-16 lg:px-24 bg-[#ffffff]" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <h2 className="font-handwritten text-3xl text-foreground">Experience</h2>
          <img src={vectorArrow} alt="" className="w-10 opacity-50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card border border-dashed border-dashed-border rounded-2xl p-6 md:p-8"
        >
          {experiences.map((exp, i) => (
            <div key={i} className={i > 0 ? "mt-8 pt-8 border-t border-dashed border-work-card-stroke" : ""}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full border border-dashed border-[#C95A2E] flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[#C95A2E]" />
                </div>
                <span className="text-sm text-muted-foreground">{exp.period}</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-4">{exp.title}</h3>
              <ul className="space-y-3">
                {exp.points.map((point, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
