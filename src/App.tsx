import ActivityFeed from "./components/ActivityFeed";
import { sampleActivities } from "./data/activities";
import "./App.css";

function App() {
  return (
    <main className="app">
      <ActivityFeed events={sampleActivities} />
    </main>
  );
}

export default App;