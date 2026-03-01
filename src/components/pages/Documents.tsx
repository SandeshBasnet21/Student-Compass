import { Eye, Download, FileText, Upload } from "lucide-react";

const documents = [
  {
    name: "Passport Copy",
    type: "PDF",
    date: "Dec 15, 2024",
    status: "Verified",
  },
  {
    name: "Academic Transcripts",
    type: "PDF",
    date: "Dec 14, 2024",
    status: "Verified",
  },
  {
    name: "Statement of Purpose",
    type: "DOCX",
    date: "Jan 5, 2025",
    status: "Pending",
  },
  {
    name: "Letter of Recommendation",
    type: "PDF",
    date: "Jan 8, 2025",
    status: "Pending",
  },
  {
    name: "Financial Statement",
    type: "PDF",
    date: "Jan 2, 2025",
    status: "Rejected",
  },
  {
    name: "English Proficiency (IELTS)",
    type: "PDF",
    date: "Nov 20, 2024",
    status: "Verified",
  },
];

const statusColor: Record<string, string> = {
  Verified: "bg-green-100 text-green-600",
  Pending: "bg-orange-100 text-orange-600",
  Rejected: "bg-red-100 text-red-600",
};

export default function Documents() {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-xl font-semibold">Documents</h2>
        <p className="text-gray-500 text-sm">
          Upload and manage your documents
        </p>
      </div>

      {/* Upload Box */}
      <div className="border-2 border-dashed rounded-xl bg-white p-8 text-center">
        <Upload className="mx-auto text-gray-400 mb-2" />
        <p className="font-medium">Drop files here or click to upload</p>
        <p className="text-xs text-gray-400">PDF, DOC, JPG up to 10MB</p>
      </div>

      {/* ========== DESKTOP TABLE ========== */}
      <div className="hidden lg:block bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr className="text-left">
              <th className="p-4">Document</th>
              <th>Type</th>
              <th>Status</th>
              <th>Uploaded</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {documents.map((doc, i) => (
              <tr key={i} className="border-t">
                <td className="p-4 flex items-center gap-3">
                  <FileText className="text-blue-600" size={18} />
                  {doc.name}
                </td>

                <td>{doc.type}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[doc.status]}`}
                  >
                    {doc.status}
                  </span>
                </td>

                <td>{doc.date}</td>

                <td className="text-center">
                  <div className="flex justify-center gap-3">
                    <Eye size={18} className="cursor-pointer" />
                    <Download size={18} className="cursor-pointer" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ========== MOBILE CARDS ========== */}
      <div className="lg:hidden space-y-4">
        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto">
          {["All", "Passport", "Academic", "Visa"].map((item, i) => (
            <button
              key={i}
              className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap
              ${
                i === 0 ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Cards */}
        {documents.map((doc, i) => (
          <div key={i} className="bg-white border rounded-xl p-4 space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <FileText className="text-blue-600" size={18} />
                </div>

                <div>
                  <p className="font-medium">{doc.name}</p>
                  <p className="text-xs text-gray-500">
                    {doc.type} • {doc.date}
                  </p>
                </div>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[doc.status]}`}
              >
                {doc.status}
              </span>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 border rounded-lg py-2 text-sm flex justify-center gap-2">
                <Eye size={16} /> View
              </button>

              <button className="flex-1 border rounded-lg py-2 text-sm flex justify-center gap-2">
                <Download size={16} /> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
