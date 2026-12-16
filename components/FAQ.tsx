import { Plus } from "lucide-react";
import { banners, faq, labels, legal } from "@/data/resort";
import { Heading, TextLink } from "./PageBanner";

export default function FAQ({ full = false }: { full?: boolean }) {
  return (
    <section className={full ? undefined : "sand"} id="faq">
      <div className="wrap space faq">
        <div>
          <Heading
            tag={faq.eyebrow}
            first={full ? labels.questions : faq.headingLine1}
            last={full ? undefined : faq.headingLine2}
          />
          <p>{faq.description}</p>
          {full ? (
            <TextLink href={faq.ctaHref}>{faq.ctaText}</TextLink>
          ) : (
            <TextLink href="/faqs">{labels.allFAQs}</TextLink>
          )}
        </div>
        <div>
          {(full ? faq.items : faq.items.slice(0, 4)).map((item) => (
            <details name="faq" open={item.defaultOpen} key={item.id}>
              <summary>
                {item.question}
                <Plus />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Policies() {
  const policies = [
    { id: "privacy", data: legal.privacyPolicy, banner: banners.PrivacyBanner },
    { id: "terms", data: legal.termsAndConditions, banner: banners.TermsBanner },
  ];
  return (
    <section className="sand">
      <div className="wrap space faq">
        <Heading tag={banners.PrivacyBanner.eyebrow} first={labels.legal} />
        <div>
          {policies.map(({ id, data, banner }) => (
            <details key={id} id={id}>
              <summary>
                {banner.breadcrumbs[1].name}
                <Plus />
              </summary>
              <small>{data.updatedAt}</small>
              <p>{banner.description}</p>
              <p>{data.intro}</p>
              {data.sections.map((section) => (
                <div key={section.heading}>
                  <h3>{section.heading}</h3>
                  <p>{section.body}</p>
                </div>
              ))}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
