import {
  FileText,
  GraduationCap,
  CheckSquare,
  Calendar,
  Plane,
  TrendingUp,
  Clock,
  ArrowRight,
  Check,
} from "lucide-react";
import { StatCard, Step, ActivityItem, TaskItem } from "../ui/DashboardCard";

const Dashboard = () => {
  return (
    <div className="bg-gray-50 min-h-full">
      <div className="max-w-7xl mx-auto px-4 py-6 md:px-8 md:py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
          Good Morning, Alex! 👋
        </h1>
        <p className="text-gray-600 text-sm md:text-base mb-6 md:mb-8">
          Here's an overview of your study-abroad journey.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Application Status"
            value="3 Active"
            subValue="2 offers received"
            icon={<GraduationCap />}
            bgColor="bg-blue-50"
            textColor="text-blue-700"
          />
          <StatCard
            title="Visa Status"
            value="In Progress"
            subValue="Documents submitted"
            icon={<Plane />}
            bgColor="bg-blue-50"
            textColor="text-blue-700"
          />
          <StatCard
            title="Pending Tasks"
            value="5"
            subValue="2 due this week"
            icon={<CheckSquare />}
            bgColor="bg-blue-50"
            textColor="text-blue-700"
          />
          <StatCard
            title="Upcoming Appointments"
            value="2"
            subValue="Next: Tomorrow, 10 AM"
            icon={<Calendar />}
            bgColor="bg-blue-50"
            textColor="text-blue-700"
          />
        </div>

        {/* Journey */}
        <div className="bg-white rounded-xl border-gray-200 shadow p-5 mb-8">
          <h2 className="text-lg font-semibold mb-5">Your Journey Progress</h2>

          {/* Desktop */}
          <div className="hidden md:flex items-center justify-between">
            <Step
              completed
              active={false}
              label="Profile Setup"
              isLast={false}
              vertical={false}
            />
            <Step
              completed
              active={false}
              label="Documents Uploaded"
              isLast={false}
              vertical={false}
            />
            <Step
              completed
              active={false}
              label="Applications Submitted"
              isLast={false}
              vertical={false}
            />
            <Step
              completed={false}
              active
              label="Visa Processing"
              isLast={false}
              vertical={false}
            />
            <Step
              completed={false}
              active={false}
              label="Enrollment"
              isLast
              vertical={false}
            />
          </div>

          {/* Mobile */}
          <div className="md:hidden space-y-6">
            <Step
              completed
              active={false}
              label="Profile Setup"
              isLast={false}
              vertical
            />
            <Step
              completed
              active={false}
              label="Documents Uploaded"
              isLast={false}
              vertical
            />
            <Step
              completed
              active={false}
              label="Applications Submitted"
              isLast={false}
              vertical
            />
            <Step
              completed={false}
              active
              label="Visa Processing"
              isLast={false}
              vertical
            />
            <Step
              completed={false}
              active={false}
              label="Enrollment"
              isLast
              vertical
            />
          </div>
        </div>

        {/* Activity & Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 ">
          <div className="bg-white rounded-xl border-gray-200 shadow p-5">
            <div className="flex items-center justify-between mb-4 ">
              <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
              <button className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                View All
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-4">
              <ActivityItem
                text="Offer received from University of Melbourne"
                time="2 hours ago"
              />
              <ActivityItem text="Document verified" time="5 hours ago" />
              <ActivityItem
                text="Appointment booked with Dr. Sarah"
                time="1 day ago"
              />
              <ActivityItem
                text="Task 'Submit SOP' is due tomorrow"
                time="1 day ago"
              />
              <ActivityItem
                text="Visa application submitted"
                time="3 days ago"
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border-gray-200 shadow  p-5">
            <div className="flex items-center justify-between mb-4 ">
              <h3 className="text-lg font-semibold mb-4">Upcomming Tasks</h3>
              <button className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                View All
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-4">
              <TaskItem
                text="Submit Statement of Purpose"
                due="Tomorrow"
                priority="high"
                checked={false}
              />
              <TaskItem
                text="Upload financial documents"
                due="In 3 days"
                priority="medium"
                checked={false}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
