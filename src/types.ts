export type ViewId = 'primitives' | 'graph' | 'skbs' | 'adrs' | 'canon' | 'agent-gateway';

export interface PrimitiveDef {
  id: string;
  name: string;
  description: string;
  purpose: string;
  rules: string[];
  relatedSkbs: string[];
  relatedAdrs: string[];
  reusablePatterns: string[];
  implementationRefs: string[];
}

export interface SKBDef {
  id: string;
  title: string;
  layer: number;
  primitive: string;
  description: string;
}
