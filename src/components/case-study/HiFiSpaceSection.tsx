// import SectionWrapper from "./SectionWrapper";
// import tableVenue from "@/assets/table-venue.png";
// import tableTablecloths from "@/assets/table-tablecloths.png";
// import tableLanding from "@/assets/table-landing.png";

// const Annotation = ({ number, text }: { number: number; text: string }) => (
//   <div className="flex items-start gap-2">
//     <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">
//       {number}
//     </span>
//     <span className="text-sm text-muted-foreground">{text}</span>
//   </div>
// );

// const HiFiSpaceSection = () => {
//   return (
//     <SectionWrapper className="bg-[#ffffff]" id="kireiz-space">
//       <p className="text-[#bd5930] font-bold tracking-widest uppercase text-sm mb-4">
//         High-Fidelity — KIREIZ SPACE
//       </p>
//       <h2 className="font-handwritten font-bold text-3xl md:text-5xl mb-6 max-w-3xl">
//         Table simulation for spatial confidence
//       </h2>
//       <p className="text-muted-foreground text-lg mb-14 max-w-2xl">
//         Event planners think in context. They need to see the full environment,
//         not just individual items.
//       </p>

//       {/* Theme Selection */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
//         <div>
//           <h3 className="text-2xl mb-4 font-handwritten font-bold">Theme-Based Entry Point</h3>
//           <p className="text-muted-foreground mb-6">
//             Pre-designed themes like "Warm Elegance" and "Olive Chic" reduced choice overload.
//             One-click ordering enabled faster decisions for non-designers.
//           </p>
//           <p className="text-sm text-muted-foreground italic">
//             "Introduced to reduce decision fatigue and enable bundled rental upselling."
//           </p>
//         </div>
//         <div className="rounded-xl overflow-hidden shadow-lg border border-border">
//           <img src={tableLanding} alt="Theme selection screen" className="w-full h-auto max-h-96 object-cover object-top" />
//         </div>
//       </div>

//       {/* Full Venue Simulation */}
//       <div className="mb-12">
//         <div className="rounded-xl overflow-hidden shadow-xl border border-border">
//           <img src={tableTablecloths} alt="Full venue simulation with tablecloth customization" className="w-full h-auto" />
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-20 max-w-4xl">
//         <Annotation number={1} text="Category & inventory panel with fabric, style, and color selection" />
//         <Annotation number={2} text="Toggle between single table view and full venue for spatial confidence" />
//         <Annotation number={3} text="Drag-and-drop layer system for composing table arrangements" />
//         <Annotation number={4} text="Visual fabric and color swatches with image previews" />
//         <Annotation number={5} text="Real-time preview updates as selections change" />
//       </div>

//       {/* Dual View */}
//       <div className="bg-background rounded-2xl border border-border p-8 md:p-12">
//         <h3 className="text-2xl mb-4 font-handwritten font-bold">Dual View Mode</h3>
//         <p className="text-muted-foreground mb-8 max-w-xl">
//           Single Table View for detail focus. Full Venue View for spatial confidence.
//           Addressing two decision layers: "Does this table look good?" and "Does the entire venue feel cohesive?"
//         </p>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="rounded-xl overflow-hidden border border-border">
//             <img src={tableVenue} alt="Single table view" className="w-full h-auto" />
//             <div className="p-3 bg-muted/50">
//               <p className="text-xs text-muted-foreground text-center">Single Table — Detail Focus</p>
//             </div>
//           </div>
//           <div className="rounded-xl overflow-hidden border border-border">
//             <img src={tableTablecloths} alt="Full venue view" className="w-full h-auto" />
//             <div className="p-3 bg-muted/50">
//               <p className="text-xs text-muted-foreground text-center">Full Venue — Spatial Confidence</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Rental UX */}
//       <div className="mt-16 max-w-2xl">
//         <h3 className="text-2xl mb-4 font-handwritten font-bold">Rental-Specific UX Challenges</h3>
//         <p className="text-muted-foreground mb-6">
//           Unlike product purchases, rentals required date selection, return scheduling,
//           late fee awareness, and damage policies. Transparency reduced disputes and support load.
//         </p>
//         <div className="space-y-3 text-sm">
//           <div className="flex items-start gap-2">
//             <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0" />
//             <span>Rental calendar with visual duration selection</span>
//           </div>
//           <div className="flex items-start gap-2">
//             <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0" />
//             <span>Late fee policies displayed before payment</span>
//           </div>
//           <div className="flex items-start gap-2">
//             <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0" />
//             <span>Return tracking dashboard for operational clarity</span>
//           </div>
//         </div>
//       </div>
//     </SectionWrapper>
//   );
// };

// export default HiFiSpaceSection;

import SectionWrapper from "./SectionWrapper";
import tableVenue from "@/assets/table-venue.png";
import tableTablecloths from "@/assets/table-tablecloths.png";
import tableLanding from "@/assets/table-landing.png";

const Annotation = ({ number, text }: { number: number; text: string }) => (
  <div className="flex items-start justify-center text-center gap-2">
    <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">
      {number}
    </span>
    <span className="text-sm text-muted-foreground">{text}</span>
  </div>
);

const HiFiSpaceSection = () => {
  return (
    <SectionWrapper className="bg-[#ffffff]" id="kireiz-space">

      <p className="text-[#bd5930] font-bold tracking-widest uppercase text-sm mb-4">
        High-Fidelity — KIREIZ SPACE
      </p>

      <h2 className="font-handwritten text-3xl md:text-4xl lg:text-5xl mb-6 max-w-3xl">
        Table simulation for spatial confidence
      </h2>

      <p className="text-muted-foreground text-lg mb-10 md:mb-14 max-w-2xl">
        Event planners think in context. They need to see the full environment,
        not just individual items.
      </p>

      {/* Theme Selection (UNCHANGED) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-12 md:mb-20">

        <div>
          <h3 className="text-xl md:text-2xl mb-4 font-handwritten font-bold">
            Theme-Based Entry Point
          </h3>

          <p className="text-muted-foreground mb-6">
            Pre-designed themes like "Warm Elegance" and "Olive Chic" reduced choice overload.
            One-click ordering enabled faster decisions for non-designers.
          </p>

          <p className="text-sm text-muted-foreground italic">
            "Introduced to reduce decision fatigue and enable bundled rental upselling."
          </p>
        </div>

        <div className="rounded-xl overflow-hidden shadow-lg border border-border">
          <img
            src={tableLanding}
            alt="Theme selection screen"
            className="w-full h-auto max-h-96 object-cover object-top"
          />
        </div>

      </div>

      {/* Full Venue Simulation (CENTERED) */}
      <div className="max-w-4xl mx-auto text-center">

        <div className="mb-8 md:mb-12">
          <div className="rounded-xl overflow-hidden shadow-xl border border-border">
            <img
              src={tableTablecloths}
              alt="Full venue simulation with tablecloth customization"
              className="w-full h-auto"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12 md:mb-20">
          <Annotation number={1} text="Category & inventory panel with fabric, style, and color selection" />
          <Annotation number={2} text="Toggle between single table view and full venue for spatial confidence" />
          <Annotation number={3} text="Drag-and-drop layer system for composing table arrangements" />
          <Annotation number={4} text="Visual fabric and color swatches with image previews" />
          <Annotation number={5} text="Real-time preview updates as selections change" />
        </div>

      </div>

      {/* Dual View */}
      <div className="bg-background rounded-2xl border border-border p-6 md:p-12">

        <h3 className="text-xl md:text-2xl mb-4 font-handwritten font-bold">
          Dual View Mode
        </h3>

        <p className="text-muted-foreground mb-8 max-w-xl">
          Single Table View for detail focus. Full Venue View for spatial confidence.
          Addressing two decision layers: "Does this table look good?" and
          "Does the entire venue feel cohesive?"
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

          <div className="rounded-xl overflow-hidden border border-border">
            <img
              src={tableVenue}
              alt="Single table view"
              className="w-full h-auto"
            />
            <div className="p-3 bg-muted/50">
              <p className="text-xs text-muted-foreground text-center">
                Single Table — Detail Focus
              </p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-border">
            <img
              src={tableTablecloths}
              alt="Full venue view"
              className="w-full h-auto"
            />
            <div className="p-3 bg-muted/50">
              <p className="text-xs text-muted-foreground text-center">
                Full Venue — Spatial Confidence
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Rental UX */}
      <div className="mt-12 md:mt-16 max-w-2xl">

        <h3 className="text-xl md:text-2xl mb-4 font-handwritten font-bold">
          Rental-Specific UX Challenges
        </h3>

        <p className="text-muted-foreground mb-6">
          Unlike product purchases, rentals required date selection, return scheduling,
          late fee awareness, and damage policies. Transparency reduced disputes
          and support load.
        </p>

        <div className="space-y-3 text-sm">

          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0"></span>
            <span>Rental calendar with visual duration selection</span>
          </div>

          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0"></span>
            <span>Late fee policies displayed before payment</span>
          </div>

          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0"></span>
            <span>Return tracking dashboard for operational clarity</span>
          </div>

        </div>

      </div>

    </SectionWrapper>
  );
};

export default HiFiSpaceSection;