import { Book, Network, Database, FileText, Library, Bot } from 'lucide-react';
import { ViewId } from '../types';
import { motion } from 'motion/react';

interface SidebarProps {
  activeView: ViewId;
  onSelect: (id: ViewId) => void;
}

export function Sidebar({ activeView, onSelect }: SidebarProps) {
  const items: { id: ViewId; label: string; icon: any; isAgent?: boolean }[] = [
    { id: 'agent-gateway', label: 'Agent Gateway', icon: Bot, isAgent: true },
    { id: 'canon', label: 'Canonical Axioms', icon: Library },
    { id: 'primitives', label: 'Engineering Blocks', icon: Book },
    { id: 'graph', label: 'Knowledge Graph', icon: Network },
    { id: 'skbs', label: 'Knowledge Blocks (SKB)', icon: Database },
    { id: 'adrs', label: 'Decision Records (ADR)', icon: FileText },
  ];

  return (
    <div className="w-64 bg-[#0a0a0a] border-r border-zinc-800 flex flex-col flex-shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-zinc-800">
        <div className="flex flex-col">
          <span className="text-zinc-100 font-bold tracking-wide flex items-center gap-2">
            <Book size={18} className="text-blue-500" />
            SOL REPOSITORY
          </span>
          <span className="text-[10px] text-zinc-500 font-mono mt-0.5 tracking-wider uppercase">Agent-Readable</span>
        </div>
      </div>
      <nav className="flex-1 py-6 px-3 space-y-1">
        {items.map(item => {
          const isActive = activeView === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all relative ${
                isActive ? 'text-zinc-100 bg-zinc-800/50 font-medium' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30'
              } ${item.isAgent ? 'mb-4 border border-zinc-800/50 bg-zinc-900/50 hover:bg-zinc-800' : ''}`}
            >
              {isActive && (
                <motion.div layoutId="active-nav" className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-r" />
              )}
              <Icon size={18} className={isActive ? 'text-blue-400' : (item.isAgent ? 'text-indigo-400' : '')} />
              {item.label}
            </button>
          )
        })}
      </nav>
    </div>
  );
}
