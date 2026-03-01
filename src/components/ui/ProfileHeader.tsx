import { MapPin, Calendar } from "lucide-react";

const ProfileHeader = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold relative">
          AS
          <div className="absolute bottom-0 right-0 bg-blue-600 text-white p-1 rounded-full text-xs">
            📷
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold">Alex Student</h2>
          <p className="text-gray-500 text-sm">alex.student@email.com</p>

          <div className="flex flex-wrap gap-4 mt-2 text-gray-500 text-sm">
            <div className="flex items-center gap-1">
              <MapPin size={14} /> New Delhi, India
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={14} /> Joined Dec 2024
            </div>
          </div>
        </div>
      </div>

      <span className="self-start md:self-auto bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">
        Prospective
      </span>
    </div>
  );
};

export default ProfileHeader;
