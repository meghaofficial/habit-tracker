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
} from "lucide-react";
import { useState } from "react";
import { inputClasses, labelClasses } from "../../roadmap.utils";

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

const Details = () => {
  const [showIconPicker, setShowIconPicker] = useState(false);
  return <></>;
  // return (
  //   <div className="space-y-4">
  //             {/* Title */}
  //             <div>
  //               <label className={labelClasses}>
  //                 Title <span className="text-red-400">*</span>
  //               </label>

  //               <input
  //                 type="text"
  //                 value={nodeData.title}
  //                 onChange={(e) => updateField("title", e.target.value)}
  //                 className={inputClasses}
  //                 placeholder="Enter milestone title"
  //               />
  //             </div>

  //             {/* Description */}
  //             <div>
  //               <label className={labelClasses}>Description</label>

  //               <textarea
  //                 rows={3}
  //                 value={nodeData.description}
  //                 onChange={(e) => updateField("description", e.target.value)}
  //                 className={`${inputClasses} resize-y`}
  //                 placeholder="Describe this milestone..."
  //               />
  //             </div>

  //             {/* Icon and Accent Color */}
  //             <div className="grid grid-cols-2 gap-4">
  //               {/* ICON PICKER */}
  //               <div>
  //                 <label className={labelClasses}>Icon</label>

  //                 <div className="relative">
  //                   <button
  //                     type="button"
  //                     onClick={() => setShowIconPicker(!showIconPicker)}
  //                     className={`${inputClasses} flex items-center justify-between`}
  //                   >
  //                     <div className="flex items-center gap-2">
  //                       {(() => {
  //                         const SelectedIcon =
  //                           iconOptions.find(
  //                             (item) => item.name === nodeData.icon,
  //                           )?.icon || Layers;

  //                         return (
  //                           <SelectedIcon
  //                             size={19}
  //                             style={{ color: selectedColor }}
  //                           />
  //                         );
  //                       })()}

  //                       <span className="text-xs capitalize">
  //                         {nodeData.icon}
  //                       </span>
  //                     </div>

  //                     <ChevronDown
  //                       size={14}
  //                       className={`text-gray-400 transition-transform ${
  //                         showIconPicker ? "rotate-180" : ""
  //                       }`}
  //                     />
  //                   </button>

  //                   {showIconPicker && (
  //                     <div className="absolute z-50 top-full mt-2 left-0 w-60 p-3 rounded-xl bg-[#191a24] border border-white/10 shadow-2xl">
  //                       <p className="text-[11px] text-gray-400 mb-3">
  //                         Select an icon
  //                       </p>

  //                       <div className="grid grid-cols-5 gap-2">
  //                         {iconOptions.map((item) => {
  //                           const Icon = item.icon;
  //                           const selected = nodeData.icon === item.name;

  //                           return (
  //                             <button
  //                               key={item.name}
  //                               type="button"
  //                               title={item.name}
  //                               onClick={() => {
  //                                 updateField("icon", item.name);
  //                                 setShowIconPicker(false);
  //                               }}
  //                               className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
  //                                 selected
  //                                   ? "bg-violet-500/20 border border-violet-400"
  //                                   : "bg-white/4 border border-transparent hover:bg-white/10"
  //                               }`}
  //                             >
  //                               <Icon
  //                                 size={19}
  //                                 style={{ color: selectedColor }}
  //                               />
  //                             </button>
  //                           );
  //                         })}
  //                       </div>
  //                     </div>
  //                   )}
  //                 </div>
  //               </div>

  //               {/* ACCENT COLOR */}
  //               <div>
  //                 <label className={labelClasses}>Accent Color</label>

  //                 <div className="relative">
  //                   <select
  //                     value={nodeData.accentColor}
  //                     onChange={(e) =>
  //                       updateField("accentColor", e.target.value)
  //                     }
  //                     className={`${inputClasses} appearance-none pl-9 pr-8`}
  //                   >
  //                     {accentColors.map((color) => (
  //                       <option key={color.name} value={color.name}>
  //                         {color.name}
  //                       </option>
  //                     ))}
  //                   </select>

  //                   <span
  //                     className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-sm border border-white/20 pointer-events-none"
  //                     style={{ backgroundColor: selectedColor }}
  //                   />

  //                   <ChevronDown
  //                     size={14}
  //                     className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
  //                   />
  //                 </div>
  //               </div>
  //             </div>

  //             {/* Advanced */}
  //             {/* <div className="pt-3 border-t border-white/10">
  //               <button
  //                 type="button"
  //                 onClick={() => setShowAdvanced(!showAdvanced)}
  //                 className="flex items-center gap-2 text-xs text-gray-300 hover:text-white transition"
  //               >
  //                 <ChevronRight
  //                   size={15}
  //                   className={`transition-transform ${
  //                     showAdvanced ? "rotate-90" : ""
  //                   }`}
  //                 />
  //                 Advanced
  //               </button>

  //               {showAdvanced && (
  //                 <div className="mt-4 space-y-4">
  //                   <div>
  //                     <label className={labelClasses}>Node ID</label>
  //                     <input
  //                       value={activeNodeID}
  //                       readOnly
  //                       className={`${inputClasses} opacity-60`}
  //                     />
  //                   </div>

  //                   <div>
  //                     <label className={labelClasses}>Milestone type</label>
  //                     <select className={inputClasses}>
  //                       <option>Milestone</option>
  //                       <option>Phase</option>
  //                       <option>Project</option>
  //                     </select>
  //                   </div>

  //                   <label className="flex items-center gap-2 text-xs text-gray-300">
  //                     <input type="checkbox" className="accent-violet-500" />
  //                     Pin this milestone
  //                   </label>
  //                 </div>
  //               )}
  //             </div> */}
  //           </div>
  // )
};

export default Details;
