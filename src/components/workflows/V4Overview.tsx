import { ArrowRight, Cpu, Link } from 'lucide-react';

export function V4Overview() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-12">
        <h1 className="text-3xl font-light text-zinc-100 mb-4 tracking-tight">
          Engineering Platform <span className="font-semibold text-zinc-400">Version 4</span>
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
          Version 4 marks the evolution of SOL from a "Repository Viewer" to a fully-fledged "Engineering Operating System".
          In earlier versions, the primary organizing principle was the physical layer structure (Layers 0-9). While crucial for 
          system architecture, this exposed implementation details to the end user. Version 4 abstracts the repository topology 
          behind a workflow-centric Workbench interface.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4 text-emerald-400">
            <Cpu size={20} />
            <h3 className="font-medium">For Human Engineers</h3>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Engineers no longer browse folders. They start <strong>Engineering Sessions</strong>, describe problems, drop contextual assets, and 
            let the platform automatically query SKBs, construct dependency graphs, and propose execution paths. The UI behaves like an IDE 
            for knowledge, offering dedicated spaces to Build, Validate, and Package engineering objects.
          </p>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4 text-blue-400">
            <Link size={20} />
            <h3 className="font-medium">For AI Agents</h3>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            AI Agents do not parse raw markdown files. The <strong>Agent Gateway</strong> provides a dedicated environment where models interact 
            with the repository via structured Core Services (GrammarExecutionService, TopologyNavigationService). This eliminates context window 
            bloat and prevents semantic hallucination by enforcing constitutional constraints at the gateway level.
          </p>
        </div>
      </div>

      <div className="border-t border-zinc-800 pt-8">
        <h2 className="text-lg font-medium text-zinc-200 mb-6">Core Workflows Overview</h2>
        
        <div className="space-y-4">
          <WorkflowRow title="Explore Knowledge" desc="Semantic search and graph navigation for discovering SKBs and patterns without knowing file paths." />
          <WorkflowRow title="Solve Engineering Problem" desc="The central Session UI. Ingests problem statements, loads rules, builds graphs, and proposes paths." />
          <WorkflowRow title="Build New Knowledge" desc="Form-based constitutional editor for authoring new SKBs, ADRs, and Methods with real-time validation." />
          <WorkflowRow title="Validate Knowledge" desc="System health dashboard monitoring schema compliance, DAG integrity, and Red Team audit logs." />
          <WorkflowRow title="Package & Distribute" desc="Compilation pipelines generating Runtime, Agent, AI Studio, and Documentation bundles." />
        </div>
      </div>
    </div>
  );
}

function WorkflowRow({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-lg bg-zinc-900/20 border border-zinc-800/50 hover:bg-zinc-900/50 transition-colors">
      <ArrowRight size={18} className="text-zinc-600 mt-0.5 flex-shrink-0" />
      <div>
        <h4 className="text-sm font-medium text-zinc-300 mb-1">{title}</h4>
        <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
