export default function Section3() {
  return (
    <section className="h-auto lg:h-screen mt-20 overflow-hidden w-full px-4 sm:px-6 lg:px-0 mb-15 lg:mb-15 md:mb-0 bg-(--bg-main)">
      <div className="headingPart flex flex-col items-center justify-center w-full">
        <h1 className="text-[36px] sm:text-[42px] lg:text-[50px] font-mono tracking-tighter [word-spacing:-0.6rem] font-semibold reveal text-center text-(--text-main)">
          Areas I Commonly Support Clients With
        </h1>
      </div>

      <div className="cardsPart px-2 sm:px-5 flex flex-col lg:flex-row justify-center items-center gap-8 mt-10">
        
        <div className="card1 bg-(--bg-soft) h-[auto] lg:h-[auto] w-full sm:w-[360px] lg:w-[370px] border border-(--border-soft) flex flex-col gap-7 px-7 pt-6 pb-8">
          <h3 className="text-[20px] font-semibold text-(--text-main)">
            Anxiety & Panic
          </h3>
          <p className="text-[15px] text-(--text-muted)">
            I help adults struggling with chronic worry, overthinking, panic symptoms, and feeling constantly on edge. Therapy focuses on understanding both the emotional and physical patterns behind anxiety and building a greater sense of calm and control.
          </p>
          <div className="overflow-hidden flex-1 flex justify-center  rounded-full">
            <img
              src="/sec-3-1.png"
              alt="Anxiety therapy for adults in Santa Monica"
              className="object-cover object-left rounded-[50%] h-[220px] w-[220px] sm:h-[250px] sm:w-[250px] reveal"
            />
          </div>
        </div>

        <div className="card2 bg-(--bg-soft) h-auto lg:h-auto w-full sm:w-[360px] lg:w-[370px] border border-(--border-soft) flex flex-col gap-7 px-7 pt-6 pb-8">
          <h3 className="text-[20px] font-semibold text-(--text-main)">
            Trauma & EMDR Therapy
          </h3>
          <p className="text-[15px] text-(--text-muted)">
            I work with adults processing both single-incident trauma and long-standing patterns rooted in earlier life experiences. Using trauma-informed care and EMDR, sessions are paced carefully to support safety, regulation, and long-term healing.
          </p>
          <div className="overflow-hidden flex justify-center rounded-full">
            <img
              src="/sec-3-2.png"
              alt="Trauma-informed EMDR therapy in California"
              className="object-cover object-bottom rounded-[50%] h-[220px] w-[220px] sm:h-[250px] sm:w-[250px] reveal"
            />
          </div>
        </div>

        <div className="card3 bg-(--bg-soft) h-auto lg:h-auto w-full sm:w-[360px] lg:w-[370px] border border-(--border-soft) flex flex-col gap-7 px-7 pt-6 pb-8">
          <h3 className="text-[20px] font-semibold text-(--text-main)">
            Burnout & Professionals
          </h3>
          <p className="text-[15px] text-(--text-muted)">
            Many of my clients are driven, capable professionals who feel exhausted, disconnected, or under constant internal pressure. Therapy becomes a space to slow down, address burnout, and create more sustainable ways of living and working.
          </p>
          <div className="overflow-hidden flex justify-center items-center">
            <img
              src="/sec-3-3.png"
              alt="Burnout therapy for professionals in Santa Monica"
              className="object-cover object-center rounded-[50%] h-[220px] w-[220px] sm:h-[250px] sm:w-[250px] reveal"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
