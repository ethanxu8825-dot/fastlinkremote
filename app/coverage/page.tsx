import backdrop from "@/app/components/SubpageBackdrop.module.css";
import { pageMetadata } from "@/app/seo";

export const metadata = pageMetadata({
  title: "Silicon Valley Data Center Coverage | FastLink Remote",
  description: "On-site Remote Hands and Smart Hands support across San Jose, Santa Clara, Sunnyvale, Milpitas and the Silicon Valley area.",
  path: "/coverage", otherPath: "/zh/coverage", locale: "en",
  keywords: ["San Jose Remote Hands", "Silicon Valley data center support", "on-site data center support"],
});

export default function CoveragePage() {
  const locations = [
    {
      city: "San Jose",
      desc: "San Jose is a core Silicon Valley data center market. FastLink supports facilities in the city and surrounding area with on-site engineering services.",
      facilities: ["QTS", "Digital Realty", "Colocation Facilities"],
    },
    {
      city: "Santa Clara",
      desc: "Santa Clara is home to a concentration of data center and infrastructure facilities and is a key part of FastLink's Silicon Valley coverage area.",
      facilities: ["Equinix SV1", "SV5", "SV8", "SV10"],
    },
    {
      city: "Milpitas",
      desc: "Milpitas connects San Jose with the East Bay and is an important part of FastLink's Bay Area on-site support coverage.",
      facilities: ["Carrier Hotels", "Enterprise Facilities"],
    },
    {
      city: "Sunnyvale",
      desc: "Sunnyvale sits in the heart of Silicon Valley, with nearby data center locations where FastLink can coordinate on-site support.",
      facilities: ["Equinix", "Digital Realty", "Private Facilities"],
    },
  ];

  const advantages = [
    "Photo Documentation",
    "7x24 Emergency Support",
    "Chinese & English Communication",
    "Local Silicon Valley Engineer",
    "Receiving & Shipping Services",
    "GPU Deployment Experience",
  ];

  return (
    <main className={`min-h-screen text-white ${backdrop.page}`}>

      {/* Hero */}
      <section className={`border-b border-cyan-400/10 ${backdrop.hero} ${backdrop.coverageHero}`}>

        <div className="max-w-7xl mx-auto px-6 py-24">

          <div className="inline-flex items-center px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 text-sm">
            FASTLINK REMOTE COVERAGE
          </div>

          <h1 className="mt-8 text-6xl font-black">
            Silicon Valley
            <span className="block text-cyan-400">
              Coverage Area
            </span>
          </h1>

          <p className="mt-8 text-xl text-gray-300 max-w-3xl leading-9">
            FastLink Remote provides on-site Remote Hands and Smart Hands
            support throughout Silicon Valley data centers including
            San Jose, Santa Clara, Sunnyvale and Milpitas.
          </p>

        </div>

      </section>

      {/* Coverage Grid */}
      <section className={backdrop.sectionEdge}>

        <div className="max-w-7xl mx-auto px-6 py-20">

          <h2 className="text-4xl font-black mb-12">
            Supported Locations
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {locations.map((location) => (

              <div
                key={location.city}
                className="rounded-3xl border border-cyan-400/10 bg-[#0b1229]/80 p-8 hover:border-cyan-400/30 transition"
              >

                <h3 className="text-3xl font-bold text-cyan-400">
                  {location.city}
                </h3>

                <p className="mt-4 text-gray-400 leading-8">
                  {location.desc}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">

                  {location.facilities.map((facility) => (

                    <span
                      key={facility}
                      className="px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm"
                    >
                      {facility}
                    </span>

                  ))}

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Advantages */}
      <section className="border-t border-cyan-400/10">

        <div className="max-w-7xl mx-auto px-6 py-20">

          <h2 className="text-4xl font-black text-center">
            Why Customers Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-16">

            {advantages.map((item) => (

              <div
                key={item}
                className="rounded-2xl border border-cyan-400/10 bg-[#0b1229]/70 p-6 text-center"
              >

                <div className="text-cyan-400 text-xl font-bold">
                  ✓
                </div>

                <div className="mt-3">
                  {item}
                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="border-t border-cyan-400/10">

        <div className="max-w-5xl mx-auto px-6 py-24 text-center">

          <h2 className="text-5xl font-black">
            Need Remote Hands
            <span className="block text-cyan-400">
              In Silicon Valley?
            </span>
          </h2>

          <p className="mt-8 text-gray-400 text-xl">
            Contact FastLink Remote for emergency support,
            equipment deployment, receiving & shipping,
            and data center operations assistance.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-6">

            <a href="/contact" className="bg-cyan-400 text-black px-8 py-4 rounded-2xl font-bold hover:bg-cyan-300 transition">
              Get a Quote
            </a>

            <a href="/services" className="border border-cyan-400/20 px-8 py-4 rounded-2xl hover:bg-white/5 transition">
              View Services
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}
