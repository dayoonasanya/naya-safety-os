export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur xl:p-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.12),transparent_25%)]" />

      <div className="relative z-10 max-w-3xl">
        <div className="mb-4 inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
          AI-Powered Safety Intelligence
        </div>

        <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
          Naya Safety OS
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-gray-300 md:text-lg">
          Predict risk, discover trusted nearby help, and get instant AI guidance
          when safety decisions matter most.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.02]">
            Explore Safety Map
          </button>
          <button className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
            Ask Naya AI
          </button>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
            <p className="text-sm text-gray-400">Live Risk Status</p>
            <p className="mt-2 text-xl font-semibold text-emerald-300">Moderate</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
            <p className="text-sm text-gray-400">Trusted Services</p>
            <p className="mt-2 text-xl font-semibold text-white">128 Nearby</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
            <p className="text-sm text-gray-400">AI Response Time</p>
            <p className="mt-2 text-xl font-semibold text-sky-300">&lt; 3 sec</p>
          </div>
        </div>
      </div>
    </section>
  );
}
