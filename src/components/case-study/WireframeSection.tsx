// import SectionWrapper from "./SectionWrapper";
// import wireframeTable from "@/assets/wireframe-table.png";

// const WireframeSection = () => {
//   return (
//     <SectionWrapper className="bg-[#ffffff]" id="wireframes">
//       <p className="text-[#bd5930] font-bold tracking-widest uppercase text-sm mb-4">
//         Low-Fidelity Exploration
//       </p>
//       <h2 className="font-handwritten text-3xl md:text-5xl mb-6 max-w-3xl">
//         Structure before polish
//       </h2>
//       <p className="text-muted-foreground text-lg mb-14 max-w-2xl">
//         Early wireframes focused on layout patterns and interaction models before any visual refinement.
//       </p>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//         {/* Uniform wireframe - use a styled placeholder since image gen failed */}
//         <div>
//           <div className="bg-background border-2 border-dashed border-border rounded-xl p-8 aspect-video flex items-center justify-center">
//             <div className="w-full max-w-md">
//               <div className="grid grid-cols-[80px_1fr_100px] gap-3 h-48">
//                 <div className="space-y-2">
//                   {[1, 2, 3, 4, 5].map(i => (
//                     <div key={i} className="h-7 bg-muted rounded border border-border" />
//                   ))}
//                 </div>
//                 <div className="bg-muted/50 rounded-lg border border-border flex items-center justify-center">
//                   <div className="w-16 h-32 border-2 border-dashed border-muted-foreground/30 rounded" />
//                 </div>
//                 <div className="space-y-2">
//                   <div className="h-4 bg-muted rounded w-full" />
//                   <div className="h-4 bg-muted rounded w-3/4" />
//                   <div className="h-4 bg-muted rounded w-full" />
//                   <div className="h-8 bg-primary/20 rounded mt-4" />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="mt-4">
//             <h4 className="font-semibold font-body mb-1">Uniform Builder — Early Layout</h4>
//             <p className="text-sm text-muted-foreground italic">
//               "Initial layout exploration focused on balancing customization inputs with real-time preview."
//             </p>
//           </div>
//         </div>

//         {/* Table wireframe */}
//         <div>
//           <div className="rounded-xl overflow-hidden border border-border shadow-sm">
//             <img src={wireframeTable} alt="Early wireframe for table simulation" className="w-full h-auto" />
//           </div>
//           <div className="mt-4">
//             <h4 className="font-semibold font-body mb-1">Table Simulation — Early Layout</h4>
//             <p className="text-sm text-muted-foreground italic">
//               "Full venue view was introduced later after user feedback indicated need for spatial context."
//             </p>
//           </div>
//         </div>
//       </div>
//     </SectionWrapper>
//   );
// };

// export default WireframeSection;


import SectionWrapper from "./SectionWrapper";
import wireframeTable from "@/assets/wireframe-table.png";

const WireframeSection = () => {
  return (
    <SectionWrapper className="bg-[#ffffff]" id="wireframes">
      <p className="text-[#bd5930] font-bold tracking-widest uppercase text-xs mb-4">
        Low-Fidelity Exploration
      </p>

      <h2 className="font-handwritten text-3xl md:text-4xl mb-6 max-w-3xl">
        Structure before polish
      </h2>

      <p className="text-muted-foreground text-base mb-10 md:mb-14 max-w-2xl">
        Early wireframes focused on layout patterns and interaction models before any visual refinement.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

        {/* Uniform wireframe */}
        <div className="max-w-md mx-auto">
          <div className="bg-background border-2 border-dashed border-border rounded-xl p-4 sm:p-6 md:p-8 aspect-auto md:aspect-video flex items-center justify-center">
            <div className="w-full max-w-md">
              <div className="grid grid-cols-[80px_1fr_100px] gap-3 h-48">
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="h-7 bg-muted rounded border border-border" />
                  ))}
                </div>

                <div className="bg-muted/50 rounded-lg border border-border flex items-center justify-center">
                  <div className="w-16 h-32 border-2 border-dashed border-muted-foreground/30 rounded" />
                </div>

                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-8 bg-primary/20 rounded mt-4" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-semibold mb-1 text-base">
              Uniform Builder — Early Layout
            </h4>

            <p className="text-sm text-muted-foreground italic">
              "Initial layout exploration focused on balancing customization inputs with real-time preview."
            </p>
          </div>
        </div>

        {/* Table wireframe */}
        <div className="max-w-md mx-auto">
          <div className="rounded-xl overflow-hidden border border-border shadow-sm">
            <img
              src={wireframeTable}
              alt="Early wireframe for table simulation"
              className="w-full h-auto"
            />
          </div>

          <div className="mt-4">
            <h4 className="font-semibold mb-1 text-base">
              Table Simulation — Early Layout
            </h4>

            <p className="text-sm text-muted-foreground italic">
              "Full venue view was introduced later after user feedback indicated need for spatial context."
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default WireframeSection;