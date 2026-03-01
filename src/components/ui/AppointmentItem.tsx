import React from "react";
import { Calendar, Video, User } from "lucide-react";

type Status = "Upcoming" | "Completed";

interface AppointmentItemProps {
  title: string;
  counselor: string;
  dateTime: string;
  mode: "Video Call" | "In Person";
  status: Status;
}

const statusStyles: Record<Status, string> = {
  Upcoming: "bg-blue-100 text-blue-700",
  Completed: "bg-gray-100 text-gray-600",
};

export default function AppointmentItem({
  title,
  counselor,
  dateTime,
  mode,
  status,
}: AppointmentItemProps) {
  return (
    <div className="w-full border border-gray-200 rounded-xl p-4 flex items-center justify-between gap-4 bg-white shadow-sm">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
          <Calendar size={20} />
        </div>

        {/* Info */}
        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 mt-1">
            <span className="flex items-center gap-1">
              <User size={14} /> {counselor}
            </span>

            <span className="flex items-center gap-1">
              <Calendar size={14} /> {dateTime}
            </span>

            <span className="flex items-center gap-1">
              <Video size={14} /> {mode}
            </span>
          </div>
        </div>
      </div>

      {/* Status */}
      <span
        className={`text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap ${statusStyles[status]}`}
      >
        {status}
      </span>
    </div>
  );
}
