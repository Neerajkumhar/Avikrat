"use client";

export function HeroSection() {
  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden bg-[#030712] text-white lg:min-h-screen">

      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0">

        {/* Main elephant image — full-bleed on mobile, deliberate left column on desktop */}
        <img
          src="/img/hero-bg.jpg"
          alt="AVIKRAT Stone Elephant"
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
            object-[16%_42%]
            opacity-100
            lg:inset-auto
            lg:left-[-5%]
            lg:top-0
            lg:h-full
            lg:w-[58%]
            lg:object-left
          "
        />

        {/* Left dark cinematic gradient */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-black/20
            via-black/10
            to-transparent
          "
        />

        {/* Scrim — vertical on mobile (text sits over the image), horizontal on desktop */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-[#030712]/72
            via-[#030712]/40
            to-[#030712]/78
            lg:bg-gradient-to-r
            lg:from-transparent
            lg:via-[#030712]/45
            lg:to-[#030712]/95
          "
        />

        {/* Bottom fade */}
        <div
          className="
            absolute
            inset-x-0
            bottom-0
            h-48
            bg-gradient-to-t
            from-[#030712]
            to-transparent
          "
        />

        {/* Subtle blue atmospheric glow */}
        <div
          className="
            absolute
            left-[18%]
            top-[30%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-blue-600/10
            blur-[140px]
          "
        />

        {/* Right-side blue glow */}
        <div
          className="
            absolute
            right-[-10%]
            top-[20%]
            h-[450px]
            w-[450px]
            rounded-full
            bg-blue-500/10
            blur-[160px]
          "
        />
      </div>

      {/* ================= GRID ================= */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.07]
          [background-image:linear-gradient(rgba(255,255,255,.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.4)_1px,transparent_1px)]
          [background-size:56px_56px]
          lg:[background-size:80px_80px]
        "
      />

      {/* ================= TOP NAV ================= */}
      <header
        className="
          relative
          z-20
          hidden
          items-center
          justify-between
          px-8
          py-7
          lg:flex
          lg:px-14
        "
      >
        {/* Brand */}
        {/* <div className="flex items-center gap-3">
          <div className="h-[1px] w-8 bg-blue-500" />

          <span className="text-[10px] font-medium tracking-[0.35em] text-white/50">
            AVIKRAT
          </span>

          <span className="text-[10px] tracking-[0.25em] text-white/20">
            /
          </span>

          <span className="text-[10px] tracking-[0.25em] text-white/40">
            INFERENCE SYSTEMS
          </span>
        </div> */}

        {/* Date */}
        {/* <div className="text-right">
          <p className="text-[9px] tracking-[0.35em] text-white/30">
            INDIA
          </p>

          <p className="mt-1 text-[9px] tracking-[0.35em] text-blue-400/70">
            01 — 2026
          </p>
        </div> */}
      </header>

      {/* ================= HERO CONTENT ================= */}
      <section
        className="
          relative
          z-10
          flex
          min-h-[calc(100svh-4.5rem)]
          items-start
          pt-8
          lg:min-h-[calc(100vh-100px)]
          lg:items-center
          lg:pt-0
        "
      >

        {/* Content intentionally starts AFTER elephant */}
        <div
          className="
            w-full
            max-w-[850px]
            min-w-0
            px-6
            pb-14
            sm:px-8
            lg:ml-auto
            lg:mr-[6%]
            lg:px-0
            lg:pb-20
          "
        >

          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3 sm:mb-8 sm:gap-4">
            <span className="hidden h-[1px] w-12 bg-blue-500 sm:block" />

            <span
              className="
                text-[10px]
                font-medium
                tracking-[0.3em]
                text-[#55A6FF]
                sm:tracking-[0.45em]
              "
            >
              AI INFERENCE INFRASTRUCTURE
            </span>

            <span className="hidden h-[1px] w-12 bg-blue-500/40 sm:block" />
          </div>

          {/* Heading */}
          <h1
            className="
              min-w-0
              max-w-full
              break-normal
              text-balance
              font-display
              font-normal
              leading-[0.98]
              tracking-[-0.02em]
              text-white
              text-[clamp(1.75rem,8.5vw,2.75rem)]
              sm:text-[clamp(2.5rem,6vw,3rem)]
              md:text-[clamp(2.75rem,5.5vw,3.25rem)]
              lg:text-[clamp(3.25rem,5vw,4.75rem)]
            "
          >
            AI inference,
            <br />

            <span className="text-white">
              fundamentally
            </span>

            <br />

            <span className="bg-gradient-to-br from-[#55A6FF] via-[#8657FF] to-[#55A6FF] bg-clip-text text-transparent">
              more efficient
            </span>

            <span className="text-[#286BFF]">.</span>
          </h1>

          {/* Description */}
          <p
            className="
              mt-6
              max-w-[580px]
              text-[15px]
              leading-[1.7]
              text-white/65
              sm:mt-8
              sm:text-base
            "
          >
            AVIKRAT is building inference infrastructure that changes how
            AI systems carry context — reducing the memory and compute
            burden of long-running workloads.
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">

            <button
              className="
                group
                flex
                h-12
                w-full
                items-center
                justify-center
                gap-4
                whitespace-nowrap
                rounded-full
                bg-gradient-to-r from-[#55A6FF] to-[#8657FF]
                px-7
                sm:w-auto
                text-sm
                font-medium
                text-white
                transition-all
                duration-300
                hover:shadow-[0_0_40px_rgba(134,87,255,0.28)]
              "
            >
              Explore the technology

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>

            <button
              className="
                flex
                h-12
                w-full
                items-center
                justify-center
                whitespace-nowrap
                rounded-full
                border
                border-white/15
                bg-white/[0.02]
                px-7
                text-sm
                text-white/70
                backdrop-blur-sm
                sm:w-auto
                transition-all
                duration-300
                hover:border-white/30
                hover:bg-white/[0.05]
                hover:text-white
              "
            >
              Try AVIKRAT
            </button>

          </div>

          {/* Bottom metadata */}
          <div
            className="
              mt-16
              hidden
              items-center
              gap-5
              text-[9px]
              tracking-[0.35em]
              text-white/25
              lg:flex
            "
          >
            {/* <span>RESEARCH FOCUSED</span>

            <span className="h-[1px] w-8 bg-white/15" />

            <span>INFRASTRUCTURE</span>

            <span className="h-[1px] w-8 bg-white/15" />

            <span>LONG CONTEXT</span> */}
          </div>

        </div>
      </section>

      {/* ================= CORNER MARKERS ================= */}
      <div className="absolute left-7 top-1/2 z-20 hidden h-3 w-3 lg:block">
        <span className="absolute left-1/2 top-0 h-3 w-[1px] -translate-x-1/2 bg-white/25" />
        <span className="absolute left-0 top-1/2 h-[1px] w-3 -translate-y-1/2 bg-white/25" />
      </div>

      <div className="absolute right-7 top-1/2 z-20 hidden h-3 w-3 lg:block">
        <span className="absolute left-1/2 top-0 h-3 w-[1px] -translate-x-1/2 bg-white/25" />
        <span className="absolute left-0 top-1/2 h-[1px] w-3 -translate-y-1/2 bg-white/25" />
      </div>

    </main>
  );
}