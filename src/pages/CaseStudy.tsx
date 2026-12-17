import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, Shield, Users, User, BarChart3, MessageSquare, MapPin, Star, Layout, ChevronDown, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import paperBg from "@/assets/paper-bg.png";
import vectorArrow from "@/assets/vector-arrow.png";
import csDashboard from "@/assets/cs-dashboard.png";
import csReviews from "@/assets/cs-reviews.jpeg";
import csReports from "@/assets/cs-reports.jpeg";
import csOwners from "@/assets/cs-owners.jpeg";
import csLanding from "@/assets/cs-landing.png";
import csMobile from "@/assets/cs-mobile.png";
import csLogin from "@/assets/cs-login.png";
import csTagline from "@/assets/cs-tagline.png";
import csProducts from "@/assets/cs-products.png";
import csLoginMockup from "@/assets/cs-login-mockup.png";
import csTaglineHero from "@/assets/cs-tagline-hero.png";
import wfLogin from "@/assets/wireframes/Login_1.png";
import wfDashboard from "@/assets/wireframes/Dashboard.png";
import wfOwners from "@/assets/wireframes/Owners & Restaurents.jpg";
import wfReports from "@/assets/wireframes/Reports & Analysis.jpg";
import wfRestaurants1 from "@/assets/wireframes/restaurents 1.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const sections = [
  "Hero", "Overview", "My Role", "Challenge", "Status Quo",
  "Process", "User Flow", "Features", "Solution", "Wireframes",
  "Impact", "Learnings", "Reflection"
];

const SectionWrapper = ({ children, id, className = "" }: { children: React.ReactNode; id: string; className?: string }) => (
  <section id={id} className={`py-20 md:py-28 ${className}`}>
    {children}
  </section>
);


const CaseStudy = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      sections.forEach((_, i) => {
        const el = document.getElementById(`section-${i}`);

        if (el) {
          const rect = el.getBoundingClientRect();

          if (
            rect.top <= window.innerHeight / 2 &&
            rect.bottom >= window.innerHeight / 2
          ) {
            setActiveSection(i);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <main className="min-h-screen bg-background relative">
      {/* Sticky Side Progress */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3 items-end">
        {sections.map((s, i) => (
          <a
            key={s}
            href={`#section-${i}`}
            className="group flex items-center gap-3 justify-end"
          >
            {/* Heading */}
            <span
              className={`
      text-[11px] text-muted-foreground whitespace-nowrap transition-all duration-300
      ${i === activeSection ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"}
      group-hover:opacity-100 group-hover:translate-x-0
    `}
            >
              {s}
            </span>

            {/* Dot */}
            <span
              className={`
      w-2.5 h-2.5 rounded-full transition-all duration-300
      ${i === activeSection ? "bg-foreground scale-125" : "bg-work-card-stroke"}
      group-hover:scale-125
    `}
            />
          </a>
        ))}
      </div>

      {/* SECTION 1 — Hero */}
      <section
        id="section-0"
        ref={heroRef}
        className="relative px-6 py-8 md:px-16 lg:px-24 min-h-screen flex flex-col"
        style={{ backgroundImage: `url(${paperBg})`, backgroundSize: "cover" }}
      >
        <nav className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-nav-color hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back</span>
          </button>
          <span className="font-handwritten text-xl text-nav-color">Akanksha Soni</span>
        </nav>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-3xl mx-auto text-center space-y-5 flex-1 flex flex-col items-center justify-center"
        >
          <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-sm text-muted-foreground italic max-w-lg">
            "When reviews are scattered, decisions slow down. Scaling Reviews was designed to bring clarity to chaos for restaurant owners managing multiple locations."
          </motion.p>
          <motion.h1 variants={fadeUp} transition={{ duration: 0.6 }} className="font-handwritten text-5xl md:text-6xl text-foreground">
            Scaling Reviews
          </motion.h1>
          <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-muted-foreground text-base max-w-xl leading-relaxed">
            Designing a SaaS platform to help restaurants manage online reviews at scale
          </motion.p>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="flex items-center justify-center gap-4 text-xs text-muted-foreground pt-2">
            <span className="border border-dashed border-work-card-stroke px-3 py-1 rounded-full">UI/UX Design</span>
            <span className="border border-dashed border-work-card-stroke px-3 py-1 rounded-full">SaaS Platform</span>
            <span className="border border-dashed border-work-card-stroke px-3 py-1 rounded-full">2025</span>
          </motion.div>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <img src={vectorArrow} alt="" className="w-14 mx-auto opacity-40 mt-2" />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ scale: heroScale }}
          className="max-w-5xl mx-auto mt-8 mb-12"
        >
          <div className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-lg">
            <img src={csTaglineHero} alt="Scaling Review Hero" className="w-full object-cover" />
          </div>
        </motion.div>
      </section>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 md:px-8">

        {/* SECTION 2 — Project Overview */}
        <SectionWrapper id="section-1">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeLeft} transition={{ duration: 0.6 }} className="space-y-4">
              <span className="font-handwritten text-lg text-muted-foreground">01</span>
              <h2 className="font-handwritten text-4xl text-foreground">Project Overview</h2>
              <p className="text-muted-foreground leading-relaxed">
                Restaurant owners were struggling with managing reviews from multiple platforms. They needed a single dashboard to monitor, respond to, and extract insights from customer feedback across Google, Yelp, TripAdvisor, and social media channels.
              </p>
              <p className="text-sub-color text-sm font-medium italic">
                They need a single system to manage everything.
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeRight} transition={{ duration: 0.6 }}>
              <div className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-md">
                <img src={csReports} alt="Dashboard UI" className="w-full object-cover" />
              </div>
            </motion.div>
          </div>
        </SectionWrapper>

        {/* SECTION 3 — My Role */}
        <SectionWrapper id="section-2">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeLeft} transition={{ duration: 0.6 }} className="space-y-4">
              <span className="font-handwritten text-lg text-muted-foreground">02</span>
              <h2 className="font-handwritten text-4xl text-foreground">My Role</h2>
              <p className="text-muted-foreground leading-relaxed">
                As the sole UI/UX designer, I led the end-to-end design process from user research to final handoff. My responsibilities included:
              </p>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li className="flex items-start gap-2"><span className="text-foreground mt-0.5">•</span>Conducting user interviews & competitive analysis</li>
                <li className="flex items-start gap-2"><span className="text-foreground mt-0.5">•</span>Creating information architecture & user flows</li>
                <li className="flex items-start gap-2"><span className="text-foreground mt-0.5">•</span>Designing wireframes, prototypes & component library</li>
                <li className="flex items-start gap-2"><span className="text-foreground mt-0.5">•</span>Usability testing & iterative refinements</li>
              </ul>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeRight} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-8">
              {[
                { icon: <Layout className="w-8 h-8" />, label: "Web" },
                { icon: <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12" y2="18" /></svg>, label: "Mobile" },
                { icon: <BarChart3 className="w-8 h-8" />, label: "SaaS" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-work-card-bg border border-dashed border-work-card-stroke">
                  <span className="text-foreground">{item.icon}</span>
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </SectionWrapper>

        {/* SECTION 4 — The Challenge */}
        <SectionWrapper id="section-3">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
            <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">03</motion.span>
            <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">The Challenge</motion.h2>
            <div className="grid md:grid-cols-2 gap-4 pt-4">
              {[
                "Multiple review sources with no unified view",
                "Slow response times leading to missed opportunities",
                "No structured way to track sentiment trends over time",
                "Complex role-based access needs across restaurant chains",
              ].map((challenge, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className="p-5 rounded-xl bg-work-card-bg border border-dashed border-work-card-stroke"
                >
                  <span className="text-red-400 font-bold text-lg mr-2">✗</span>
                  <span className="text-muted-foreground text-sm">{challenge}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </SectionWrapper>

        {/* SECTION 5 — Status Quo (Before & After) */}
        <SectionWrapper id="section-4" className="bg-experience-bg rounded-3xl px-6 md:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
            <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">04</motion.span>
            <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Status Quo — Before & After</motion.h2>
            <div className="grid md:grid-cols-2 gap-8 pt-6">
              <motion.div variants={fadeLeft} transition={{ duration: 0.6 }} className="space-y-4">
                <h3 className="text-lg font-semibold text-red-500">Before</h3>
                <div className="rounded-2xl overflow-hidden border-2 border-dashed border-red-300 opacity-80 rotate-[-1deg]">
                  <div className="bg-gray-200 p-8 space-y-3 min-h-[200px]">
                    <div className="h-4 bg-gray-400 rounded w-3/4" />
                    <div className="h-3 bg-gray-300 rounded w-1/2" />
                    <div className="flex gap-2 mt-4">
                      <div className="h-16 w-16 bg-gray-400 rounded" />
                      <div className="h-16 w-16 bg-gray-300 rounded" />
                      <div className="h-16 w-16 bg-gray-400 rounded" />
                    </div>
                    <div className="h-3 bg-gray-300 rounded w-2/3 mt-3" />
                    <div className="h-8 bg-gray-400 rounded w-1/3 mt-2" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">Scattered reviews, no unified view, manual tracking</p>
              </motion.div>
              <motion.div variants={fadeRight} transition={{ duration: 0.6 }} className="space-y-4">
                <h3 className="text-lg font-semibold text-green-600">After</h3>
                <div className="rounded-2xl overflow-hidden border-2 border-dashed border-green-400 rotate-[1deg]">
                  <img src={csDashboard} alt="After - Unified Dashboard" className="w-full object-cover" />
                </div>
                <p className="text-sm text-muted-foreground">Centralized dashboard, real-time insights, one-click responses</p>
              </motion.div>
            </div>
          </motion.div>
        </SectionWrapper>

        {/* SECTION 6 — Process */}
        <SectionWrapper id="section-5">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-8">
            <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">05</motion.span>
            <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Design Process</motion.h2>

            {/* Step 1: Core User Roles */}
            <motion.div variants={fadeUp} className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Step 1 — Define Core User Roles</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: <Shield className="w-6 h-6" />, label: "Admin", desc: "Platform management" },
                  { icon: <Users className="w-6 h-6" />, label: "Restaurant Owner", desc: "Review management" },
                  { icon: <User className="w-6 h-6" />, label: "Customer", desc: "Leave reviews" },
                ].map((role) => (
                  <div key={role.label} className="flex-1 min-w-[140px] p-5 rounded-xl bg-work-card-bg border border-dashed border-work-card-stroke text-center space-y-2">
                    <span className="text-foreground flex justify-center">{role.icon}</span>
                    <p className="font-semibold text-foreground text-sm">{role.label}</p>
                    <p className="text-xs text-muted-foreground">{role.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Step 2: Review Lifecycle */}
            <motion.div variants={fadeUp} className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Step 2 — Review Lifecycle</h3>
              <div className="flex items-center gap-2 flex-wrap text-xs">
                {["Customer leaves review", "System ingests", "Sort by rating", "Notify owner", "Owner replies", "Analytics updated"].map((step, i) => (
                  <span key={step} className="flex items-center gap-2">
                    <span className="px-3 py-2 rounded-lg bg-work-card-bg border border-dashed border-work-card-stroke text-foreground whitespace-nowrap">{step}</span>
                    {i < 5 && <span className="text-muted-foreground font-bold">→</span>}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Step 3: Information Architecture — Visual Tree matching reference */}
            <motion.div variants={fadeUp} className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Step 3 — Information Architecture</h3>

              {/* Public Layer */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                  {/* <span>🌐</span> */}
                  <span>Public Layer (End Users / Customers)</span>
                </div>
                <div className="rounded-2xl border border-dashed border-work-card-stroke bg-work-card-bg p-6 md:p-8">
                  {/* Root */}
                  <div className="flex flex-col items-center">
                    <span className="px-5 py-2 rounded-full bg-foreground text-primary-foreground text-sm font-medium">Home / Landing</span>
                    <div className="w-px h-6 bg-work-card-stroke" />
                  </div>
                  {/* Branches */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {[
                      { parent: "Explore Restaurants", children: ["Search", "Filters", "Restaurant Card"] },
                      { parent: "Restaurant Detail", children: ["Overview", "Ratings", "Reviews", "Write Review", "Gallery"] },
                      { parent: "Submit Review", children: ["Star Rating", "Feedback", "Tags", "Confirmation"] },
                      { parent: "User Profile", children: ["My Reviews", "Edit/Delete"] },
                    ].map((branch) => (
                      <div key={branch.parent} className="flex flex-col items-center gap-1">
                        <span className="px-3 py-1.5 rounded-full border border-dashed border-work-card-stroke text-xs font-medium text-foreground bg-background text-center">{branch.parent}</span>
                        {branch.children.map((child) => (
                          <span key={child} className="px-3 py-1 rounded-full bg-experience-bg text-[11px] text-muted-foreground text-center">{child}</span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Business Layer */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                  {/* <span>🏢</span> */}
                  <span>Business Layer (Owner / Admin Dashboard)</span>
                </div>
                <div className="rounded-2xl border border-dashed border-work-card-stroke bg-work-card-bg p-6 md:p-8">
                  {/* Root */}
                  <div className="flex flex-col items-center">
                    <span className="px-5 py-2 rounded-full bg-foreground text-primary-foreground text-sm font-medium">Dashboard</span>
                    <div className="w-px h-6 bg-work-card-stroke" />
                  </div>
                  {/* Branches */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-5">
                    {[
                      { parent: "Overview", children: ["Avg Rating", "Volume", "Sentiment", "Trends"] },
                      { parent: "Reviews", children: ["All Reviews", "Filter", "Respond", "Moderate"] },
                      { parent: "Analytics", children: ["Trends", "By Location", "Reports", "Export"] },
                      { parent: "Locations", children: ["Switch", "Performance"] },
                      { parent: "Settings", children: ["Business Info", "Team", "Notifications"] },
                    ].map((branch) => (
                      <div key={branch.parent} className="flex flex-col items-center gap-1">
                        <span className="px-3 py-1.5 rounded-full border border-dashed border-work-card-stroke text-xs font-medium text-foreground bg-background text-center">{branch.parent}</span>
                        {branch.children.map((child) => (
                          <span key={child} className="px-3 py-1 rounded-full bg-experience-bg text-[11px] text-muted-foreground text-center">{child}</span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </SectionWrapper>

        {/* SECTION 7 — User Flow — 3 column card layout matching reference */}
        <SectionWrapper id="section-6" className="bg-experience-bg rounded-3xl px-6 md:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
            <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">06</motion.span>
            <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">User Flow</motion.h2>
            <div className="grid md:grid-cols-3 gap-6 pt-4">
              {/* USER SIDE (CUSTOMER) */}
              <motion.div variants={fadeUp} className="rounded-2xl border border-dashed border-work-card-stroke bg-work-card-bg p-6 space-y-3">
                <h3 className="font-semibold text-foreground text-sm tracking-wide uppercase mb-4">User Side (Customer)</h3>
                {["Landing Page", "Search / Explore", "Select Restaurant", "View Detail", "Click \"Write Review\"", "Rate (Stars)", "Add Feedback", "Submit Review", "Review Published"].map((step, i) => (
                  <div key={step} className="flex flex-col items-center">
                    <span className="px-4 py-2 rounded-full bg-experience-bg border border-dashed border-work-card-stroke text-xs text-foreground text-center w-full">{step}</span>
                    {i < 8 && <div className="w-px h-3 bg-work-card-stroke" />}
                  </div>
                ))}
              </motion.div>

              {/* BUSINESS SIDE (OWNER) */}
              <motion.div variants={fadeUp} className="rounded-2xl border border-dashed border-work-card-stroke bg-work-card-bg p-6 space-y-3">
                <h3 className="font-semibold text-foreground text-sm tracking-wide uppercase mb-4">Business Side (Owner)</h3>
                {["Owner Login", "Dashboard Overview", "Review Alert", "Open Reviews", "Filter by Low Rating", "Open Detail", "Write Response", "Publish Response"].map((step, i) => (
                  <div key={step} className="flex flex-col items-center">
                    <span className="px-4 py-2 rounded-full bg-experience-bg border border-dashed border-work-card-stroke text-xs text-foreground text-center w-full">{step}</span>
                    {i < 7 && <div className="w-px h-3 bg-work-card-stroke" />}
                  </div>
                ))}
              </motion.div>

              {/* INSIGHT SIDE (ANALYTICS) */}
              <motion.div variants={fadeUp} className="rounded-2xl border border-dashed border-work-card-stroke bg-work-card-bg p-6 space-y-3">
                <h3 className="font-semibold text-foreground text-sm tracking-wide uppercase mb-4">Insight Side (Analytics)</h3>
                {["Return to Dashboard", "Updated Rating Summary", "Check Trend Graph", "Analyze Performance", "Export / Monitor"].map((step, i) => (
                  <div key={step} className="flex flex-col items-center">
                    <span className="px-4 py-2 rounded-full bg-experience-bg border border-dashed border-work-card-stroke text-xs text-foreground text-center w-full">{step}</span>
                    {i < 4 && <div className="w-px h-3 bg-work-card-stroke" />}
                  </div>
                ))}
                {/* System notes at bottom */}
                <div className="pt-4 space-y-2">
                  <span className="flex items-center gap-2 px-3 py-2 rounded-full bg-about-bg border border-dashed border-work-card-stroke text-[11px] text-muted-foreground">
                    <span>⚡</span> System: New review → Database
                  </span>
                  <span className="flex items-center gap-2 px-3 py-2 rounded-full bg-about-bg border border-dashed border-work-card-stroke text-[11px] text-muted-foreground">
                    <span>📊</span> Rating recalculated & trends updated
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </SectionWrapper>

        {/* SECTION 8 — Core Features */}
        <SectionWrapper id="section-7">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
            <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">07</motion.span>
            <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Core Features</motion.h2>
          </motion.div>

          <div className="space-y-16 mt-12">
            {[
              { title: "Intelligent Review Handling", desc: "Sort by platform, rating, date, or response status. Bulk actions let managers handle multiple reviews efficiently.", img: csReviews, reverse: false },
              { title: "Response Management", desc: "A focused view for each review with AI-suggested response templates, sentiment analysis, and customer history context.", img: csProducts, reverse: true },
              { title: "Multi-Location Support", desc: "Switch between restaurant locations seamlessly. Track performance across all branches from a single dashboard.", img: csOwners, reverse: false },
              { title: "Analytics & Insights", desc: "Visual analytics showing trends, comparative performance, and actionable recommendations for growth.", img: csReports, reverse: true },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={feature.reverse ? fadeRight : fadeLeft}
                transition={{ duration: 0.6 }}
                className={`grid md:grid-cols-2 gap-8 items-center ${feature.reverse ? 'md:flex-row-reverse' : ''}`}
                style={{ direction: feature.reverse ? 'rtl' : 'ltr' }}
              >
                <div style={{ direction: 'ltr' }} className="space-y-3">
                  <span className="text-xs font-bold text-muted-foreground">0{i + 1}</span>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
                <div style={{ direction: 'ltr' }} className="rounded-2xl overflow-hidden border border-dashed border-work-card-stroke shadow-md">
                  <img src={feature.img} alt={feature.title} className="w-full object-cover" />
                </div>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* SECTION 9 — Final Solution Showcase */}
        <SectionWrapper id="section-8" className="bg-about-bg rounded-3xl px-6 md:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
            <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">08</motion.span>
            <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Final Solution</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-sm">Complete web + mobile platform screens</motion.p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10">
            {[
              { img: csDashboard, label: "Dashboard" },
              { img: csOwners, label: "Owners & Locations" },
              { img: csReviews, label: "Reviews" },
              { img: csReports, label: "Reports & Analytics" },
              { img: csLanding, label: "Landing Page" },
              { img: csMobile, label: "Mobile App" },
            ].map((screen) => (
              <motion.div
                key={screen.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group"
              >
                <div className="rounded-xl overflow-hidden border border-dashed border-work-card-stroke shadow-sm bg-background">
                  <img src={screen.img} alt={screen.label} className="w-full object-cover aspect-[4/3]" />
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">{screen.label}</p>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* SECTION — Wireframes with Annotations (after Final Solution) */}
        <SectionWrapper id="section-9" className="bg-experience-bg rounded-3xl px-6 md:px-12 mt-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
            <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">09</motion.span>
            <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Low-Fidelity Wireframes</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-sm">Design decisions & annotations for each key screen</motion.p>
          </motion.div>

          <div className="space-y-12 mt-10">
            {[
              {
                screen: "Landing / Overview",
                img: wfLogin,
                decision: "Kept the landing screen focused on a single primary action — \"View Reviews\" — instead of multiple CTAs.",
                why: "Users visiting review platforms usually have high intent. Reducing choice overload helps them reach relevant information faster and improves engagement.",
              },
              {
                screen: "Restaurant Listing / Selection",
                img: wfOwners,
                decision: "Introduced clear visual hierarchy using ratings, cuisine tags, and distance as primary scan points.",
                why: "Users compare multiple restaurants quickly. Highlighting key decision factors reduces cognitive load and speeds up decision-making.",
              },
              {
                screen: "Rating & Review Flow",
                img: wfRestaurants1,
                decision: "Broke the review process into simple, progressive steps instead of a long form.",
                why: "Short, guided interactions reduce drop-offs and encourage more users to submit reviews without feeling overwhelmed.",
              },
              {
                screen: "Reviews Display",
                img: wfReports,
                decision: "Prioritized recent and high-impact reviews, with filters for ratings and keywords.",
                why: "Users trust fresh and relevant feedback. Filters allow them to quickly find reviews that match their concerns.",
              },
              {
                screen: "Reports & Analytics Dashboard",
                img: wfDashboard,
                decision: "Used cards and charts to summarize insights before showing detailed data tables.",
                why: "Business users need quick insights at a glance. Visual summaries help stakeholders understand trends without digging into raw data.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.screen}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="grid md:grid-cols-2 gap-8 items-start"
              >
                <div className="rounded-2xl overflow-hidden border-2 border-dashed border-gray-300 relative">
                  <img src={item.img} alt={item.screen} className="w-full object-cover grayscale opacity-70" />
                  <div className="absolute top-3 left-3 bg-foreground text-primary-foreground text-[10px] font-bold px-2 py-1 rounded">
                    🟦 Screen {i + 1}
                  </div>
                </div>
                <div className="space-y-3 py-2">
                  <h3 className="font-semibold text-foreground">{item.screen}</h3>
                  <div className="space-y-2">
                    <p className="text-sm text-foreground font-medium">Design decision:</p>
                    <p className="text-sm text-muted-foreground">{item.decision}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-foreground font-medium">Why it matters:</p>
                    <p className="text-sm text-muted-foreground">{item.why}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* SECTION 10 — Impact */}
        <SectionWrapper id="section-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
            <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">10</motion.span>
            <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Impact</motion.h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
              {[
                "Centralized Management",
                "Reduced Manual Effort",
                "Improved Negative Review Visibility",
                "Structured Workflows",
                "Multi-location Support",
                "Real-time Analytics",
              ].map((item) => (
                <motion.div
                  key={item}
                  variants={fadeUp}
                  className="flex items-start gap-3 p-4 rounded-xl bg-work-card-bg border border-dashed border-work-card-stroke"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </SectionWrapper>

        {/* SECTION 11 — Key Learnings */}
        <SectionWrapper id="section-11" className="-mt-16">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="space-y-6">
            <motion.span variants={fadeUp} className="font-handwritten text-lg text-muted-foreground">11</motion.span>
            <motion.h2 variants={fadeUp} className="font-handwritten text-4xl text-foreground">Key Learnings</motion.h2>
            <div className="grid md:grid-cols-2 gap-4 pt-4">
              {[
                "Every screen must simplify the user's decision",
                "Good UX often means reducing options, not adding them",
                "Don't just show data — show what to do next",
                "Designing for scale requires consistency at every level",
              ].map((learning) => (
                <motion.div
                  key={learning}
                  variants={fadeUp}
                  className="p-5 rounded-xl bg-work-card-bg border border-dashed border-work-card-stroke hover:shadow-md transition-shadow duration-300"
                >
                  <span className="text-foreground font-medium">●</span>
                  <span className="text-sm text-muted-foreground ml-2">{learning}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </SectionWrapper>

        {/* SECTION 12 — Closing Reflection */}
        <SectionWrapper id="section-12" className="-mt-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto space-y-6"
          >
            <span className="font-handwritten text-lg text-muted-foreground">12</span>
            <h2 className="font-handwritten text-4xl text-foreground">Closing Reflection</h2>
            <p className="text-muted-foreground leading-relaxed">
              Scaling Reviews taught me that great design is about making complex systems feel simple. Every decision — from information architecture to micro-interactions — was guided by the question: "Does this help the user act faster and with more confidence?" The answer shaped every screen, every flow, and every component in the system.
            </p>
            <img src={vectorArrow} alt="" className="w-14 mx-auto opacity-40" />
          </motion.div>
        </SectionWrapper>
      </div>

      {/* Footer CTA */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.5 }}
        className="py-16 text-center border-t border-dashed border-work-card-stroke"
      >
        <p className="text-muted-foreground text-sm mb-4">Enjoyed this case study?</p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 rounded-full bg-foreground text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
        >
          View More Work
        </button>
      </motion.section>
    </main>
  );
};

export default CaseStudy;
