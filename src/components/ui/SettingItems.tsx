import React from "react";

interface SettingsItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function SettingsItem({
  icon,
  title,
  description,
}: SettingsItemProps) {
  return (
    <div className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-xl border border-gray-200 bg-white shadow-sm hover:bg-gray-50 transition">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">{icon}</div>

        {/* Text */}
        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>

      {/* Action */}
      <button className="px-4 py-1.5 text-sm font-medium border border-gray-300 rounded-lg hover:bg-gray-100 transition whitespace-nowrap">
        Manage
      </button>
    </div>
  );
}
