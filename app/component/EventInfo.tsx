export default function EventInfo() {
  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto px-6 py-20">

        {/* Email + Button Row */}
        <div className="flex items-center gap-4 mb-12">
          <div className="relative w-[420px]">
            <input
              type="text"
              placeholder="Enter your work email to confirm your attendance"
              className="w-full border border-gray-300 rounded-md pl-12 pr-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              ✉️
            </span>
          </div>

          <button className="bg-[#F5A623] hover:bg-[#e39a1f] text-white font-semibold text-sm px-6 py-3 rounded-md">
            RSVP Now
          </button>
        </div>

        {/* Paragraph 1 */}
        <p className="text-[15px] leading-7 text-gray-800 mb-6 max-w-4xl">
          AI is accelerating change across every operational layer. Roles are shifting.
          Leadership models are collapsing and reforming. Frontline and mid-level managers
          will soon lead teams of people and intelligent agents.
        </p>

        {/* Paragraph 2 */}
        <p className="text-[15px] leading-7 text-gray-800 mb-12 max-w-4xl">
          But even the most advanced enterprises are asking the same question:
        </p>

        {/* Highlight Heading */}
        <h2 className="text-[22px] md:text-[26px] font-bold text-black text-center leading-snug mb-12">
          Which capabilities will matter most,<br />
          and how do we build them at scale?
        </h2>

        {/* Paragraph 3 */}
        <p className="text-[15px] leading-7 text-gray-800 max-w-4xl mx-auto text-center">
          This invite-only roundtable gathers CHROs, CLOs, and enterprise workforce
          leaders for a candid, senior-level discussion on what’s coming next.
        </p>

      </div>
    </section>
  );
}
