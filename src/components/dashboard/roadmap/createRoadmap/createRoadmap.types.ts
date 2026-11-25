export type RoadmapIconType = "url" | "upload" | "icon";

export type IconAsset = {
  id: string;
  name: string;
  // type: "library" | "image";
  type: RoadmapIconType;
  icon?: string;
  src?: string;
  file?: File;
};

export type PreviousIcon = IconAsset;

export type DurationUnit = "days" | "weeks" | "months" | "years";

export type Tab = "explore" | "upload" | "url";

export type RoadmapBuildType = "manual" | "ai";

export interface RoadmapIcon {
  value: string | File;
  icon_type: RoadmapIconType;
}

export interface ExpectedCompletionTime {
  value: number;
  unit: DurationUnit;
}

export interface RoadmapI {
  _id?: string;
  // build: RoadmapBuildType;
  name: string;
  description: string;
  icon: RoadmapIcon;
  category: string;
  expected_completion_time: ExpectedCompletionTime;
  createdAt?: Date;
  updatedAt?: Date;
}
