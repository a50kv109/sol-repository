import { CheckCircle, Shield, Network } from 'lucide-react';

export function ValidateWorkspace() {
  return (
    <div className="h-full flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Schema Compliance" value="100%" status="healthy" icon={CheckCircle} />
        <MetricCard title="DAG Integrity" value="Acyclic" status="healthy" icon={Network} />
        <MetricCard title="Red Team Audit" value="Pending" status="warning" icon={Shield} />
      </div>

      <div className="flex-1 border border-zinc-800 bg-[#111] rounded-xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-zinc-800 bg-zinc-900/50">
          <h3 className="text-sm font-medium text-zinc-200">Validation Gatekeeper Log</h3>
        </div>
        <div className="p-4 overflow-auto space-y-2 font-mono text-sm text-zinc-400">
          <div>[INFO] Verifying CBL Context... PASS</div>
          <div>[INFO] Auditing UEX Authority Levels... PASS</div>
          <div>[INFO] Checking graph cyclicity... PASS (0 cycles detected)</div>
          <div>[WARN] SKB-META-004 is missing Facet 9 (AI Metadata)</div>
          <div>[INFO] Hash chain provenance integrity... OK</div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, status, icon: Icon }: any) {
  const colors = status === 'healthy' ? 'text-emerald-400' : 'text-amber-400';
  return (
    <div className="border border-zinc-800 bg-zinc-900/30 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4 text-zinc-400">
        <Icon size={18} />
        <span className="text-sm">{title}</span>
      </div>
      <div className={`text-2xl font-light ${colors}`}>{value}</div>
    </div>
  );
}
