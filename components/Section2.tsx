"use client";
import { useEffect } from "react";

export default function Section2() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fadeUp");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach(el => observer.observe(el));
  }, []);

  return (
    <section className="h-auto lg:h-151 w-full flex flex-col lg:flex-row bg-(--bg-soft) overflow-hidden">
      <div className="leftPart flex flex-col w-full lg:w-1/2 order-2 lg:order-1">
        <div className="leftUpperPart my-auto flex flex-col gap-6 justify-center items-center lg:items-start px-6 sm:px-10 lg:px-12.5 py-16 lg:py-0">
          
          <h1 className="text-[32px] sm:text-[38px] lg:text-[40px] font-mono tracking-tighter [word-spacing:-0.6rem] font-semibold text-center lg:text-left reveal text-(--text-main)">
            Anxiety, burnout, and feeling “on edge” don’t have to be your normal.
          </h1>

          <p className="text-[16px] sm:text-[18px] lg:text-[20px] text-center lg:text-left text-(--text-muted)">
            I work with adults in Santa Monica, California who appear high-functioning on the outside but feel overwhelmed, anxious, or emotionally exhausted on the inside.
          </p>

          <p className="text-[16px] sm:text-[18px] lg:text-[20px] text-center lg:text-left text-(--text-muted)">
            Therapy can help you understand what’s happening beneath the surface, calm your nervous system, and develop more sustainable ways of coping—without pressure to “fix” yourself.
          </p>

        </div>

        <div className="leftLowerPart w-full flex justify-center lg:justify-start items-center h-14 lg:h-15">
          <button className="w-full border-t border-(--border-soft) hover:bg-(--accent) transition duration-700 hover:text-white overflow-hidden h-full reveal">
            Schedule a Consultation &rarr;
          </button>
        </div>
      </div>

      <div className="rightPart h-[260px] sm:h-[340px] lg:h-full w-full lg:w-1/2 overflow-hidden order-1 lg:order-2">
        <img
          src="/sec-2-img.png"
          alt="Therapy office in Santa Monica, California"
          className="object-cover object-center h-full w-full reveal"
        />
      </div>
    </section>
  );
}
