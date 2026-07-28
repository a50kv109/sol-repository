import { Database, Search, Download } from 'lucide-react';
import { SKBS } from '../../data';

export function SKBView() {
  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-zinc-100 mb-4">Knowledge Blocks (SKB)</h1>
        <p className="text-zinc-400 text-sm max-w-2xl">
          Browse the /skb directory. These are structured contextual blocks used by agents to inject engineering patterns without hallucinating logic.
        </p>
      </div>

      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
        <input 
          type="text" 
          placeholder="Search SKBs by ID, primitive, or content..." 
          className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-lg pl-12 pr-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-blue-500/50"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKBS.map(skb => (
          <div key={skb.id} className="flex flex-col border border-zinc-800 bg-zinc-900/30 rounded-xl p-5 hover:border-zinc-700 transition-colors group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="text-zinc-400 hover:text-indigo-400 flex items-center gap-1 text-xs font-medium">
                <Download size={14} /> Extract Block
              </button>
            </div>
            
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded">
                {skb.id}
              </span>
              <span className="text-xs text-zinc-500 font-mono">L{skb.layer}</span>
            </div>
            <h3 className="text-base font-medium text-zinc-200 mb-2 group-hover:text-blue-400 transition-colors pr-16">{skb.title}</h3>
            <p className="text-sm text-zinc-400 line-clamp-3 mb-4 flex-1">{skb.description}</p>
            <div className="pt-4 border-t border-zinc-800/50 flex flex-col gap-2 mt-auto">
              <span className="text-xs text-zinc-500">Maps to Primitive: <span className="text-zinc-300 font-mono">{skb.primitive}</span></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
