// import SectionWrapper from "./SectionWrapper";
// import uniformDesigner from "@/assets/uniform-designer.png";
// import quotationForm from "@/assets/quotation-form.png";
// import medicalLanding from "@/assets/medical-landing.png";

// const Annotation = ({ number, text, className = "" }: { number: number; text: string; className?: string }) => (
//   <div className={`flex items-start gap-2 ${className}`}>
//     <span className="w-5 h-5 rounded-full bg-[#bd5930] text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">
//       {number}
//     </span>
//     <span className="text-sm text-muted-foreground">{text}</span>
//   </div>
// );

// const HiFiFormSection = () => {
//   return (
//     <SectionWrapper id="kireiz-form" className="bg-[#f9f8f5]">
//       <p className="text-[#bd5930] font-bold tracking-widest uppercase text-sm mb-4">
//         High-Fidelity — KIREIZ FORM
//       </p>
//       <h2 className="font-handwritten font-bold text-3xl md:text-5xl mb-6 max-w-3xl">
//         Uniform customization that reduces risk
//       </h2>
//       <p className="text-muted-foreground text-lg mb-14 max-w-2xl">
//         A three-panel system mirroring professional design tools, but simplified for non-designers.
//         Immediate visual feedback with clear separation between control and preview.
//       </p>

//       {/* Main hero screen */}
//       <div className="mb-12">
//         <div className="rounded-xl overflow-hidden shadow-xl border border-border">
//           <img src={uniformDesigner} alt="KIREIZ FORM Uniform Customization Interface" className="w-full h-auto" />
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-20 max-w-4xl ">
//         <Annotation number={1} text="Fabric swatches reduce scanning effort — visual selection over dropdown lists" />
//         <Annotation number={2} text="Real-time canvas feedback eliminates guesswork before committing" />
//         <Annotation number={3} text="Summary panel reduces bulk ordering errors with clear specifications" />
//         <Annotation number={4} text="Part-by-part customization (collar, sleeves, cuff) for granular control" />
//         <Annotation number={5} text="Progressive disclosure shows details only when a category is selected" />
//         <Annotation number={6} text="Bottom toolbar provides zoom, rotate, and 3D toggle for confidence" />
//       </div>

//       {/* Mobile */}
//       <div className="bg-[#f9f8f5] rounded-2xl border border-[#e7e3dc] p-8 md:p-12 mb-16">
//         <div className="max-w-2xl">
//           <h3 className="font-handwritten font-bold text-2xl mb-4">Reducing Mobile Complexity</h3>
//           <p className="text-muted-foreground mb-6">
//             50+ fabrics, 15+ colors, multiple garment parts — on smaller screens, this risked overload.
//           </p>
//           <ul className="space-y-3 text-sm">
//             <li className="flex items-start gap-2">
//               <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0" />
//               <span>Collapsible bottom sheets preserve power without overwhelming</span>
//             </li>
//             <li className="flex items-start gap-2">
//               <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0" />
//               <span>Visual swatches replace dropdown lists for touch-friendly interaction</span>
//             </li>
//             <li className="flex items-start gap-2">
//               <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0" />
//               <span>Progressive disclosure — details shown only when a part is selected</span>
//             </li>
//           </ul>
//         </div>
//       </div>

//       {/* Quote Form */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//         <div>
//           <h3 className="text-2xl mb-4">Quote Workflow Simplification</h3>
//           <p className="text-muted-foreground mb-6">
//             Originally a long single-page form. User feedback showed hesitation mid-way.
//             We restructured into segmented steps.
//           </p>
//           <div className="space-y-3">
//             {["Company Details", "Order Specifications", "Additional Requirements", "Review & Submit"].map((step, i) => (
//               <div key={i} className="flex items-center gap-3">
//                 <span className="w-7 h-7 rounded-full bg-[#f4e9e1] text-black text-sm flex items-center justify-center font-medium shrink-0">
//                   {i + 1}
//                 </span>
//                 <span className="text-sm">{step}</span>
//               </div>
//             ))}
//           </div>
//           <p className="text-sm text-muted-foreground mt-6 italic">
//             Adding progress indicators, save-as-draft, and PDF preview increased completion confidence.
//           </p>
//         </div>
//         <div className="rounded-xl overflow-hidden shadow-lg border border-border">
//           <img src={quotationForm} alt="Quote and delivery request form" className="w-full h-auto" />
//         </div>
//       </div>
//     </SectionWrapper>
//   );
// };

// export default HiFiFormSection;

import SectionWrapper from "./SectionWrapper";
import uniformDesigner from "@/assets/uniform-designer.png";
import quotationForm from "@/assets/quotation-form.png";
import medicalLanding from "@/assets/medical-landing.png";

const Annotation = ({ number, text, className = "" }: { number: number; text: string; className?: string }) => (
  <div className={`flex items-start justify-center text-center gap-2 ${className}`}>
    <span className="w-5 h-5 rounded-full bg-[#bd5930] text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">
      {number}
    </span>
    <span className="text-sm text-muted-foreground">{text}</span>
  </div>
);

const HiFiFormSection = () => {
  return (
    <SectionWrapper id="kireiz-form" className="bg-[#f9f8f5]">

      <p className="text-[#bd5930] font-bold tracking-widest uppercase text-xs mb-4">
        High-Fidelity — KIREIZ FORM
      </p>

      <h2 className="font-handwritten text-3xl md:text-4xl mb-6 max-w-3xl">
        Uniform customization that reduces risk
      </h2>

      <p className="text-muted-foreground text-base mb-10 md:mb-14 max-w-2xl">
        A three-panel system mirroring professional design tools, but simplified for non-designers.
        Immediate visual feedback with clear separation between control and preview.
      </p>

      {/* IMAGE + ANNOTATIONS */}
      <div className="max-w-4xl mx-auto">

        {/* Image */}
        <div className="mb-8 md:mb-12">
          <div className="rounded-xl overflow-hidden shadow-xl border border-border">
            <img
              src={uniformDesigner}
              alt="KIREIZ FORM Uniform Customization Interface"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Annotations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12 md:mb-20">
          <Annotation number={1} text="Fabric swatches reduce scanning effort — visual selection over dropdown lists" />
          <Annotation number={2} text="Real-time canvas feedback eliminates guesswork before committing" />
          <Annotation number={3} text="Summary panel reduces bulk ordering errors with clear specifications" />
          <Annotation number={4} text="Part-by-part customization (collar, sleeves, cuff) for granular control" />
          <Annotation number={5} text="Progressive disclosure shows details only when a category is selected" />
          <Annotation number={6} text="Bottom toolbar provides zoom, rotate, and 3D toggle for confidence" />
        </div>

      </div>

      {/* Mobile */}
      <div className="bg-[#f9f8f5] rounded-2xl border border-[#e7e3dc] p-6 md:p-12 mb-12 md:mb-16 max-w-3xl mx-auto text-left">

        <h3 className="font-handwritten text-2xl md:text-3xl mb-4">
          Reducing Mobile Complexity
        </h3>

        <p className="text-muted-foreground text-base mb-6">
          50+ fabrics, 15+ colors, multiple garment parts — on smaller screens, this risked overload.
        </p>

        <ul className="space-y-3 text-sm">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0" />
            <span>Collapsible bottom sheets preserve power without overwhelming</span>
          </li>

          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0" />
            <span>Visual swatches replace dropdown lists for touch-friendly interaction</span>
          </li>

          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2 shrink-0" />
            <span>Progressive disclosure — details shown only when a part is selected</span>
          </li>
        </ul>

      </div>

      {/* Quote Form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 items-center max-w-4xl mx-auto text-left">

        <div>
          <h3 className="font-handwritten text-2xl md:text-3xl mb-4">
            Quote Workflow Simplification
          </h3>

          <p className="text-muted-foreground text-base mb-6">
            Originally a long single-page form. User feedback showed hesitation mid-way.
            We restructured into segmented steps.
          </p>

          <div className="space-y-3">
            {["Company Details", "Order Specifications", "Additional Requirements", "Review & Submit"].map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#f4e9e1] text-black text-sm flex items-center justify-center font-medium shrink-0">
                  {i + 1}
                </span>
                <span className="text-sm">{step}</span>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground mt-6 italic">
            Adding progress indicators, save-as-draft, and PDF preview increased completion confidence.
          </p>
        </div>

        <div className="rounded-xl overflow-hidden shadow-lg border border-border max-w-md mx-auto">
          <img
            src={quotationForm}
            alt="Quote and delivery request form"
            className="w-full h-auto"
          />
        </div>

      </div>

    </SectionWrapper>
  );
};

export default HiFiFormSection;