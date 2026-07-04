'use client';

import { useState, useEffect } from 'react';
import { initialTasks, Task, projects } from '@/lib/data';
import { CheckSquare, Square, Clipboard, Clock, CheckCircle2, ChevronRight, User } from 'lucide-react';

export default function EmployeeDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<string | null>(null);

  // Site log state
  const [selectedProject, setSelectedProject] = useState(projects[0].id);
  const [slumpTest, setSlumpTest] = useState('110 mm');
  const [steelCheck, setSteelCheck] = useState('Approved');
  const [notes, setNotes] = useState('');
  const [logSuccess, setLogSuccess] = useState(false);

  useEffect(() => {
    // Load local tasks or set initials
    const savedTasks = localStorage.getItem('deyan_tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      setTasks(initialTasks);
      localStorage.setItem('deyan_tasks', JSON.stringify(initialTasks));
    }

    // Load attendance state
    const savedCheckIn = localStorage.getItem('deyan_checkin');
    if (savedCheckIn) {
      setIsCheckedIn(true);
      setCheckInTime(savedCheckIn);
    }
  }, []);

  const handleCheckIn = () => {
    if (!isCheckedIn) {
      const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      setIsCheckedIn(true);
      setCheckInTime(time);
      localStorage.setItem('deyan_checkin', time);
    } else {
      setIsCheckedIn(false);
      setCheckInTime(null);
      localStorage.removeItem('deyan_checkin');
    }
  };

  const handleToggleTask = (id: string) => {
    const updated = tasks.map((t) => {
      if (t.id === id) {
        let nextStatus: Task['status'] = 'todo';
        if (t.status === 'todo') nextStatus = 'inprogress';
        else if (t.status === 'inprogress') nextStatus = 'completed';
        return { ...t, status: nextStatus };
      }
      return t;
    });
    setTasks(updated);
    localStorage.setItem('deyan_tasks', JSON.stringify(updated));
  };

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes) return;

    const newReport = {
      id: `LOG-${Math.floor(Math.random() * 900) + 100}`,
      project: projects.find((p) => p.id === selectedProject)?.title || 'General',
      slumpTest,
      steelCheck,
      notes,
      date: new Date().toISOString().split('T')[0],
      logger: 'Debdatta Chakraborty (Senior Engineer)'
    };

    const existingLogs = localStorage.getItem('deyan_site_logs');
    const logsList = existingLogs ? JSON.parse(existingLogs) : [];
    logsList.push(newReport);
    localStorage.setItem('deyan_site_logs', JSON.stringify(logsList));

    setLogSuccess(true);
    setNotes('');
    setTimeout(() => setLogSuccess(false), 5000);
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-12">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 relative z-10 border-b border-white/5 pb-6">
        <div className="space-y-1">
          <span className="text-[10px] tracking-[0.25em] text-accent-cyan uppercase font-semibold">Employee Portal</span>
          <h1 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight">Technical Operations</h1>
          <p className="text-xs text-white/50 font-light flex items-center gap-1">
            <User className="w-3.5 h-3.5 text-accent-cyan" />
            Active User: Debdatta Chakraborty | Role: Senior Structural Engineer
          </p>
        </div>

        {/* Check In Button */}
        <button
          onClick={handleCheckIn}
          className={`px-5 py-2.5 rounded-lg border text-xs uppercase tracking-widest font-bold transition-all duration-300 ${
            isCheckedIn
              ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
              : 'bg-accent-cyan/10 border-accent-cyan text-accent-cyan hover:bg-accent-cyan hover:text-primary'
          }`}
        >
          {isCheckedIn ? `Checked In (${checkInTime})` : 'Check In Site Attendance'}
        </button>
      </div>

      {/* Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start relative z-10">
        
        {/* Left: Tasks Board (3/5 columns) */}
        <div className="lg:col-span-3 glass p-8 rounded-2xl border border-white/5 space-y-6">
          <h3 className="text-base font-bold uppercase tracking-tight flex items-center gap-2">
            <Clipboard className="w-5 h-5 text-accent-cyan" />
            Assigned Drawings & Calculations Tasks
          </h3>

          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => handleToggleTask(task.id)}
                className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex items-start gap-3.5 select-none ${
                  task.status === 'completed'
                    ? 'bg-white/[0.01] border-white/5 opacity-55'
                    : 'bg-primary/45 border-white/10 hover:border-accent-cyan/35'
                }`}
              >
                <div className="shrink-0 mt-0.5">
                  {task.status === 'completed' ? (
                    <CheckCircle2 className="w-5 h-5 text-accent-cyan" />
                  ) : task.status === 'inprogress' ? (
                    <Clock className="w-5 h-5 text-accent-blue animate-pulse" />
                  ) : (
                    <Square className="w-5 h-5 text-white/30" />
                  )}
                </div>

                <div className="space-y-1 grow">
                  <div className="flex items-center justify-between text-xs gap-4">
                    <span className="font-mono text-white/40">{task.id}</span>
                    <span className="text-[10px] text-white/40">Deadline: {task.deadline}</span>
                  </div>
                  <h4 className={`text-xs font-semibold ${task.status === 'completed' ? 'line-through text-white/40' : 'text-white'}`}>
                    {task.title}
                  </h4>
                  <p className="text-[10px] text-accent-cyan/70 font-light">{task.project}</p>
                </div>

                <ChevronRight className="w-4 h-4 text-white/20 self-center shrink-0" />
              </div>
            ))}
          </div>

          <div className="text-[10px] text-white/40 font-mono text-center pt-2">
            *CLICK TASKS TO TOGGLE STATE: TO-DO → IN PROGRESS → COMPLETED
          </div>
        </div>

        {/* Right: Submit Daily Site Inspection Log (2/5 columns) */}
        <div className="lg:col-span-2 glass-premium p-8 rounded-2xl border border-white/10 space-y-6">
          <div className="space-y-2 border-b border-white/5 pb-3">
            <h3 className="text-sm uppercase tracking-widest text-white font-bold">Daily Site Inspector Log</h3>
            <p className="text-[11px] text-white/40 font-light leading-relaxed">
              Submit concrete slump test results or reinforcement approvals directly to the Admin CRM logbook.
            </p>
          </div>

          <form onSubmit={handleLogSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider text-white/60 block">Project Location</label>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.title}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-white/60 block">Slump Test Result</label>
                <input
                  type="text"
                  value={slumpTest}
                  onChange={(e) => setSlumpTest(e.target.value)}
                  className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-white/60 block">Steel spacing</label>
                <select
                  value={steelCheck}
                  onChange={(e) => setSteelCheck(e.target.value)}
                  className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white"
                >
                  <option value="Approved">Approved</option>
                  <option value="Requires Rectification">Requires Fix</option>
                  <option value="Pending Re-Test">Pending test</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider text-white/60 block">Civil Notes / Observations</label>
              <textarea
                rows={3}
                required
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Pile group 4 concrete pour completed. Spacing check matches drawing S-01 collar detailing."
                className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-accent-cyan resize-none"
              />
            </div>

            {logSuccess && (
              <div className="p-3 bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-xs rounded text-center">
                Inspection log registered successfully! Added to Admin control logs.
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-accent-cyan text-primary hover:bg-white transition-colors rounded text-xs uppercase tracking-widest font-bold shadow-[0_0_10px_rgba(0,200,255,0.2)]"
            >
              Submit Inspection Log
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
