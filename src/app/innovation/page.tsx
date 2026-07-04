'use client';

import { useState } from 'react';
import { Cpu, Calculator, ShieldAlert, Award, Send } from 'lucide-react';
import { awards } from '@/lib/data';

export default function InnovationPage() {
  // Calculator States
  const [span, setSpan] = useState(6); // meters
  const [load, setLoad] = useState(15); // kN/m
  const [width, setWidth] = useState(250); // mm
  const [depth, setDepth] = useState(450); // mm
  const [beamResult, setBeamResult] = useState<any>(null);

  // Estimator States
  const [area, setArea] = useState(2500); // sq.ft.
  const [sector, setSector] = useState<'residential' | 'commercial' | 'industrial'>('residential');
  const [costResult, setCostResult] = useState<any>(null);

  // AI Chatbot States
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    { role: 'assistant', content: 'Welcome to the Deyan Structural Assistant. Ask me about our award-winning designs, seismic detailing, or load calculations.' }
  ]);
  const [inputVal, setInputVal] = useState('');

  // 1. Calculate Beam Moments & Deflections
  const handleBeamCalculation = () => {
    // Math:
    // Bending Moment M = w * L^2 / 8
    const M = (load * Math.pow(span, 2)) / 8;
    
    // Moment of Inertia I = b * d^3 / 12 (convert to m^4 for calculations)
    const b_m = width / 1000;
    const d_m = depth / 1000;
    const I = (b_m * Math.pow(d_m, 3)) / 12;
    
    // Young's Modulus for Concrete E = 25 * 10^6 kN/m^2 (M25 Concrete)
    const E = 25000000; 
    
    // Deflection delta = 5 * w * L^4 / (384 * E * I)
    const delta = (5 * load * Math.pow(span, 4)) / (384 * E * I);
    const delta_mm = delta * 1000;
    
    // Limits: Span/250
    const limit = (span * 1000) / 250;
    const isSafe = delta_mm < limit;

    setBeamResult({
      moment: M.toFixed(2),
      inertia: (I * Math.pow(10, 6)).toFixed(2), // cm^4 representation
      deflection: delta_mm.toFixed(2),
      limit: limit.toFixed(2),
      status: isSafe ? 'SAFE' : 'REINFORCE',
      rec: isSafe 
        ? 'Structural sizing is optimal under standard bending boundaries. Recommend 3 Nos 16mm Dia bottom reinforcement bars.'
        : 'Deflection exceeds standard boundaries (Span/250). Recommend increasing beam depth to at least 550mm or utilizing high-strength Fe550D steel collars.'
    });
  };

  // 2. Cost Estimator
  const handleCostEstimation = () => {
    let ratePerSqFt = 1800; // Residential base
    if (sector === 'commercial') ratePerSqFt = 2400;
    if (sector === 'industrial') ratePerSqFt = 3200;

    const totalCost = area * ratePerSqFt;
    // Material breakdowns (standard indices)
    const steel = totalCost * 0.22;
    const cement = totalCost * 0.16;
    const aggregates = totalCost * 0.12;
    const finishing = totalCost * 0.25;
    const labour = totalCost * 0.20;
    const engineeringFee = totalCost * 0.05;

    setCostResult({
      total: totalCost.toLocaleString('en-IN'),
      steel: steel.toLocaleString('en-IN'),
      cement: cement.toLocaleString('en-IN'),
      aggregates: aggregates.toLocaleString('en-IN'),
      finishing: finishing.toLocaleString('en-IN'),
      labour: labour.toLocaleString('en-IN'),
      fee: engineeringFee.toLocaleString('en-IN'),
      rate: ratePerSqFt
    });
  };

  // 3. Chatbot Handler
  const handleSendMessage = () => {
    if (!inputVal) return;
    const userMsg = inputVal;
    setInputVal('');
    
    const newMsgs = [...messages, { role: 'user' as const, content: userMsg }];
    setMessages(newMsgs);

    // AI logic response mock
    setTimeout(() => {
      let reply = "I can assist you with structural designs. For detailed inquiries, please schedule a consultation with Debarshi Sahoo.";
      const query = userMsg.toLowerCase();

      if (query.includes('archery') || query.includes('insdag')) {
        reply = "Our INSDAG Archery Academy design secured 3rd position in India (2022-2023). It features space-truss tubular frames spanning 65 meters column-free, coupled with lightweight double-skin insulated roof profiles.";
      } else if (query.includes('seismic') || query.includes('earthquake') || query.includes('zone')) {
        reply = "For structures located in high-seismic zones (such as Zone III in Jamshedpur or Zone V in northeastern India), we implement ductile detailing as per IS 13920. This includes closely spaced shear link cages and core shear walls surrounding elevator shafts.";
      } else if (query.includes('bridge') || query.includes('truss')) {
        reply = "Our IIT Bombay Techfest modular bridge truss design (2020) demonstrated high structural efficiency by optimizing diagonal cable ties to absorb tension forces, minimizing steel dead-load weight by 25%.";
      } else if (query.includes('calculate') || query.includes('beam')) {
        reply = "You can utilize our integrated Structural Beam Calculator in the panel next to this chat to solve bending moments and deflection profiles instantly!";
      }

      setMessages([...newMsgs, { role: 'assistant' as const, content: reply }]);
    }, 800);
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-24">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="space-y-6 pt-8 relative z-10">
        <span className="text-[10px] tracking-[0.3em] text-accent-cyan uppercase font-semibold">Innovation Lab</span>
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight">R&D & Parametric Tools</h1>
        <p className="max-w-xl text-sm text-white/60 font-light leading-relaxed">
          Access our integrated structural computing engines and explore awards secured at national design events.
        </p>
      </div>

      {/* Interactive AI Calculations Panels */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-10 relative z-10 items-start">
        
        {/* 1. Beam Bending Calculator */}
        <div className="glass p-8 rounded-2xl border border-white/5 space-y-6">
          <div className="flex items-center gap-2.5 text-accent-cyan border-b border-white/5 pb-3">
            <Calculator className="w-5 h-5" />
            <h3 className="text-sm uppercase tracking-widest text-white font-bold">Structural Beam Calculator</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] text-white/50 uppercase tracking-wider block">Span Length (L) - Meters</label>
              <input
                type="number"
                value={span}
                onChange={(e) => setSpan(parseFloat(e.target.value) || 0)}
                className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] text-white/50 uppercase tracking-wider block">UDL Load (w) - kN/m</label>
              <input
                type="number"
                value={load}
                onChange={(e) => setLoad(parseFloat(e.target.value) || 0)}
                className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] text-white/50 uppercase tracking-wider block">Beam Width (b) - mm</label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
                className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] text-white/50 uppercase tracking-wider block">Beam Depth (d) - mm</label>
              <input
                type="number"
                value={depth}
                onChange={(e) => setDepth(parseFloat(e.target.value) || 0)}
                className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          <button
            onClick={handleBeamCalculation}
            className="w-full py-3 bg-accent-cyan text-primary hover:bg-white transition-all rounded text-xs uppercase tracking-widest font-bold shadow-[0_0_10px_rgba(0,200,255,0.2)]"
          >
            Compute Moments & Deflections
          </button>

          {beamResult && (
            <div className="bg-primary/50 border border-white/10 rounded-xl p-5 space-y-4 font-mono text-[11px] leading-relaxed">
              <div className="grid grid-cols-2 gap-4 border-b border-white/5 pb-3">
                <div>
                  <span className="text-white/40 block text-[9px] uppercase tracking-wider">Max Bending Moment</span>
                  <span className="text-white font-bold text-xs">{beamResult.moment} kN·m</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[9px] uppercase tracking-wider">Moment of Inertia</span>
                  <span className="text-white font-bold text-xs">{beamResult.inertia} cm⁴</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[9px] uppercase tracking-wider">Actual Deflection</span>
                  <span className="text-white font-bold text-xs">{beamResult.deflection} mm</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[9px] uppercase tracking-wider">Deflection Limit (L/250)</span>
                  <span className="text-white font-bold text-xs">{beamResult.limit} mm</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-white/40 text-[9px] uppercase tracking-wider">Structural Status</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  beamResult.status === 'SAFE' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' : 'bg-rose-500/10 text-rose-400 border border-rose-500/25'
                }`}>
                  {beamResult.status}
                </span>
              </div>
              <p className="text-white/70 font-sans text-xs leading-normal">{beamResult.rec}</p>
            </div>
          )}
        </div>

        {/* 2. Structural Area Cost Estimator */}
        <div className="glass p-8 rounded-2xl border border-white/5 space-y-6">
          <div className="flex items-center gap-2.5 text-accent-cyan border-b border-white/5 pb-3">
            <Calculator className="w-5 h-5" />
            <h3 className="text-sm uppercase tracking-widest text-white font-bold">Structural Cost Estimator</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] text-white/50 uppercase tracking-wider block">Built-Up Area (sq.ft.)</label>
              <input
                type="number"
                value={area}
                onChange={(e) => setArea(parseFloat(e.target.value) || 0)}
                className="w-full bg-primary border border-white/10 rounded px-3 py-2 text-xs text-white"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[10px] text-white/50 uppercase tracking-wider block">Project Sector</label>
              <div className="flex gap-2">
                {(['residential', 'commercial', 'industrial'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSector(type)}
                    className={`px-3 py-2 rounded text-[10px] uppercase tracking-wider border grow transition-colors duration-300 ${
                      sector === type
                        ? 'bg-accent-cyan/10 border-accent-cyan text-accent-cyan'
                        : 'bg-primary border-white/10 text-white/50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleCostEstimation}
            className="w-full py-3 bg-accent-cyan text-primary hover:bg-white transition-all rounded text-xs uppercase tracking-widest font-bold shadow-[0_0_10px_rgba(0,200,255,0.2)]"
          >
            Generate Cost Breakdown
          </button>

          {costResult && (
            <div className="bg-primary/50 border border-white/10 rounded-xl p-5 space-y-3 font-mono text-[11px]">
              <div className="flex justify-between border-b border-white/5 pb-2 text-xs">
                <span className="text-white/40 uppercase tracking-wider">Estimated Project Cost</span>
                <span className="text-accent-cyan font-bold">₹{costResult.total}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-white/70">
                <div>Steel Reinforcement:</div>
                <div className="text-right text-white">₹{costResult.steel}</div>
                <div>Cement Concrete:</div>
                <div className="text-right text-white">₹{costResult.cement}</div>
                <div>Coarse Aggregates:</div>
                <div className="text-right text-white">₹{costResult.aggregates}</div>
                <div>Finishing & MEP:</div>
                <div className="text-right text-white">₹{costResult.finishing}</div>
                <div>Civil Labour force:</div>
                <div className="text-right text-white">₹{costResult.labour}</div>
                <div className="text-accent-blue">Engineering & Vetting:</div>
                <div className="text-right text-accent-blue">₹{costResult.fee}</div>
              </div>
              <div className="text-[10px] text-white/30 pt-2 text-center">
                *ESTIMATION FORMULA BASE RATE: ₹{costResult.rate}/SQ.FT
              </div>
            </div>
          )}
        </div>
      </section>

      {/* AI Assistant Chatbot */}
      <section className="glass max-w-3xl mx-auto rounded-2xl border border-white/5 overflow-hidden relative z-10 flex flex-col h-[400px]">
        <div className="bg-white/[0.02] border-b border-white/5 px-6 py-4 flex items-center gap-2.5 text-accent-cyan">
          <Cpu className="w-5 h-5" />
          <span className="text-xs uppercase tracking-widest text-white font-bold">Deyan AI Structural Assistant</span>
        </div>

        {/* Chat History */}
        <div className="flex-grow p-6 overflow-y-auto space-y-4 select-text">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-md rounded-xl p-3.5 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-accent-cyan/15 border border-accent-cyan/20 text-white'
                  : 'bg-white/5 border border-white/10 text-white/80'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="p-4 border-t border-white/5 flex gap-2">
          <input
            type="text"
            placeholder="Ask about archery academy structures, pile caps, or seismic zones..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-grow bg-primary border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-accent-cyan"
          />
          <button
            onClick={handleSendMessage}
            className="w-10 h-10 bg-accent-cyan text-primary hover:bg-white rounded-lg flex items-center justify-center transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Awards Section */}
      <section className="space-y-12 relative z-10">
        <div className="text-center space-y-4">
          <span className="text-[10px] tracking-[0.3em] text-accent-cyan uppercase font-semibold">Distinctions</span>
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight">National Awards & Vettings</h2>
          <div className="w-16 h-1 bg-accent-cyan mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {awards.map((award) => (
            <div key={award.id} className="glass p-6 rounded-2xl border border-white/5 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 flex items-center justify-center text-accent-cyan border border-accent-cyan/20 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-mono text-accent-cyan uppercase font-bold">{award.rank}</span>
                  <span className="text-xs text-white/40 font-mono">{award.year}</span>
                </div>
                <h3 className="text-base font-bold text-white leading-snug">{award.title}</h3>
                <span className="text-xs text-white/40 block -mt-1">{award.organization}</span>
                <p className="text-xs text-white/50 leading-relaxed font-light">{award.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
