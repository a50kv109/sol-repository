import { Bot, MessageSquare, Terminal } from 'lucide-react';

export function AgentWorkspace() {
  return (
    <div className="h-full flex flex-col border border-zinc-800 bg-[#111] rounded-xl overflow-hidden">
      <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-200">
          <Bot size={16} className="text-blue-400" />
          Agent Gateway (UEX: AIAgentExecutor)
        </div>
        <div className="text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
          Connection Active
        </div>
      </div>
      
      <div className="flex-1 p-6 overflow-auto space-y-4">
        <Message role="agent" content="Connected to GrammarExecutionService. Ready to dispatch O7 operations." />
        <Message role="user" content="Analyze the dependency graph for SKB-FLOW-001." />
        <Message role="agent" content="Executing BOUND constraint... Fetched SKB-FLOW-001. Found 2 parent edges (SOL_PRIMITIVES_CANON) and 1 child edge (DRIS_PIPELINE)." />
      </div>
      
      <div className="p-4 border-t border-zinc-800 bg-[#0A0A0A]">
        <div className="relative">
          <Terminal size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Issue structural command..." 
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-blue-500/50 transition-colors"
          />
        </div>
      </div>
    </div>
  );
}

function Message({ role, content }: { role: 'user' | 'agent', content: string }) {
  const isAgent = role === 'agent';
  return (
    <div className={`flex gap-4 ${isAgent ? '' : 'flex-row-reverse'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isAgent ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-zinc-800 text-zinc-400'}`}>
        {isAgent ? <Bot size={14} /> : <MessageSquare size={14} />}
      </div>
      <div className={`p-3 rounded-lg text-sm max-w-[80%] ${isAgent ? 'bg-zinc-900/50 border border-zinc-800 text-zinc-300' : 'bg-zinc-800 text-zinc-200'}`}>
        {content}
      </div>
    </div>
  );
}
