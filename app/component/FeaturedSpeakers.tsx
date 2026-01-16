import SpeakerCard from "./SpeakerCard";

export default function FeaturedSpeakers() {
  return (
    <section className="bg-[#1F4ED8] py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-[16px] font-semibold text-[#F5A623] mb-10">
          Featured Speakers
        </h2>

        {/* Speakers */}
        <div className="space-y-14">

          <SpeakerCard
            image="/RobLaur.jpg"
            name="Rob Lauber"
            description="Rob Lauber is a global workforce and capability-building leader with over 25 years of experience helping organizations prepare leaders and frontline teams for change. Most recently, he served as SVP and Chief Learning Officer at McDonald’s, leading learning and development across 37,000+ restaurants worldwide. His perspective is especially relevant as organizations rethink leadership and capability models in the age of AI."
          />

          <SpeakerCard
            image="/krishnaKumar.png"
            name="Krishna Kumar"
            description="Krishna Kumar is the Founder and CEO of Simplilearn, working closely with enterprises navigating workforce transformation driven by AI and digital change. At the center of the learning and skills ecosystem, he brings a unique perspective on how roles, leadership expectations, and capabilities are evolving across industries. Through direct engagement with enterprise leaders and education partners, he sees what works—and what doesn’t—in building workforce readiness for the AI era, offering a cross-enterprise view of the priorities shaping workforce strategy today."
          />

          <SpeakerCard
            image="/Sudipto.jpg"
            name="Sudipto Mitra"
            description="Sudipto Mitra is a senior transformation and growth leader with over 20 years of experience helping enterprises navigate large-scale change across technology, operations, and talent. As Chief Revenue Officer at Simplilearn, he works with executive teams to address workforce capability gaps as AI reshapes roles and operating models. He previously held leadership roles at Accenture, IBM Consulting, and WorkFusion."
          />

        </div>

        {/* Bottom Info Box */}
        <div className="mt-16 bg-[#2E6BFF] rounded-lg p-6">
          <h4 className="text-[14px] font-semibold text-[#7FE7FF] mb-2">
            Additional Expert Perspectives
          </h4>
          <p className="text-[13px] text-white/90 leading-6">
            Invited experts from leading consulting and enterprise learning organizations will contribute short perspectives, offering insight into how large organizations are evolving skills and leadership models in the AI era.
          </p>
        </div>

      </div>
    </section>
  );
}
