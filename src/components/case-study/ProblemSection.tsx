import SectionWrapper from "./SectionWrapper";
import problemBefore from "@/assets/problem-before.png";

const ProblemSection = () => {
  const painPoints = [
    "Orders placed without realistic previews",
    "Customization errors caused delays",
    "Quotation processes were manual and slow",
    "Rental returns were difficult to track",
  ];

  return (
    <SectionWrapper id="problem" className="bg-[#f9f8f5]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <p className="text-[#bd5930] font-bold tracking-widest uppercase text-xs mb-4">
            The Problem
          </p>

          <h2 className="font-handwritten text-3xl md:text-4xl mb-6">
            The core issue wasn't lack of products
          </h2>

          <p className="text-muted-foreground text-base mb-8 leading-relaxed">
            Corporate buyers ordering 100+ uniforms relied on static catalogs.
            Event planners had to imagine combinations without seeing them together.
            It was a lack of <strong className="text-foreground">visualization and workflow clarity</strong>.
          </p>

          <ul className="space-y-4">
            {painPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#bd5930] mt-2.5 shrink-0" />
                <span className="text-sm text-foreground/80">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl overflow-hidden shadow-lg border border-border max-w-md mx-auto">
          <img
            src={problemBefore}
            alt="Before state - messy manual ordering process"
            className="w-full h-auto"
          />

          <div className="bg-card p-4 border-t border-border">
            <p className="text-sm text-muted-foreground italic">
              The "before" state: scattered catalogs, manual spreadsheets, and mismatched color swatches
            </p>
          </div>
        </div>
      </div>

      {/* <div className="mt-20 bg-[#f4e9e1] rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
        <h3 className="text-xl mb-4 text-center font-handwritten font-bold">
          Defining the Core Question
        </h3>

        <p className="text-center text-base text-foreground/80 italic leading-relaxed">
          "How might we reduce decision anxiety and ordering errors by enabling
          real-time visualization while simplifying complex B2B and rental logistics?"
        </p>
      </div> */}

      <div className="mt-12 md:mt-20 bg-[#f4e9e1] rounded-2xl p-6 md:p-12 max-w-2xl mx-auto">
        <h3 className="text-lg mb-4 text-center font-medium">
          Defining the Core Question
        </h3>

        <p className="text-center text-base text-foreground/80 italic leading-relaxed">
          "How might we reduce decision anxiety and ordering errors by enabling
          real-time visualization while simplifying complex B2B and rental logistics?"
        </p>
      </div>
    </SectionWrapper>
  );
};

export default ProblemSection;