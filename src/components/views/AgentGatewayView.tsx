import { Bot, Terminal, Copy, Check, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export function AgentGatewayView() {
  const [copied, setCopied] = useState<number | null>(null);

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const prompts = [
    {
      id: 1,
      title: 'Retrieve Canonical Primitive',
      description: 'Ask the agent to retrieve and explain a primitive using strict SOL definitions.',
      prompt: 'Retrieve the canonical definition for [SOURCE]. Explain its rules and provide a basic structural implementation pattern.'
    },
    {
      id: 2,
      title: 'Extract Reusable Block',
      description: 'Ask the agent to construct a concrete module based on a SOL primitive.',
      prompt: 'Using the [CONSTRAINT] primitive guidelines in the SOL Repository, generate a TypeScript boundary validator for a UserProfile payload. Ensure it follows the "fail-closed" invariant.'
    },
    {
      id: 3,
      title: 'Analyze Architecture Dependency',
      description: 'Ask the agent to trace the graph connections of a knowledge block.',
      prompt: 'Trace the dependency graph for [SKB-SOURCE-001]. What ADRs influence it, and which implementation examples use it?'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
            <Bot size={24} className="text-indigo-400" />
          </div>
          <h1 className="text-3xl font-semibold text-zinc-100">Agent Gateway</h1>
        </div>
        <p className="text-zinc-400 text-lg">
          The SOL Repository is designed for AI agent traversal. Use these structured query patterns to extract reusable engineering blocks and knowledge directly into your workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {prompts.map((p) => (
          <div key={p.id} className="border border-zinc-800 bg-zinc-900/30 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center">
              <div>
                <h3 className="font-medium text-zinc-200">{p.title}</h3>
                <p className="text-sm text-zinc-500">{p.description}</p>
              </div>
              <button
                onClick={() => copyToClipboard(p.prompt, p.id)}
                className="p-2 hover:bg-zinc-800 rounded text-zinc-400 hover:text-zinc-200 transition-colors"
                title="Copy prompt"
              >
                {copied === p.id ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
              </button>
            </div>
            <div className="p-4 bg-[#0a0a0a]">
              <div className="flex gap-3 text-sm font-mono text-zinc-300">
                <ChevronRight size={16} className="text-indigo-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed whitespace-pre-wrap">{p.prompt}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 border border-indigo-500/20 bg-indigo-500/5 rounded-xl">
        <h3 className="text-lg font-medium text-indigo-300 mb-2 flex items-center gap-2">
          <Terminal size={18} />
          Agent Protocol Principles
        </h3>
        <ul className="space-y-2 text-sm text-indigo-200/70 list-disc list-inside mt-4">
          <li><strong>Agent-First Readability:</strong> Primitives are documented with explicit boundaries to prevent AI hallucination.</li>
          <li><strong>Direct Extraction:</strong> Never ask an agent to "read the documentation". Ask it to "extract the construction block".</li>
          <li><strong>Constraint-Driven Generation:</strong> Passing a SOL Primitive to an agent forces it to generate structurally sound code bounded by the primitive's rules.</li>
        </ul>
      </div>
    </div>
  );
}
