import {
  CheckCircle2,
  Circle,
  Clock3,
  FolderKanban,
  ListTodo,
} from "lucide-react";

const projects = [
  {
    id: "1",
    name: "Portfolio Website",
    description: "Personal portfolio development",
    totalTasks: 8,
    completedTasks: 5,
    color: "bg-blue-500",
  },
  {
    id: "2",
    name: "E-commerce Platform",
    description: "Online shopping application",
    totalTasks: 12,
    completedTasks: 7,
    color: "bg-purple-500",
  },
  {
    id: "3",
    name: "Learning Management System",
    description: "Student learning platform",
    totalTasks: 6,
    completedTasks: 2,
    color: "bg-emerald-500",
  },
];

const tasks = [
  {
    id: "1",
    title: "Design homepage",
    project: "Portfolio Website",
    status: "done",
    priority: "high",
  },
  {
    id: "2",
    title: "Build authentication UI",
    project: "E-commerce Platform",
    status: "in-progress",
    priority: "high",
  },
  {
    id: "3",
    title: "Create dashboard layout",
    project: "Learning Management System",
    status: "todo",
    priority: "medium",
  },
  {
    id: "4",
    title: "Make website responsive",
    project: "Portfolio Website",
    status: "in-progress",
    priority: "medium",
  },
];

function Dashboard() {
  const totalProjects = projects.length;
  const totalTasks = projects.reduce(
    (total, project) => total + project.totalTasks,
    0,
  );
  const completedTasks = projects.reduce(
    (total, project) => total + project.completedTasks,
    0,
  );
  const pendingTasks = totalTasks - completedTasks;

  const summaryCards = [
    {
      title: "Total Projects",
      value: totalProjects,
      icon: FolderKanban,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: ListTodo,
      color: "text-purple-600",
      background: "bg-purple-50",
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      icon: CheckCircle2,
      color: "text-emerald-600",
      background: "bg-emerald-50",
    },
    {
      title: "Pending Tasks",
      value: pendingTasks,
      icon: Clock3,
      color: "text-orange-600",
      background: "bg-orange-50",
    },
  ];

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Dashboard Overview
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Here's an overview of your workspace.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <article
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>
                <div className={`rounded-lg p-3 ${card.background}`}>
                  <Icon size={21} className={card.color} />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold text-slate-900">
                {card.value}
              </p>
            </article>
          );
        })}
      </div>

      {/* Recent projects */}
      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">
          Recent Projects
        </h3>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {projects.map((project) => {
            const progress =
              project.totalTasks === 0
                ? 0
                : Math.round(
                    (project.completedTasks / project.totalTasks) * 100,
                  );

            return (
              <article
                key={project.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className={`h-3 w-3 rounded-full ${project.color}`} />
                  <h4 className="font-semibold text-slate-800">
                    {project.name}
                  </h4>
                </div>

                <p className="mt-2 text-sm text-slate-500">
                  {project.description}
                </p>

                <div className="mt-5 flex justify-between text-sm">
                  <span className="text-slate-500">Progress</span>
                  <span className="font-semibold text-slate-700">
                    {progress}%
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${project.color}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="mt-3 text-xs text-slate-500">
                  {project.completedTasks} of {project.totalTasks} tasks
                  completed
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* Recent tasks */}
      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">
          Recent Tasks
        </h3>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          {tasks.map((task, index) => (
            <div
              key={task.id}
              className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between ${
                index !== tasks.length - 1 ? "border-b border-slate-100" : ""
              }`}
            >
              <div className="flex items-start gap-3">
                {task.status === "done" ? (
                  <CheckCircle2 size={20} className="mt-0.5 text-emerald-500" />
                ) : task.status === "in-progress" ? (
                  <Clock3 size={20} className="mt-0.5 text-blue-500" />
                ) : (
                  <Circle size={20} className="mt-0.5 text-slate-400" />
                )}

                <div>
                  <p className="text-sm font-medium text-slate-800">
                    {task.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{task.project}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-8 sm:pl-0">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs capitalize text-slate-600">
                  {task.status.replace("-", " ")}
                </span>

                <span
                  className={`text-xs font-semibold capitalize ${
                    task.priority === "high"
                      ? "text-red-600"
                      : task.priority === "medium"
                        ? "text-orange-600"
                        : "text-emerald-600"
                  }`}
                >
                  {task.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
