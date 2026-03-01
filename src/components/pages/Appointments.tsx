import AppointmentItem from "../ui/AppointmentItem";

const appointments = [
  {
    title: "Application Review",
    counselor: "Dr. Sarah Johnson",
    dateTime: "Feb 16, 2026 at 10:00 AM",
    mode: "Video Call" as const,
    status: "Upcoming" as const,
  },
  {
    title: "Visa Documentation Review",
    counselor: "Mr. Raj Patel",
    dateTime: "Feb 18, 2026 at 2:30 PM",
    mode: "In Person" as const,
    status: "Upcoming" as const,
  },
  {
    title: "University Shortlisting",
    counselor: "Dr. Sarah Johnson",
    dateTime: "Feb 10, 2026 at 11:00 AM",
    mode: "Video Call" as const,
    status: "Completed" as const,
  },
  {
    title: "SOP Review Session",
    counselor: "Ms. Emily Chen",
    dateTime: "Feb 5, 2026 at 3:00 PM",
    mode: "Video Call" as const,
    status: "Completed" as const,
  },
];

export default function Appointments() {
  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Appointments</h1>
          <p className="text-sm text-gray-500">
            Schedule and manage your consultations
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition w-full sm:w-auto">
          + Book Appointment
        </button>
      </div>

      {/* List */}
      <div className="space-y-4">
        {appointments.map((item, index) => (
          <AppointmentItem key={index} {...item} />
        ))}
      </div>
    </div>
  );
}
