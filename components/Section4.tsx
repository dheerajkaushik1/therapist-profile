export default function Section4() {
  return (
    <section className="h-auto lg:h-[755px] w-full bg-[var(--bg-accent)] flex flex-col lg:flex-row overflow-hidden text-[var(--text-invert)]">
      <div className="leftPart w-full lg:w-1/2 h-[260px] sm:h-[380px] lg:h-full">
        <div className="h-full w-full">
          <img
            src="/sec-4-img.png"
            alt="Calm therapy office environment in Santa Monica"
            className="object-cover h-full w-full reveal"
          />
        </div>
      </div>

      <div className="rightPart h-auto lg:h-full w-full lg:w-1/2 flex flex-col relative justify-center">
        <div className="upperPart flex flex-col gap-6 sm:gap-7 px-6 sm:px-8 lg:px-10 py-14 lg:py-0">
          
          <h1 className="text-[34px] sm:text-[42px] lg:text-[40px] font-mono leading-tight lg:leading-[1.1] font-semibold [word-spacing:-0.6rem] reveal text-center lg:text-left">
            You don’t have to keep holding everything together on your own.
          </h1>

          <p className="text-[18px] sm:text-[20px] lg:text-[20px] font-medium text-center lg:text-left opacity-90">
            Many adults I work with appear capable and “functional” on the outside, while quietly struggling beneath the surface.
          </p>

          <ul className="list-disc pl-6 sm:pl-10 marker:text-[12px] font-medium opacity-90">
            <li className="text-[16px] sm:text-[18px] lg:text-[17px] mb-3">
              Constant worry, overthinking, or anxiety that’s hard to turn off
            </li>
            <li className="text-[16px] sm:text-[18px] lg:text-[19px] mb-3">
              Feeling tense, on edge, or bracing for something to go wrong
            </li>
            <li className="text-[16px] sm:text-[18px] lg:text-[19px] mb-3">
              Difficulty resting, sleeping, or feeling truly present
            </li>
            <li className="text-[16px] sm:text-[18px] lg:text-[19px] mb-3">
              Emotional exhaustion or professional burnout
            </li>
            <li className="text-[16px] sm:text-[17px] lg:text-[18px]">
              A lingering sense of not feeling safe or settled in your own body
            </li>
          </ul>

          <p className="text-[18px] sm:text-[20px] lg:text-[20px] font-medium text-center lg:text-left opacity-90">
            Therapy focuses on safety, stabilization, and helping you feel more regulated in your daily life—not just during sessions.
          </p>
        </div>

        <div className="ButtonPart relative lg:absolute bottom-0 w-full">
          <button className="w-full py-4 border-t border-[var(--border-soft)] font-medium hover:bg-[var(--accent)] transition duration-700 hover:text-white reveal">
            Begin Therapy &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
