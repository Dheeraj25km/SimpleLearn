import bgImage from "../img/backgroundImg.png.jpg";

export default function HeroSection() {
  return (
    <section className="relative min-h-[70vh] w-full overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${bgImage.src})`,
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        
        {/* Logo */}
        <div className="mb-10">
          <h1 className="text-2xl font-semibold tracking-wide">
            <span className="font-bold">simpl</span>ilearn
          </h1>
        </div>

        {/* Invite badge */}
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="rounded-md bg-cyan-500 px-3 py-1 text-xs font-semibold text-black">
            Invite-Only
          </span>
          <span className="text-sm text-gray-300">
            An Executive Roundtable · Live
          </span>
        </div>

        {/* Headings */}
        <h2 className="max-w-2xl text-4xl font-semibold leading-snug text-yellow-400">
          The Skills That Matter Next:
        </h2>

        <p className="mt-3 max-w-2xl text-3xl font-light leading-snug text-yellow-300">
          Preparing Your Workforce <br />
          & Leaders for the AI Era
        </p>

        {/* Info */}
        <div className="mt-8 space-y-3 text-gray-200">
          <div className="flex items-center gap-3">
            <span>📅</span>
            <span className="text-sm font-medium">February 20, 2026</span>
          </div>
          <div className="flex items-center gap-3">
            <span>📍</span>
            <span className="text-sm font-medium">
              Chamberlain’s Steak & Fish House, Dallas
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
