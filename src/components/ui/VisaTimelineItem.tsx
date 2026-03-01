import React, { useState } from "react";
import { CheckCircle2, Circle, ChevronDown, ChevronUp } from "lucide-react";

interface TimelineItemProps {
  title: string;
  date: string;
  status: "completed" | "current" | "pending";
  description: string; // now REQUIRED
  defaultOpen?: boolean;
}

const TimelineItem: React.FC<TimelineItemProps> = ({
  title,
  date,
  status,
  description,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  const isCompleted = status === "completed";
  const isCurrent = status === "current";

  return (
    <div className="relative pl-8">
      {/* Vertical Line */}
      <div className="absolute left-3 top-0 h-full w-[2px] bg-gray-200" />

      {/* Status Icon */}
      <div className="absolute left-0 top-1">
        {isCompleted ? (
          <CheckCircle2 size={20} className="text-blue-600" />
        ) : (
          <Circle
            size={20}
            className={isCurrent ? "text-blue-600" : "text-gray-300"}
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-6">
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <div>
            <h4 className="font-medium text-gray-800">{title}</h4>
            <p className="text-sm text-gray-500">{date}</p>
          </div>

          {open ? (
            <ChevronUp size={18} className="text-gray-400" />
          ) : (
            <ChevronDown size={18} className="text-gray-400" />
          )}
        </div>

        {/* Expand Section */}
        <div
          className={`transition-all duration-300 overflow-hidden ${
            open ? "max-h-40 mt-3" : "max-h-0"
          }`}
        >
          <div className="bg-gray-100 text-sm text-gray-600 px-4 py-2 rounded-lg">
            {description}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineItem;
