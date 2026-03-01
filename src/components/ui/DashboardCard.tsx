// ==============================
// StatCard Component
// ==============================
export const StatCard = ({
  title,
  value,
  subValue,
  icon,
  bgColor,
  textColor,
}: {
  title: string;
  value: string | number;
  subValue: string;
  icon: React.ReactNode;
  bgColor: string;
  textColor: string;
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex justify-between items-start">
      <div>
        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <h3 className="text-xl font-bold text-gray-900">{value}</h3>
        <p className="text-sm text-gray-500 mt-1">{subValue}</p>
      </div>

      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center ${bgColor}`}
      >
        <span className={`text-lg ${textColor}`}>{icon}</span>
      </div>
    </div>
  );
};

// ==============================
// Step Component (Responsive)
// ==============================
export const Step = ({
  completed,
  active,
  label,
  isLast,
  vertical,
}: {
  completed: boolean;
  active: boolean;
  label: string;
  isLast: boolean;
  vertical: boolean;
}) => {
  return (
    <div
      className={`flex ${
        vertical ? "items-start" : "flex-col items-center"
      } relative`}
    >
      {/* Circle */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm
        ${completed ? "bg-blue-600" : active ? "bg-blue-500" : "bg-gray-300"}`}
      >
        {completed ? "✓" : ""}
      </div>

      {/* Label */}
      <span
        className={`text-sm ${vertical ? "ml-3 mt-1" : "mt-2 text-center"}`}
      >
        {label}
      </span>

      {/* Vertical Line (Mobile) */}
      {vertical && !isLast && (
        <div className="absolute left-4 top-8 w-px h-10 bg-gray-300"></div>
      )}

      {/* Horizontal Line (Desktop) */}
      {!vertical && !isLast && (
        <div className="hidden md:block absolute top-4 left-full w-20 h-px bg-gray-300"></div>
      )}
    </div>
  );
};

// ==============================
// ActivityItem Component
// ==============================
export const ActivityItem = ({
  text,
  time,
  color = "text-gray-700",
  dot = "bg-green-500",
}: {
  text: string;
  time: string;
  color?: string;
  dot?: string;
}) => {
  return (
    <div className="flex items-start gap-3">
      <span className={`w-2.5 h-2.5 rounded-full mt-2 ${dot}`}></span>
      <div>
        <p className={`text-sm ${color}`}>{text}</p>
        <p className="text-xs text-gray-500 mt-1">{time}</p>
      </div>
    </div>
  );
};

// ==============================
// TaskItem Component
// ==============================
export const TaskItem = ({
  text,
  due,
  priority,
  checked,
}: {
  text: string;
  due: string;
  priority: "high" | "medium" | "low";
  checked: boolean;
}) => {
  return (
    <div className="flex justify-between items-center border-gray-200 shadow  rounded-lg p-3">
      <div>
        <p
          className={`text-sm font-medium ${
            checked ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {text}
        </p>
        <p className="text-xs text-gray-500 mt-1">{due}</p>
      </div>

      {priority === "high" && (
        <span className="text-xs text-red-600 font-medium">High</span>
      )}
    </div>
  );
};
