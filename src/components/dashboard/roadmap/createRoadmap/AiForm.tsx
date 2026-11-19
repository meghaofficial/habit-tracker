import {
  Calendar,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  ChevronDown,
  Sparkles,
  Target,
  UserRound,
} from "lucide-react";
import { useState } from "react";

type CreationMode = "manual" | "ai";

type RoadmapFormData = {
  mode: CreationMode;
  goal: string;
  experience: string;
  duration: string;
  learningStyle: string;
  additionalInstructions: string;
};

const AiForm = () => {
  const [goal, setGoal] = useState(
    "Become a backend developer with Node.js, MongoDB and system design.",
  );
  const [experience, setExperience] = useState("Beginner");
  const [duration, setDuration] = useState("6 Months");
  const [showMore, setShowMore] = useState(false);
  const [learningStyle, setLearningStyle] = useState("Balanced");
  const [additionalInstructions, setAdditionalInstructions] = useState("");

  const handleGenerate = () => {
    if (!goal.trim()) return;

    // onGenerate?.({
    //   mode,
    //   goal,
    //   experience,
    //   duration,
    //   learningStyle,
    //   additionalInstructions,
    // });
  };

  const selectClasses =
    "w-full appearance-none bg-[#191923] border border-white/10 rounded-xl px-4 py-2.5 pl-10 pr-10 text-sm text-gray-200 outline-none hover:border-violet-400/40 focus:border-violet-400 transition-all cursor-pointer";

  return (
    <div>
      {/* Goal Input */}
      <div className="mt-6">
        <label className="flex items-center gap-1 text-sm font-medium text-gray-200 mb-2">
          Describe your goal
          <span className="text-red-400">*</span>
        </label>

        <div className="relative">
          <Sparkles
            size={18}
            className="absolute top-4 left-3.5 text-purple-400"
          />

          <textarea
            value={goal}
            onChange={(e) => setGoal(e.target.value.slice(0, 300))}
            maxLength={300}
            placeholder="e.g. Become a full-stack developer..."
            rows={3}
            className="w-full resize-none rounded-xl bg-[#191923] border border-white/15 focus:border-violet-400/70 outline-none text-sm text-white placeholder:text-gray-500 pl-11 pr-4 pt-3 pb-8 transition-all"
          />

          <span className="absolute bottom-3 right-4 text-[11px] text-gray-400">
            {goal.length} / 300
          </span>
        </div>
      </div>

      {/* Experience and Duration */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
        {/* Experience */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-200 mb-2">
            <ChartNoAxesColumnIncreasing size={16} />
            Experience level
          </label>

          <div className="relative">
            <UserRound
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />

            <select
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className={selectClasses}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <ChevronDown
              size={16}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-200 mb-2">
            <CalendarDays size={16} />
            Duration
            <span className="text-xs text-gray-500">(optional)</span>
          </label>

          <div className="relative">
            <Calendar
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />

            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className={selectClasses}
            >
              <option value="">No preference</option>
              <option value="1 Month">1 Month</option>
              <option value="3 Months">3 Months</option>
              <option value="6 Months">6 Months</option>
              <option value="9 Months">9 Months</option>
              <option value="12 Months">12 Months</option>
            </select>

            <ChevronDown
              size={16}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* More Options */}
      <div className="mt-5">
        <button
          type="button"
          onClick={() => setShowMore(!showMore)}
          className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
        >
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              showMore ? "rotate-180" : ""
            }`}
          />
          More options
        </button>

        {showMore && (
          <div className="mt-4 p-4 rounded-xl bg-white/3 border border-white/10 space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-300 mb-2">
                <Target size={15} />
                Learning style
              </label>

              <select
                value={learningStyle}
                onChange={(e) => setLearningStyle(e.target.value)}
                className={selectClasses.replace("pl-10", "pl-4")}
              >
                <option value="Balanced">Balanced</option>
                <option value="Theory focused">Theory focused</option>
                <option value="Project based">Project based</option>
                <option value="Practice focused">Practice focused</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-300 mb-2 block">
                Additional instructions
              </label>

              <textarea
                value={additionalInstructions}
                onChange={(e) => setAdditionalInstructions(e.target.value)}
                placeholder="Any specific technologies, topics or preferences..."
                rows={3}
                className="w-full resize-none rounded-xl bg-[#191923] border border-white/10 focus:border-violet-400/60 outline-none text-sm text-white placeholder:text-gray-500 p-3"
              />
            </div>
          </div>
        )}
      </div>

      {/* Generate Button */}
      <button
        type="button"
        onClick={handleGenerate}
        disabled={!goal.trim()}
        className="w-full mt-6 flex items-center justify-center gap-2.5 py-3 rounded-xl text-sm font-semibold text-white bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 border border-violet-400/40 shadow-[0_0_18px_rgba(139,92,246,0.25)] hover:shadow-[0_0_25px_rgba(139,92,246,0.45)] hover:brightness-110 active:scale-[0.99] disabled:opacity-40 transition-all duration-200"
      >
        <Sparkles size={19} />
        Generate Roadmap
      </button>
    </div>
  );
};

export default AiForm;
