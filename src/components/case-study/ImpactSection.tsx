import SectionWrapper from "./SectionWrapper";

const ImpactSection = () => {
  const metrics = [
    { label: "Reduced revision cycles", desc: "During uniform quoting process" },
    { label: "Higher completion rates", desc: "In design customization flows" },
    { label: "Clearer return tracking", desc: "For rental operations" },
    { label: "Fewer support queries", desc: "Related to mismatched orders" },
  ];

  return (
    <SectionWrapper className="bg-background text-foreground" id="impact">
      <p className="text-[#bd5930] font-bold tracking-widest uppercase text-xs mb-4">Impact</p>

      <h2 className="font-handwritten text-3xl md:text-4xl mb-6 max-w-3xl">
        Measurable improvements across both platforms
      </h2>

      <p className="text-muted-foreground text-base max-w-2xl mb-10 md:mb-14">
        Post-launch observations showed significant improvements in user confidence,
        operational clarity, and support load reduction.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 md:mb-16">
        {metrics.map((m, i) => (
          <div key={i} className="border border-work-card-stroke border-dashed bg-work-card-bg rounded-xl p-6 shadow-sm">
            <div className="w-3 h-3 rounded-full bg-[#bd5930] mb-4" />

            <p className="text-base font-semibold mb-1 text-foreground">
              {m.label}
            </p>

            <p className="text-muted-foreground text-sm">
              {m.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="max-w-2xl space-y-6">
        <blockquote className="border-l-2 border-[#bd5930] pl-6 italic text-sm text-muted-foreground">
          "I can finally see what I'm ordering before paying."
        </blockquote>

        <blockquote className="border-l-2 border-[#bd5930] pl-6 italic text-sm text-muted-foreground">
          "Tracking returns used to be stressful — now it's clear."
        </blockquote>
      </div>
    </SectionWrapper>
  );
};

export default ImpactSection;