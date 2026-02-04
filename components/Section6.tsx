"use client";
import { useState } from "react";

const faqs = [
  {
    question: "Do you take insurance?",
    answer:
      "I am an out-of-network provider and do not accept insurance directly. Many clients choose to use out-of-network benefits, and I’m happy to provide documentation to support reimbursement if applicable.",
  },
  {
    question: "Who do you typically work with?",
    answer:
      "I work with adults who are navigating anxiety, trauma, burnout, perfectionism, and high internal pressure. Many of my clients are thoughtful, high-achieving individuals who feel overwhelmed or disconnected despite appearing “functional” on the outside.",
  },
  {
    question: "Do you offer in-person and online therapy?",
    answer:
      "Yes. I offer in-person therapy from my Santa Monica office, as well as secure telehealth sessions for clients located anywhere in California.",
  },
];

export default function Section6() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="h-auto lg:h-auto lg:pb-10 w-full bg-[var(--bg-main)] flex flex-col lg:flex-row overflow-hidden">
      <div className="w-full lg:w-1/2 flex justify-center  pt-16 lg:pt-0 pb-10 lg:pb-0">
        <div className="w-[260px] sm:w-[320px] lg:w-[380px] h-[380px] sm:h-[480px] lg:h-[570px] overflow-hidden rounded-t-[250px] mt-15">
          <img
            src="/sec-6-img.png"
            alt="Calm and private therapy space in Santa Monica"
            className="object-cover h-full w-full reveal "
          />
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-10 lg:px-0 pb-16 lg:pb-0">
        <h1 className="text-[36px] sm:text-[44px] lg:text-[45px] font-bold mb-10 lg:mb-5 font-mono tracking-tighter text-center lg:text-left text-[var(--text-main)]">
          FAQs
        </h1>

        {faqs.map((item, index) => {
          const isOpen = index === openIndex;
          return (
            <div
              key={index}
              className="border-t border-[var(--border-soft)] last:border-b reveal"
            >
              <button
                className="w-full flex items-center text-left gap-6 sm:gap-10 text-[var(--text-main)]"
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span
                  className={`text-[40px] sm:text-[50px] lg:text-[60px] w-6 transition-transform duration-300 font-[100]
                  ${isOpen ? "rotate-180" : ""}`}
                >
                  {isOpen ? "-" : "+"}
                </span>

                <h3 className="text-[22px] sm:text-[30px] lg:text-[35px] font-mono font-semibold tracking-tighter [word-spacing:-0.6rem]">
                  {item.question}
                </h3>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-out
                ${isOpen ? "max-h-40 opacity-100 pb-6 sm:pb-8" : "max-h-0 opacity-0"}`}
              >
                <p className="pl-10 sm:pl-12 text-[16px] sm:text-[18px] lg:text-[20px] text-[var(--text-muted)]">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
