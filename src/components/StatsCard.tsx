interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: "blue" | "green" | "purple" | "red" | "yellow";
  description?: string;
}

export default function StatsCard({ title, value, icon, color, description }: StatsCardProps) {
  const colorClasses = {
    blue: "border-blue-500/20 text-blue-400",
    green: "border-green-500/20 text-green-400",
    purple: "border-purple-500/20 text-purple-400",
    red: "border-red-500/20 text-red-400",
    yellow: "border-yellow-500/20 text-yellow-400",
  };

  return (
    <div className={`bg-black/30 backdrop-blur-sm border rounded-xl p-6 text-center ${colorClasses[color]}`}>
      <div className="flex justify-center mb-3">
        {icon}
      </div>
      <div className={`text-3xl font-bold mb-2 ${colorClasses[color].split(' ')[1]}`}>
        {value}
      </div>
      <div className="text-gray-400 text-sm font-medium">{title}</div>
      {description && (
        <div className="text-gray-500 text-xs mt-1">{description}</div>
      )}
    </div>
  );
}
