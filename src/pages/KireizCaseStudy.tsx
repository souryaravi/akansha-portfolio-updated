// import { motion, useScroll, useTransform } from "framer-motion";
// import { ArrowLeft, CheckCircle2, Users, Briefcase, Eye, Package, Truck, ShoppingCart, Palette, Layers, LayoutGrid, Settings, ChevronDown } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { useRef, useState } from "react";
// import paperBg from "@/assets/paper-bg.png";
// import vectorArrow from "@/assets/vector-arrow.png";
// import uniformBuilder from "@/assets/kireiz-uniform-builder.png";
// import quoteForm from "@/assets/kireiz-quote-form.png";
// import tableSim from "@/assets/kireiz-table-sim.png";
// import tableFabric from "@/assets/kireiz-table-fabric.png";
// import formLanding from "@/assets/kireiz-form-landing.png";
// import spaceLanding from "@/assets/kireiz-space-landing.png";
// import landingAlt from "@/assets/kireiz-landing-alt.png";
// import adminDash from "@/assets/kireiz-admin-dash.png";
// import adminDashAlt from "@/assets/kireiz-admin-dash-alt.png";
// import accountPage from "@/assets/kireiz-account.png";

// const fadeUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0 },
// };
// const fadeLeft = {
//   hidden: { opacity: 0, x: -40 },
//   visible: { opacity: 1, x: 0 },
// };
// const fadeRight = {
//   hidden: { opacity: 0, x: 40 },
//   visible: { opacity: 1, x: 0 },
// };
// const stagger = {
//   visible: { transition: { staggerChildren: 0.15 } },
// };

// const sections = [
//   "Hero", "Problem", "Research", "User Flow", "Wireframes",
//   "FORM Hi-Fi", "SPACE Hi-Fi", "Dashboard", "Impact", "Learnings", "Reflection"
// ];

// const SectionWrapper = ({ children, id, className = "" }: { children: React.ReactNode; id: string; className?: string }) => (
//   <section id={id} className={`py-20 md:py-28 ${className}`}>
//     {children}
//   </section>
// );

// const KireizCaseStudy = () => {
//   const navigate = useNavigate();
//   const heroRef = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
//   const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
//   const [activeSection, setActiveSection] = useState(0);

//   return (
//     <main className="min-h-screen bg-background relative">
//       {/* Sticky Side Progress */}
//       <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-2">
//         {sections.map((s, i) => (
//           <a key={s} href={`#section-${i}`} className="group flex items-center gap-2" title={s}>
//             <span className={`w-2 h-2 rounded-full transition-all duration-300 ${i <= activeSection ? 'bg-foreground scale-125' : 'bg-work-card-stroke'}`} />
//             <span className="text-[10px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{s}</span>
//           </a>
//         ))}
//       </div>

//       {/* SECTION 1 — Hero */}
//       <section
//         id="section-0"
//         ref={heroRef}
//         className="relative px-6 py-8 md:px-16 lg:px-24 min-h-screen flex flex-col"
//         style={{ backgroundImage: `url(${paperBg})`, backgroundSize: "cover" }}
//       >
//         <nav className="flex items-center justify-between mb-8">
//           <button onClick={() => navigate("/")} className="flex items-center gap-2 text-nav-color hover:text-foreground transition-colors">
//             <ArrowLeft className="w-4 h-4" />
//             <span className="text-sm font-medium">Back</span>
//           </button>
//           <span className="font-handwritten text-xl text-nav-color">Akanksha Soni</span>
//         </nav>

//         <motion.div
//           initial="hidden" animate="visible" variants={stagger}
//           className="max-w-3xl mx-auto text-center space-y-5 flex-1 flex flex-col items-center justify-center"
//         >
//           <motion.h1 variants={fadeUp} transition={{ duration: 0.6 }} className="font-handwritten text-5xl md:text-6xl text-foreground">
//             KIREIZ FORM & SPACE
//           </motion.h1>
//           <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-muted-foreground text-base max-w-xl leading-relaxed">
//             Designing a visual simulation platform to reduce ordering errors in bulk uniforms and event rentals
//           </motion.p>
//           <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="flex items-center justify-center gap-4 text-xs text-muted-foreground pt-2">
//             <span className="border border-dashed border-work-card-stroke px-3 py-1 rounded-full">UI/UX Design</span>
//             <span className="border border-dashed border-work-card-stroke px-3 py-1 rounded-full">B2B SaaS</span>
//             <span className="border border-dashed border-work-card-stroke px-3 py-1 rounded-full">2024</span>
//           </motion.div>
//           <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
//             <img src={vectorArrow} alt="" className="w-14 mx-auto opacity-40 mt-2" />
//           </motion.div>
//         </motion.div>

//         {/* Hero combined mockup */}
//         <motion.div style={{ scale: heroScale }} className="max-w-6xl mx-auto mt-8 mb-12">
//           <div className="grid grid-cols-3 gap-4">
//             <div className="col-span-1 rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-lg">
//               <img src={uniformBuilder} alt="Uniform Designer" className="w-full h-full object-cover" />
//             </div>
//             <div className="col-span-1 rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-lg">
//               <img src={tableFabric} alt="Table Venue View" className="w-full h-full object-cover" />
//             </div>
//             <div className="col-span-1 rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-lg">
//               <img src={adminDash} alt="Admin Dashboard" className="w-full h-full object-cover" />
//             </div>
//           </div>
//         </motion.div>
//       </section>

//       {/* Content */}
//       <div className="max-w-5xl mx-auto px-6 md:px-8">

//         {/* SECTION 2 — The Problem */}
//         <SectionWrapper id="section-1">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
//             <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">01</motion.span>
//             <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">The Problem</motion.h2>
//             <div className="grid md:grid-cols-2 gap-8 items-start pt-4">
//               <motion.div variants={fadeLeft} transition={{ duration: 0.6 }} className="space-y-4">
//                 <p className="text-muted-foreground leading-relaxed">
//                   Corporate buyers ordering 100+ uniforms often relied on static catalogs and manual mockups. Event planners selecting table decorations had to imagine combinations without seeing them together.
//                 </p>
//                 <div className="space-y-3">
//                   {[
//                     "Orders placed without realistic previews",
//                     "Customization errors caused delays",
//                     "Quotation processes were manual and slow",
//                     "Rental returns were difficult to track",
//                   ].map((problem, i) => (
//                     <motion.div key={i} variants={fadeUp} transition={{ duration: 0.4, delay: i * 0.1 }} className="flex items-start gap-2 p-3 rounded-lg bg-work-card-bg border border-dashed border-work-card-stroke">
//                       <span className="text-red-400 font-bold">✗</span>
//                       <span className="text-sm text-muted-foreground">{problem}</span>
//                     </motion.div>
//                   ))}
//                 </div>
//                 <p className="text-sub-color text-sm font-medium italic pt-2">
//                   The core issue wasn't lack of products — it was lack of visualization and workflow clarity.
//                 </p>
//               </motion.div>
//               <motion.div variants={fadeRight} transition={{ duration: 0.6 }} className="space-y-4">
//                 {/* "Before" state - messy catalog representation */}
//                 <div className="rounded-2xl overflow-hidden border-2 border-dashed border-red-300 opacity-80 rotate-[-1deg]">
//                   <div className="bg-gray-200 p-6 space-y-3 min-h-[240px]">
//                     <div className="h-5 bg-gray-400 rounded w-3/4" />
//                     <div className="h-3 bg-gray-300 rounded w-1/2" />
//                     <div className="flex gap-3 mt-4">
//                       <div className="h-20 w-20 bg-gray-400 rounded" />
//                       <div className="h-20 w-20 bg-gray-300 rounded" />
//                       <div className="h-20 w-20 bg-gray-400 rounded" />
//                     </div>
//                     <div className="flex gap-2 mt-3">
//                       <div className="h-4 w-4 bg-red-300 rounded-full" />
//                       <div className="h-4 w-4 bg-yellow-300 rounded-full" />
//                       <div className="h-4 w-4 bg-gray-400 rounded-full" />
//                     </div>
//                     <div className="h-3 bg-gray-300 rounded w-2/3 mt-2" />
//                     <div className="h-8 bg-gray-400 rounded w-1/3 mt-2" />
//                   </div>
//                 </div>
//                 <p className="text-xs text-muted-foreground text-center italic">Static catalogs, scattered product info, no visual preview</p>
//               </motion.div>
//             </div>
//           </motion.div>
//         </SectionWrapper>

//         {/* SECTION 3 — Research */}
//         <SectionWrapper id="section-2" className="bg-experience-bg rounded-3xl px-6 md:px-12">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
//             <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">02</motion.span>
//             <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Research & Strategy</motion.h2>

//             {/* Affinity Map */}
//             <motion.div variants={fadeUp} className="space-y-4">
//               <h3 className="text-lg font-semibold text-foreground">Affinity Map — Key Pain Points</h3>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//                 {[
//                   { color: "bg-yellow-100 border-yellow-300", text: "Can't see final look before ordering" },
//                   { color: "bg-pink-100 border-pink-300", text: "Color mismatches in bulk orders" },
//                   { color: "bg-blue-100 border-blue-300", text: "Manual quote back-and-forth" },
//                   { color: "bg-green-100 border-green-300", text: "No way to track rental returns" },
//                   { color: "bg-orange-100 border-orange-300", text: "Event planners imagine combos mentally" },
//                   { color: "bg-purple-100 border-purple-300", text: "No spatial preview for venues" },
//                   { color: "bg-yellow-100 border-yellow-300", text: "Admin has no centralized view" },
//                   { color: "bg-pink-100 border-pink-300", text: "PDF-based ordering still common" },
//                 ].map((note, i) => (
//                   <motion.div key={i} variants={fadeUp} transition={{ delay: i * 0.05 }}
//                     className={`p-3 rounded-lg border border-dashed ${note.color} text-xs text-foreground shadow-sm transform rotate-${i % 2 === 0 ? '1' : '-1'}`}
//                   >
//                     {note.text}
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>

//             {/* Persona Card */}
//             <motion.div variants={fadeUp} className="mt-8">
//               <h3 className="text-lg font-semibold text-foreground mb-4">Primary Persona</h3>
//               <div className="bg-background rounded-2xl border border-dashed border-work-card-stroke p-6 md:p-8 max-w-lg">
//                 <div className="flex items-start gap-4">
//                   <div className="w-16 h-16 rounded-full bg-work-card-bg border border-dashed border-work-card-stroke flex items-center justify-center text-2xl">👨‍💼</div>
//                   <div className="space-y-2">
//                     <h4 className="font-semibold text-foreground">Kenji Nakamura</h4>
//                     <p className="text-xs text-muted-foreground">Corporate Procurement Manager • 42 yrs</p>
//                     <p className="text-sm text-muted-foreground leading-relaxed mt-2">
//                       Manages uniform procurement for 3 hospital branches. Needs visual confirmation before placing bulk orders to prevent costly mistakes.
//                     </p>
//                     <div className="flex flex-wrap gap-2 mt-3">
//                       <span className="px-2 py-1 rounded-full bg-red-50 text-red-500 text-[10px] border border-red-200">Fears large-scale mistakes</span>
//                       <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-500 text-[10px] border border-blue-200">Needs documentation</span>
//                       <span className="px-2 py-1 rounded-full bg-green-50 text-green-600 text-[10px] border border-green-200">Budget-conscious</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Core question */}
//             <motion.div variants={fadeUp} className="mt-8 p-6 rounded-2xl bg-background border border-dashed border-work-card-stroke text-center">
//               <p className="font-handwritten text-xl text-foreground italic">
//                 "How might we reduce decision anxiety and ordering errors by enabling real-time visualization while simplifying complex B2B and rental logistics?"
//               </p>
//             </motion.div>
//           </motion.div>
//         </SectionWrapper>

//         {/* SECTION 4 — Core User Flow */}
//         <SectionWrapper id="section-3">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-8">
//             <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">03</motion.span>
//             <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Core User Flows</motion.h2>

//             <div className="grid md:grid-cols-2 gap-8">
//               {/* FORM flow */}
//               <motion.div variants={fadeLeft} transition={{ duration: 0.6 }} className="rounded-2xl border border-dashed border-work-card-stroke bg-work-card-bg p-6 space-y-3">
//                 <h3 className="font-semibold text-foreground text-sm tracking-wide uppercase mb-4">KIREIZ FORM (Uniforms)</h3>
//                 {["Industry Selection", "Customize Design", "Real-time Preview", "Request Quote", "Track Status"].map((step, i) => (
//                   <div key={step} className="flex flex-col items-center">
//                     <span className="px-4 py-2 rounded-full bg-experience-bg border border-dashed border-work-card-stroke text-xs text-foreground text-center w-full">{step}</span>
//                     {i < 4 && <div className="w-px h-3 bg-work-card-stroke" />}
//                   </div>
//                 ))}
//               </motion.div>

//               {/* SPACE flow */}
//               <motion.div variants={fadeRight} transition={{ duration: 0.6 }} className="rounded-2xl border border-dashed border-work-card-stroke bg-work-card-bg p-6 space-y-3">
//                 <h3 className="font-semibold text-foreground text-sm tracking-wide uppercase mb-4">KIREIZ SPACE (Rentals)</h3>
//                 {["Browse Themes", "Simulate Table Setup", "Add to Cart", "Checkout", "Delivery & Return Tracking"].map((step, i) => (
//                   <div key={step} className="flex flex-col items-center">
//                     <span className="px-4 py-2 rounded-full bg-experience-bg border border-dashed border-work-card-stroke text-xs text-foreground text-center w-full">{step}</span>
//                     {i < 4 && <div className="w-px h-3 bg-work-card-stroke" />}
//                   </div>
//                 ))}
//               </motion.div>
//             </div>

//             {/* Micro-flow thumbnails */}
//             <motion.div variants={fadeUp} className="mt-8">
//               <p className="text-xs text-muted-foreground mb-3 text-center">Key flow screens at a glance</p>
//               <div className="grid grid-cols-4 gap-3">
//                 {[
//                   { img: formLanding, label: "Industry" },
//                   { img: uniformBuilder, label: "Customize" },
//                   { img: quoteForm, label: "Quote" },
//                   { img: accountPage, label: "Track" },
//                 ].map((s) => (
//                   <div key={s.label} className="text-center">
//                     <div className="rounded-lg overflow-hidden border border-dashed border-work-card-stroke aspect-[4/3]">
//                       <img src={s.img} alt={s.label} className="w-full h-full object-cover object-top" />
//                     </div>
//                     <p className="text-[10px] text-muted-foreground mt-1">{s.label}</p>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>

//             {/* Information Architecture */}
//             <motion.div variants={fadeUp} className="space-y-6 mt-12">
//               <h3 className="text-lg font-semibold text-foreground">Information Architecture</h3>

//               {/* FORM IA */}
//               <div className="space-y-4">
//                 <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
//                   <span>👔</span>
//                   <span>KIREIZ FORM (B2B)</span>
//                 </div>
//                 <div className="rounded-2xl border border-dashed border-work-card-stroke bg-work-card-bg p-6">
//                   <div className="flex flex-col items-center">
//                     <span className="px-5 py-2 rounded-full bg-foreground text-primary-foreground text-sm font-medium">Design → Preview → Quote → Track</span>
//                   </div>
//                 </div>
//               </div>

//               {/* SPACE IA */}
//               <div className="space-y-4">
//                 <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
//                   <span>🍽️</span>
//                   <span>KIREIZ SPACE (B2B/B2C)</span>
//                 </div>
//                 <div className="rounded-2xl border border-dashed border-work-card-stroke bg-work-card-bg p-6">
//                   <div className="flex flex-col items-center">
//                     <span className="px-5 py-2 rounded-full bg-foreground text-primary-foreground text-sm font-medium">Browse → Simulate → Cart → Track Returns</span>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         </SectionWrapper>

//         {/* SECTION 5 — Low-Fidelity Wireframes */}
//         <SectionWrapper id="section-4" className="bg-experience-bg rounded-3xl px-6 md:px-12">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
//             <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">04</motion.span>
//             <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Low-Fidelity Exploration</motion.h2>
//             <motion.p variants={fadeUp} className="text-muted-foreground text-sm italic">"Proving process before pixels"</motion.p>
//           </motion.div>

//           <div className="space-y-12 mt-10">
//             {/* Wireframe — Uniform Builder */}
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeUp} transition={{ duration: 0.5 }}
//               className="grid md:grid-cols-2 gap-8 items-start"
//             >
//               <div className="rounded-2xl overflow-hidden border-2 border-dashed border-gray-300 relative">
//                 <img src={uniformBuilder} alt="Uniform Builder Wireframe" className="w-full object-cover grayscale opacity-60" />
//                 <div className="absolute top-3 left-3 bg-foreground text-primary-foreground text-[10px] font-bold px-2 py-1 rounded">Wireframe — Uniform Builder</div>
//               </div>
//               <div className="space-y-3 py-2">
//                 <h3 className="font-semibold text-foreground">Early Layout Exploration</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Initial layout exploration focused on balancing customization and preview. The three-panel structure (left controls, center canvas, right summary) emerged early to mirror professional design tools.
//                 </p>
//                 <div className="p-3 rounded-lg bg-background border border-dashed border-work-card-stroke">
//                   <p className="text-xs text-foreground font-medium">Annotation:</p>
//                   <p className="text-xs text-muted-foreground">"Left panel / canvas / right panel structure allows immediate visual feedback while maintaining control separation."</p>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Wireframe — Table Simulation */}
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeUp} transition={{ duration: 0.5 }}
//               className="grid md:grid-cols-2 gap-8 items-start"
//             >
//               <div className="space-y-3 py-2 md:order-1">
//                 <h3 className="font-semibold text-foreground">Table Simulation — First Iteration</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Basic drag-drop boxes with single table view only. Full venue view was introduced later after user feedback revealed the need for spatial context.
//                 </p>
//                 <div className="p-3 rounded-lg bg-background border border-dashed border-work-card-stroke">
//                   <p className="text-xs text-foreground font-medium">Annotation:</p>
//                   <p className="text-xs text-muted-foreground">"Full venue view was introduced later after user feedback."</p>
//                 </div>
//               </div>
//               <div className="rounded-2xl overflow-hidden border-2 border-dashed border-gray-300 relative md:order-2">
//                 <img src={tableSim} alt="Table Simulation Wireframe" className="w-full object-cover grayscale opacity-60" />
//                 <div className="absolute top-3 left-3 bg-foreground text-primary-foreground text-[10px] font-bold px-2 py-1 rounded">Wireframe — Table View</div>
//               </div>
//             </motion.div>
//           </div>
//         </SectionWrapper>

//         {/* SECTION 6 — High-Fidelity FORM */}
//         <SectionWrapper id="section-5">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
//             <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">05</motion.span>
//             <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">KIREIZ FORM — High Fidelity</motion.h2>
//           </motion.div>

//           <div className="space-y-16 mt-12">
//             {/* Uniform Customization Desktop */}
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeUp} transition={{ duration: 0.6 }}>
//               <div className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-lg relative">
//                 <img src={uniformBuilder} alt="Uniform Customization" className="w-full object-cover" />
//                 {/* Annotations overlay */}
//                 <div className="absolute top-4 left-4 space-y-2 max-w-[200px]">
//                   <div className="bg-foreground/90 text-primary-foreground text-[10px] px-2 py-1 rounded backdrop-blur-sm">
//                     Fabric swatches reduce scanning effort
//                   </div>
//                 </div>
//                 <div className="absolute top-1/3 right-4 space-y-2 max-w-[180px]">
//                   <div className="bg-foreground/90 text-primary-foreground text-[10px] px-2 py-1 rounded backdrop-blur-sm">
//                     Real-time canvas feedback
//                   </div>
//                 </div>
//                 <div className="absolute bottom-16 left-4 max-w-[200px]">
//                   <div className="bg-foreground/90 text-primary-foreground text-[10px] px-2 py-1 rounded backdrop-blur-sm">
//                     Progressive disclosure — details on select
//                   </div>
//                 </div>
//                 <div className="absolute bottom-4 right-4 max-w-[200px]">
//                   <div className="bg-foreground/90 text-primary-foreground text-[10px] px-2 py-1 rounded backdrop-blur-sm">
//                     Quantity near CTA for context
//                   </div>
//                 </div>
//               </div>
//               <p className="text-sm text-muted-foreground mt-4 leading-relaxed max-w-2xl">
//                 <strong>Three-Panel System:</strong> Left panel for controlled customization inputs, center canvas for real-time 3D preview, right panel for order summary. Mirrors professional design tools but simplified for non-designers.
//               </p>
//             </motion.div>

//             {/* Mobile Version */}
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeLeft} transition={{ duration: 0.6 }}
//               className="grid md:grid-cols-2 gap-8 items-center"
//             >
//               <div className="space-y-4">
//                 <h3 className="text-xl font-semibold text-foreground">Mobile-First Approach</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   50+ fabrics, 15+ colors, and multiple garment parts risked mobile overload. Implemented collapsible bottom sheets, visual swatches instead of dropdowns, and progressive disclosure.
//                 </p>
//                 <div className="space-y-2">
//                   {["Bottom sheet interaction", "Collapsible sections", "Touch-friendly swatches"].map((item) => (
//                     <div key={item} className="flex items-center gap-2 text-sm text-foreground">
//                       <CheckCircle2 className="w-4 h-4 text-green-600" />
//                       <span>{item}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               <div className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-md">
//                 <img src={formLanding} alt="Mobile Uniform Builder" className="w-full object-cover" />
//               </div>
//             </motion.div>

//             {/* Quote Workflow */}
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeRight} transition={{ duration: 0.6 }}
//               className="grid md:grid-cols-2 gap-8 items-center"
//               style={{ direction: 'rtl' }}
//             >
//               <div style={{ direction: 'ltr' }} className="space-y-4">
//                 <h3 className="text-xl font-semibold text-foreground">Quote Multi-Step Form</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Originally a long single-page form. Restructured into segmented steps: Company Details → Order Specs → Requirements → Review & Submit.
//                 </p>
//                 <div className="p-3 rounded-lg bg-work-card-bg border border-dashed border-work-card-stroke">
//                   <p className="text-xs text-foreground font-medium">Annotation:</p>
//                   <p className="text-xs text-muted-foreground">"Segmented steps reduced form abandonment. Save-as-draft and PDF preview before submission increased completion confidence."</p>
//                 </div>
//               </div>
//               <div style={{ direction: 'ltr' }} className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-md">
//                 <img src={quoteForm} alt="Quote Form" className="w-full object-cover" />
//               </div>
//             </motion.div>
//           </div>
//         </SectionWrapper>

//         {/* SECTION 7 — High-Fidelity SPACE */}
//         <SectionWrapper id="section-6" className="bg-about-bg rounded-3xl px-6 md:px-12">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
//             <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">06</motion.span>
//             <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">KIREIZ SPACE — High Fidelity</motion.h2>
//           </motion.div>

//           <div className="space-y-16 mt-12">
//             {/* Theme Selection */}
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeLeft} transition={{ duration: 0.6 }}
//               className="grid md:grid-cols-2 gap-8 items-center"
//             >
//               <div className="space-y-4">
//                 <h3 className="text-xl font-semibold text-foreground">Theme-Based Entry</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Pre-designed themes (Citrus Glow, Warm, Boho, Classy) reduce decision fatigue. One-click ordering for non-designers.
//                 </p>
//                 <div className="p-3 rounded-lg bg-background border border-dashed border-work-card-stroke">
//                   <p className="text-xs text-foreground font-medium">Design decision:</p>
//                   <p className="text-xs text-muted-foreground">"Introduced to reduce decision fatigue. Enables upselling bundled rentals."</p>
//                 </div>
//               </div>
//               <div className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-md">
//                 <img src={spaceLanding} alt="Theme Selection" className="w-full object-cover" />
//               </div>
//             </motion.div>

//             {/* Full Venue Simulation — hero moment */}
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeUp} transition={{ duration: 0.6 }}>
//               <div className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-lg relative">
//                 <img src={tableFabric} alt="Full Venue Simulation" className="w-full object-cover" />
//                 <div className="absolute top-4 left-4 max-w-[180px]">
//                   <div className="bg-foreground/90 text-primary-foreground text-[10px] px-2 py-1 rounded backdrop-blur-sm">Layer system for categories</div>
//                 </div>
//                 <div className="absolute top-4 right-4 max-w-[180px]">
//                   <div className="bg-foreground/90 text-primary-foreground text-[10px] px-2 py-1 rounded backdrop-blur-sm">Toggle single & venue view</div>
//                 </div>
//                 <div className="absolute bottom-16 left-4 max-w-[180px]">
//                   <div className="bg-foreground/90 text-primary-foreground text-[10px] px-2 py-1 rounded backdrop-blur-sm">Fabric & color selection</div>
//                 </div>
//                 <div className="absolute bottom-4 right-4 max-w-[200px]">
//                   <div className="bg-foreground/90 text-primary-foreground text-[10px] px-2 py-1 rounded backdrop-blur-sm">Background changer</div>
//                 </div>
//               </div>
//               <p className="text-sm text-muted-foreground mt-4 leading-relaxed max-w-2xl">
//                 <strong>Dual View Mode:</strong> Single Table View for detail focus, Full Venue View for spatial confidence. Addresses two decision layers — "Does this table look good?" and "Does the entire venue feel cohesive?"
//               </p>
//             </motion.div>

//             {/* Categories view */}
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeRight} transition={{ duration: 0.6 }}
//               className="grid md:grid-cols-2 gap-8 items-center"
//               style={{ direction: 'rtl' }}
//             >
//               <div style={{ direction: 'ltr' }} className="space-y-4">
//                 <h3 className="text-xl font-semibold text-foreground">Rental-Specific UX</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Rentals required date selection, return scheduling, late fee awareness, and damage policies. Added rental calendar, transparent fee display, and return tracking dashboard.
//                 </p>
//                 <div className="p-3 rounded-lg bg-background border border-dashed border-work-card-stroke">
//                   <p className="text-xs text-foreground font-medium">Annotation:</p>
//                   <p className="text-xs text-muted-foreground">"Rental-specific friction required clarity. Transparency reduced disputes and support load."</p>
//                 </div>
//               </div>
//               <div style={{ direction: 'ltr' }} className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-md">
//                 <img src={tableSim} alt="Rental Categories" className="w-full object-cover" />
//               </div>
//             </motion.div>
//           </div>
//         </SectionWrapper>

//         {/* SECTION 8 — Dashboard */}
//         <SectionWrapper id="section-7">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
//             <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">07</motion.span>
//             <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Dashboard & Admin</motion.h2>
//           </motion.div>

//           <div className="space-y-12 mt-10">
//             {/* User Dashboard */}
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeLeft} transition={{ duration: 0.6 }}
//               className="grid md:grid-cols-2 gap-8 items-center"
//             >
//               <div className="space-y-4">
//                 <h3 className="text-xl font-semibold text-foreground">User Dashboard</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Card-based layout with status badges and thumbnail previews of saved simulations. Replaced dense tables with scannable cards.
//                 </p>
//                 <div className="p-3 rounded-lg bg-work-card-bg border border-dashed border-work-card-stroke">
//                   <p className="text-xs text-foreground font-medium">Annotation:</p>
//                   <p className="text-xs text-muted-foreground">"Replaced dense tables with scannable cards. Grouped by workflow stage for clarity."</p>
//                 </div>
//               </div>
//               <div className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-md">
//                 <img src={accountPage} alt="User Dashboard" className="w-full object-cover" />
//               </div>
//             </motion.div>

//             {/* Admin Dashboard */}
//             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeRight} transition={{ duration: 0.6 }}
//               className="grid md:grid-cols-2 gap-8 items-center"
//               style={{ direction: 'rtl' }}
//             >
//               <div style={{ direction: 'ltr' }} className="space-y-4">
//                 <h3 className="text-xl font-semibold text-foreground">Admin Overview</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Overview metrics, alerts, and filterable order lists. Grouped tools by workflow stage, highlighted urgent alerts, used visual analytics instead of raw data blocks.
//                 </p>
//               </div>
//               <div style={{ direction: 'ltr' }} className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-md">
//                 <img src={adminDash} alt="Admin Dashboard" className="w-full object-cover" />
//               </div>
//             </motion.div>
//           </div>
//         </SectionWrapper>

//         {/* SECTION 9 — Impact */}
//         <SectionWrapper id="section-8" className="bg-experience-bg rounded-3xl px-6 md:px-12">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
//             <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">08</motion.span>
//             <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Impact</motion.h2>
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
//               {[
//                 "Reduced uniform quote revision cycles",
//                 "Increased design completion rates",
//                 "Simplified rental tracking & returns",
//                 "Reduced support queries",
//                 "Unified two verticals under one design system",
//                 "Multi-location scalability",
//               ].map((item) => (
//                 <motion.div key={item} variants={fadeUp} className="flex items-start gap-3 p-4 rounded-xl bg-background border border-dashed border-work-card-stroke">
//                   <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
//                   <span className="text-sm text-foreground">{item}</span>
//                 </motion.div>
//               ))}
//             </div>
//             <motion.div variants={fadeUp} className="mt-6 space-y-3">
//               <p className="text-sm text-muted-foreground italic">"I can finally see what I'm ordering before paying."</p>
//               <p className="text-sm text-muted-foreground italic">"Tracking returns used to be stressful — now it's clear."</p>
//             </motion.div>
//           </motion.div>
//         </SectionWrapper>

//         {/* SECTION 10 — Key Learnings */}
//         <SectionWrapper id="section-9">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
//             <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">09</motion.span>
//             <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Key Learnings</motion.h2>
//             <div className="grid md:grid-cols-2 gap-4 pt-4">
//               {[
//                 "Visualization reduces risk perception in B2B decisions",
//                 "Progressive disclosure prevents mobile overwhelm",
//                 "Rental workflows require transparency more than speed",
//                 "Shared design systems enable multi-product scalability",
//                 "B2B and B2C users require different mental models",
//               ].map((learning) => (
//                 <motion.div key={learning} variants={fadeUp} className="p-5 rounded-xl bg-work-card-bg border border-dashed border-work-card-stroke hover:shadow-md transition-shadow duration-300">
//                   <span className="text-foreground font-medium">●</span>
//                   <span className="text-sm text-muted-foreground ml-2">{learning}</span>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </SectionWrapper>

//         {/* SECTION 11 — Closing Reflection */}
//         <SectionWrapper id="section-10">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.6 }}
//             className="text-center max-w-2xl mx-auto space-y-6"
//           >
//             <span className="font-handwritten text-lg text-muted-foreground">10</span>
//             <h2 className="font-handwritten text-4xl text-foreground">Closing Reflection</h2>
//             <p className="text-muted-foreground leading-relaxed">
//               This project strengthened my ability to design complex B2B workflows while maintaining clarity and elegance. KIREIZ proved that even highly technical, multi-vertical platforms can feel intuitive when grounded in strong user understanding and disciplined design systems.
//             </p>
//             <img src={vectorArrow} alt="" className="w-14 mx-auto opacity-40" />
//           </motion.div>
//         </SectionWrapper>
//       </div>

//       {/* Footer CTA */}
//       <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5 }}
//         className="py-16 text-center border-t border-dashed border-work-card-stroke"
//       >
//         <p className="text-muted-foreground text-sm mb-4">Enjoyed this case study?</p>
//         <button onClick={() => navigate("/")} className="px-6 py-3 rounded-full bg-foreground text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
//           View More Work
//         </button>
//       </motion.section>
//     </main>
//   );
// };

// export default KireizCaseStudy;


import CaseStudyNav from "@/components/case-study/CaseStudyNav";
import HeroSection from "@/components/case-study/HeroSection";
import ImpactSection from "@/components/case-study/ImpactSection";
import ProblemSection from "@/components/case-study/ProblemSection";
import ResearchSection from "@/components/case-study/ResearchSection";
import UserFlowSection from "@/components/case-study/UserFlowSection";
import WireframeSection from "@/components/case-study/WireframeSection";
import HiFiFormSection from "@/components/case-study/HiFiFormSection";
import HiFiSpaceSection from "@/components/case-study/HiFiSpaceSection";
import DashboardSection from "@/components/case-study/DashboardSection";
import ReflectionSection from "@/components/case-study/ReflectionSection";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CaseStudyPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative">

      <nav
        className="flex items-center justify-between px-6 py-6 md:px-16 lg:px-24 w-full absolute top-0 left-0 right-0 z-50 bg-transparent"
      >
        <button
          onClick={() => navigate("/#work")}
          className="flex items-center gap-2 text-nav-color hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back</span>
        </button>
        <span className="font-handwritten text-xl text-nav-color">Akanksha Soni</span>
      </nav>

      {/* Navigation */}
      <CaseStudyNav />

      {/* Hero */}
      <HeroSection />

      {/* Main Content Flow */}
      <ImpactSection />
      <ProblemSection />
      <ResearchSection />
      <UserFlowSection />
      <WireframeSection />
      <HiFiFormSection />
      <HiFiSpaceSection />
      <DashboardSection />
      <ReflectionSection />

    </div>
  );
};

export default CaseStudyPage;