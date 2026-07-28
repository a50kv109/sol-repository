import { Save, ShieldAlert, Code } from 'lucide-react';

export function BuildWorkspace() {
  return (
    <div className="flex gap-6 h-full">
      <div className="flex-1 flex flex-col border border-zinc-800 bg-[#111] rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-900/50">
          <div className="flex gap-2">
            <select className="bg-zinc-800 border border-zinc-700 text-sm text-zinc-300 rounded px-3 py-1.5 focus:outline-none">
              <option>New SKB (KnowledgeObject)</option>
              <option>New ADR (DecisionObject)</option>
              <option>New Pattern (AppliedObject)</option>
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-1.5 bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 rounded-lg text-sm transition-colors cursor-pointer">
            <Save size={16} />
            Commit Candidate
          </button>
        </div>
        
        <div className="flex-1 flex">
          <div className="flex-1 p-4 font-mono text-sm text-zinc-300 bg-[#0A0A0A]">
            <div className="text-zinc-500 mb-2"># YAML Frontmatter Validation Contract</div>
            <textarea 
              className="w-full h-[90%] bg-transparent resize-none focus:outline-none text-zinc-300"
              defaultValue={`eomm_metadata_topology:\n  facet_1_unique_identity:\n    uri: "sol:eo:skb:meta:new-001"\n\n  facet_2_canonical_metadata:\n    title: "Draft Specification"\n    layer: 3`}
            />
          </div>
        </div>
      </div>
      
      <div className="w-80 border border-zinc-800 bg-zinc-900/30 rounded-xl p-5 flex flex-col">
        <h3 className="text-sm font-medium text-zinc-200 mb-4 flex items-center gap-2">
          <ShieldAlert size={16} className="text-amber-400" />
          Constitutional Validation
        </h3>
        
        <div className="space-y-4">
          <ValidationItem title="EOMM Schema Compliance" status="pass" />
          <ValidationItem title="10-Facet Topology" status="warn" details="Missing Facet 8 (Navigation)" />
          <ValidationItem title="Authority Check" status="pass" />
          <ValidationItem title="DAG Cycle Detection" status="pass" />
        </div>
        
        <div className="mt-auto pt-4 border-t border-zinc-800">
          <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
            <Code size={14} />
            <span>Target: /skb/meta/</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ValidationItem({ title, status, details }: { title: string, status: 'pass' | 'warn' | 'fail', details?: string }) {
  const colors = {
    pass: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    warn: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    fail: 'text-red-400 bg-red-400/10 border-red-400/20'
  };
  
  return (
    <div className={`p-3 rounded-lg border ${colors[status]}`}>
      <div className="text-sm font-medium mb-1">{title}</div>
      {details && <div className="text-xs opacity-80">{details}</div>}
    </div>
  );
}
