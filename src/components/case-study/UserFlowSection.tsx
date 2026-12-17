// import SectionWrapper from "./SectionWrapper";
// import { ArrowDown } from "lucide-react";

// const FlowStep = ({ label, isLast = false }: { label: string; isLast?: boolean }) => (
//   <div className="flex flex-col items-center">
//     <div className="bg-card border border-border rounded-lg px-6 py-3 text-sm font-medium text-foreground shadow-sm">
//       {label}
//     </div>
//     {!isLast && <ArrowDown className="w-4 h-4 text-muted-foreground my-2" />}
//   </div>
// );

// const UserFlowSection = () => {
//   return (
//     <SectionWrapper id="user-flow" className="bg-[#f9f8f5]">
//       <p className="text-[#bd5930] font-bold tracking-widest uppercase text-sm mb-4">
//         Information Architecture
//       </p>
//       <h2 className="font-handwritten font-bold text-3xl md:text-5xl mb-6 max-w-3xl">
//         One core journey per product
//       </h2>
//       <p className="text-muted-foreground text-lg mb-14 max-w-2xl">
//         Keeping flows short and linear prevented feature overload while maintaining clarity for both user types.
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-3xl mx-auto">
//         <div className="text-center">
//           <div className="bg-primary text-primary-foreground rounded-full px-4 py-1.5 text-sm font-medium inline-block mb-8">
//             KIREIZ FORM
//           </div>
//           <div className="flex flex-col items-center">
//             <FlowStep label="Industry Selection" />
//             <FlowStep label="Customize" />
//             <FlowStep label="Preview" />
//             <FlowStep label="Request Quote" />
//             <FlowStep label="Track Status" isLast />
//           </div>
//           <p className="text-xs text-muted-foreground mt-6">B2B Uniform Workflow</p>
//         </div>

//         <div className="text-center">
//           <div className="bg-[#A5522D] text-white rounded-full px-4 py-1.5 text-sm font-medium inline-block mb-8">
//             KIREIZ SPACE
//           </div>
//           <div className="flex flex-col items-center">
//             <FlowStep label="Browse Themes" />
//             <FlowStep label="Simulate" />
//             <FlowStep label="Add to Cart" />
//             <FlowStep label="Checkout" />
//             <FlowStep label="Delivery & Returns" isLast />
//           </div>
//           <p className="text-xs text-muted-foreground mt-6">B2B/B2C Rental Workflow</p>
//         </div>
//       </div>
//     </SectionWrapper>
//   );
// };

// export default UserFlowSection;


import SectionWrapper from "./SectionWrapper";
import { ArrowDown } from "lucide-react";

const FlowStep = ({ label, isLast = false }: { label: string; isLast?: boolean }) => (
  <div className="flex flex-col items-center">
    <div className="bg-card border border-border rounded-lg px-6 py-3 text-sm font-medium text-foreground shadow-sm">
      {label}
    </div>
    {!isLast && <ArrowDown className="w-4 h-4 text-muted-foreground my-2" />}
  </div>
);

const UserFlowSection = () => {
  return (
    <SectionWrapper id="user-flow" className="bg-[#f9f8f5]">
      <p className="text-[#bd5930] font-bold tracking-widest uppercase text-xs mb-4">
        Information Architecture
      </p>

      <h2 className="font-handwritten text-3xl md:text-4xl mb-6 max-w-3xl">
        One core journey per product
      </h2>

      <p className="text-muted-foreground text-base mb-10 md:mb-14 max-w-2xl">
        Keeping flows short and linear prevented feature overload while maintaining clarity for both user types.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 max-w-3xl mx-auto">
        <div className="text-center">
          <div className="bg-primary text-primary-foreground rounded-full px-4 py-1.5 text-sm font-medium inline-block mb-8">
            KIREIZ FORM
          </div>

          <div className="flex flex-col items-center">
            <FlowStep label="Industry Selection" />
            <FlowStep label="Customize" />
            <FlowStep label="Preview" />
            <FlowStep label="Request Quote" />
            <FlowStep label="Track Status" isLast />
          </div>

          <p className="text-xs text-muted-foreground mt-6">
            B2B Uniform Workflow
          </p>
        </div>

        <div className="text-center">
          <div className="bg-[#A5522D] text-white rounded-full px-4 py-1.5 text-sm font-medium inline-block mb-8">
            KIREIZ SPACE
          </div>

          <div className="flex flex-col items-center">
            <FlowStep label="Browse Themes" />
            <FlowStep label="Simulate" />
            <FlowStep label="Add to Cart" />
            <FlowStep label="Checkout" />
            <FlowStep label="Delivery & Returns" isLast />
          </div>

          <p className="text-xs text-muted-foreground mt-6">
            B2B/B2C Rental Workflow
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default UserFlowSection;