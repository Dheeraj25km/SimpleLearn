type ExploreCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export default function ExploreCard({
  icon,
  title,
  description,
}: ExploreCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.08)] p-6 hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)] transition">
      
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 mb-4">
        {icon}
      </div>

      <h3 className="text-[15px] font-semibold text-gray-900 mb-2">
        {title}
      </h3>

      <p className="text-[13px] leading-6 text-gray-600">
        {description}
      </p>
    </div>
  );
}
