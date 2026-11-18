import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Share2,
  Pencil,
  MoreHorizontal,
  Network,
  BookOpen,
  NotebookPen,
  Monitor,
  Server,
  Database,
  Rocket,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  CalendarDays,
  ListTodo,
  Layers,
  Flag,
  ExternalLink,
  FileText,
  Plus,
} from "lucide-react";
import { MdCategory } from "react-icons/md";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

type Milestone = {
  id: string;
  title: string;
  description: string;
  icon: string;
  duration: string;
  status: "Completed" | "In Progress" | "Not Started";
  tasks: Task[];
};

type RoadmapTab = "Roadmap" | "Resources" | "Notes";

const initialMilestones: Milestone[] = [
  {
    id: "node-01",
    title: "Frontend Development",
    description: "Build modern and responsive user interfaces.",
    icon: "monitor",
    duration: "~ 2 weeks",
    status: "Completed",
    tasks: [
      {
        id: "t1",
        title: "HTML, CSS and JavaScript fundamentals",
        completed: true,
      },
      { id: "t2", title: "React fundamentals and components", completed: true },
      {
        id: "t3",
        title: "Responsive design with Tailwind CSS",
        completed: true,
      },
      { id: "t4", title: "React Router and state management", completed: true },
      { id: "t5", title: "Build a frontend project", completed: true },
      { id: "t6", title: "API integration with Axios", completed: true },
    ],
  },
  {
    id: "node-02",
    title: "Backend Development",
    description: "Build scalable and secure backend services.",
    icon: "server",
    duration: "~ 2 weeks",
    status: "Completed",
    tasks: [
      { id: "t7", title: "Node.js fundamentals", completed: true },
      { id: "t8", title: "Express.js and REST APIs", completed: true },
      { id: "t9", title: "Authentication and authorization", completed: true },
      { id: "t10", title: "Middleware and error handling", completed: true },
      { id: "t11", title: "Backend project development", completed: true },
    ],
  },
  {
    id: "node-03",
    title: "Database",
    description: "Learn to store, manage and query data efficiently.",
    icon: "database",
    duration: "~ 1 week",
    status: "In Progress",
    tasks: [
      { id: "t12", title: "Introduction to Databases", completed: true },
      { id: "t13", title: "SQL Fundamentals", completed: true },
      { id: "t14", title: "Schema Design & Normalization", completed: true },
      { id: "t15", title: "SQL Joins & Aggregations", completed: false },
      { id: "t16", title: "Mini Project: Database Design", completed: false },
    ],
  },
  {
    id: "node-04",
    title: "Deployment",
    description: "Deploy and make your project live on the internet.",
    icon: "rocket",
    duration: "~ 1 week",
    status: "Not Started",
    tasks: [
      { id: "t17", title: "Deployment fundamentals", completed: false },
      { id: "t18", title: "Deploy frontend applications", completed: false },
      { id: "t19", title: "Deploy backend and databases", completed: false },
      { id: "t20", title: "CI/CD fundamentals", completed: false },
    ],
  },
];

const iconMap = {
  monitor: Monitor,
  server: Server,
  database: Database,
  rocket: Rocket,
};

const initialResources = [
  {
    id: "r1",
    name: "React Documentation",
    url: "https://react.dev",
  },
  {
    id: "r2",
    name: "Node.js Documentation",
    url: "https://nodejs.org/docs/latest/api/",
  },
  {
    id: "r3",
    name: "MongoDB Documentation",
    url: "https://www.mongodb.com/docs/",
  },
];

const ViewRoadmap = () => {
  const [activeTab, setActiveTab] = useState<RoadmapTab>("Roadmap");

  const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones);

  const [expandedNode, setExpandedNode] = useState<string>("node-03");

  const [resources] = useState(initialResources);

  const [notes, setNotes] = useState("");
  const inProgressNodeRef = useRef<HTMLDivElement>(null);
  const mainContainerRef = useRef<HTMLDivElement>(null);

  const activeMilestoneId = milestones.find(
    (node) => node.status === "In Progress",
  )?.id;

  useEffect(() => {
    if (activeTab !== "Roadmap") return;

    const container = mainContainerRef.current;
    const target = inProgressNodeRef.current;

    if (!container || !target) return;

    requestAnimationFrame(() => {
      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();

      const scrollPosition =
        container.scrollTop + targetRect.top - containerRect.top - 10;

      container.scrollTo({
        top: scrollPosition,
        behavior: "smooth",
      });
    });
  }, [activeTab]);

  const totalTasks = milestones.reduce(
    (sum, node) => sum + node.tasks.length,
    0,
  );

  const completedTasks = milestones.reduce(
    (sum, node) => sum + node.tasks.filter((task) => task.completed).length,
    0,
  );

  const completedMilestones = milestones.filter(
    (node) =>
      node.tasks.length > 0 && node.tasks.every((task) => task.completed),
  ).length;

  const progress = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  const currentMilestone =
    milestones.find(
      (node) =>
        node.status === "In Progress" &&
        node.tasks.some((task) => !task.completed),
    ) || null;

  const nextMilestone =
    milestones.find((node) => node.status === "Not Started") || null;

  const toggleTask = (nodeID: string, taskID: string) => {
    setMilestones((prev) =>
      prev.map((node) => {
        if (node.id !== nodeID) return node;

        const updatedTasks = node.tasks.map((task) =>
          task.id === taskID ? { ...task, completed: !task.completed } : task,
        );

        const completed = updatedTasks.filter((task) => task.completed).length;

        let status: Milestone["status"] = "Not Started";

        if (completed === updatedTasks.length && completed > 0) {
          status = "Completed";
        } else if (completed > 0) {
          status = "In Progress";
        }

        return {
          ...node,
          tasks: updatedTasks,
          status,
        };
      }),
    );
  };

  const getNodeProgress = (node: Milestone) => {
    const completed = node.tasks.filter((task) => task.completed).length;

    return {
      completed,
      total: node.tasks.length,
      percentage: node.tasks.length
        ? Math.round((completed / node.tasks.length) * 100)
        : 0,
    };
  };

  const tabs = [
    { name: "Roadmap" as const, icon: Network },
    { name: "Resources" as const, icon: BookOpen },
    { name: "Notes" as const, icon: NotebookPen },
  ];

  return (
    <div
      ref={mainContainerRef}
      className="w-full bg-[#0c0d13] text-white overflow-y-auto h-[calc(100vh-57px)]"
    >
      {/* Main Container */}
      <div className="w-full max-w-400 mx-auto p-4 md:p-6">
        {/* ================= HEADER ================= */}

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="flex gap-4 min-w-0">
            {/* Roadmap Icon */}
            <div className="w-12 h-12 shrink-0 rounded-xl bg-[#171d2c] border border-blue-400/20 flex items-center justify-center">
              <span className="text-2xl">🐍</span>
            </div>

            {/* Roadmap Details */}
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-white">
                Python for Data Science
              </h1>

              <p className="text-xs text-gray-400 mt-1">
                A complete roadmap to learn Python and apply it in data science.
              </p>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#191a24] border border-white/10 text-[10px] text-gray-300">
                  <MdCategory size={12} /> Development
                </span>

                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#191a24] border border-white/10 text-[10px] text-gray-300">
                  <CalendarDays size={12} />~ 8 Weeks
                </span>
              </div>
            </div>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/15 text-xs text-gray-200 hover:bg-white/5 transition"
            >
              <Share2 size={14} />
              Share
            </button>

            <button
              type="button"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-linear-to-r from-violet-600 to-indigo-600 border border-violet-400/30 text-xs font-medium hover:brightness-110 transition"
            >
              <Pencil size={14} />
              Edit Roadmap
            </button>

            <button
              type="button"
              className="p-2 rounded-lg border border-white/10 text-gray-300 hover:bg-white/5"
            >
              <MoreHorizontal size={17} />
            </button>
          </div>
        </div>

        {/* ================= TABS + CONTENT ================= */}

        <div className="grid grid-cols-1 lg:grid-cols-[70%_minmax(0,1fr)] gap-5 mt-6">
          {/* LEFT SECTION */}
          <div className="min-w-0 w-full">
            {/* Tabs */}
            <div className="flex items-center gap-2 border-b border-white/10 mb-5 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const selected = activeTab === tab.name;

                return (
                  <button
                    key={tab.name}
                    type="button"
                    onClick={() => setActiveTab(tab.name)}
                    className={`relative flex items-center gap-2 px-4 py-3 text-xs whitespace-nowrap transition ${
                      selected ? "text-white" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Icon size={15} />
                    {tab.name}

                    {selected && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-violet-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* ================= ROADMAP TAB ================= */}

            {activeTab === "Roadmap" && (
              <div className="relative pr-2">
                {/* START */}
                <div className="grid grid-cols-[40px_minmax(0,1fr)] gap-3 mb-5">
                  <div className="flex justify-center">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#171c32] border border-blue-400 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.25)]">
                      <span className="text-xs">▶</span>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <span className="text-xs font-semibold text-blue-300">
                      Start your journey
                    </span>
                  </div>
                </div>

                {/* TIMELINE */}
                <div className="relative">
                  {/* Vertical Line */}
                  <div className="absolute left-4.75 top-0 bottom-0 w-0.5 bg-linear-to-b from-emerald-400 via-violet-500 to-gray-600" />

                  {milestones.map((node, index) => {
                    const Icon =
                      iconMap[node.icon as keyof typeof iconMap] || Layers;

                    const { completed, total, percentage } =
                      getNodeProgress(node);

                    const isCompleted = node.status === "Completed";
                    const isInProgress = node.status === "In Progress";
                    const isExpanded = expandedNode === node.id;

                    return (
                      <div
                        key={node.id}
                        ref={isInProgress ? inProgressNodeRef : null}
                        className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-3 mb-4"
                      >
                        {/* TIMELINE MARKER */}
                        <div className="relative z-10 flex justify-center pt-4">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center border-2 text-xs font-semibold shadow-lg ${
                              isCompleted
                                ? "bg-emerald-500 border-emerald-400 text-white shadow-emerald-500/30"
                                : isInProgress
                                  ? "bg-blue-600 border-blue-300 text-white shadow-blue-500/40"
                                  : "bg-[#171821] border-gray-500 text-gray-200"
                            }`}
                          >
                            {isCompleted ? (
                              <Check size={17} strokeWidth={3} />
                            ) : (
                              index + 1
                            )}
                          </div>
                        </div>

                        {/* MILESTONE CARD */}
                        <div
                          className={`min-w-0 rounded-xl border overflow-hidden transition-all ${
                            isCompleted
                              ? "bg-emerald-500/4 border-emerald-500/40"
                              : isInProgress
                                ? "bg-blue-500/6 border-blue-500 shadow-[0_0_16px_rgba(59,130,246,0.10)]"
                                : "bg-[#14151e] border-white/15 hover:border-white/30"
                          }`}
                        >
                          {/* CARD HEADER */}
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedNode(isExpanded ? "" : node.id)
                            }
                            className="w-full text-left p-3 md:p-4 flex items-center gap-3"
                          >
                            {/* Icon */}
                            <div
                              className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center border ${
                                isCompleted
                                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                                  : isInProgress
                                    ? "bg-blue-500/15 border-blue-400/20 text-blue-400"
                                    : "bg-violet-500/10 border-violet-400/20 text-violet-300"
                              }`}
                            >
                              <Icon size={21} />
                            </div>

                            {/* Details */}
                            <div className="flex-1 min-w-0">
                              <h3 className="text-xs md:text-sm font-semibold text-white">
                                {node.title}
                              </h3>

                              <p className="text-[10px] md:text-xs text-gray-400 mt-1">
                                {node.description}
                              </p>

                              <div className="flex flex-wrap items-center gap-3 mt-2 text-[10px] text-gray-400">
                                <span className="flex items-center gap-1">
                                  <ListTodo size={12} />
                                  {total} tasks
                                </span>

                                <span className="flex items-center gap-1">
                                  <Clock size={12} />
                                  {node.duration}
                                </span>
                              </div>
                            </div>

                            {/* Status */}
                            <div className="hidden sm:flex shrink-0">
                              <span
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-medium whitespace-nowrap ${
                                  isCompleted
                                    ? "text-emerald-400 bg-emerald-500/10"
                                    : isInProgress
                                      ? "text-blue-400 bg-blue-500/10"
                                      : "text-gray-400 bg-white/5 border border-white/10"
                                }`}
                              >
                                {isCompleted
                                  ? "✓ Completed"
                                  : isInProgress
                                    ? "◉ In Progress"
                                    : "○ Not Started"}
                              </span>
                            </div>

                            {/* Expand */}
                            <ChevronDown
                              size={16}
                              className={`shrink-0 text-gray-400 transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {/* EXPANDED TASKS */}
                          {isExpanded && (
                            <div className="border-t border-white/10 px-4 py-3">
                              <div className="flex items-center justify-between mb-3">
                                <span className="text-[10px] text-gray-400">
                                  Milestone Tasks
                                </span>

                                <span className="text-[10px] text-gray-300">
                                  {completed}/{total} completed
                                </span>
                              </div>

                              <div className="space-y-2.5">
                                {node.tasks.map((task) => (
                                  <label
                                    key={task.id}
                                    className="flex items-center gap-2.5 cursor-pointer group"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={task.completed}
                                      onChange={() =>
                                        toggleTask(node.id, task.id)
                                      }
                                      className="w-3.5 h-3.5 rounded accent-violet-500 cursor-pointer"
                                    />

                                    <span
                                      className={`text-[10px] md:text-xs transition ${
                                        task.completed
                                          ? "text-gray-500 line-through"
                                          : "text-gray-200 group-hover:text-white"
                                      }`}
                                    >
                                      {task.title}
                                    </span>
                                  </label>
                                ))}
                              </div>

                              {/* Milestone Progress */}
                              <div className="mt-4 pt-3 border-t border-white/10">
                                <div className="flex justify-between text-[10px] text-gray-400 mb-2">
                                  <span>Progress</span>
                                  <span>{percentage}%</span>
                                </div>

                                <div className="h-1.5 rounded-full bg-[#343543] overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-linear-to-r from-blue-500 to-purple-500 transition-all"
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* FINISH */}
                <div className="grid grid-cols-[40px_minmax(0,1fr)] gap-3 mt-5">
                  <div className="flex justify-center">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#21182d] border border-violet-400 text-violet-300 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                      <Flag size={14} />
                    </div>
                  </div>

                  <div className="flex items-center">
                    <span className="text-xs font-semibold text-violet-300">
                      Finish
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* ================= RESOURCES TAB ================= */}

            {activeTab === "Resources" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-base font-semibold">
                      Learning Resources
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">
                      Useful documentation and references for your roadmap.
                    </p>
                  </div>

                  <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-violet-600 text-xs hover:bg-violet-500">
                    <Plus size={14} />
                    Add Resource
                  </button>
                </div>

                {resources.map((resource) => (
                  <a
                    key={resource.id}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl bg-[#14151e] border border-white/10 hover:border-violet-400/40 transition"
                  >
                    <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
                      <FileText size={19} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{resource.name}</p>
                      <p className="text-[11px] text-gray-500 truncate mt-1">
                        {resource.url}
                      </p>
                    </div>

                    <ExternalLink size={15} className="text-gray-400" />
                  </a>
                ))}
              </div>
            )}

            {/* ================= NOTES TAB ================= */}

            {activeTab === "Notes" && (
              <div className="space-y-3">
                <div>
                  <h2 className="text-base font-semibold">Roadmap Notes</h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Keep track of your learning progress and important points.
                  </p>
                </div>

                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Write your notes here..."
                  rows={12}
                  className="w-full resize-y rounded-xl bg-[#14151e] border border-white/10 focus:border-violet-400/50 outline-none p-4 text-sm text-gray-200 placeholder:text-gray-500"
                />

                <p className="text-[10px] text-gray-500">
                  {notes.length} characters
                </p>
              </div>
            )}
          </div>

          {/* ================= RIGHT SIDEBAR ================= */}

          <aside className="w-full min-w-0 space-y-3">
            {/* Progress Card */}
            <div className="p-4 rounded-xl bg-[#14151e] border border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold">Progress</h3>

                <span className="text-lg font-bold">{progress}%</span>
              </div>

              <div className="h-2.5 rounded-full bg-[#343543] overflow-hidden mt-3">
                <div
                  className="h-full rounded-full bg-linear-to-r from-blue-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="text-[10px] text-gray-400 mt-3">
                {completedTasks} of {totalTasks} tasks completed
              </p>
            </div>

            {/* Roadmap Overview */}
            <div className="p-4 rounded-xl bg-[#14151e] border border-white/10">
              <h3 className="text-xs font-semibold mb-4">Roadmap Overview</h3>

              <div className="space-y-3 text-[11px] text-gray-300">
                <div className="flex items-center gap-2.5">
                  <Layers size={14} className="text-gray-400" />
                  {milestones.length} Milestones
                </div>

                <div className="flex items-center gap-2.5">
                  <ListTodo size={14} className="text-gray-400" />
                  {totalTasks} Tasks
                </div>

                <div className="flex items-center gap-2.5">
                  <Clock size={14} className="text-gray-400" />~ 6 Weeks
                </div>

                <div className="flex items-center gap-2.5">
                  <CalendarDays size={14} className="text-gray-400" />
                  Last updated: Nov 16, 2026
                </div>
              </div>
            </div>

            {/* Current Milestone */}
            <div className="p-4 rounded-xl bg-[#14151e] border border-white/10">
              <h3 className="text-xs font-semibold mb-4">Current Milestone</h3>

              {currentMilestone ? (
                <>
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400">
                      <Database size={18} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold">
                        {currentMilestone.title}
                      </p>
                      <p className="text-[10px] text-blue-400 mt-1">
                        In Progress
                      </p>
                    </div>
                  </div>

                  <div className="h-2 rounded-full bg-[#343543] overflow-hidden mt-4">
                    <div
                      className="h-full rounded-full bg-linear-to-r from-blue-500 to-purple-500"
                      style={{
                        width: `${getNodeProgress(currentMilestone).percentage}%`,
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-gray-400 mt-2">
                    <span>
                      {getNodeProgress(currentMilestone).completed} of{" "}
                      {getNodeProgress(currentMilestone).total} tasks completed
                    </span>

                    <span>{getNodeProgress(currentMilestone).percentage}%</span>
                  </div>
                </>
              ) : (
                <p className="text-xs text-gray-400">No active milestone.</p>
              )}
            </div>

            {/* Next Up */}
            <div className="p-4 rounded-xl bg-[#14151e] border border-white/10">
              <h3 className="text-xs font-semibold mb-4">Next Up</h3>

              {nextMilestone ? (
                <button
                  type="button"
                  onClick={() => setExpandedNode(nextMilestone.id)}
                  className="w-full flex items-center gap-3 text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-400/20 flex items-center justify-center text-violet-300">
                    <Rocket size={18} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold">
                      {nextMilestone.title}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1">
                      {nextMilestone.tasks.length} tasks ·{" "}
                      {nextMilestone.duration}
                    </p>
                  </div>

                  <ChevronRight size={16} className="text-gray-400" />
                </button>
              ) : (
                <p className="text-xs text-gray-400">
                  All milestones completed!
                </p>
              )}
            </div>

            {/* Completion Summary */}
            <div className="p-4 rounded-xl bg-linear-to-br from-violet-500/10 to-indigo-500/3 border border-violet-400/20">
              <h3 className="text-xs font-semibold">Milestones Completed</h3>

              <p className="text-2xl font-bold mt-2">
                {completedMilestones}
                <span className="text-sm text-gray-400 font-normal">
                  {" "}
                  / {milestones.length}
                </span>
              </p>

              <p className="text-[10px] text-gray-400 mt-1">
                Keep going! You're making progress.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ViewRoadmap;
