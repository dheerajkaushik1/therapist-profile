export default function Section8() {
  return (
    <section className="h-auto lg:h-[70vh] w-full bg-[var(--bg-accent)] text-[var(--text-invert)] flex justify-center items-center py-16 lg:py-0 px-4 sm:px-6">
      <div className="flex flex-col gap-5 justify-center items-center h-auto lg:h-[80%] w-full sm:w-[80%] lg:w-[45%] text-center">
        
        <h1 className="text-[30px] sm:text-[36px] lg:text-[42px] font-semibold font-mono tracking-tighter [word-spacing:-0.6rem] reveal">
          A thoughtful first step forward
        </h1>

        <p className="text-[18px] sm:text-[18px] lg:text-[20px] font-medium opacity-90">
          If you’re feeling overwhelmed, stuck in anxiety, or carrying the effects of past experiences, therapy can offer a supportive space to slow down and reconnect. I offer a calm, collaborative approach tailored to your needs.
        </p>

        <div className="mt-6 sm:mt-8">
          <button className="border border-white py-3 px-6 font-medium transition duration-700 hover:bg-white hover:text-[var(--accent)] reveal">
            Schedule a consultation &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}
