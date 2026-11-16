import { useEffect, useState } from "react";
import { axiosPrivate } from "../../../api/axios";
import PastMonthsData from "./PastMonthsData";
import PerformanceSummary from "./PerformanceSummary";
import type { DashboardI } from "../../../types";
import DailyHabitMatrix from "./DailyHabitMatrix";
import TargetHistory from "./TargetHistory";
import MonthlyNoteHistory from "./MonthlyNoteHistory";
import { HistoryIcon } from "lucide-react";

const HistoryMainComponent = ({ monthDashID }: { monthDashID: string }) => {
  const [monthsData, setMonthsData] = useState<DashboardI[]>([]);
  const [selectedMonthId, setSelectedMonthId] = useState<string>(monthDashID);
  const [selectedMonth, setSelectedMonth] = useState<DashboardI>({
    _id: "",
    userID: "",
    month: 0,
    year: 0,
    totalCount: 0,
    totalTasks: 0,
    totalDays: 0,
    firstDay: 0,
    progress: "0",
  });

  const [loading, setLoading] = useState(false);

  const getPastMonthsData = async () => {
    setLoading(true);
    try {
      const res = await axiosPrivate.get(`/api/past-months-data`);
      if (res?.data?.success) {
        setMonthsData(res?.data?.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPastMonthsData();
  }, []);

  useEffect(() => {
    const foundMonth = monthsData.find((d) => d._id === selectedMonthId);
    if (foundMonth) {
      setSelectedMonth(foundMonth);
    }
  }, [selectedMonthId, monthsData]);

  return (
    <>
      {/* header */}
      <div className="flex items-center gap-3">
        <HistoryIcon className="text-indigo-400" />
        <p className="font-bold text-[25px] playfair-display tracking-wide">History</p>
      </div>
      {loading ? (
        <div className="flex flex-col lg:flex-row items-start mt-4 mb-6 gap-4 w-full text-white">
          <div className="w-full lg:w-[28%] flex flex-col gap-4">
            <div className="h-70 animate-pulse bg-white/5 rounded-2xl"></div>
            <div className="h-120 animate-pulse bg-white/5 rounded-2xl"></div>
          </div>
          <div className="w-full lg:w-[72%] flex flex-col gap-4">
            <div className="h-70 animate-pulse bg-white/5 rounded-2xl"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="h-65 animate-pulse bg-white/5 rounded-2xl"></div>
              <div className="h-65 animate-pulse bg-white/5 rounded-2xl"></div>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-col lg:flex-row items-start my-4 gap-4 w-full text-white">
            {/* Left Sidebar: Month & Selector */}
            <div className="w-full lg:w-[28%] flex flex-col gap-4">
              <PastMonthsData
                selectedMonthId={selectedMonthId}
                setSelectedMonthId={setSelectedMonthId}
                data={monthsData}
              />
            </div>

            {/* Right Content Area: Month Details */}
            {monthsData?.length > 0 ? (
              <div className="w-full lg:w-[72%] flex flex-col gap-4">

                {monthsData?.length > 0 ? (
                  <PerformanceSummary
                    selectedMonth={selectedMonth}
                    monthDashID={selectedMonthId}
                  />
                ) : (
                  <div className="h-120 animate-pulse bg-white/5 rounded-2xl"></div>
                )}
              </div>
            ) : (
              <div className="w-full lg:w-[72%] flex flex-col gap-4">
                <div className="h-25 animate-pulse bg-white/5 rounded-2xl"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="h-65 animate-pulse bg-white/5 rounded-2xl"></div>
                  <div className="h-65 animate-pulse bg-white/5 rounded-2xl"></div>
                </div>
                <div className="h-70 animate-pulse bg-white/5 rounded-2xl"></div>
              </div>
            )}
          </div>

          <DailyHabitMatrix
            monthDashID={selectedMonthId}
            daysInMonth={selectedMonth.totalDays}
            selectedMonth={selectedMonth.month}
            selectedYear={selectedMonth.year}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
            <TargetHistory monthDashID={selectedMonthId} />
            <MonthlyNoteHistory monthDashID={selectedMonthId} />
          </div>
        </div>
      )}
    </>
  );
};

export default HistoryMainComponent;
