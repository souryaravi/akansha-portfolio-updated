import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import paperBg from "@/assets/paper-bg.png";
import vectorArrow from "@/assets/vector-arrow.png";

const tools = [
  { name: "Figma", color: "bg-foreground", icon: (
    <svg className="w-7 h-7" viewBox="0 0 38 57" fill="none">
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE"/>
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83"/>
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262"/>
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/>
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/>
    </svg>
  )},
  { name: "Adobe XD", color: "bg-foreground", icon: (
    <span className="text-lg font-bold text-primary-foreground">Xd</span>
  )},
  { name: "Photoshop", color: "bg-[#001e36]", icon: (
    <span className="text-lg font-bold text-[#31a8ff]">Ps</span>
  )},
  { name: "Adobe Illustrator", color: "bg-[#330000]", icon: (
    <span className="text-lg font-bold text-[#ff9a00]">Ai</span>
  )},
  { name: "HTML & CSS", color: "bg-foreground", icon: (
    <span className="text-lg font-bold text-primary-foreground">&lt;/&gt;</span>
  )},
  { name: "Bootstrap", color: "bg-[#7952b3]", icon: (
    <span className="text-xl font-bold text-primary-foreground">B</span>
  )},
  { name: "Canva", color: "bg-gradient-to-br from-[#00c4cc] via-[#7d2ae8] to-[#7d2ae8]", icon: (
    <span className="text-lg font-bold text-primary-foreground font-handwritten">Canva</span>
  )},
  { name: "Notion", color: "bg-foreground", icon: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L18.19 2.01c-.466-.373-.84-.186-1.866-.093l-12.61.84c-.466.046-.56.28-.374.466l1.12.985zM5.252 7.697v13.89c0 .747.373 1.027 1.213.98l14.523-.84c.84-.047.934-.56.934-1.167V6.857c0-.607-.233-.934-.747-.887l-15.176.887c-.56.047-.747.327-.747.84zM18.6 8.163c.093.42 0 .84-.42.887l-.7.14v10.264c-.607.327-1.167.514-1.633.514-.747 0-.934-.234-1.494-.934l-4.577-7.186v6.952l1.447.327s0 .84-1.167.84l-3.22.187c-.093-.187 0-.653.327-.747l.84-.213V9.656L6.07 9.563c-.094-.42.14-1.027.793-1.073l3.547-.234 4.76 7.28V9.096l-1.213-.14c-.094-.514.28-.887.747-.934l3.893-.234z"/>
    </svg>
  )},
  { name: "ChatGPT", color: "bg-foreground", icon: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.998 5.998 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"/>
    </svg>
  )},
  { name: "Framer", color: "bg-foreground", icon: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
      <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"/>
    </svg>
  )},
];

const ToolkitSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      className="py-20 px-6 md:px-16 lg:px-24"
      style={{ backgroundImage: `url(${paperBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      ref={ref}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <img src={vectorArrow} alt="" className="w-10 opacity-50 rotate-180" />
          <h2 className="font-handwritten text-3xl text-foreground">My Toolkit</h2>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-5 gap-6">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-2xl ${tool.color} flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:shadow-md`}>
                {tool.icon}
              </div>
              <span className="text-xs text-muted-foreground text-center">{tool.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolkitSection;
