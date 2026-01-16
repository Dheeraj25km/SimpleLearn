import bgImage from "../img/backgroundImg.png.jpg";
export default function EventAgenda() {
  return (
    <section className="w-full">
          <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${bgImage.src})`,
        }}
      />
      {/* TOP AGENDA SECTION */}
      <div className="bg-gradient-to-r from-cyan-400 to-cyan-300 py-16">
        <div className="max-w-7xl mx-auto px-6">

          {/* TITLE */}
          <h2 className="text-blue-700 text-xl font-semibold mb-10">
            Event Agenda
          </h2>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* CARD 1 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-blue-700 font-semibold mb-3">
                Welcome & Opening
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                Sudipto Mitra, CRO Simplilearn
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                Why capability-building is now a board-level issue and what’s
                changing in the workforce landscape.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-blue-700 font-semibold mb-3">
                Keynote: <br />
                What Enterprise Leaders <br />
                Are Seeing on the Ground
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                Rob Lauber, Former CLO McDonald’s
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                A grounded view of how AI and AI agents are reshaping work,
                workflows, and leadership across industries.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-blue-700 font-semibold mb-3">
                Lunch & Executive <br /> Conversation
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                Industry Experts Invited
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                What large enterprise talent ecosystems are learning about
                capability-building at scale.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* BOTTOM IMAGE + CTA SECTION */}
      <div
        className="relative bg-cover bg-center py-12"
        style={{
          backgroundImage: "url('/steak-house.jpg')", // same image feel
        }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative max-w-7xl mx-auto px-6 flex flex-col gap-6">

          <p className="text-white text-sm font-medium">
            Space is limited.
          </p>

          <div className="flex items-center gap-4">
            <div className="relative w-[380px]">
              <input
                type="text"
                placeholder="Enter your work email to confirm your attendance"
                className="w-full rounded-md pl-11 pr-4 py-3 text-sm text-gray-700"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                ✉
              </span>
            </div>

            <button className="bg-[#F5A623] hover:bg-[#e39a1f] text-white font-semibold text-sm px-6 py-3 rounded-md">
              RSVP Now
            </button>
          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-between pt-6">
            <h3 className="text-white text-lg font-semibold">
              <span className="font-bold">simpl</span>ilearn
            </h3>

            <p className="text-xs text-gray-200">
              © 2009–2025 · Simplilearn Solutions. All Rights Reserved.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
