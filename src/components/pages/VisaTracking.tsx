import React, { useState } from "react";
import {
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Info,
} from "lucide-react";

type Status = "completed" | "current" | "pending";

interface Step {
  title: string;
  date: string;
  status: Status;
  description: string;
}

const VisaTracking: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const steps: Step[] = [
    {
      title: "Application Started",
      date: "Jan 10, 2025",
      status: "completed",
      description: "Application form submitted online.",
    },
    {
      title: "Documents Submitted",
      date: "Jan 20, 2025",
      status: "completed",
      description:
        "All required documents have been uploaded and verified successfully.",
    },
    {
      title: "Biometrics Scheduled",
      date: "Feb 5, 2025",
      status: "completed",
      description:
        "Biometric appointment scheduled at the designated visa center.",
    },
    {
      title: "Medical Examination",
      date: "Feb 15, 2025",
      status: "current",
      description:
        "Please complete your medical examination before the deadline.",
    },
    {
      title: "Interview",
      date: "TBD",
      status: "pending",
      description:
        "Interview will be scheduled once medical results are reviewed.",
    },
    {
      title: "Visa Decision",
      date: "TBD",
      status: "pending",
      description:
        "Final visa approval or rejection decision will be updated here.",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      {/* Header */}
      <h1 className="text-xl md:text-2xl font-semibold text-gray-800">
        Visa Tracking
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        Track your visa application progress
      </p>

      {/* Timeline Card */}
      <div className="bg-white rounded-2xl shadow-sm border p-5 mb-6">
        <h3 className="text-base font-semibold text-gray-800 mb-6">
          Application Timeline
        </h3>

        <div className="relative">
          {steps.map((step, index) => {
            const isOpen = openIndex === index;
            const isCompleted = step.status === "completed";
            const isCurrent = step.status === "current";

            return (
              <div key={index} className="relative pl-10 pb-8">
                {/* Vertical Line */}
                {index !== steps.length - 1 && (
                  <div className="absolute left-4 top-6 h-full w-[2px] bg-gray-200" />
                )}

                {/* Icon */}
                <div className="absolute left-0 top-0">
                  {isCompleted ? (
                    <CheckCircle2 size={22} className="text-blue-600" />
                  ) : (
                    <Circle
                      size={22}
                      className={isCurrent ? "text-blue-600" : "text-gray-300"}
                    />
                  )}
                </div>

                {/* Step Content */}
                <div>
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <div>
                      <h4 className="font-medium text-gray-800">
                        {step.title}
                      </h4>
                      <p className="text-sm text-gray-500">{step.date}</p>
                    </div>

                    {isOpen ? (
                      <ChevronUp size={18} className="text-gray-400" />
                    ) : (
                      <ChevronDown size={18} className="text-gray-400" />
                    )}
                  </div>

                  {/* Expandable Description */}
                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? "max-h-40 mt-3" : "max-h-0"
                    }`}
                  >
                    <div className="bg-gray-100 text-sm text-gray-600 px-4 py-2 rounded-lg">
                      {step.description}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Required Actions Card */}
      <div className="bg-white rounded-2xl shadow-sm border p-5">
        <div className="flex items-center gap-2 mb-3">
          <Info size={18} className="text-blue-600" />
          <h3 className="font-medium text-gray-800">Required Actions</h3>
        </div>

        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
          <li>Complete medical examination before Feb 20</li>
          <li>Upload medical report to portal</li>
          <li>Prepare interview documents checklist</li>
        </ul>
      </div>
    </div>
  );
};

export default VisaTracking;
