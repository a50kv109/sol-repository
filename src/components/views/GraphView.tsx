import { Network, Search, Terminal } from 'lucide-react';

export function GraphView() {
  return (
    <div className="h-full flex flex-col items-center justify-center border border-zinc-800 border-dashed rounded-xl bg-zinc-900/10">
      <Network size={48} className="text-zinc-600 mb-4 opacity-50" />
      <h2 className="text-xl font-medium text-zinc-300 mb-2">Knowledge Graph Retrieval</h2>
      <p className="text-zinc-500 text-center max-w-md mb-6 text-sm">
        Visualizer for /graph/SKB_DEPENDENCY_GRAPH.json and PRIMITIVE_INTERACTION_MATRIX.yaml. 
        Agent clients should extract node topologies to understand dependencies before code generation.
      </p>
      
      <div className="w-full max-w-2xl bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 mb-8">
        <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono mb-2">
          <Terminal size={14} />
          Agent Traversal Command
        </div>
        <div className="text-zinc-300 font-mono text-sm pl-6">
          GET /api/v1/graph?node=SOURCE&depth=2
        </div>
      </div>

      <div className="flex gap-4">
        <button className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded text-sm hover:bg-zinc-700 transition-colors flex items-center gap-2">
          <Search size={16} />
          Query Primitives Topology
        </button>
        <button className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded text-sm hover:bg-zinc-700 transition-colors flex items-center gap-2">
          <Search size={16} />
          Query Implementation Map
        </button>
      </div>
    </div>
  );
}
