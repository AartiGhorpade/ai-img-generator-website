import React from "react";

export default function Hero() {
  return (
    <section className="text-slate-100 py-20 px-6 sm:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <h1 className="font-extrabold tracking-tight leading-tight sm:leading-[1.02] md:leading-[1.02] text-4xl sm:text-6xl md:text-7xl">
          <span className="block lg:w-[90%] xl:w-full">Create wonderful Images with</span>
          <span className="md:mt-8 block bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-cyan-400 to-emerald-400">
            Artificial Intelligence
          </span>
        </h1>

        {/* <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Get started with our AI-powered image generator tools
        </p> */}

        <div className="mt-10">
          <form className="mx-auto max-w-4xl">
            <div className="relative">
              <input
                aria-label="Prompt"
                placeholder="Enter your prompt here..."
                className="w-full rounded-lg py-4 pl-2 sm:pl-6 pr-28 text-slate-800 text-base sm:text-lg shadow-md bg-white"
              />

              <button
                type="button"
                className="cursor-pointer absolute top-1/2 right-2 sm:right-3.5 -translate-y-1/2 rounded-md bg-black/70 text-white px-8 py-2 text-sm sm:text-base font-medium shadow"
              >
                Generate
              </button>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="text-md font-bold text-slate-300 mr-2 self-center">
              Popular Tag :
            </span>
            {[
              "Creative",
              "Hyperreality",
              "Steampunk",
              "Animation",
              "Business",
            ].map((tag) => (
              <button
                key={tag}
                className="rounded-md bg-slate-700/70 px-3 py-1.5 text-sm text-slate-100 hover:bg-slate-700/80"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
