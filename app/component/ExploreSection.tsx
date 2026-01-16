import ExploreCard from "./ExploreCard";
import {
  Clock,
  Users,
  Bot,
  Shield,
  Brain,
  TrendingUp,
} from "lucide-react";

export default function ExploreSection() {
  return (
    <section className="bg-[#F3F7FF] py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-[18px] font-semibold text-[#F5A623] mb-2">
          What We’ll Explore
        </h2>

        <p className="text-[14px] text-gray-700 mb-10">
          The critical shifts every enterprise must plan for:
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <ExploreCard
            icon={<Clock size={18} />}
            title="Skills Decay"
            description="every 2–3 years faster for technical skills"
          />

          <ExploreCard
            icon={<Users size={18} />}
            title="Manager Role Shift"
            description="orchestrating people + AI agents"
          />

          <ExploreCard
            icon={<Bot size={18} />}
            title="Leaders + AI Co-Pilots"
            description="requires sensemaking and systems thinking"
          />

          <ExploreCard
            icon={<Shield size={18} />}
            title="Frontline Capability"
            description="now depends on digital fluency"
          />

          <ExploreCard
            icon={<Brain size={18} />}
            title="Core Human Capabilities"
            description="analytical reasoning and scenario planning"
          />

          <ExploreCard
            icon={<TrendingUp size={18} />}
            title="Winning Organizations"
            description="predict skills ahead of demand"
          />

        </div>
      </div>
    </section>
  );
}
