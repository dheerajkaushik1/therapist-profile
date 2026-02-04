export default function Section5() {
  return (
    <section className="min-h-auto lg:min-h-[130vh] w-full bg-[var(--bg-soft)] flex flex-col lg:flex-row overflow-hidden shadow-[inset_0px_0px_8px_rgba(0,0,0,0.4)]">
      
      <div className="w-full flex justify-center pt-16 pb-10 lg:hidden">
        <div className="img-container h-[380px] w-[260px] relative">
          <div className="h-full w-full overflow-hidden rounded-t-[250px]">
            <img
              src="/Dr. Maya Reynolds.png"
              alt="Dr. Maya Reynolds therapy office in Santa Monica"
              className="object-cover h-full w-full reveal"
            />
          </div>
          <div className="h-[180px] w-[180px] rounded-full overflow-hidden absolute bottom-[-60px] right-[-40px]">
            <img
              src="/sec-5-2.png"
              alt="Calm and welcoming therapy space"
              className="object-cover h-full w-full reveal"
            />
          </div>
        </div>
      </div>

      <div className="min-h-full w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-10 lg:pl-30 gap-6 sm:gap-7 py-16 lg:py-0">
        <h1 className="text-[32px] sm:text-[40px] lg:text-[45px] font-mono tracking-tighter [word-spacing:-0.6rem] font-semibold reveal text-center lg:text-left text-[var(--text-main)]">
          Hi, I’m Dr. Maya Reynolds, PsyD
        </h1>

        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-normal text-center lg:text-left text-[var(--text-muted)]">
          I’m a licensed clinical psychologist based in Santa Monica, California, offering therapy for adults who feel overwhelmed by anxiety, trauma, burnout, or the lasting effects of past experiences. My approach is warm, collaborative, and grounded—combining evidence-based methods like CBT, EMDR, mindfulness, and body-oriented techniques.
        </p>

        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-normal text-center lg:text-left text-[var(--text-muted)]">
          Whether you’re navigating high internal pressure, perfectionism, or patterns that no longer serve you, therapy can become a space to slow down, reconnect, and develop more sustainable ways of living and working.
        </p>

        <div className="btn-container flex justify-center lg:justify-start items-center m-2">
          <button className="border border-[var(--accent)] text-[var(--accent)] font-medium py-3 px-5 text-[16px] hover:bg-[var(--accent)] transition duration-700 hover:text-white reveal">
            Schedule a Free Consultation &rarr;
          </button>
        </div>
      </div>

      <div className="hidden lg:flex min-h-full w-1/2 pl-10 pt-20">
        <div className="img-container h-140 w-100 relative">
          <div className="h-full w-full overflow-hidden rounded-t-[250px]">
            <img
              src="/Dr. Maya Reynolds.png"
              alt="Dr. Maya Reynolds Santa Monica therapy office"
              className="object-cover h-full w-full reveal"
            />
          </div>
          <div className="h-[280px] w-[280px] rounded-full overflow-hidden absolute bottom-[-100px] right-[-100px]">
            <img
              src="/sec-5-2.png"
              alt="Private and calming counseling space"
              className="object-cover h-full w-full reveal"
            />
          </div>
        </div>
      </div>

    </section>
  );
}
