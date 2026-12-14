import type { LegalDocument } from "@/data/type";

export default function LegalContent({
  document,
}: {
  document: LegalDocument;
}) {
  return (
    <section className="relative overflow-hidden bg-[#FDFDFD] py-20 sm:py-24">
      <div className="mx-auto max-w-[900px] px-6 sm:px-10">
        <p className="text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
          {document.updatedAt}
        </p>

        <p className="mt-4 text-[17px] leading-[1.7] text-[#1E3A5F]">
          {document.intro}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#E2E8F0] pt-10">
          {document.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-serif text-[26px] font-medium text-[#0C2D57]">
                {section.heading}
              </h2>
              <span
                aria-hidden="true"
                className="mt-2 block h-[2px] w-8 bg-[#F4B81D]"
              />
              <p className="mt-3 text-[15.5px] leading-[1.75] text-[#334155]">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
