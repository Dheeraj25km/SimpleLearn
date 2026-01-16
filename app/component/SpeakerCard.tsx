type SpeakerCardProps = {
  image: string;
  name: string;
  description: string;
};

export default function SpeakerCard({
  image,
  name,
  description,
}: SpeakerCardProps) {
  return (
    <div className="flex gap-6 items-start">
      {/* Image */}
      <img
        src={image}
        alt={name}
        className="w-[110px] h-[110px] object-cover rounded-md"
      />

      {/* Content */}
      <div>
        <h3 className="text-[15px] font-semibold text-[#4EE1FF] mb-2">
          {name}
        </h3>
        <p className="text-[13px] leading-6 text-white/90 max-w-3xl">
          {description}
        </p>
      </div>
    </div>
  );
}
