import { useState } from "react";
import {
  Sparkles,
  ChevronDown,
  CalendarDays,
  Target,
  Clock3,
  UserRound,
  Check,
  WandSparkles,
  ListChecks,
  BookOpen,
  Code2,
  Rocket,
  Brain,
  Trophy,
  Lightbulb,
  Palette,
  BriefcaseBusiness,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Duration
export type DurationUnit = "days" | "weeks" | "months" | "years";

export interface ExpectedDuration {
  value: number;
  unit: DurationUnit;
}

// Icon selection
export type RoadmapIconName =
  | "target"
  | "book"
  | "code"
  | "rocket"
  | "brain"
  | "trophy"
  | "idea"
  | "palette"
  | "work";

export interface IconOption {
  icon: LucideIcon;
  name: RoadmapIconName;
}

// Roadmap form data
export interface ManualRoadmapFormData {
  name: string;
  description: string;
  icon: RoadmapIconName;
  category: string;
  expectedDuration?: ExpectedDuration;
  aiSuggestions: {
    dailyTime: DailyTimeEstimate | null;
    habits: SuggestedHabit[];
  };
}

// AI request
export type AIAssistanceType = "daily-time-estimate" | "daily-habits";

export interface AIAssistanceRequest {
  type: AIAssistanceType;
  name: string;
  description: string;
  icon: RoadmapIconName;
  category: string;
  expectedDuration: ExpectedDuration;
}

// Daily time estimation response
export interface DailyTimeEstimate {
  recommendation: string;
  dailyHours: number;
  weeklyHours: number;
  explanation: string;
}

// AI suggested habit
export interface SuggestedHabit {
  id?: string;
  title: string;
  description?: string;
  estimatedTime?: string;
}

// AI habits response
export interface AIHabitsResponse {
  habits: SuggestedHabit[];
}

// Component props
export interface ManualFormProps {
  onGenerate?: (data: ManualRoadmapFormData) => void;
  // onAskAI?: (
  //   payload: AIAssistanceRequest,
  // ) => Promise<DailyTimeEstimate | AIHabitsResponse | SuggestedHabit[] | null>;
}

const ICON_OPTIONS = [
  { icon: Target, name: "target" },
  { icon: BookOpen, name: "book" },
  { icon: Code2, name: "code" },
  { icon: Rocket, name: "rocket" },
  { icon: Brain, name: "brain" },
  { icon: Trophy, name: "trophy" },
  { icon: Lightbulb, name: "idea" },
  { icon: Palette, name: "palette" },
  { icon: BriefcaseBusiness, name: "work" },
];

const ManualForm = ({ onGenerate }: ManualFormProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedIcon, setSelectedIcon] = useState<RoadmapIconName>("target");
  const [showIcons, setShowIcons] = useState(false);

  const [category, setCategory] = useState("");
  const [duration, setDuration] = useState("90");
  // const [durationUnit, setDurationUnit] =
  // useState<DurationUnit>("days");
  const [durationUnit, setDurationUnit] = useState<string>("days");

  const [dailyTime, setDailyTime] = useState<DailyTimeEstimate | null>(null);
  const [habits, setHabits] = useState<SuggestedHabit[]>([]);

  const [loadingTime, setLoadingTime] = useState(false);
  const [loadingHabits, setLoadingHabits] = useState(false);
  const navigate = useNavigate();

  const selectedDuration = `${duration} ${durationUnit}`;

  const formData = {
    name,
    description,
    icon: selectedIcon,
    category,
    expectedDuration: {
      value: Number(duration),
      unit: durationUnit,
    },
  };

  const handleAskAI = async (type: any) => {
    if (!name.trim() || !duration || Number(duration) <= 0) return;

    try {
      if (type === "time") {
        setLoadingTime(true);

        // const response = await onAskAI?.({
        //   type: "daily-time-estimate",
        //   ...formData,
        // });

        // setDailyTime(response);
      } else {
        setLoadingHabits(true);

        // const response = await onAskAI?.({
        //   type: "daily-habits",
        //   ...formData,
        // });

        // setHabits(
        //   Array.isArray(response) ? response : response?.habits || []
        // );
        setHabits([]);
      }
    } catch (error) {
      console.error("AI request failed:", error);
    } finally {
      setLoadingTime(false);
      setLoadingHabits(false);
    }
  };

  const handleGenerate = () => {
    if (!name.trim()) return;

    // onGenerate?.({
    //   ...formData,
    //   aiSuggestions: {
    //     dailyTime,
    //     habits,
    //   },
    // });
  };

  const selectClasses =
    "w-full appearance-none bg-[#191923] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-gray-200 outline-none hover:border-violet-400/40 focus:border-violet-400 transition-all cursor-pointer";

  const SelectedIcon =
    ICON_OPTIONS.find((item) => item.name === selectedIcon)?.icon || Target;

  return (
    <div>
      {/* Roadmap Name */}
      <div className="mt-6">
        <label className="flex items-center gap-1 text-sm font-medium text-gray-200 mb-2">
          Roadmap name
          <span className="text-red-400">*</span>
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value.slice(0, 80))}
          maxLength={80}
          placeholder="e.g. Become a Backend Developer"
          className="w-full rounded-xl bg-[#191923] border border-white/15 focus:border-violet-400/70 outline-none text-sm text-white placeholder:text-gray-500 px-4 py-3 transition-all"
        />

        <div className="flex justify-end mt-1">
          <span className="text-[11px] text-gray-500">{name.length}/80</span>
        </div>
      </div>

      {/* Description */}
      <div className="mt-4">
        <label className="text-sm font-medium text-gray-200 mb-2 block">
          Description
          <span className="text-xs text-gray-500 ml-2">(optional)</span>
        </label>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value.slice(0, 500))}
          placeholder="What do you want to achieve through this roadmap?"
          rows={3}
          className="w-full resize-none rounded-xl bg-[#191923] border border-white/15 focus:border-violet-400/70 outline-none text-sm text-white placeholder:text-gray-500 p-3 transition-all"
        />

        <div className="flex justify-end mt-1">
          <span className="text-[11px] text-gray-500">
            {description.length}/500
          </span>
        </div>
      </div>

      {/* Icon and Category */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
        {/* Icon Selection */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-200 mb-2">
            <Target size={16} />
            Choose an icon
          </label>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowIcons(!showIcons)}
              className="w-full flex items-center justify-between bg-[#191923] border border-white/10 hover:border-violet-400/40 rounded-xl px-4 py-2.5 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400">
                  <SelectedIcon size={19} />
                </div>
                <span className="text-sm text-gray-200 capitalize">
                  {selectedIcon}
                </span>
              </div>

              <ChevronDown
                size={16}
                className={`text-gray-400 transition-transform ${
                  showIcons ? "rotate-180" : ""
                }`}
              />
            </button>

            {showIcons && (
              <div className="absolute z-30 top-full mt-2 left-0 w-full p-3 rounded-xl bg-[#20202d] border border-white/10 shadow-xl grid grid-cols-5 gap-2">
                {ICON_OPTIONS.map(({ icon: Icon, name: iconName }) => (
                  <button
                    type="button"
                    key={iconName}
                    onClick={() => {
                      // setSelectedIcon(iconName);
                      setShowIcons(false);
                    }}
                    className={`relative flex items-center justify-center p-3 rounded-lg transition-all ${
                      selectedIcon === iconName
                        ? "bg-violet-500/20 text-violet-400 border border-violet-400/40"
                        : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon size={20} />

                    {selectedIcon === iconName && (
                      <Check
                        size={11}
                        className="absolute top-1 right-1 text-violet-400"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-200 mb-2">
            <BriefcaseBusiness size={16} />
            Category
          </label>

          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value.slice(0, 50))}
            placeholder="e.g. Development"
            maxLength={50}
            className="w-full bg-[#191923] border border-white/10 hover:border-violet-400/40 focus:border-violet-400 rounded-xl px-4 py-3 text-sm text-gray-200 placeholder:text-gray-500 outline-none transition-all"
          />
        </div>
      </div>

      {/* Expected Duration */}
      <div className="mt-6">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-200 mb-2">
          <CalendarDays size={16} />
          Expected completion time
          <span className="text-xs text-gray-500">(optional)</span>
        </label>

        <div className="grid grid-cols-[1fr_1fr] gap-3">
          <div>
            <input
              type="number"
              min="0.1"
              step="any"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="Enter duration"
              className="w-full bg-[#191923] border border-white/10 focus:border-violet-400 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all"
            />
          </div>

          <div className="relative">
            <select
              value={durationUnit}
              onChange={(e) => setDurationUnit(e.target.value)}
              className={selectClasses}
            >
              <option value="days">Days</option>
              <option value="weeks">Weeks</option>
              <option value="months">Months</option>
              <option value="years">Years</option>
            </select>

            <ChevronDown
              size={16}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>
        </div>

        <p className="text-xs text-gray-500 mt-2">
          Set a realistic deadline for achieving your goal. You can use decimal
          values, such as 1.5 years.
        </p>
      </div>

      {/* AI Assistance */}
      <div className="mt-6 p-4 rounded-xl bg-violet-500/[0.06] border border-violet-400/20">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={17} className="text-violet-400" />
          <h3 className="text-sm font-semibold text-gray-100">
            Let AI help you plan
          </h3>
        </div>

        <p className="text-xs text-gray-400 mb-4">
          Get personalized recommendations based on your goal and available
          time.
        </p>

        {/* Daily Time Estimate */}
        <div className="p-3 rounded-xl bg-[#191923] border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Clock3 size={16} className="text-violet-400" />
            <span className="text-sm font-medium text-gray-200">
              Daily time commitment
            </span>
          </div>

          <p className="text-xs text-gray-500 mb-3">
            Find out how much time you should invest every day to achieve your
            goal within {duration || "your selected"} {duration && durationUnit}
            .
          </p>

          <button
            type="button"
            disabled={
              !name.trim() || !duration || Number(duration) <= 0 || loadingTime
              // || !onAskAI
            }
            onClick={() => handleAskAI("time")}
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-violet-500/10 border border-violet-400/20 text-violet-300 hover:bg-violet-500/20 text-xs font-medium disabled:opacity-40 transition-all"
          >
            {loadingTime ? (
              <>
                <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-violet-300/30 border-t-violet-300" />
                Calculating...
              </>
            ) : (
              <>
                <WandSparkles size={15} />
                Estimate daily time
              </>
            )}
          </button>

          {dailyTime && (
            <div className="mt-3 p-3 rounded-lg bg-violet-500/10 border border-violet-400/20">
              <p className="text-xs text-violet-300 font-medium mb-1">
                AI Recommendation
              </p>
              <p className="text-sm text-gray-200">
                {/* {typeof dailyTime === "string"
                  ? dailyTime
                  : dailyTime?.recommendation || dailyTime?.message} */}
                {typeof dailyTime === "string"
                  ? dailyTime
                  : dailyTime?.recommendation}
              </p>
            </div>
          )}
        </div>

        {/* Daily Habits */}
        <div className="p-3 rounded-xl bg-[#191923] border border-white/10 mt-3">
          <div className="flex items-center gap-2 mb-2">
            <ListChecks size={16} className="text-violet-400" />
            <span className="text-sm font-medium text-gray-200">
              Recommended daily habits
            </span>
          </div>

          <p className="text-xs text-gray-500 mb-3">
            Discover the daily tasks and habits you should follow consistently
            to reach your goal.
          </p>

          <button
            type="button"
            disabled={
              !name.trim() ||
              !duration ||
              Number(duration) <= 0 ||
              loadingHabits
              // || !onAskAI
            }
            onClick={() => handleAskAI("habits")}
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-violet-500/10 border border-violet-400/20 text-violet-300 hover:bg-violet-500/20 text-xs font-medium disabled:opacity-40 transition-all"
          >
            {loadingHabits ? (
              <>
                <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-violet-300/30 border-t-violet-300" />
                Generating habits...
              </>
            ) : (
              <>
                <Sparkles size={15} />
                Suggest daily habits
              </>
            )}
          </button>

          {habits.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className="text-xs text-violet-300 font-medium">
                Suggested habits
              </p>

              {habits.map((habit, index) => (
                <div
                  key={habit.id || index}
                  className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.03]"
                >
                  <Check
                    size={14}
                    className="text-violet-400 mt-0.5 shrink-0"
                  />
                  <span className="text-xs text-gray-300">
                    {typeof habit === "string" ? habit : habit.title}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Generate Button */}
      {/* <button
        type="button"
        // onClick={handleGenerate}
        onClick={() => navigate(`/roadmap/roadmap-04/edit`)}
        disabled={!name.trim()}
        className="w-full mt-6 flex items-center justify-center gap-2.5 py-3 rounded-xl text-sm font-semibold text-white bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 border border-violet-400/40 shadow-[0_0_18px_rgba(139,92,246,0.25)] hover:shadow-[0_0_25px_rgba(139,92,246,0.45)] hover:brightness-110 active:scale-[0.99] disabled:opacity-40 transition-all duration-200"
      >
        <Target size={18} />
        Create Roadmap
      </button> */}

      <button
        type="button"
        onClick={() => navigate(`/roadmap/roadmap-04/edit`)}
        // disabled={!name.trim()}
        className="w-full mt-6 flex items-center justify-center gap-2.5 py-3 rounded-xl text-sm font-semibold text-white bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 border border-violet-400/40 shadow-[0_0_18px_rgba(139,92,246,0.25)] hover:shadow-[0_0_25px_rgba(139,92,246,0.45)] hover:brightness-110 active:scale-[0.99] disabled:opacity-40 transition-all duration-200"
      >
        <Target size={18} />
        Create Roadmap
      </button>
    </div>
  );
};

export default ManualForm;
