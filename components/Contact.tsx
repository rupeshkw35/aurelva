"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import contentData from "@/data/content.json";
import type {
  ContactChannelIcon,
  ContactVariant,
  ContentData,
} from "@/data/type";

const typedContent = contentData as ContentData;
const contactContent: ContactVariant =
  typedContent.NexOilGas.sections.Contact.variants.NexOilGasContact1;

function ChannelIcon({ name }: { name: ContactChannelIcon }) {
  if (name === "bell") {
    return (
      <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7 text-[#0C2D57]">
        <path
          d="M14 6.5V5M11.5 5H16.5M6.5 18.5C6.5 13.8 9.86 10 14 10C18.14 10 21.5 13.8 21.5 18.5H6.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.5 21.5H23.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7 text-[#0C2D57]">
      <rect
        x="4"
        y="6.5"
        width="20"
        height="15"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5.5 8L14 14.5L22.5 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    topic: "",
    message: "",
  });

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setFormState({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      topic: "",
      message: "",
    });
  };

  const {
    backgroundImage,
    backgroundAlt,
    eyebrow,
    headingLine1,
    headingLine2,
    description,
    image,
    imageAlt,
    channels,
    form,
  } = contactContent;

  const inputClassName =
    "mt-1.5 w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0C2D57] placeholder:text-[#94A3B8] transition-all duration-200 focus:border-[#0C2D57] focus:outline-none focus:ring-2 focus:ring-[#0C2D57]/10";

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-[#D9EDFE] py-20 sm:py-24 lg:py-28"
    >
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        sizes="100vw"
        className="object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-white/35 to-white/75"
      />

      <div className="relative z-10 mx-auto grid max-w-[1380px] grid-cols-1 items-start gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14">
        <div
          className={`lg:col-span-5 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1.5px] w-8 bg-[#11315B]"
            />
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#11315B] sm:text-[13px]">
              {eyebrow}
            </p>
          </div>

          <h2 className="mt-3 font-serif text-[40px] font-medium leading-[1.02] tracking-[-0.02em] sm:text-[50px] lg:text-[58px]">
            <span className="block text-[#0C2D57]">{headingLine1}</span>
            <span className="block italic text-[#F4B81D]">{headingLine2}</span>
          </h2>

          <p className="mt-4 max-w-[380px] text-[15px] leading-[1.6] text-[#1E3A5F] sm:text-[16px]">
            {description}
          </p>

          <div className="group relative mt-7 aspect-[16/10] w-full max-w-[460px] overflow-hidden rounded-[14px] shadow-[0_20px_50px_rgba(12,45,87,0.16)]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 36vw, 100vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          <div className="mt-7 grid max-w-[460px] grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-[#0C2D57]/15">
            {channels.map((channel, index) => (
              <div
                key={channel.title}
                className={`flex items-start gap-3.5 ${
                  index === 0 ? "sm:pr-6" : "sm:pl-6"
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  <ChannelIcon name={channel.icon} />
                </div>
                <div>
                  <h3 className="font-serif text-[17px] font-medium text-[#0C2D57]">
                    {channel.title}
                  </h3>
                  <a
                    href={channel.href}
                    className="mt-0.5 inline-block text-[13.5px] font-medium text-[#1E3A5F] underline decoration-[#0C2D57]/40 underline-offset-4 transition-colors duration-200 hover:text-[#0C2D57] hover:decoration-[#0C2D57]"
                  >
                    {channel.linkText}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`lg:col-span-7 transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="rounded-[18px] bg-white p-7 shadow-[0_24px_60px_rgba(12,45,87,0.1)] sm:p-10">
            <h3 className="font-serif text-[30px] font-medium tracking-[-0.015em] text-[#0C2D57] sm:text-[36px]">
              {form.title}
            </h3>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-first-name"
                    className="block text-[13.5px] font-medium text-[#0C2D57]"
                  >
                    {form.firstNameLabel}
                  </label>
                  <input
                    id="contact-first-name"
                    type="text"
                    required
                    value={formState.firstName}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        firstName: event.target.value,
                      }))
                    }
                    placeholder={form.firstNamePlaceholder}
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-last-name"
                    className="block text-[13.5px] font-medium text-[#0C2D57]"
                  >
                    {form.lastNameLabel}
                  </label>
                  <input
                    id="contact-last-name"
                    type="text"
                    required
                    value={formState.lastName}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        lastName: event.target.value,
                      }))
                    }
                    placeholder={form.lastNamePlaceholder}
                    className={inputClassName}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13.5px] font-medium text-[#0C2D57]"
                  >
                    {form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        email: event.target.value,
                      }))
                    }
                    placeholder={form.emailPlaceholder}
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[13.5px] font-medium text-[#0C2D57]"
                  >
                    {form.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        phone: event.target.value,
                      }))
                    }
                    placeholder={form.phonePlaceholder}
                    className={inputClassName}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-[13.5px] font-medium text-[#0C2D57]"
                >
                  {form.topicLabel}
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="contact-topic"
                    required
                    value={formState.topic}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        topic: event.target.value,
                      }))
                    }
                    className={`w-full appearance-none rounded-[8px] border border-[#CBD5E1] bg-white px-3.5 py-2.5 pr-10 text-[14px] transition-all duration-200 focus:border-[#0C2D57] focus:outline-none focus:ring-2 focus:ring-[#0C2D57]/10 ${
                      formState.topic ? "text-[#0C2D57]" : "text-[#94A3B8]"
                    }`}
                  >
                    <option value="" disabled>
                      {form.topicPlaceholder}
                    </option>
                    {form.topicOptions.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="text-[#0C2D57]"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#475569]"
                  >
                    <path
                      d="M5 7.5 10 12.5 15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[13.5px] font-medium text-[#0C2D57]"
                >
                  {form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      message: event.target.value,
                    }))
                  }
                  placeholder={form.messagePlaceholder}
                  className={inputClassName}
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#FDE047] py-2.5 pl-6 pr-3 text-[14px] font-medium tracking-[0.01em] text-[#171717] shadow-[0_8px_24px_rgba(12,45,87,0.1)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#FEF08A] hover:shadow-[0_12px_28px_rgba(253,224,71,0.45)] active:translate-y-0 sm:text-[15px]"
                >
                  <span>{form.submitText}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0C2D57] text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                  >
                    <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
                      <path
                        d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              </div>

              {submitted && (
                <p
                  role="status"
                  className="rounded-lg bg-[#EAF3FC] px-4 py-3 text-[14px] font-medium text-[#0C2D57]"
                >
                  {form.successMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
