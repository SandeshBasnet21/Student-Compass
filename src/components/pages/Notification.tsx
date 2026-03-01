import { useState } from "react";
import NotificationItem from "../ui/NotificationItems";

type Tab = "all" | "unread" | "important";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  variant: "success" | "info" | "warning" | "danger";
  unread: boolean;
  important?: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "Offer received from University of Melbourne",
    message: "Congratulations! You've received an offer.",
    time: "2 hours ago",
    variant: "success",
    unread: true,
    important: true,
  },
  {
    id: 2,
    title: "Document verified",
    message: "Your passport copy has been verified.",
    time: "5 hours ago",
    variant: "success",
    unread: true,
  },
  {
    id: 3,
    title: "Appointment reminder",
    message: "Application Review with Dr. Sarah tomorrow at 10 AM.",
    time: "1 day ago",
    variant: "info",
    unread: false,
    important: true,
  },
  {
    id: 4,
    title: "Task due soon",
    message: "Submit Statement of Purpose is due tomorrow.",
    time: "1 day ago",
    variant: "warning",
    unread: false,
  },
  {
    id: 5,
    title: "Payment received",
    message: "Payment of $250.00 for Consultation Fee confirmed.",
    time: "3 days ago",
    variant: "info",
    unread: false,
  },
  {
    id: 6,
    title: "Document rejected",
    message: "Financial Statement needs to be re-uploaded.",
    time: "5 days ago",
    variant: "danger",
    unread: false,
    important: true,
  },
];

export default function Notifications() {
  const [tab, setTab] = useState<Tab>("all");
  const [notifications, setNotifications] = useState(initialNotifications);

  const filteredNotifications = notifications.filter((n) => {
    if (tab === "unread") return n.unread;
    if (tab === "important") return n.important;
    return true;
  });

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Notifications
          </h1>
          <p className="text-sm text-gray-500">Stay updated on your journey</p>
        </div>

        <button
          onClick={markAllRead}
          className="text-blue-600 text-sm font-medium hover:underline"
        >
          Mark all read
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-gray-100 p-1 rounded-lg w-fit mb-5">
        {[
          { id: "all", label: "All" },
          { id: "unread", label: "Unread" },
          { id: "important", label: "Important" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as Tab)}
            className={`px-4 py-1.5 text-sm rounded-md transition
              ${
                tab === t.id ? "bg-white shadow text-gray-900" : "text-gray-600"
              }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
        {filteredNotifications.map((item) => (
          <NotificationItem key={item.id} {...item} />
        ))}

        {filteredNotifications.length === 0 && (
          <p className="text-gray-500 text-sm text-center py-6">
            No notifications found
          </p>
        )}
      </div>
    </div>
  );
}
