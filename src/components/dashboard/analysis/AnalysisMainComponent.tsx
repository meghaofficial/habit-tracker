import type { TaskI, TopLevelAnalysisI } from "../../../types";
import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../../../api/dashboard.api";
import TopLevelMatrics from "./TopLevelMatrics";
import WeeklyActivity from "./WeeklyActivity";
import MonthlyActivity from "./MonthlyActivity";
import Targets from "./Targets";
import HabitInsights from "./insights/HabitInsights";
import { axiosPrivate } from "../../../api/axios";
import { useEffect, useState } from "react";
import axios from "axios";
import { notify } from "../../../helper";
import { monMap } from "../../../staticData";
import { LuChartNoAxesCombined } from "react-icons/lu";

const AnalysisMainComponent = ({ monthDashID }: { monthDashID: string }) => {
  const [loading, setLoading] = useState(false);
  const [topLevelData, setTopLevelData] = useState<TopLevelAnalysisI>({
    consistencyRate: "0",
    perfectDays: 0,
    totalDaysInMonth: 0,
    avgPerDay: 0,
    timeElapsed: 0,
    streak: 0,
    perfectStreak: 0,
    mostConsistentHabits: [],
    leastConsistentHabits: [],
  });

  const getTopLevelData = async () => {
    setLoading(true);
    try {
      const res = await axiosPrivate.get(
        `/api/analysis?monthDashID=${monthDashID}`,
      );
      setTopLevelData(res?.data?.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          setTopLevelData({
            consistencyRate: "0",
            perfectDays: 0,
            totalDaysInMonth: 0,
            avgPerDay: 0,
            timeElapsed: 0,
            streak: 0,
            perfectStreak: 0,
            mostConsistentHabits: [],
            leastConsistentHabits: [],
          });
          notify.error(error.response?.data?.data);
        }
      } else {
        console.error(error);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTopLevelData();
  }, []);

  const taskListData = useQuery({
    queryKey: ["tasks", monthDashID],
    queryFn: () => getTasks(monthDashID),
    enabled: !!monthDashID,
  });
  const taskList: TaskI[] = taskListData?.data?.tasks;

  return (
    <div className="flex flex-col gap-4 w-full text-white">
      {/* header */}
      <div className="flex items-end justify-between">
        <div className="flex items-center gap-3">
          <LuChartNoAxesCombined className="text-indigo-400" size={25} />
          <p className="font-bold text-[25px] playfair-display tracking-wide">Activity Analysis</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
          <span className="text-[10px] sm:text-xs text-indigo-300 font-medium whitespace-nowrap">
            {new Date().getDate()}{" "}
            {monMap[new Date().getMonth() + 1]}{" "}
            {new Date().getFullYear()}
          </span>
        </div>
      </div>

      <TopLevelMatrics topLevelData={topLevelData} loading={loading} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <WeeklyActivity
          numHabits={taskList?.length}
          monthDashID={monthDashID}
        />
        <HabitInsights topLevelData={topLevelData} monthDashID={monthDashID} />
      </div>

      <MonthlyActivity
        topLevelData={topLevelData}
        numHabits={taskList?.length}
        monthDashID={monthDashID}
      />

      <Targets monthDashID={monthDashID} />
    </div>
  );
};

export default AnalysisMainComponent;
