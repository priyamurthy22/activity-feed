
import type { Activity } from "../types/activity";

export const sampleActivities: Activity[] = [
  {
    id: 1,
    title: "Team meeting scheduled",
    description: "A new project discussion meeting has been scheduled.",
    type: "Meeting",
    date: "2026-12-11",
    time: "10:30 AM",
    person: "Priya"
  },
  {
    id: 2,
    title: "Project documentation updated",
    description: "The project requirements document was updated.",
    type: "Update",
    date: "2026-12-11",
    time: "09:15 AM",
    person: "Arun"
  },
  {
    id: 3,
    title: "Design task completed",
    description: "The initial dashboard design has been completed.",
    type: "Task",
    date: "2026-12-10",
    time: "04:00 PM",
    person: "Meena"
  },
  {
    id: 4,
    title: "Client review meeting",
    description: "The team reviewed the latest project progress.",
    type: "Meeting",
    date: "2026-12-10",
    time: "11:00 AM",
    person: "Priya"
  },
  {
    id: 5,
    title: "New feature added",
    description: "A new activity filter feature was introduced.",
    type: "Update",
    date: "2026-12-09",
    time: "02:30 PM",
    person: "Arun"
  },
  {
    id: 6,
    title: "Testing completed",
    description: "Initial application testing was completed.",
    type: "Task",
    date: "2026-12-09",
    time: "12:00 PM",
    person: "Meena"
  }
];


export const alternateActivities: Activity[] = [
  {
    id: 101,
    title: "Marketing team meeting",
    description: "Discussed the upcoming marketing campaign.",
    type: "Meeting",
    date: "2026-12-08",
    time: "10:00 AM",
    person: "Rahul"
  },
  {
    id: 102,
    title: "Website design updated",
    description: "Updated the homepage layout and colours.",
    type: "Update",
    date: "2026-12-08",
    time: "11:30 AM",
    person: "Anu"
  },
  {
    id: 103,
    title: "Database testing completed",
    description: "Completed database functionality testing.",
    type: "Task",
    date: "2026-12-07",
    time: "03:00 PM",
    person: "Karthik"
  }
];
