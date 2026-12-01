import { useEffect, useState } from "react";
import MidSection from "./MidSection";
import EditNodeForm from "./EditNodeForm";
import { states } from "../roadmap.utils";
import EditRoadmapForm from "./EditRoadmapForm";
import { useParams } from "react-router-dom";
import { axiosPrivate } from "../../../../api/axios";
import type { GetRoadmapResponseI, RoadmapResponseI } from "../roadmap.types";

const EditRoadmap = ({ isSidebarOpen }: { isSidebarOpen: boolean }) => {
  const { id } = useParams();
  const [activeNodeID, setActiveNodeID] = useState("");
  const [formStates, setFormStates] = useState<string>(states[0]);
  const [roadmapData, setRoadmapData] = useState<RoadmapResponseI | null>(null);

  const getRoadmapDetails = async () => {
    if (!id) return;
    try {
      const response = await axiosPrivate.get<GetRoadmapResponseI>(
        `/api/roadmap/${id}`,
      );
      if (response.data.success) {
        setRoadmapData(response?.data?.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  console.log("r", roadmapData);

  useEffect(() => {
    getRoadmapDetails();
  }, []);

  return (
    <div className="flex">
      <div className="w-[65%]">
        <MidSection
          setActiveNodeID={setActiveNodeID}
          activeNodeID={activeNodeID}
          isSidebarOpen={isSidebarOpen}
          setFormStates={setFormStates}
          roadmapData={roadmapData}
        />
      </div>
      <div className="w-[35%]">
        {formStates === states[0] && <EditNodeForm />}
        {formStates === states[1] && (
          <EditNodeForm activeNodeID={activeNodeID} />
        )}
        {formStates === states[2] && <EditRoadmapForm />}
      </div>
    </div>
  );
};

export default EditRoadmap;
