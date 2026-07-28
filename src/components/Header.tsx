import { Search, Bell, Settings } from 'lucide-react';
import { WorkflowId } from '../types';

interface HeaderProps {
  activeWorkflow: WorkflowId;
}

const WORKFLOW_TITLES: Record<WorkflowId, string> = {
  'solve': 'Solve Engineering Problem',
  'explore': 'Explore Knowledge Base',
  'build': 'Build Engineering Object',
  'validate': 'System Validation & Audit',
  'package': 'Distribution & Packaging',
  'agent': 'Agent Gateway',
  'overview': 'V4 Architecture Overview'
};

export function Header({ activeWorkflow }: HeaderProps) {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-zinc-800 bg-[#0d0d0d] flex-shrink-0">
      <h1 className="text-lg font-medium text-zinc-200">
        {WORKFLOW_TITLES[activeWorkflow]}
      </h1>
      
      <div className="flex items-center gap-4">
        <div className="relative group hidden sm:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search EOMM, URIs, scenarios..." 
            className="bg-zinc-900 border border-zinc-800 rounded-full pl-9 pr-4 py-1.5 text-sm text-zinc-300 w-64 focus:outline-none focus:border-zinc-600 transition-colors placeholder:text-zinc-600"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
            <kbd className="text-[10px] font-mono bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-700">⌘</kbd>
            <kbd className="text-[10px] font-mono bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-700">K</kbd>
          </div>
        </div>
        
        <div className="h-4 w-px bg-zinc-800 mx-2" />
        
        <button className="text-zinc-400 hover:text-zinc-200 transition-colors relative cursor-pointer">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full border border-[#0d0d0d]"></span>
        </button>
        <button className="text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer">
          <Settings size={18} />
        </button>
      </div>
    </header>
  );
}
