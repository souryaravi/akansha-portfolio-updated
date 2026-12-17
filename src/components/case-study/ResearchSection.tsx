// import SectionWrapper from "./SectionWrapper";
// import affinityMap from "@/assets/affinity-map.png";
// import { Briefcase, Eye, Shield, TrendingUp } from "lucide-react";

// const ResearchSection = () => {
//   return (
//     <SectionWrapper className="bg-[#ffffff]" id="research">
//       <p className="text-[#bd5930] font-bold tracking-widest uppercase text-sm mb-4">
//         Research & Discovery
//       </p>
//       <h2 className="font-handwritten font-bold text-3xl md:text-5xl mb-14 max-w-3xl">
//         Understanding two distinct mental models
//       </h2>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
//         <div>
//           <div className="rounded-xl overflow-hidden shadow-lg border border-border">
//             <img src={affinityMap} alt="UX Research Affinity Map" className="w-full h-auto" />
//           </div>
//           <p className="text-sm text-muted-foreground mt-3 italic">
//             Affinity mapping from user interviews revealed shared pain points across both industries
//           </p>
//         </div>

//         {/* Persona Card */}
//         <div className="rounded-xl border border-border p-8 bg-[#f9f8f5]">
//           <div className="flex items-center gap-3 mb-6">
//             <div className="w-12 h-12 rounded-full bg-[#192e57] flex items-center justify-center">
//               <Briefcase className="w-5 h-5 text-primary-foreground" />
//             </div>
//             <div>
//               <h4 className="text-lg font-bold font-body">Yuki Tanaka</h4>
//               <p className="text-sm text-muted-foreground">Corporate Procurement Manager</p>
//             </div>
//           </div>

//           <div className="space-y-4 text-sm">
//             <div>
//               <p className="font-bold text-foreground mb-1">Goals</p>
//               <p className="text-muted-foreground">Order 200+ uniforms with brand consistency. Minimize revision cycles. Get approvals fast.</p>
//             </div>
//             <div>
//               <p className="font-bold text-foreground mb-1">Frustrations</p>
//               <p className="text-muted-foreground">"I can't tell if the fabric color will match our brand. Every order is a gamble."</p>
//             </div>
//             <div>
//               <p className="font-bold text-foreground mb-1">Needs</p>
//               <p className="text-muted-foreground">Visual preview before committing. Structured quote process. PDF exports for internal approvals.</p>
//             </div>
//           </div>

//           <div className="mt-6 pt-6 border-t border-border">
//             <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Shared insight across both user types</p>
//             <p className="text-foreground italic font-medium">
//               "Let me see what I'm ordering before I commit."
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Strategy */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//         {[
//           { icon: Eye, title: "Corporate Buyer", desc: "Thinks in quantities, budgets, consistency. Needs structured documentation. Fears large-scale mistakes." },
//           { icon: TrendingUp, title: "Event Planner", desc: "Thinks visually and emotionally. Needs spatial context. Values aesthetic harmony." },
//         ].map((item, i) => (
//           <div key={i} className="flex gap-4">
//             <div className="w-10 h-10 rounded-lg bg-[#f2eee9] flex items-center justify-center shrink-0">
//               <item.icon className="w-5 h-5 text-[#bd5930]" />
//             </div>
//             <div>
//               <h4 className="font-semibold font-body mb-1">{item.title}</h4>
//               <p className="text-sm text-muted-foreground">{item.desc}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </SectionWrapper>
//   );
// };

// export default ResearchSection;



import SectionWrapper from "./SectionWrapper";
import affinityMap from "@/assets/affinity-map.png";
import { Briefcase, Eye, TrendingUp } from "lucide-react";

const ResearchSection = () => {
  return (
    <SectionWrapper className="bg-[#ffffff]" id="research">
      <p className="text-[#bd5930] font-bold tracking-widest uppercase text-xs mb-4">
        Research & Discovery
      </p>

      <h2 className="font-handwritten text-3xl md:text-4xl mb-10 md:mb-14 max-w-3xl">
        Understanding two distinct mental models
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-12 md:mb-20">
        <div>
          <div className="rounded-xl overflow-hidden shadow-lg border border-border">
            <img
              src={affinityMap}
              alt="UX Research Affinity Map"
              className="w-full h-auto"
            />
          </div>

          <p className="text-sm text-muted-foreground mt-3 italic text-center">
            Affinity mapping from user interviews revealed shared pain points across both industries
          </p>
        </div>

        {/* Persona Card */}
        <div className="rounded-xl border border-border p-6 md:p-8 bg-[#f9f8f5] max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-[#192e57] flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-primary-foreground" />
            </div>

            <div>
              <h4 className="text-base font-bold">Yuki Tanaka</h4>
              <p className="text-sm text-muted-foreground">
                Corporate Procurement Manager
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <p className="font-bold text-foreground mb-1">Goals</p>
              <p className="text-muted-foreground">
                Order 200+ uniforms with brand consistency. Minimize revision cycles. Get approvals fast.
              </p>
            </div>

            <div>
              <p className="font-bold text-foreground mb-1">Frustrations</p>
              <p className="text-muted-foreground">
                "I can't tell if the fabric color will match our brand. Every order is a gamble."
              </p>
            </div>

            <div>
              <p className="font-bold text-foreground mb-1">Needs</p>
              <p className="text-muted-foreground">
                Visual preview before committing. Structured quote process. PDF exports for internal approvals.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
              Shared insight across both user types
            </p>

            <p className="text-base text-foreground italic font-medium">
              "Let me see what I'm ordering before I commit."
            </p>
          </div>
        </div>
      </div>

      {/* Strategy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-2xl mx-auto">
        {[
          {
            icon: Eye,
            title: "Corporate Buyer",
            desc: "Thinks in quantities, budgets, consistency. Needs structured documentation. Fears large-scale mistakes.",
          },
          {
            icon: TrendingUp,
            title: "Event Planner",
            desc: "Thinks visually and emotionally. Needs spatial context. Values aesthetic harmony.",
          },
        ].map((item, i) => (
          <div key={i} className="flex gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#f2eee9] flex items-center justify-center shrink-0">
              <item.icon className="w-5 h-5 text-[#bd5930]" />
            </div>

            <div>
              <h4 className="font-semibold mb-1 text-base">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default ResearchSection;