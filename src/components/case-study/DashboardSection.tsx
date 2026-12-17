// import SectionWrapper from "./SectionWrapper";
// import userDashboard from "@/assets/user-dashboard.png";
// import adminDashboard from "@/assets/admin-dashboard.png";

// const DashboardSection = () => {
//   return (
//     <SectionWrapper id="dashboard" className="bg-[#f9f8f5]">
//       <p className="text-[#bd5930] font-bold tracking-widest uppercase text-sm mb-4">
//         Dashboard & Admin
//       </p>
//       <h2 className="font-handwritten font-bold text-3xl md:text-5xl mb-6 max-w-3xl">
//         Scannable over dense
//       </h2>
//       <p className="text-muted-foreground text-lg mb-14 max-w-2xl">
//         Replaced dense data tables with card-based layouts, status color coding,
//         and thumbnail previews for improved scan speed and clarity.
//       </p>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//         <div>
//           <div className="rounded-xl overflow-hidden shadow-lg border border-border">
//             <img src={userDashboard} alt="User dashboard with profile, orders, and simulations" className="w-full h-auto" />
//           </div>
//           <div className="mt-4">
//             <h4 className="font-semibold font-body mb-1">User Dashboard</h4>
//             <p className="text-sm text-muted-foreground italic">
//               "Replaced dense tables with scannable cards. Status badges and thumbnail previews
//               improved decision speed for returning users."
//             </p>
//           </div>
//         </div>

//         <div>
//           <div className="rounded-xl overflow-hidden shadow-lg border border-border">
//             <img src={adminDashboard} alt="Admin dashboard overview with metrics and alerts" className="w-full h-auto" />
//           </div>
//           <div className="mt-4">
//             <h4 className="font-semibold font-sans mb-1">Admin Panel</h4>
//             <p className="text-sm text-muted-foreground italic">
//               "Grouped tools by workflow stage. Highlighted urgent alerts.
//               Used visual analytics instead of raw data blocks."
//             </p>
//           </div>
//         </div>
//       </div>
//     </SectionWrapper>
//   );
// };

// export default DashboardSection;


import SectionWrapper from "./SectionWrapper";
import userDashboard from "@/assets/user-dashboard.png";
import adminDashboard from "@/assets/admin-dashboard.png";

const DashboardSection = () => {
  return (
    <SectionWrapper id="dashboard" className="bg-[#f9f8f5]">

      <p className="text-[#bd5930] font-bold tracking-widest uppercase text-xs mb-4">
        Dashboard & Admin
      </p>

      <h2 className="font-handwritten text-3xl md:text-4xl mb-6 max-w-3xl">
        Scannable over dense
      </h2>

      <p className="text-muted-foreground text-base mb-10 md:mb-14 max-w-2xl">
        Replaced dense data tables with card-based layouts, status color coding,
        and thumbnail previews for improved scan speed and clarity.
      </p>

      {/* Dashboards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 max-w-4xl mx-auto">

        {/* User Dashboard */}
        <div>
          <div className="rounded-xl overflow-hidden shadow-lg border border-border">
            <img
              src={userDashboard}
              alt="User dashboard with profile, orders, and simulations"
              className="w-full h-auto"
            />
          </div>

          <div className="mt-4 text-center">
            <h4 className="font-semibold text-base mb-1">
              User Dashboard
            </h4>

            <p className="text-sm text-muted-foreground italic max-w-md mx-auto">
              "Replaced dense tables with scannable cards. Status badges and thumbnail previews
              improved decision speed for returning users."
            </p>
          </div>
        </div>

        {/* Admin Dashboard */}
        <div>
          <div className="rounded-xl overflow-hidden shadow-lg border border-border">
            <img
              src={adminDashboard}
              alt="Admin dashboard overview with metrics and alerts"
              className="w-full h-auto"
            />
          </div>

          <div className="mt-4 text-center">
            <h4 className="font-semibold text-base mb-1">
              Admin Panel
            </h4>

            <p className="text-sm text-muted-foreground italic max-w-md mx-auto">
              "Grouped tools by workflow stage. Highlighted urgent alerts.
              Used visual analytics instead of raw data blocks."
            </p>
          </div>
        </div>

      </div>

    </SectionWrapper>
  );
};

export default DashboardSection;