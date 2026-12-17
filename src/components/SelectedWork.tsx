// import { ArrowRight } from "lucide-react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import { useScrollAnimation } from "@/hooks/useScrollAnimation";
// import scalingReview from "@/assets/project-scaling-review.jpg";
// import jelpify from "@/assets/project-jelpify.jpg";
// import kireiz from "@/assets/project_KIREIZSPACE.png";
// import vectorArrow from "@/assets/vector-arrow.png";

// const projects = [
//   {
//     title: "Scaling-Review",
//     slug: "scaling-review",
//     description: "Designing a scalable review management experience for restaurants",
//     image: scalingReview,
//   },

//   // {
//   //   title: "Jelpify",
//   //   slug: "jelpify",
//   //   description: "Designing a scalable review management experience for restaurants",
//   //   image: jelpify,
//   // },
//   {
//     title: "KIREIZ FORM & SPACE",
//     slug: "kireiz-form-space",
//     description: "A web-based simulation platform for uniform coordination and table decoration rentals",
//     image: kireiz,
//   },
// ];

// const SelectedWork = () => {
//   const { ref, isVisible } = useScrollAnimation();
//   const navigate = useNavigate();

//   return (
//     <section id="work" className="py-20 px-6 md:px-16 lg:px-24 bg-background" ref={ref}>
//       <div className="max-w-4xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={isVisible ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.5 }}
//           className="flex items-center gap-3 mb-12"
//         >
//           <h2 className="font-handwritten text-3xl text-foreground">Selected Work</h2>
//           <img src={vectorArrow} alt="" className="w-10 opacity-50" />
//         </motion.div>

//         <div className="space-y-8">
//           {projects.map((project, i) => (
//             <motion.div
//               key={project.title}
//               initial={{ opacity: 0, y: 30 }}
//               animate={isVisible ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.5, delay: 0.15 * (i + 1) }}
//               className="group bg-work-card-bg rounded-2xl p-5 border border-dashed border-work-card-stroke hover:shadow-lg transition-all duration-500 cursor-pointer"
//               onClick={() => navigate(`/case-study/${project.slug}`)}
//             >
//               <div className="relative overflow-hidden rounded-xl mb-4">
//                 <img
//                   src={project.image}
//                   alt={project.title}
//                   className="w-full h-64 md:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
//                 />
//                 <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center">
//                   <span className="text-lg font-semibold text-white tracking-wide">View Project →</span>
//                 </div>
//               </div>
//               <div className="flex items-end justify-between">
//                 <div>
//                   <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
//                   <p className="text-sm text-muted-foreground mt-1 max-w-xs">{project.description}</p>
//                 </div>
//                 <button className="flex-shrink-0 w-10 h-10 rounded-full border border-dashed border-work-card-stroke flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-primary-foreground transition-all duration-300">
//                   <ArrowRight className="w-4 h-4" />
//                 </button>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SelectedWork;

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import scalingReview from "@/assets/project-scaling-review1.jpg";
import kireiz from "@/assets/project_kireizsp.png";
import vectorArrow from "@/assets/vector-arrow.png";

const projects = [
  {
    title: "Scaling-Review",
    slug: "scaling-review",
    description: "Designing a scalable review management experience for restaurants",
    image: scalingReview,
  },
  {
    title: "KIREIZ FORM & SPACE",
    slug: "kireiz-form-space",
    description:
      "A web-based simulation platform for uniform coordination and table decoration rentals",
    image: kireiz,
  },
  {
    title: "OTYKEN — Game UI/UX Design",
    slug: "otyken",
    description: "A handcrafted fantasy interface for an immersive RPG experience",
    image: "/otyken/p1-1.webp",
  },
];

const SelectedWork = () => {
  const { ref, isVisible } = useScrollAnimation();
  const navigate = useNavigate();

  return (
    <section
      id="work"
      className="py-16 sm:py-20 px-4 sm:px-6 md:px-16 lg:px-24 bg-background"
      ref={ref}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-10 sm:mb-12"
        >
          <h2 className="font-handwritten text-2xl sm:text-3xl text-foreground">
            Selected Work
          </h2>
          <img src={vectorArrow} alt="" className="w-8 sm:w-10 opacity-50" />
        </motion.div>

        <div className="space-y-6 sm:space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * (i + 1) }}
              className="group bg-work-card-bg rounded-2xl p-4 sm:p-5 border border-dashed border-work-card-stroke hover:shadow-lg transition-all duration-500 cursor-pointer"
              onClick={() => navigate(`/case-study/${project.slug}`)}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-xl mb-4 h-[300px] sm:h-[420px] md:h-[550px]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center">
                  <span className="text-base sm:text-lg font-semibold text-white tracking-wide">
                    View Project →
                  </span>
                </div>
              </div>

              {/* Text */}
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mt-1 max-w-xs sm:max-w-sm">
                    {project.description}
                  </p>
                </div>

                <button className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-dashed border-work-card-stroke flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-primary-foreground transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;