import React, { useState } from "react";
import { Clock } from "lucide-react";

interface TaskItem {
  id: number;
  title: string;
  due: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  completed: boolean;
}

const Task: React.FC = () => {
  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: 1,
      title: "Submit Statement of Purpose",
      due: "Feb 16, 2026",
      priority: "HIGH",
      completed: false,
    },
    {
      id: 2,
      title: "Upload financial documents",
      due: "Feb 18, 2026",
      priority: "MEDIUM",
      completed: false,
    },
    {
      id: 3,
      title: "Complete scholarship application form",
      due: "Feb 20, 2026",
      priority: "LOW",
      completed: false,
    },
    {
      id: 4,
      title: "Book IELTS exam slot",
      due: "Feb 12, 2026",
      priority: "HIGH",
      completed: true,
    },
    {
      id: 5,
      title: "Get passport photos taken",
      due: "Feb 10, 2026",
      priority: "LOW",
      completed: true,
    },
    {
      id: 6,
      title: "Request LOR from professor",
      due: "Feb 14, 2026",
      priority: "MEDIUM",
      completed: true,
    },
  ]);

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = (completedCount / tasks.length) * 100;

  const priorityStyles = {
    HIGH: "bg-red-100 text-red-600",
    MEDIUM: "bg-orange-100 text-orange-600",
    LOW: "bg-green-100 text-green-600",
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      {/* Header */}
      <h1 className="text-xl md:text-2xl font-semibold text-gray-800">Tasks</h1>
      <p className="text-sm text-gray-500 mb-6">Stay on top of your to-dos</p>

      {/* Progress Card */}
      <div className="bg-white rounded-2xl shadow-sm border p-5 mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span>
            {completedCount}/{tasks.length} completed
          </span>
        </div>

        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-2xl shadow-sm border p-4 flex items-start justify-between"
          >
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="mt-1 w-4 h-4 accent-blue-600 cursor-pointer"
              />

              <div>
                <h3
                  className={`text-sm md:text-base font-medium ${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {task.title}
                </h3>

                <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                  <Clock size={12} />
                  Due: {task.due}
                </div>
              </div>
            </div>

            <span
              className={`text-xs px-3 py-1 rounded-full font-medium ${priorityStyles[task.priority]}`}
            >
              {task.priority}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Task;
