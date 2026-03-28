export default function RiskOverview() {
  return (
    <section className="grid gap-6 md:grid-cols-3">
      
      {/* Current Area Risk */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <p className="text-sm text-gray-400">Current Area Risk</p>
        <h3 className="mt-2 text-2xl font-semibold text-yellow-400">
          Moderate Risk
        </h3>
        <p className="mt-2 text-sm text-gray-300">
          Increased activity detected in nearby zones within the last 24 hours.
        </p>
      </div>

      {/* AI Insight */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <p className="text-sm text-gray-400">AI Insight</p>
        <h3 className="mt-2 text-lg font-semibold text-white">
          Evening Movement Alert
        </h3>
        <p className="mt-2 text-sm text-gray-300">
          Risk tends to increase after 8PM in this area. Stay in well-lit zones.
        </p>
      </div>

      {/* Recommendation */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <p className="text-sm text-gray-400">Recommended Action</p>
        <h3 className="mt-2 text-lg font-semibold text-emerald-400">
          Safer Route Available
        </h3>
        <p className="mt-2 text-sm text-gray-300">
          Use Main Street instead of 3rd Avenue for reduced risk exposure.
        </p>
      </div>

    </section>
  );
}
