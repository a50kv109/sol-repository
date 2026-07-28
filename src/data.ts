import { PrimitiveDef, SKBDef } from './types';

export const PRIMITIVES: PrimitiveDef[] = [
  {
    id: 'SOURCE',
    name: 'SOURCE',
    description: 'The absolute origin of truth, data, or energy in a given system boundary. A SOURCE cannot be derived from within the boundary.',
    purpose: 'To establish an undisputed root of state from which all transformations flow downstream.',
    rules: [
      'Must have single source of truth.',
      'Immutability at the point of origin.',
      'Explicitly declared boundary.'
    ],
    relatedSkbs: ['SKB-SOURCE-001', 'SKB-META-001'],
    relatedAdrs: ['ADR-001-CBL-CONTEXT-BEFORE-LOGIC'],
    reusablePatterns: [
      'Source-Injection Pattern (Pass source dependency inward)',
      'Immutable Root Store (Redux-like top-level state)'
    ],
    implementationRefs: [
      '@/projects/identity/PrimaryAuthStore.ts',
      '@/projects/logistics/WarehouseOrigin.ts'
    ]
  },
  {
    id: 'FLOW',
    name: 'FLOW',
    description: 'The directional movement, transformation, or propagation of state originating from a SOURCE.',
    purpose: 'To safely transform or route data without corrupting the SOURCE.',
    rules: [
      'Must be unidirectional.',
      'Cannot mutate the SOURCE.',
      'Must have defined throughput constraints.'
    ],
    relatedSkbs: ['SKB-FLOW-001'],
    relatedAdrs: [],
    reusablePatterns: [
      'Pure Function Pipes',
      'Event Stream Consumers'
    ],
    implementationRefs: [
      '@/projects/analytics/DataPipeline.ts'
    ]
  },
  {
    id: 'STATE',
    name: 'STATE',
    description: 'A crystallized, observable snapshot of the system at a specific point in time.',
    purpose: 'To provide a readable view of the system resulting from SOURCE and FLOW for a consumer.',
    rules: [
      'Must be fully reproducible from SOURCE + FLOW.',
      'Must be observable without mutating.'
    ],
    relatedSkbs: ['SKB-STATE-001'],
    relatedAdrs: [],
    reusablePatterns: [
      'Materialized Views',
      'Read-Only Projections'
    ],
    implementationRefs: [
      '@/projects/ui/DashboardViewModel.ts'
    ]
  },
  {
    id: 'CONSTRAINT',
    name: 'CONSTRAINT',
    description: 'The invariant boundaries within which FLOW and STATE must operate.',
    purpose: 'To guarantee system integrity by failing closed at domain edges.',
    rules: [
      'Must be verifiable.',
      'Must fail-closed.'
    ],
    relatedSkbs: ['SKB-CONSTRAINT-001'],
    relatedAdrs: ['ADR-002-ABAS-ANALYZER-SELECTION'],
    reusablePatterns: [
      'Zod/Type Schema Validation at Boundary',
      'Assertion Gateways'
    ],
    implementationRefs: [
      '@/projects/core/InputValidator.ts'
    ]
  },
  {
    id: 'COMPARE',
    name: 'COMPARE',
    description: 'The evaluation mechanism between STATE and CONSTRAINT or STATE and STATE.',
    purpose: 'To derive a boolean or finite categorization of validity.',
    rules: [
      'Must be deterministic.',
      'Must yield a boolean or strict enumeration.'
    ],
    relatedSkbs: ['SKB-COMPARE-001'],
    relatedAdrs: [],
    reusablePatterns: [
      'Diff Engines',
      'Audit Evaluators'
    ],
    implementationRefs: [
      '@/projects/auditor/StateComparer.ts'
    ]
  },
  {
    id: 'DISSIPATE',
    name: 'DISSIPATE',
    description: 'The controlled exhaust, logging, or termination of energy/data exiting the system boundary.',
    purpose: 'To securely flush or log side-effects without feedback loops.',
    rules: [
      'Must not feedback into the SOURCE.',
      'Must handle entropy securely.'
    ],
    relatedSkbs: ['SKB-DISSIPATE-001'],
    relatedAdrs: [],
    reusablePatterns: [
      'Fire-and-Forget Telemetry Loggers',
      'Secure Garbage Collection'
    ],
    implementationRefs: [
      '@/projects/telemetry/EgressLogger.ts'
    ]
  }
];

export const SKBS: SKBDef[] = [
  {
    id: 'SKB-SOURCE-001',
    title: 'Source Identification Protocol',
    layer: 3,
    primitive: 'SOURCE',
    description: 'Defines how to locate and lock the primary data authority before initiating logic.'
  },
  {
    id: 'SKB-FLOW-001',
    title: 'Unidirectional Data Propagation',
    layer: 3,
    primitive: 'FLOW',
    description: 'Ensures data transformations do not cause cyclic dependencies.'
  },
  {
    id: 'SKB-CONSTRAINT-001',
    title: 'Boundary Enforcement',
    layer: 3,
    primitive: 'CONSTRAINT',
    description: 'Validates I/O against schema definitions at the exact edge of the domain.'
  }
];
