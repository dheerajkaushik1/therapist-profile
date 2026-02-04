"use client";
import { useState } from "react";

const details = [
  {
    title: "Education & Training",
    desc: "I hold a Doctorate in Clinical Psychology (PsyD) and have completed extensive graduate and postdoctoral training focused on adult mental health, trauma-informed care, and evidence-based psychotherapy.",
  },
  {
    title: "Licensure",
    desc: "I am a licensed clinical psychologist in the state of California and provide therapy to adults through in-person sessions in Santa Monica as well as secure telehealth across California.",
  },
  {
    title: "Clinical Approach",
    desc: "My work integrates evidence-based methods including cognitive-behavioral therapy (CBT), EMDR, mindfulness-based practices, and body-oriented techniques. Treatment is paced thoughtfully, with an emphasis on safety, collaboration, and nervous system regulation.",
  },
];

export default function Section7() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full min-h-[60vh] bg-[var(--bg-soft)] flex flex-col justify-center items-center pt-16 sm:pt-20 pb-16 sm:pb-20 px-4 sm:px-6">
      <h1 className="text-[32px] sm:text-[34px] lg:text-[40px] font-[900] font-mono tracking-tighter mb-5 reveal text-center text-[var(--text-main)]">
        Professional Background
      </h1>

      <div className="flex w-full flex-col justify-center items-center reveal">
        {details.map((item, index) => {
          const isOpen = index === openIndex;

          return (
            <div
              key={index}
              className="border-t border-[var(--border-soft)] last:border-b last:border-t-[1.5px] w-full sm:w-[80%] lg:w-[50%] first:border-t-[1.5px]"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between py-3 text-[var(--text-main)]"
              >
                <h1 className="text-[18px] sm:text-[22px] lg:text-[25px]">
                  {item.title}
                </h1>
                <span
                  className={`text-[24px] sm:text-[28px] lg:text-[30px] w-6 transition-transform duration-300 font-[100]
                  ${isOpen ? "rotate-180" : ""}`}
                >
                  {isOpen ? "-" : "+"}
                </span>
              </button>

              <div
                className={`w-full sm:w-[90%] lg:w-[80%] overflow-hidden transition-all duration-500 ease-out
                ${isOpen ? "max-h-60 opacity-100 pb-6 sm:pb-8" : "max-h-0 opacity-0"}`}
              >
                <p className="pl-6 sm:pl-10 lg:pl-12 text-[16px] sm:text-[18px] lg:text-[20px] text-[var(--text-muted)]">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
