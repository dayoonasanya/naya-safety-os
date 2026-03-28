export default function Home() {
  const services = [
    {
      name: "City Hospital",
      type: "Hospital",
      rating: 4.8,
      distance: "1.2 km",
      status: "Open now",
    },
    {
      name: "Justice Legal Partners",
      type: "Lawyer",
      rating: 4.7,
      distance: "2.0 km",
      status: "Available",
    },
    {
      name: "RapidFix Auto Care",
      type: "Car Repair",
      rating: 4.6,
      distance: "3.1 km",
      status: "Open now",
    },
    {
      name: "Central Court Complex",
      type: "Court",
      rating: 4.5,
      distance: "4.4 km",
      status: "Open",
    },
    {
      name: "CareBridge Home Support",
      type: "Home Care",
      rating: 4.9,
      distance: "2.8 km",
      status: "On call",
    },
    {
      name: "Metro Police Post",
      type: "Police",
      rating: 4.4,
      distance: "1.6 km",
      status: "24/7",
    },
  ];

  const quickActions = [
    "Find nearest hospital",
    "Find a lawyer near me",
    "Check area safety",
    "Locate emergency help",
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_28%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.2),transparent_32%),radial-gradient(circle_at_bottom_center,rgba(168,85,247,0.14),transparent_28%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent_25%,transparent_75%,rgba(255,255,255,0.02))]" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 md:px-6 lg:px-8">
          <header className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
            <div>
              <h1 className="text-lg font-semibold tracking-wide">Naya Safety OS</h1>
              <p className="text-sm text-gray-400">
                AI-powered public safety intelligence
              </p>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200 transition hover:bg-white/10">
                Services
              </button>
              <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200 transition hover:bg-white/10">
                Map
              </button>
              <button className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-black transition hover:scale-[1.02]">
                Ask Naya AI
              </button>
            </div>
          </header>

          <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur xl:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.12),transparent_25%)]" />

            <div className="relative z-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="mb-4 inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                  AI-Powered Safety Intelligence
                </div>

                <h2 className="max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl">
                  Predict risk. Find trusted help. Make safer decisions faster.
                </h2>

                <p className="mt-5 max-w-2xl text-base leading-7 text-gray-300 md:text-lg">
                  Naya Safety OS combines AI guidance, nearby emergency resources,
                  and local safety signals into one modern platform for real-world
                  safety decisions.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <button className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.02]">
                    Explore Safety Map
                  </button>
                  <button className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
                    Find Nearby Help
                  </button>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                    <p className="text-sm text-gray-400">Live Risk Status</p>
                    <p className="mt-2 text-xl font-semibold text-emerald-300">
                      Moderate
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                    <p className="text-sm text-gray-400">Nearby Resources</p>
                    <p className="mt-2 text-xl font-semibold text-white">128 Active</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                    <p className="text-sm text-gray-400">AI Response Time</p>
                    <p className="mt-2 text-xl font-semibold text-sky-300">&lt; 3 sec</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5">
                  <p className="text-sm text-gray-400">Current Location</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">
                    Camden, New Jersey
                  </h3>
                  <p className="mt-2 text-sm text-gray-300">
                    AI has identified nearby service density, evening movement risk,
                    and safer route recommendations.
                  </p>
                </div>

                <div className="rounded-3xl border border-yellow-400/20 bg-yellow-400/10 p-5">
                  <p className="text-sm text-yellow-200/80">AI Safety Insight</p>
                  <h3 className="mt-2 text-lg font-semibold text-yellow-300">
                    Activity increases after 8 PM
                  </h3>
                  <p className="mt-2 text-sm text-yellow-100/80">
                    Prefer well-lit roads and use Main Street instead of 3rd Avenue.
                  </p>
                </div>

                <div className="rounded-3xl border border-sky-400/20 bg-sky-400/10 p-5">
                  <p className="text-sm text-sky-200/80">Recommended Action</p>
                  <h3 className="mt-2 text-lg font-semibold text-sky-300">
                    Safer route available
                  </h3>
                  <p className="mt-2 text-sm text-sky-100/80">
                    Estimated reduction in exposure risk: 28%.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Safety Map</p>
                  <h3 className="text-2xl font-semibold text-white">
                    Real-time Risk View
                  </h3>
                </div>
                <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
                  Open Full Map
                </button>
              </div>

              <div className="relative flex h-[380px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.95),rgba(3,7,18,1))]">
                <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:42px_42px]" />
                <div className="absolute left-[18%] top-[30%] h-24 w-24 rounded-full bg-emerald-500/20 blur-2xl" />
                <div className="absolute left-[52%] top-[20%] h-28 w-28 rounded-full bg-yellow-500/20 blur-2xl" />
                <div className="absolute right-[18%] top-[52%] h-32 w-32 rounded-full bg-red-500/20 blur-2xl" />

                <div className="relative z-10 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-2xl">
                    🗺️
                  </div>
                  <h4 className="text-xl font-semibold">Interactive Safety Map</h4>
                  <p className="mt-2 max-w-md text-sm text-gray-300">
                    Risk overlays, nearby service markers, safer route suggestions,
                    and emergency resource visibility will appear here.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="mb-5">
                <p className="text-sm text-gray-400">Naya Brain</p>
                <h3 className="text-2xl font-semibold text-white">
                  AI Safety Assistant
                </h3>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    User
                  </p>
                  <p className="mt-2 text-sm text-white">
                    Is this area safe for me to drive through tonight?
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4">
                  <p className="text-xs uppercase tracking-wide text-emerald-300/80">
                    Naya AI
                  </p>
                  <p className="mt-2 text-sm leading-6 text-emerald-50">
                    This area is currently moderate risk. Traffic is normal, but
                    incident density usually increases later in the evening. Use the
                    safer route through Main Street and keep emergency services
                    within quick access.
                  </p>
                </div>

                <div className="grid gap-3">
                  {quickActions.map((action) => (
                    <button
                      key={action}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-gray-200 transition hover:bg-white/10"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm text-gray-400">Trusted Nearby Services</p>
                <h3 className="text-2xl font-semibold text-white">
                  Help around you, rated and visible
                </h3>
              </div>
              <button className="w-fit rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
                View All Resources
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.name}
                  className="rounded-2xl border border-white/10 bg-black/30 p-5 transition hover:-translate-y-1 hover:border-white/20"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-gray-500">
                        {service.type}
                      </p>
                      <h4 className="mt-2 text-lg font-semibold text-white">
                        {service.name}
                      </h4>
                    </div>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                      {service.status}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between text-sm text-gray-300">
                    <span>⭐ {service.rating}</span>
                    <span>{service.distance}</span>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <button className="flex-1 rounded-xl bg-white px-4 py-2 text-sm font-medium text-black transition hover:scale-[1.01]">
                      View
                    </button>
                    <button className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
                      Route
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-red-400/20 bg-red-400/10 p-6">
              <p className="text-sm text-red-200/80">Emergency</p>
              <h3 className="mt-2 text-xl font-semibold text-red-300">SOS Response</h3>
              <p className="mt-2 text-sm leading-6 text-red-100/80">
                Trigger emergency mode, share location, and surface the nearest
                trusted responders.
              </p>
            </div>

            <div className="rounded-3xl border border-blue-400/20 bg-blue-400/10 p-6">
              <p className="text-sm text-blue-200/80">Legal Help</p>
              <h3 className="mt-2 text-xl font-semibold text-blue-300">
                Lawyer Matching
              </h3>
              <p className="mt-2 text-sm leading-6 text-blue-100/80">
                Find highly rated legal support near you based on urgency, rating,
                and availability.
              </p>
            </div>

            <div className="rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-6">
              <p className="text-sm text-emerald-200/80">Care Access</p>
              <h3 className="mt-2 text-xl font-semibold text-emerald-300">
                Nearby Essentials
              </h3>
              <p className="mt-2 text-sm leading-6 text-emerald-100/80">
                Hospitals, courts, police, home care, and repair support in one
                unified experience.
              </p>
            </div>
          </section>

          <footer className="pb-6 pt-2 text-center text-sm text-gray-500">
            Naya Safety OS • AI-powered safety intelligence for modern cities
          </footer>
        </div>
      </div>
    </main>
  );
}
