
export type ActivityType = "Meeting" | "Update" | "Task";

export interface Activity {
  id: number;
  title: string;
  description: string;
  type: ActivityType;
  date: string;
  time: string;
  person: string;
}
