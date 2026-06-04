import { useState } from "react";
import TaskDashboard from "./components/TaskDashboard";
import FeedbackForm from "./components/FeedbackForm";
import Navbar from "./components/Navbar";

function App() {
  const [activePage, setActivePage] = useState("tasks");

  return (
    <div className="min-h-screen bg-gray-950 text-white font-mono">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="max-w-5xl mx-auto px-4 py-8">
        {activePage === "tasks" && <TaskDashboard />}
        {activePage === "feedback" && <FeedbackForm />}
      </main>
    </div>
  );
}

export default App;