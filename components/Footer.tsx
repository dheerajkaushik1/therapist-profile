export default function Footer() {
  return (
    <footer className="bg-[var(--bg-soft)] w-full h-auto lg:h-[35vh] flex flex-col justify-center items-center gap-8 sm:gap-10 pt-7 pb-10 px-4 overflow-hidden text-center text-[var(--text-muted)]">
      
      <div className="flex flex-col gap-5 reveal">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          <a
            href="#"
            className="text-[14px] sm:text-[16px] font-medium underline underline-offset-5 text-[var(--accent)] hover:opacity-80 transition"
          >
            Privacy & Cookies Policy
          </a>
          <a
            href="#"
            className="text-[14px] sm:text-[16px] font-medium underline underline-offset-5 text-[var(--accent)] hover:opacity-80 transition"
          >
            Good Faith Estimate
          </a>
          <a
            href="#"
            className="text-[14px] sm:text-[16px] font-medium underline underline-offset-5 text-[var(--accent)] hover:opacity-80 transition"
          >
            Website Terms & Conditions
          </a>
          <a
            href="#"
            className="text-[14px] sm:text-[16px] font-medium underline underline-offset-5 text-[var(--accent)] hover:opacity-80 transition"
          >
            Disclaimer
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <p className="text-[14px] sm:text-[16px]">
            Website Template Credits:
          </p>
          <a
            href="#"
            className="text-[14px] sm:text-[16px] font-medium underline underline-offset-5 text-[var(--accent)] hover:opacity-80 transition"
          >
            Go Bloom Creative
          </a>
        </div>
      </div>

      <div className="text-center reveal flex justify-center items-center">
        <p className="text-[15px] sm:text-[16px] font-normal w-[90%] lg:w-full">
          © 2024 Dr. Maya Reynolds, PsyD. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
