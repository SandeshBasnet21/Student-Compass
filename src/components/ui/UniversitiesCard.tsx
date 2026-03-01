import { ExternalLink } from "lucide-react";

type Status = "Offer Received" | "Applied" | "Shortlisted" | "Rejected";

interface UniversityCardProps {
  name: string;
  location: string;
  course?: string;
  intake?: string;
  tuition?: string;
  status: Status;
}

const statusStyles: Record<Status, string> = {
  "Offer Received": "bg-green-100 text-green-700",
  Applied: "bg-blue-100 text-blue-700",
  Shortlisted: "bg-purple-100 text-purple-700",
  Rejected: "bg-red-100 text-red-700",
};

const progressStyles: Record<Status, string> = {
  "Offer Received": "bg-blue-500",
  Applied: "bg-blue-500",
  Shortlisted: "bg-blue-500",
  Rejected: "bg-red-500",
};

export default function UniversityCard({
  name,
  location,
  course,
  intake,
  tuition,
  status,
}: UniversityCardProps) {
  return (
    <div className="h-full w-full rounded-xl border border-gray-200 p-5 shadow-sm bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
          <p className="text-sm text-gray-500">{location}</p>
        </div>

        <span
          className={`text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap ${statusStyles[status]}`}
        >
          {status}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-2 w-full bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${progressStyles[status]}`}
          style={{ width: "70%" }}
        />
      </div>

      {/* Details */}
      {(course || intake || tuition) && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          {course && (
            <div>
              <p className="text-gray-500">Course</p>
              <p className="font-medium text-gray-800">{course}</p>
            </div>
          )}
          {intake && (
            <div>
              <p className="text-gray-500">Intake</p>
              <p className="font-medium text-gray-800">{intake}</p>
            </div>
          )}
          {tuition && (
            <div>
              <p className="text-gray-500">Tuition</p>
              <p className="font-medium text-gray-800">{tuition}</p>
            </div>
          )}
        </div>
      )}

      {/* Button aligned to bottom */}
      <div className="mt-auto pt-5">
        <button className="flex justify-center w-full border border-gray-300 rounded-lg py-2 text-sm font-medium hover:bg-blue-100 transition">
          <ExternalLink size={16} className="text-gray-600 mr-2" />
          View Details
        </button>
      </div>
    </div>
  );
}
