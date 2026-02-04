export default function Section9() {
  return (
    <section className="h-auto lg:h-[50vh] w-full bg-white flex flex-col lg:flex-row justify-center lg:justify-between items-center p-6 sm:p-8 lg:p-10 gap-10 lg:gap-0 text-center lg:text-left text-[var(--text-main)]">
      
      <div className="leftPart h-auto lg:h-full flex flex-col justify-center gap-6 sm:gap-7 reveal w-full lg:w-auto items-center lg:items-start">
        <h1 className="text-[30px] sm:text-[36px] lg:text-[43px] font-semibold">
          Dr. Maya Reynolds, PsyD
        </h1>

        <div className="text-[var(--text-muted)]">
          <p className="text-[16px] sm:text-[18px] lg:text-[20px]">
            Santa Monica, California
          </p>
          <p className="text-[16px] sm:text-[18px] lg:text-[20px]">
            In-person sessions & `telehealth sessions
          </p>
        </div>

        <div className="flex flex-col items-center lg:items-start">
          <a
            href="#"
            className="text-[16px] sm:text-[18px] lg:text-[20px] underline underline-offset-6 text-[var(--accent)] hover:opacity-80 transition"
          >
            hello@mayareynoldspsych.com
          </a>
          <a
            href="#"
            className="text-[16px] sm:text-[18px] lg:text-[20px] underline underline-offset-6 text-[var(--accent)] hover:opacity-80 transition"
          >
            (310) 555-0198
          </a>
        </div>
      </div>

      <div className="rightPart h-auto lg:h-full flex flex-col sm:flex-row gap-10 sm:gap-20 lg:gap-40 reveal w-full lg:w-auto justify-center">
        
        <div className="flex flex-col gap-5 sm:gap-7 items-center lg:items-start">
          <h1 className="text-[22px] sm:text-[26px] lg:text-[30px] font-semibold">
            Office Hours
          </h1>
          <div className="text-[var(--text-muted)]">
            <p className="text-[16px] sm:text-[18px] lg:text-[20px]">
              Monday – Friday
            </p>
            <p className="text-[16px] sm:text-[18px] lg:text-[20px]">
              10:00 AM – 6:00 PM
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 sm:gap-7 items-center lg:items-end">
          <h1 className="text-[22px] sm:text-[26px] lg:text-[30px] font-semibold">
            Explore
          </h1>
          <div className="flex flex-col items-center lg:items-end">
            <a href="#" className="text-[var(--accent)] underline underline-offset-6 hover:opacity-80 transition">
              Home
            </a>
            <a href="#" className="text-[var(--accent)] underline underline-offset-6 hover:opacity-80 transition">
              Contact
            </a>
            <a href="#" className="text-[var(--accent)] underline underline-offset-6 hover:opacity-80 transition">
              Blog
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
