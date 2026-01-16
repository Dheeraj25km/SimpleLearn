export default function BehindTheCurtain() {
  return (
    <section className="w-full bg-white py-20">
      <div className="relative max-w-6xl mx-auto px-6">

        {/* CHESS IMAGE – INSIDE CONTENT AREA */}
        <div
          className="absolute right-0 top-32 w-[300px] h-[300px] bg-no-repeat bg-contain pointer-events-none"
          style={{
            backgroundImage: "url('/chess.png')",
          }}
        />

        {/* CONTENT */}
        <div className="relative z-10 max-w-[720px]">
          <h3 className="text-[#FF6A00] text-base font-semibold mb-4">
            Go behind the curtain with real examples and high-scale insights
          </h3>

          <p className="text-sm font-semibold text-gray-900 mb-6">
            You’ll walk away with:
          </p>

          <ul className="space-y-5">
            {[
              "A clear view of the leadership & workforce capabilities that will matter most over the next 24–36 months.",
              "Insights from high-scale operating environments including what truly scales and what breaks under pressure.",
              "Signals for where capability gaps may already be forming in your organization.",
              "Peer-validated perspectives from leaders running workforce, talent, and transformation ecosystems at scale.",
              "Actionable insights you can take straight into your next exec meeting.",
            ].map((item, i) => (
              <li
                key={i}
                className="flex gap-4 text-[14.5px] leading-relaxed text-gray-800"
              >
                <span className="w-[3px] bg-[#FF6A00] rounded-sm mt-1" />
                <span className="pr-28">{item}</span>
              </li>
            ))}
          </ul>

          {/* EMAIL + BUTTON */}
          <div className="flex items-center gap-4 mt-10">
            <div className="relative w-[380px]">
              <input
                type="text"
                placeholder="Enter your work email to confirm your attendance"
                className="w-full border border-gray-300 rounded-md pl-11 pr-4 py-3 text-sm text-gray-700 placeholder-gray-400"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                ✉
              </span>
            </div>

            <button className="bg-[#F5A623] hover:bg-[#e39a1f] text-white font-semibold text-sm px-6 py-3 rounded-md">
              RSVP Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
