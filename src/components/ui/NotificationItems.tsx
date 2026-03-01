import React from "react";

type Variant = "success" | "info" | "warning" | "danger";

interface NotificationItemProps {
  title: string;
  message: string;
  time: string;
  variant: Variant;
  unread?: boolean;
}

const dotColors: Record<Variant, string> = {
  success: "bg-green-500",
  info: "bg-blue-500",
  warning: "bg-orange-500",
  danger: "bg-red-500",
};

export default function NotificationItem({
  title,
  message,
  time,
  variant,
  unread,
}: NotificationItemProps) {
  return (
    <div
      className={`flex items-start justify-between gap-4 rounded-xl p-4 transition
      ${unread ? "bg-blue-50" : "bg-gray-50"} hover:bg-gray-100`}
    >
      <div className="flex gap-3">
        <span
          className={`mt-2 w-2.5 h-2.5 rounded-full ${dotColors[variant]}`}
        />

        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{message}</p>
        </div>
      </div>

      <span className="text-xs text-gray-500 whitespace-nowrap">{time}</span>
    </div>
  );
}
