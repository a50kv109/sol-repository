import { useState } from 'react';
import { PRIMITIVES } from '../../data';
import { Search, Hash, Link as LinkIcon, FileText, Database, Blocks, Code } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function PrimitivesView() {
  const [selectedId, setSelectedId] = useState(PRIMITIVES[0].id);
  const selected = PRIMITIVES.find(p => p.id === selectedId)!;

  return (
    <div className="flex h-full gap-6 max-w-[1400px] mx-auto">
      {/* List */}
      <div className="w-64 flex flex-col border border-zinc-800 bg-[#111] rounded-xl overflow-hidden shrink-0">
        <div className="p-4 border-b border-zinc-800 bg-zinc-900/50">
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search building blocks..." 
              className="w-full bg-zinc-900 border border-zinc-800 rounded flex-1 pl-8 pr-3 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-zinc-600"
            />
          </div>
        </div>
        <div className="flex-1 overflow-auto p-2 space-y-1">
          {PRIMITIVES.map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                selectedId === p.id ? 'bg-blue-500/10 text-blue-400 font-medium' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Detail */}
      <div className="flex-1 flex flex-col min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex-1 overflow-auto space-y-8 pb-8 pr-4"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-zinc-500 bg-zinc-800/50 px-2 py-1 rounded">/canon/SOL_PRIMITIVES_CANON.md</span>
                <span className="text-xs font-mono text-blue-400 border border-blue-400/20 bg-blue-400/5 px-2 py-1 rounded-full flex items-center gap-1">
                  <Blocks size={12} />
                  Reusable Construction Block
                </span>
              </div>
              <h1 className="text-4xl font-semibold text-zinc-100 tracking-tight mb-2">{selected.name}</h1>
              <p className="text-lg text-zinc-300 leading-relaxed max-w-4xl">
                {selected.description}
              </p>
              <div className="mt-4 p-4 bg-zinc-900/50 border-l-2 border-blue-500 rounded-r text-zinc-400 text-sm">
                <span className="font-semibold text-zinc-300 block mb-1">Purpose:</span>
                {selected.purpose}
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="border border-zinc-800 bg-zinc-900/30 rounded-xl p-6">
                  <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
                    <Hash size={16} className="text-zinc-500" />
                    Constitutional Invariants
                  </h3>
                  <ul className="space-y-3">
                    {selected.rules.map((rule, i) => (
                      <li key={i} className="flex gap-3 text-sm text-zinc-400">
                        <span className="text-blue-400 font-mono select-none">{(i+1).toString().padStart(2, '0')}</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="border border-zinc-800 bg-zinc-900/30 rounded-xl p-6">
                  <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
                    <Blocks size={16} className="text-indigo-400" />
                    Reusable Patterns (Agent Targets)
                  </h3>
                  <div className="space-y-3">
                    {selected.reusablePatterns.map((pattern, i) => (
                      <div key={i} className="p-3 bg-indigo-500/5 border border-indigo-500/20 rounded text-sm text-zinc-300">
                        {pattern}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="border border-zinc-800 bg-zinc-900/30 rounded-xl p-6">
                  <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
                    <Database size={16} className="text-emerald-400" />
                    Related Knowledge Blocks (SKB)
                  </h3>
                  <div className="space-y-2">
                    {selected.relatedSkbs.map((skb, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-zinc-800/40 rounded border border-zinc-800 text-sm font-mono text-zinc-300 hover:bg-zinc-800 hover:border-zinc-700 cursor-pointer transition-colors">
                        <span>{skb}</span>
                        <LinkIcon size={14} className="text-zinc-500" />
                      </div>
                    ))}
                    {selected.relatedSkbs.length === 0 && (
                      <div className="text-sm text-zinc-500 italic">No direct SKB references.</div>
                    )}
                  </div>
                </div>

                <div className="border border-zinc-800 bg-zinc-900/30 rounded-xl p-6">
                  <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
                    <Code size={16} className="text-amber-400" />
                    Implementation References
                  </h3>
                  <div className="space-y-2">
                    {selected.implementationRefs.map((ref, i) => (
                      <div key={i} className="p-3 bg-zinc-800/40 rounded border border-zinc-800 text-xs font-mono text-zinc-400">
                        {ref}
                      </div>
                    ))}
                    {selected.implementationRefs.length === 0 && (
                      <div className="text-sm text-zinc-500 italic">No direct implementation references.</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
