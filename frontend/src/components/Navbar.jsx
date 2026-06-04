export default function Navbar({ activePage, setActivePage }) {
  return (
    <nav className="border-b border-green-500/30 bg-gray-950/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-green-400 text-xl">⚡</span>
          <span className="text-green-400 font-bold text-lg tracking-widest uppercase">
            Smart Task Manager
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActivePage("tasks")}
            className={`px-4 py-1.5 rounded text-sm tracking-wider uppercase transition-all ${
              activePage === "tasks"
                ? "bg-green-500 text-gray-950 font-bold"
                : "border border-green-500/40 text-green-400 hover:border-green-400"
            }`}
          >
            Tasks
          </button>
          <button
            onClick={() => setActivePage("feedback")}
            className={`px-4 py-1.5 rounded text-sm tracking-wider uppercase transition-all ${
              activePage === "feedback"
                ? "bg-green-500 text-gray-950 font-bold"
                : "border border-green-500/40 text-green-400 hover:border-green-400"
            }`}
          >
            Feedback
          </button>
        </div>
      </div>
    </nav>
  );
}