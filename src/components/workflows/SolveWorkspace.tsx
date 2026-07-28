import { useState } from 'react';
import { Upload, Layers, FileCode, CheckCircle, BrainCircuit, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function SolveWorkspace() {
  const [sessionActive, setSessionActive] = useState(false);
  const [step, setStep] = useState(0);

  const startSession = () => {
    setSessionActive(true);
    setStep(1);
    
    // Simulate progression
    setTimeout(() => setStep(2), 1500);
    setTimeout(() => setStep(3), 3000);
    setTimeout(() => setStep(4), 4500);
  };

  return (
    <div className="max-w-6xl mx-auto flex gap-6 h-full">
      <div className="flex-1 flex flex-col">
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">New Engineering Session</h2>
            <span className="text-xs text-zinc-500 font-mono">UEX: HumanArchitect [L4]</span>
          </div>
          
          <textarea 
            placeholder="Describe the engineering problem... (e.g. 'Design a load balancing strategy for the database cluster that adheres to the DISSIPATE primitive')"
            className="w-full h-32 bg-[#0A0A0A] border border-zinc-800 rounded-lg p-4 text-sm text-zinc-300 resize-none focus:outline-none focus:border-zinc-600 mb-4"
          />
          
          <div className="flex items-center justify-between">
            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800/50 text-zinc-300 rounded-lg border border-zinc-700 hover:bg-zinc-800 text-sm transition-colors cursor-pointer">
              <Upload size={16} />
              <span>Attach Context (PDF, YAML, CAD)</span>
            </button>
            
            <button 
              onClick={startSession}
              disabled={sessionActive}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium text-sm transition-all ${
                sessionActive 
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20 cursor-pointer'
              }`}
            >
              <BrainCircuit size={16} />
              <span>Initialize Solver Kernel</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {sessionActive && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 border border-zinc-800 bg-[#111] rounded-xl overflow-hidden flex flex-col"
            >
              <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-zinc-300">
                  <Activity size={16} className="text-blue-400" />
                  <span>Grammar Execution Pipeline</span>
                </div>
                <div className="text-xs font-mono text-zinc-500">ID: sol:session:8f9a2b</div>
              </div>
              
              <div className="p-6 flex-1 overflow-auto space-y-6">
                <PipelineStep 
                  active={step >= 1} 
                  title="BOUND: Isolating System Context" 
                  details="Parsed user intent. Established boundary constraint parameters."
                  icon={Layers}
                />
                <PipelineStep 
                  active={step >= 2} 
                  title="CONSTRAIN: Resolving Core Primitives" 
                  details="Loaded SKB-FLOW-001 and SKB-DISSIPATE-001. Applied Constitutional Rules."
                  icon={FileCode}
                />
                <PipelineStep 
                  active={step >= 3} 
                  title="TRANSFORM: Constructing Dependency Graph" 
                  details="Matched patterns from Layer 6. Synthesized candidate architecture."
                  icon={BrainCircuit}
                />
                <PipelineStep 
                  active={step >= 4} 
                  title="DECIDE: Proposing Execution Path" 
                  details="Generated ADR draft and deployment matrix. Awaiting Human L4 validation."
                  icon={CheckCircle}
                  isLast
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="w-80 flex flex-col gap-6">
        <div className="border border-zinc-800 rounded-xl bg-zinc-900/30 p-5">
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4">Semantic Context</h3>
          {step >= 2 ? (
            <div className="space-y-3">
              <ContextCard type="SKB" id="SKB-DISSIPATE-001" name="Entropy Management" />
              <ContextCard type="SKB" id="SKB-FLOW-001" name="Load Propagation" />
              <ContextCard type="ADR" id="ADR-012" name="Circuit Breaker Pattern" />
            </div>
          ) : (
            <div className="text-sm text-zinc-600 italic">Waiting for problem definition...</div>
          )}
        </div>
        
        <div className="border border-zinc-800 rounded-xl bg-zinc-900/30 p-5 flex-1">
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4">Topology Minimap</h3>
          <div className="h-full border border-zinc-800 border-dashed rounded-lg flex items-center justify-center bg-[#0d0d0d]">
             {step >= 3 ? (
               <div className="text-center p-4">
                 <div className="flex justify-center mb-2">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 mx-1"></div>
                   <div className="w-2 h-2 rounded-full bg-blue-500 mx-1"></div>
                   <div className="w-2 h-2 rounded-full bg-purple-500 mx-1"></div>
                 </div>
                 <div className="text-xs font-mono text-zinc-500">DAG Synchronized</div>
               </div>
             ) : (
               <span className="text-xs text-zinc-600 font-mono">Graph Offline</span>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PipelineStep({ active, title, details, icon: Icon, isLast = false }: { active: boolean, title: string, details: string, icon: any, isLast?: boolean }) {
  return (
    <div className={`flex gap-4 ${active ? 'opacity-100' : 'opacity-30'} transition-opacity duration-500`}>
      <div className="flex flex-col items-center">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${active ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400' : 'border-zinc-700 bg-zinc-800 text-zinc-500'}`}>
          <Icon size={14} />
        </div>
        {!isLast && <div className={`w-px h-12 my-2 ${active ? 'bg-emerald-500/30' : 'bg-zinc-800'}`} />}
      </div>
      <div className="pt-1 pb-4">
        <h4 className="text-sm font-medium text-zinc-200 mb-1">{title}</h4>
        <p className="text-xs text-zinc-400">{details}</p>
      </div>
    </div>
  );
}

function ContextCard({ type, id, name }: { type: string, id: string, name: string }) {
  return (
    <div className="bg-zinc-800/40 border border-zinc-700/50 rounded p-2.5 flex items-start gap-3">
      <span className="text-[10px] font-bold bg-zinc-700 text-zinc-300 px-1.5 py-0.5 rounded mt-0.5">
        {type}
      </span>
      <div>
        <div className="text-xs font-mono text-zinc-400">{id}</div>
        <div className="text-sm text-zinc-200">{name}</div>
      </div>
    </div>
  );
}
