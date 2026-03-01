import UniversityCard from "../ui/UniversitiesCard";

const universities = [
  {
    name: "University of Melbourne",
    location: "Melbourne, Australia",
    course: "MSc Computer Science",
    intake: "Feb 2026",
    tuition: "AUD 45,000/yr",
    status: "Offer Received" as const,
  },
  {
    name: "University of Toronto",
    location: "Toronto, Canada",
    course: "MSc Data Science",
    intake: "Sep 2025",
    tuition: "CAD 52,000/yr",
    status: "Applied" as const,
  },
  {
    name: "Imperial College London",
    location: "London, UK",
    course: "MSc AI & Machine Learning",
    intake: "Oct 2025",
    tuition: "GBP 38,500/yr",
    status: "Shortlisted" as const,
  },
  {
    name: "Stanford University",
    location: "California, USA",
    course: "MS Computer Science",
    intake: "Sep 2025",
    tuition: "USD 57,000/yr",
    status: "Rejected" as const,
  },
];

export default function Universities() {
  return (
    <div className="p-6">
      {/* Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Universities & Applications
        </h1>
        <p className="text-gray-500 text-sm">
          Track your university applications
        </p>
      </div>

      {/* GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6">
        {universities.map((uni, index) => (
          <UniversityCard key={index} {...uni} />
        ))}
      </div>
    </div>
  );
}
