import { useState } from 'react';

function App() {
  const [projectType, setProjectType] = useState('React landing Page');
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState('');
  const [problem, setProblem] = useState('');

  const generatedPrompt = `Act as an expert Front-end Developer I have a client project for a "${projectType}". The client budget is "${budget}" and the deadline is "${deadline}". The main challenge or feature requested is: "${problem}". Please breakdown the system Architecture suggest the best tech stack (preferring React & Tailwind) and give me a step by step development plan to complete this successfully.`;

  const handleCopy = () => {
    if (!budget || !deadline || !problem) {
      alert('fill all the fields! 🚨');
      return;
    }
    navigator.clipboard.writeText(generatedPrompt);
    alert('Prompt copied to clipboard! now you can paste it anywhere!');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col md:flex-row items-center justify-center p-6 gap-8 font-sans">
      
      {/* LEFT SIDE: LEFT DASHBOARD FORM */}
      <div className="w-full max-w-md p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col gap-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">DevPrompt AI 🛠️</h1>
          <p className="text-xs opacity-60 mt-1">Enter the Requirements of Client, and get AI prompt live.</p>
        </div>

        {/* Project Type Dropdown */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono uppercase tracking-wider text-indigo-400">Project Type</label>
          <select 
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-indigo-500 text-slate-200 transition-all cursor-pointer"
          >
            <option value="React Landing Page">React Landing Page</option>
            <option value="Tailwind Bug Fixing">Tailwind Bug Fixing</option>
            <option value="Full-Stack Dashboard">Full-Stack Dashboard</option>
            <option value="C++ OOP Assignment">C++ OOP Assignment</option>
          </select>
        </div>

        {/* Budget Input */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono uppercase tracking-wider text-indigo-400">Budget ($)</label>
          <input 
            type="number" 
            placeholder="e.g. 150"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-indigo-500 text-slate-200 transition-all"
          />
        </div>

        {/* Deadline Input */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono uppercase tracking-wider text-indigo-400">Deadline</label>
          <input 
            type="text" 
            placeholder="e.g. 3 days, 1 week"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-indigo-500 text-slate-200 transition-all"
          />
        </div>

        {/* Problem/Details Textarea */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono uppercase tracking-wider text-indigo-400">Main Problem / Details</label>
          <textarea 
            rows="3"
            placeholder="What exactly the client wants..."
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            className="px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm focus:outline-none focus:border-indigo-500 text-slate-200 transition-all resize-none"
          />
          
         
          <div className="flex justify-between items-center px-1 text-xs font-mono mt-1">
            <span className="opacity-60">Total Characters:</span>
            <span className={problem.length > 100 ? "text-red-500 font-bold animate-pulse" : "text-emerald-400"}>
              {problem.length} / 100
            </span>
          </div>
        </div>
      </div> {/* Left side dynamic end */}

      {/* RIGHT SIDE: LIVE PREMIUM PREVIEW CARD */}
      <div className="w-full max-w-lg p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950/40 border border-indigo-500/20 shadow-2xl shadow-indigo-500/5 flex flex-col justify-between h-[450px]">
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 px-2.5 py-1 bg-indigo-500/10 rounded-full border border-indigo-500/20">
              Live AI Prompt Mirror
            </span>
            <span className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
            </span>
          </div>
          
          {/* Main Dynamic Text Area */}
          <div className="text-slate-300 text-sm leading-relaxed overflow-y-auto h-[280px] pr-2 font-mono bg-slate-950/60 p-4 rounded-xl border border-slate-800/60">
            {generatedPrompt}
          </div>
        </div>

        {/* Copy Button */}
        <button 
          onClick={handleCopy}
          className="w-full mt-4 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 active:scale-[0.98] transition-all rounded-xl text-sm font-medium tracking-wide shadow-lg shadow-indigo-600/20"
        >
          Copy Prompt for AI 📋
        </button>
      </div>

    </div>
  );
}

export default App;