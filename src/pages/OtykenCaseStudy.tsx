import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const sections = [
  { title: "Visual direction", text: "A consistent fantasy visual language connects menus, gameplay overlays and management screens. Dark wood, aged bronze and parchment-like panels balance decorative detail with readability.", images: ["p2-1"] },
  { title: "Main menu & navigation", text: "The main menu establishes the game’s visual identity and gives players a clear hierarchy of navigation actions.", images: ["p3-1"] },
  { title: "Character selection", text: "Character lists, featured artwork, role information, skill previews and variants help players compare mechanics and playstyles rather than different starting statistics.", images: ["p4-1", "p4-2"] },
  { title: "Character management", text: "A dedicated interface organizes character identity, HP, Spirit, XP, attributes and equipment-related information without losing the gameplay context.", images: ["p5-1", "p6-1"] },
  { title: "Gameplay HUD", text: "A compact overlay keeps the battlefield visible while presenting player portraits, HP, Spirit, XP, Shield, skill slots, potion slots and key prompts.", images: ["p7-1", "p7-2", "p7-3"] },
  { title: "Skill system & ability icons", text: "Character-specific active and passive abilities, assignable skill slots and visual states support the skill selection experience. Icons follow the established HUD and skill-screen visual style.", images: ["p8-1", "p8-2"] },
  { title: "Character progression", text: "The progression tree and stats views help players understand character development and available upgrades.", images: ["p9-1", "p9-2"] },
  { title: "Tower building & quests", text: "Tower cards, building interfaces and compact quest information support in-world interactions and objective tracking.", images: ["p10-1", "p10-2", "p10-3"] },
  { title: "Pause, settings & system screens", text: "The same visual language extends to pause, save and load flows, confirmation dialogs, and gameplay, graphics, audio, controls, interface and language settings.", images: ["p10-4", "p11-1", "p11-2", "p12-1", "p12-2", "p13-1", "p13-2", "p14-1", "p14-2", "p15-1", "p15-2"] },
  { title: "Dialogue UI", text: "The dialogue design brings together character portraits, speaker names, dialogue text, response options and interaction prompts while retaining gameplay context. Shown here as documented design work, not a claim of final approval.", images: ["p16-1", "p16-2"] },
  { title: "Supporting artwork & visual assets", text: "Full-body illustrations, half-body artwork, compact portraits, skill icons and gameplay assets were prepared for different interface placements.", images: ["p17-1", "p18-1", "p19-1", "p19-2"] },
  { title: "Components, states & handoff", text: "Reusable elements include button, cooldown and health-bar states. My contribution was Figma design and asset preparation; the client handled Unity hierarchy and import separately.", images: ["p20-1"] },
];

const OtykenCaseStudy = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main className="min-h-screen bg-background text-foreground px-4 sm:px-6 md:px-16 lg:px-24 py-10 md:py-16">
      <div className="max-w-4xl mx-auto">
        <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-10"><ArrowLeft className="w-4 h-4" /> Back to portfolio</Link>
        <header className="mb-12">
          <p className="text-sm text-muted-foreground mb-3">Case Study · Game UI/UX Design</p>
          <h1 className="font-handwritten text-4xl md:text-6xl mb-4">OTYKEN</h1>
          <p className="text-lg text-muted-foreground mb-6">A handcrafted fantasy interface for an immersive RPG experience.</p>
          <img src="/otyken/p1-1.webp" alt="OTYKEN gameplay interface" className="w-full rounded-xl" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 bg-card border border-dashed border-work-card-stroke rounded-2xl p-5 text-sm">
            {[["Role", "UI/UX Designer"], ["Industry", "Fantasy RPG"], ["Tools", "Figma, Illustrator"], ["Platform", "Game interface"]].map(([label, value]) => <div key={label}><p className="text-muted-foreground">{label}</p><p className="font-semibold mt-1">{value}</p></div>)}
          </div>
        </header>
        <section className="mb-12"><h2 className="font-handwritten text-3xl mb-4">Project overview</h2><p className="text-muted-foreground leading-relaxed">OTYKEN is a fantasy role-playing game. My work focused on connected game interfaces, visual systems and supporting character artwork, translating gameplay and client requirements into clear layouts, reusable UI elements and visual states.</p><h3 className="font-semibold mt-6 mb-3">Design goals</h3><ul className="list-disc pl-5 space-y-2 text-muted-foreground"><li>Keep essential gameplay information easy to scan.</li><li>Preserve battlefield visibility with compact overlays.</li><li>Maintain consistent visual patterns and reusable components.</li><li>Integrate character artwork without crowding the interface.</li></ul></section>
        {sections.map((section, i) => <section key={section.title} className="py-10 border-t border-dashed border-work-card-stroke"><p className="text-sm text-muted-foreground mb-2">{String(i+1).padStart(2, "0")}</p><h2 className="font-handwritten text-3xl mb-4">{section.title}</h2><p className="text-muted-foreground leading-relaxed mb-6">{section.text}</p><div className="space-y-4">{section.images.map((name, j) => <img key={name} src={`/otyken/${name}.webp`} alt={`${section.title} — design example ${j+1}`} loading="lazy" decoding="async" className="w-full h-auto rounded-xl border border-work-card-stroke" />)}</div></section>)}
        <section className="py-10 border-t border-dashed border-work-card-stroke"><h2 className="font-handwritten text-3xl mb-4">Design challenges & learnings</h2><p className="text-muted-foreground leading-relaxed">The project required balancing fantasy decoration with readability, adapting artwork to different sizes, and refining health displays and character presentation based on client feedback. It reinforced the importance of consistent visual states, clear information hierarchy and adapting design decisions to evolving gameplay requirements.</p></section>
        <Link to="/#work" className="inline-flex items-center gap-2 border border-dashed border-work-card-stroke rounded-full px-5 py-3 text-sm hover:bg-foreground hover:text-primary-foreground"><ArrowLeft className="w-4 h-4" /> Back to portfolio</Link>
      </div>
    </main>
  );
};
export default OtykenCaseStudy;
