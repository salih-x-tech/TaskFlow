import KanbanBoard from './features/kanban/KanbanBoard'
import Tasks from './features/tasks/Tasks'
import Projects from "./features/projects/Projects";
import Dashboard from "./features/dashboard/Dashboard";
import { useState } from "react";

import {
  BarChart3,
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";

const navigationItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Projects", icon: FolderKanban },
  { name: "Tasks", icon: CheckSquare },
  { name: "Kanban Board", icon: BarChart3 },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-6">
          <h1 className="text-2xl font-bold tracking-tight text-blue-600">
            TaskFlow
          </h1>

          <button
            type="button"
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 p-4" aria-label="Main navigation">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.name;

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setActivePage(item.name);
                  setIsSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon size={20} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <p className="text-xs text-slate-400">
            TaskFlow · Personal Workspace
          </p>
        </div>
      </aside>

      {/* Main application area */}
      <div className="min-h-screen lg:pl-64">
        {/* Top bar */}
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open sidebar"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <h2 className="text-lg font-semibold">{activePage}</h2>
          </div>

          <div className="text-sm text-slate-500">Personal Workspace</div>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {activePage === 'Dashboard' ? (
              <Dashboard />
            ) : activePage === 'Projects' ? (
              <Projects />
            ) : activePage === 'Tasks' ? (
              <Tasks />
            ) : activePage === 'Kanban Board' ? (
              <KanbanBoard />
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-12">
                <h3 className="text-xl font-semibold text-slate-800">
                  {activePage}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  This section will be developed in its respective feature phase.
                </p>
              </div>
            )}
        </main>
      </div>
    </div>
  );
}

export default App;
