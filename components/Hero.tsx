export default function Hero() {
  return (
    <section
      className="
        w-full h-fit flex my-14 mb-15 lg:mb-5
        justify-around items-center overflow-hidden
        flex-col lg:flex-row
        px-6 lg:px-0
        bg-[var(--bg-main)]
        text-[var(--text-main)]
      "
    >
      <div
        className="
          left-hero w-[300px] sm:w-[380px] lg:w-[478px]
          h-[420px] sm:h-[550px] lg:h-[700px]
          overflow-hidden mb-10 lg:mb-0
        "
      >
        <div className="img-container rounded-t-[250px] overflow-hidden reveal">
          <img
            src="/Hero-sec-img.png"
            alt="Therapy office in Santa Monica"
            className="w-full h-full object-cover rounded-t-[250px]"
          />
        </div>
      </div>

      <div
        className="
          right-hero w-full lg:w-150 h-auto lg:h-[700px]
          flex flex-col
          pt-10 lg:pt-[150px]
          items-center
        "
      >
        <div className="text-container flex flex-col mb-10 items-center">
          <h1
            className="
              text-4xl sm:text-5xl lg:text-6xl
              font-mono tracking-tighter font-semibold
              mb-4 [word-spacing:-0.6rem]
              leading-[1.2] reveal
              text-center
              w-full lg:w-120
            "
          >
            Anxiety & Trauma Therapy for Adults in Santa Monica, CA
          </h1>

          <h2
            className="
              text-[16px] sm:text-[18px]
              text-center
              w-full lg:w-120
              text-[var(--text-muted)]
            "
          >
            Supportive therapy for adults feeling overwhelmed, anxious, or burned out.
            A calm, grounded space to slow down, heal, and reconnect with yourself.
          </h2>
        </div>

        <div className="w-full lg:w-120 flex justify-center items-center">
          <button
            className="
              border border-[var(--accent)]
              text-[var(--accent)]
              py-2 px-6
              hover:bg-[var(--accent)]
              hover:text-white
              transition duration-700
              flex justify-center items-center gap-2
              overflow-hidden reveal
            "
          >
            Schedule a Free Consultation
            <span className="text-2xl reveal">&rarr;</span>
          </button>
        </div>
      </div>
    </section>
  );
}
