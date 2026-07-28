import { Search, Filter, Book, FileCode, GitBranch } from 'lucide-react';

export function ExploreWorkspace() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input 
            type="text" 
            placeholder="Search SKBs, ADRs, Patterns..." 
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-emerald-500/50 transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-300 hover:bg-zinc-800 transition-colors cursor-pointer">
          <Filter size={16} />
          <span>Filters</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
        <div className="border border-zinc-800 bg-zinc-900/30 rounded-xl p-5 flex flex-col">
          <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
            <GitBranch size={16} className="text-purple-400" />
            Engineering Scenarios
          </h3>
          <div className="flex-1 overflow-auto space-y-2">
            {['How do I prevent cognitive overload?', 'What is the syntax for NVML-IR?', 'How to validate constraint boundaries?'].map((q, i) => (
              <div key={i} className="p-3 bg-zinc-800/40 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-sm text-zinc-300 cursor-pointer transition-colors">
                {q}
              </div>
            ))}
          </div>
        </div>

        <div className="border border-zinc-800 bg-zinc-900/30 rounded-xl p-5 flex flex-col">
          <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
            <Book size={16} className="text-blue-400" />
            Core SKBs
          </h3>
          <div className="flex-1 overflow-auto space-y-2">
            {['SKB-FLOW-001', 'SKB-STATE-001', 'SKB-CONSTRAINT-001', 'SKB-DISSIPATE-001'].map((id, i) => (
              <div key={i} className="p-3 bg-zinc-800/40 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-sm text-zinc-300 cursor-pointer transition-colors font-mono">
                {id}
              </div>
            ))}
          </div>
        </div>

        <div className="border border-zinc-800 bg-zinc-900/30 rounded-xl p-5 flex flex-col">
          <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
            <FileCode size={16} className="text-emerald-400" />
            Applied Patterns
          </h3>
          <div className="flex-1 overflow-auto space-y-2">
            {['PATTERN_ADAPTER_SELECTION', 'CASE_NVML_RESOURCE', 'PATTERN_CODE_REVIEW'].map((id, i) => (
              <div key={i} className="p-3 bg-zinc-800/40 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-sm text-zinc-300 cursor-pointer transition-colors font-mono">
                {id}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
