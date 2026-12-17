import SectionWrapper from "./SectionWrapper";

const ReflectionSection = () => {
  const learnings = [
    "Visualization reduces risk perception in B2B decisions",
    "Progressive disclosure prevents mobile overwhelm",
    "Rental workflows require transparency more than speed",
    "Shared design systems enable multi-product scalability",
    "B2B and B2C users require different mental models",
  ];

  const constraints = [
    "4-month development timeline",
    "Limited engineering resources",
    "Mobile-first requirement",
    "Canvas performance on mid-range devices",
    "Bilingual support (EN/JP)",
  ];

  return (
    <SectionWrapper className="bg-[#ffffff]" id="reflection">

      <div className="max-w-3xl mx-auto">

        <p className="text-[#bd5930] font-bold tracking-widest uppercase text-xs mb-4">
          Reflection
        </p>

        <h2 className="font-handwritten text-3xl md:text-4xl mb-10 md:mb-14">
          Constraints, trade-offs, and learnings
        </h2>

        {/* Constraints */}
        <div className="mb-12 md:mb-14 text-left">

          <h3 className="text-xl mb-6 font-handwritten font-bold">
            Real-World Constraints
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {constraints.map((c, i) => (
              <div
                key={i}
                className="bg-[#f9f8f5] rounded-lg border border-border px-4 py-3 text-sm"
              >
                {c}
              </div>
            ))}
          </div>

          <p className="text-muted-foreground text-base mt-6">
            A heavier 3D rendering engine was explored but caused lag on older devices.
            We shifted to a lighter layered rendering system — prioritizing usability
            over visual complexity.
          </p>

        </div>

        {/* Design System */}
        <div className="mb-12 md:mb-14 text-left">

          <h3 className="text-xl mb-6 font-handwritten font-bold">
            Design System
          </h3>

          <p className="text-muted-foreground text-base">
            Because two platforms shared branding, a unified design system was built:
            warm burgundy-led palette, clear visual hierarchy, consistent navigation,
            and reusable components. This improved development efficiency and maintained
            brand coherence across both products.
          </p>

        </div>

        {/* Learnings */}
        <div className="text-left">

          <h3 className="text-xl mb-6 font-handwritten font-bold">
            Key Learnings
          </h3>

          <ul className="space-y-4">
            {learnings.map((l, i) => (
              <li key={i} className="flex items-start gap-3">

                <span className="w-6 h-6 rounded-full bg-[#eee1e4] text-foreground text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">
                  {i + 1}
                </span>

                <span className="text-foreground/80 text-base">
                  {l}
                </span>

              </li>
            ))}
          </ul>

        </div>

        {/* Closing */}
        <div className="mt-12 md:mt-16 pt-8 md:pt-12 border-t border-border">

          <p className="text-muted-foreground italic text-base">
            This project strengthened my ability to simplify complex enterprise
            systems without sacrificing clarity.
          </p>

        </div>

      </div>

    </SectionWrapper>
  );
};

export default ReflectionSection;