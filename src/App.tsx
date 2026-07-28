import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { PrimitivesView } from './components/views/PrimitivesView';
import { GraphView } from './components/views/GraphView';
import { SKBView } from './components/views/SKBView';
import { AgentGatewayView } from './components/views/AgentGatewayView';
import { ViewId } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('agent-gateway');

  const renderView = () => {
    switch (activeView) {
      case 'agent-gateway': return <AgentGatewayView />;
      case 'primitives': return <PrimitivesView />;
      case 'graph': return <GraphView />;
      case 'skbs': return <SKBView />;
      case 'canon': 
      case 'adrs':
        return (
          <div className="h-full flex items-center justify-center text-zinc-500 border border-zinc-800/50 border-dashed rounded-xl">
            Directory viewer placeholder
          </div>
        );
      default: return <AgentGatewayView />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0A0A0A] text-zinc-100 font-sans overflow-hidden">
      <Sidebar activeView={activeView} onSelect={setActiveView} />
      <main className="flex-1 overflow-auto p-6 lg:p-8">
        {renderView()}
      </main>
    </div>
  );
}
