import { useState } from "react";
// import {
//   X,
//   Database,
//   ChevronDown,
//   ChevronRight,
//   Check,
//   Trash2,
//   Zap,
//   FileText,
//   Plus,
//   ExternalLink,
// } from "lucide-react";
import {
  Database,
  BookOpen,
  Code2,
  Globe,
  Layers,
  Cpu,
  Zap,
  Server,
  Cloud,
  Shield,
  Terminal,
  Brain,
  Palette,
  Rocket,
  ChartNoAxesColumnIncreasing,
  type LucideIcon,
  ChevronDown,
  Check,
  FileText,
  ExternalLink,
  Trash2,
  Plus,
} from "lucide-react";

interface EditNodeProps {
  activeNodeID: string;
}

type Tab = "Details" | "Tasks" | "Resources" | "Settings";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

type RoadmapResource = {
  id: string;
  name: string;
  url: string;
};

type NodeData = {
  title: string;
  description: string;
  icon: string;
  accentColor: string;
  status: string;
  progress: number;
  tasks: Task[];
  resources: RoadmapResource[];
};

const iconOptions: {
  name: string;
  icon: LucideIcon;
}[] = [
  { name: "database", icon: Database },
  { name: "book", icon: BookOpen },
  { name: "code", icon: Code2 },
  { name: "globe", icon: Globe },
  { name: "layers", icon: Layers },
  { name: "cpu", icon: Cpu },
  { name: "zap", icon: Zap },
  { name: "server", icon: Server },
  { name: "cloud", icon: Cloud },
  { name: "shield", icon: Shield },
  { name: "terminal", icon: Terminal },
  { name: "brain", icon: Brain },
  { name: "palette", icon: Palette },
  { name: "rocket", icon: Rocket },
  { name: "chart", icon: ChartNoAxesColumnIncreasing },
];

const initialNodeData: NodeData = {
  title: "Data Manipulation",
  description: "Work with NumPy and Pandas to manipulate and analyze data.",
  icon: "database",
  accentColor: "Blue",
  status: "In Progress",
  progress: 60,
  tasks: [
    {
      id: "task-1",
      title: "Introduction to NumPy",
      completed: true,
    },
    {
      id: "task-2",
      title: "Working with NumPy arrays",
      completed: true,
    },
    {
      id: "task-3",
      title: "Pandas DataFrames",
      completed: false,
    },
    {
      id: "task-4",
      title: "Data cleaning and manipulation",
      completed: false,
    },
  ],
  resources: [
    {
      id: "res-1",
      name: "NumPy Documentation",
      url: "https://numpy.org/doc/",
    },
    {
      id: "res-2",
      name: "Pandas Documentation",
      url: "https://pandas.pydata.org/docs/",
    },
  ],
};

const accentColors = [
  { name: "Blue", value: "#3B9EFF" },
  { name: "Violet", value: "#A78BFA" },
  { name: "Green", value: "#34D399" },
  { name: "Orange", value: "#FB923C" },
  { name: "Pink", value: "#F472B6" },
  { name: "Cyan", value: "#22D3EE" },
];

const EditNode = ({ activeNodeID }: EditNodeProps) => {
  const [activeTab, setActiveTab] = useState("Tasks");

  const [nodeData, setNodeData] = useState<NodeData>(initialNodeData);

  const [newTask, setNewTask] = useState("");
  const [newResource, setNewResource] = useState({
    name: "",
    url: "",
  });

  const updateField = <K extends keyof NodeData>(
    key: K,
    value: NodeData[K],
  ) => {
    setNodeData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const completedTasks = nodeData.tasks.filter((task) => task.completed).length;
  const tabs = ["Tasks", "Details", "Resources", "Settings"];

  const selectedColor =
    accentColors.find((color) => color.name === nodeData.accentColor)?.value ||
    "#3B9EFF";

  const handleTaskToggle = (taskID: string) => {
    setNodeData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === taskID ? { ...task, completed: !task.completed } : task,
      ),
    }));
  };

  const handleAddTask = () => {
    if (!newTask.trim()) return;

    setNodeData((prev) => ({
      ...prev,
      tasks: [
        ...prev.tasks,
        {
          id: crypto.randomUUID(),
          title: newTask.trim(),
          completed: false,
        },
      ],
    }));

    setNewTask("");
  };

  const handleDeleteTask = (taskID: string) => {
    setNodeData((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((task) => task.id !== taskID),
    }));
  };

  const generateResourceName = (url: string) => {
    try {
      const parsedUrl = new URL(url);

      // Get the last meaningful URL segment
      const path = parsedUrl.pathname.split("/").filter(Boolean).pop();

      let name = path
        ? decodeURIComponent(path)
        : parsedUrl.hostname.replace(/^www\./, "").split(".")[0];

      // Remove file extensions
      name = name.replace(/\.[^/.]+$/, "");

      // Convert slug into readable text
      return name
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
    } catch {
      return "";
    }
  };

  const handleResourceUrlChange = (url: string) => {
    setNewResource((prev) => ({
      url,
      name: url.trim() ? generateResourceName(url.trim()) : "",
    }));
  };

  const handleAddResource = () => {
    if (!newResource.name.trim() || !newResource.url.trim()) return;

    try {
      const parsedUrl = new URL(newResource.url.trim());

      if (!["http:", "https:"].includes(parsedUrl.protocol)) return;

      updateField("resources", [
        ...nodeData.resources,
        {
          id: crypto.randomUUID(),
          name: newResource.name.trim(),
          url: parsedUrl.href,
        },
      ]);

      setNewResource({ name: "", url: "" });
    } catch {
      return;
    }
  };

  const inputClasses = `
    w-full bg-[#191a24] border border-[#414251]
    rounded-lg px-3 py-2 text-xs text-white
    outline-none transition-all
    focus:border-violet-400
    placeholder:text-gray-500
  `;
  const [showIconPicker, setShowIconPicker] = useState(false);
  const SelectedIcon =
    iconOptions.find((item) => item.name === nodeData.icon)?.icon || Layers;

  const labelClasses = "block text-xs font-medium text-gray-200 mb-2";

  return (
    <div className="w-full h-full flex flex-col bg-[#101117] text-white border-l border-white/10 overflow-hidden">
      <div className="h-[calc(100vh-58px)] overflow-y-auto">
        {/* Header */}
        <div className="shrink-0 px-5 pt-5">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="w-3 h-3 rounded-[3px]"
              style={{ backgroundColor: selectedColor }}
            />
            <span
              className="text-[11px] font-semibold uppercase tracking-wide"
              style={{ color: selectedColor }}
            >
              Milestone
            </span>
          </div>

          <h2 className="text-xl font-semibold text-white">{nodeData.title}</h2>
        </div>

        {/* Tabs */}
        <div className="shrink-0 px-4 mt-4">
          <div className="grid grid-cols-4 p-1 bg-[#191a24] border border-white/10 rounded-xl gap-1">
            {tabs.map((tab) => {
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`
                  flex items-center justify-center gap-1.5
                  p-1 rounded-lg text-[11px]
                  transition-all duration-200
                  ${
                    activeTab === tab
                      ? "bg-[#29213f] text-white border border-violet-400 shadow-[0_0_10px_rgba(139,92,246,0.15)]"
                      : "text-gray-400 hover:text-white"
                  }
                `}
                >
                  <span>{tab}</span>

                  {tab === "Tasks" && (
                    <span className="text-[10px]">
                      ({nodeData.tasks.length})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 custom-scrollbar">
          {/* DETAILS TAB */}
          {activeTab === "Details" && (
            <div className="space-y-4">
              {/* Title */}
              <div>
                <label className={labelClasses}>
                  Title <span className="text-red-400">*</span>
                </label>

                <input
                  type="text"
                  value={nodeData.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  className={inputClasses}
                  placeholder="Enter milestone title"
                />
              </div>

              {/* Description */}
              <div>
                <label className={labelClasses}>Description</label>

                <textarea
                  rows={3}
                  value={nodeData.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  className={`${inputClasses} resize-y`}
                  placeholder="Describe this milestone..."
                />
              </div>

              {/* Icon and Accent Color */}

              <div className="grid grid-cols-2 gap-4">
                {/* ICON PICKER */}
                <div>
                  <label className={labelClasses}>Icon</label>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowIconPicker(!showIconPicker)}
                      className={`${inputClasses} flex items-center justify-between`}
                    >
                      <div className="flex items-center gap-2">
                        {(() => {
                          const SelectedIcon =
                            iconOptions.find(
                              (item) => item.name === nodeData.icon,
                            )?.icon || Layers;

                          return (
                            <SelectedIcon
                              size={19}
                              style={{ color: selectedColor }}
                            />
                          );
                        })()}

                        <span className="text-xs capitalize">
                          {nodeData.icon}
                        </span>
                      </div>

                      <ChevronDown
                        size={14}
                        className={`text-gray-400 transition-transform ${
                          showIconPicker ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {showIconPicker && (
                      <div className="absolute z-50 top-full mt-2 left-0 w-60 p-3 rounded-xl bg-[#191a24] border border-white/10 shadow-2xl">
                        <p className="text-[11px] text-gray-400 mb-3">
                          Select an icon
                        </p>

                        <div className="grid grid-cols-5 gap-2">
                          {iconOptions.map((item) => {
                            const Icon = item.icon;
                            const selected = nodeData.icon === item.name;

                            return (
                              <button
                                key={item.name}
                                type="button"
                                title={item.name}
                                onClick={() => {
                                  updateField("icon", item.name);
                                  setShowIconPicker(false);
                                }}
                                className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                                  selected
                                    ? "bg-violet-500/20 border border-violet-400"
                                    : "bg-white/4 border border-transparent hover:bg-white/10"
                                }`}
                              >
                                <Icon
                                  size={19}
                                  style={{ color: selectedColor }}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* ACCENT COLOR */}
                <div>
                  <label className={labelClasses}>Accent Color</label>

                  <div className="relative">
                    <select
                      value={nodeData.accentColor}
                      onChange={(e) =>
                        updateField("accentColor", e.target.value)
                      }
                      className={`${inputClasses} appearance-none pl-9 pr-8`}
                    >
                      {accentColors.map((color) => (
                        <option key={color.name} value={color.name}>
                          {color.name}
                        </option>
                      ))}
                    </select>

                    <span
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-sm border border-white/20 pointer-events-none"
                      style={{ backgroundColor: selectedColor }}
                    />

                    <ChevronDown
                      size={14}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    />
                  </div>
                </div>
              </div>

              {/* Advanced */}
              {/* <div className="pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center gap-2 text-xs text-gray-300 hover:text-white transition"
                >
                  <ChevronRight
                    size={15}
                    className={`transition-transform ${
                      showAdvanced ? "rotate-90" : ""
                    }`}
                  />
                  Advanced
                </button>

                {showAdvanced && (
                  <div className="mt-4 space-y-4">
                    <div>
                      <label className={labelClasses}>Node ID</label>
                      <input
                        value={activeNodeID}
                        readOnly
                        className={`${inputClasses} opacity-60`}
                      />
                    </div>

                    <div>
                      <label className={labelClasses}>Milestone type</label>
                      <select className={inputClasses}>
                        <option>Milestone</option>
                        <option>Phase</option>
                        <option>Project</option>
                      </select>
                    </div>

                    <label className="flex items-center gap-2 text-xs text-gray-300">
                      <input type="checkbox" className="accent-violet-500" />
                      Pin this milestone
                    </label>
                  </div>
                )}
              </div> */}
            </div>
          )}

          {/* TASKS TAB */}
          {activeTab === "Tasks" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold">Milestone Tasks</h3>
                  <p className="text-[11px] text-gray-400 mt-1">
                    {completedTasks} of {nodeData.tasks.length} completed
                  </p>
                </div>

                <span className="text-xs text-violet-300">
                  {nodeData.tasks.length} Tasks
                </span>
              </div>

              {/* Task Progress */}
              <div className="w-full h-1.5 rounded-full bg-[#30313d] overflow-hidden">
                <div
                  className="h-full bg-violet-500 rounded-full transition-all"
                  style={{
                    width: `${
                      nodeData.tasks.length
                        ? (completedTasks / nodeData.tasks.length) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>

              {/* Task List */}
              <div className="space-y-2">
                {nodeData.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-2.5 rounded-lg bg-[#191a24] border border-white/10 group"
                  >
                    <button
                      type="button"
                      onClick={() => handleTaskToggle(task.id)}
                      className={`w-4 h-4 shrink-0 rounded border flex items-center justify-center ${
                        task.completed
                          ? "bg-violet-500 border-violet-500"
                          : "border-gray-500 hover:border-violet-400"
                      }`}
                    >
                      {task.completed && <Check size={11} />}
                    </button>

                    <span
                      className={`flex-1 text-xs ${
                        task.completed
                          ? "text-gray-500 line-through"
                          : "text-gray-200"
                      }`}
                    >
                      {task.title}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Task */}
              <div className="flex gap-2">
                <input
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddTask();
                  }}
                  placeholder="Add a new task..."
                  className={inputClasses}
                />

                <button
                  type="button"
                  onClick={handleAddTask}
                  className="shrink-0 px-3 rounded-lg bg-violet-600 hover:bg-violet-500 transition"
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>
          )}

          {/* RESOURCES TAB */}
          {activeTab === "Resources" && (
            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-semibold">Learning Resources</h3>
                <p className="text-[11px] text-gray-400 mt-1">
                  Useful links and references for this milestone.
                </p>
              </div>

              {/* Resource List */}
              {nodeData.resources.map((resource) => (
                <div
                  key={resource.id}
                  className="flex items-center gap-3 p-2.5 rounded-lg bg-[#191a24] border border-white/10 group"
                >
                  <FileText size={17} className="text-violet-400 shrink-0" />

                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-200 truncate">
                      {resource.name}
                    </p>
                    <p className="text-[10px] text-gray-500 truncate mt-1">
                      {resource.url}
                    </p>
                  </div>

                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open resource"
                    className="text-gray-500 hover:text-violet-400 transition"
                  >
                    <ExternalLink size={15} />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      updateField(
                        "resources",
                        nodeData.resources.filter(
                          (item) => item.id !== resource.id,
                        ),
                      )
                    }
                    className="text-gray-500 hover:text-red-400 transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}

              {/* Add Resource */}
              <div className="p-3 rounded-lg bg-[#191a24] border border-white/10 space-y-3">
                <p className="text-xs font-medium text-gray-300">
                  Add New Resource
                </p>

                {/* URL Input */}
                <div>
                  <label className="text-[11px] text-gray-400 mb-1.5 block">
                    Paste Resource URL
                  </label>

                  <input
                    type="url"
                    value={newResource.url}
                    onChange={(e) => handleResourceUrlChange(e.target.value)}
                    placeholder="https://example.com/learn"
                    className={inputClasses}
                  />
                </div>

                {/* Auto-generated Name */}
                <div>
                  <label className="text-[11px] text-gray-400 mb-1.5 block">
                    Resource Name
                  </label>

                  <input
                    type="text"
                    value={newResource.name}
                    onChange={(e) =>
                      setNewResource((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    placeholder="Resource name"
                    className={inputClasses}
                  />

                  <p className="text-[10px] text-gray-500 mt-1">
                    Automatically generated from URL. You can edit it.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAddResource}
                  disabled={!newResource.name.trim() || !newResource.url.trim()}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-dashed border-violet-400/40 text-xs text-violet-300 hover:bg-violet-500/10 disabled:opacity-40 transition"
                >
                  <Plus size={14} />
                  Add Resource
                </button>
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === "Settings" && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-semibold">Milestone Settings</h3>
                <p className="text-[11px] text-gray-400 mt-1">
                  Configure how this milestone behaves.
                </p>
              </div>

              <div className="space-y-4">
                {/* <div className="p-3 rounded-lg bg-[#191a24] border border-white/10">
                  <p className="text-xs font-medium">Task completion</p>
                  <p className="text-[11px] text-gray-400 mt-1">
                    {completedTasks} of {nodeData.tasks.length} tasks completed.
                  </p>
                </div>

                <div>
                  <label className={labelClasses}>Completion behavior</label>
                  <select className={inputClasses}>
                    <option>Manual completion</option>
                    <option>Auto complete when all tasks are done</option>
                  </select>
                </div>

                <div>
                  <label className={labelClasses}>Visibility</label>
                  <select className={inputClasses}>
                    <option>Visible</option>
                    <option>Hidden</option>
                  </select>
                </div> */}

                <button
                  type="button"
                  // onClick={handleDelete}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-red-500/30 text-red-400 text-xs hover:bg-red-500/10 transition"
                >
                  <Trash2 size={14} />
                  Delete Milestone
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      {/* <div className="shrink-0 px-3 py-3 border-t border-white/10 bg-[#101117] flex items-center gap-2">
        <button
          type="button"
          onClick={handleDelete}
          className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border border-[#414251] text-xs font-medium text-gray-200 hover:bg-red-500/10 hover:border-red-500/40 hover:text-red-400 transition-all"
        >
          <Trash2 size={15} />
          Delete
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-linear-to-r from-violet-600 to-purple-600 border border-violet-400/40 text-xs font-semibold text-white shadow-[0_0_12px_rgba(139,92,246,0.2)] hover:brightness-110 transition-all"
        >
          <Check size={16} />
          Save Changes
        </button>
      </div> */}
    </div>
  );
};

export default EditNode;
