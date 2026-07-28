import { Package, Download } from 'lucide-react';

export function PackageWorkspace() {
  return (
    <div className="flex gap-6 h-full">
      <div className="flex-1 border border-zinc-800 bg-[#111] rounded-xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-zinc-800 bg-zinc-900/50">
          <h3 className="text-sm font-medium text-zinc-200">Release Compiler</h3>
        </div>
        <div className="p-6 flex-1 flex flex-col justify-center items-center text-zinc-500">
          <Package size={48} className="mb-4 opacity-50" />
          <h2 className="text-lg font-medium text-zinc-300 mb-2">Build Release Candidate</h2>
          <p className="text-sm mb-6 text-center max-w-md">
            Compile the repository into standard distributions: AI Studio Bundles, Agent Prompts, and Documentation sets.
          </p>
          <button className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm transition-colors cursor-pointer">
            Start Layer 9 Compilation
          </button>
        </div>
      </div>
      
      <div className="w-80 flex flex-col gap-4">
        <BundleCard title="Runtime Bundle" desc="sol_runtime_v1.json" ready />
        <BundleCard title="Agent Suite" desc="system_prompts.json" ready />
        <BundleCard title="Documentation" desc="markdown_export.zip" />
      </div>
    </div>
  );
}

function BundleCard({ title, desc, ready = false }: any) {
  return (
    <div className="border border-zinc-800 bg-zinc-900/30 rounded-xl p-4 flex items-center justify-between">
      <div>
        <div className="text-sm font-medium text-zinc-200">{title}</div>
        <div className="text-xs text-zinc-500 font-mono">{desc}</div>
      </div>
      {ready ? (
        <button className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors cursor-pointer">
          <Download size={16} />
        </button>
      ) : (
        <span className="text-xs text-zinc-600 font-medium px-2 py-1 bg-zinc-800/50 rounded">Pending</span>
      )}
    </div>
  );
}
