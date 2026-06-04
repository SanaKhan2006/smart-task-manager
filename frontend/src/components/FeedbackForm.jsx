import { useState } from "react";

// STEP: Replace this URL after deploying your Google Apps Script Web App
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyg2mVkN12C90JdsTUBUPz8hZ5TxDrKdqhefT-Ui01ICRLXWcNHdJYuUgMQd0ECeAw8/exec";

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "", rating: "5" });
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // Google Apps Script requires no-cors
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, timestamp: new Date().toISOString() }),
      });
      setStatus("success");
      setForm({ name: "", email: "", message: "", rating: "5" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-green-400 tracking-widest uppercase">
          [ Feedback Form ]
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Submissions are saved to Google Sheets and trigger an automated email response.
        </p>
      </div>

      <div className="border border-green-500/30 rounded-lg p-6 bg-gray-900/60 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Name *</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-green-500 text-sm"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Email *</label>
            <input
              type="email"
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-green-500 text-sm"
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((r) => (
              <button
                key={r}
                onClick={() => setForm({ ...form, rating: String(r) })}
                className={`w-9 h-9 rounded border text-sm transition-all ${
                  Number(form.rating) >= r
                    ? "border-yellow-400 bg-yellow-400/20 text-yellow-400"
                    : "border-gray-700 text-gray-600 hover:border-gray-500"
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Message *</label>
          <textarea
            className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-green-500 text-sm resize-none"
            placeholder="Your feedback..."
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={status === "loading"}
          className="w-full py-2.5 bg-green-500 hover:bg-green-400 disabled:opacity-40 text-gray-950 font-bold rounded tracking-widest uppercase text-sm transition-all"
        >
          {status === "loading" ? "Submitting..." : "Submit Feedback"}
        </button>

        {status === "success" && (
          <div className="text-center py-3 rounded border border-green-500/40 bg-green-500/10 text-green-400 text-sm">
            ✓ Feedback submitted! Check your Google Sheet & email.
          </div>
        )}
        {status === "error" && (
          <div className="text-center py-3 rounded border border-red-500/40 bg-red-500/10 text-red-400 text-sm">
            ✗ Please fill all required fields or check your Apps Script URL.
          </div>
        )}
      </div>

      {/* Instructions box */}
      <div className="border border-yellow-500/20 rounded-lg p-4 bg-yellow-500/5 space-y-1">
        <p className="text-yellow-400 text-xs uppercase tracking-widest font-bold">Setup Required</p>
        <p className="text-gray-400 text-xs">1. Create a Google Sheet with columns: Timestamp, Name, Email, Rating, Message</p>
        <p className="text-gray-400 text-xs">2. Go to Extensions → Apps Script → paste the script from <code className="text-yellow-300">google-apps-script/Code.gs</code></p>
        <p className="text-gray-400 text-xs">3. Deploy as Web App → Copy URL → replace APPS_SCRIPT_URL in this file</p>
      </div>
    </div>
  );
}