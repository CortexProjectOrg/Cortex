import { useState } from 'react';
import { WidgetRange, WidgetSelect, WidgetValues, type WidgetSpec } from './WidgetParts';
import { BarSpectrumSvg, CircuitLaneSvg, MatrixGridSvg, NetworkGraphSvg } from './WidgetSvgPrimitives';

function StabilizerStateFilterWidget() {
  const [signZZ, setSignZZ] = useState<1 | -1>(1);
  const [signXX, setSignXX] = useState<1 | -1>(1);
  // |00>, |01>, |10>, |11> probabilities pinned by ZZ = signZZ, XX = signXX
  const amp =
    signZZ === 1
      ? signXX === 1
        ? [0.707, 0, 0, 0.707]
        : [0.707, 0, 0, -0.707]
      : signXX === 1
        ? [0, 0.707, 0.707, 0]
        : [0, 0.707, -0.707, 0];

  const bellName = signZZ === 1 ? (signXX === 1 ? '|Φ⁺⟩' : '|Φ⁻⟩') : signXX === 1 ? '|Ψ⁺⟩' : '|Ψ⁻⟩';

  return (
    <>
      <div className="widget-actions">
        <button
          type="button"
          className="widget-answer"
          aria-pressed={signZZ === -1}
          onClick={() => setSignZZ(signZZ === 1 ? -1 : 1)}
        >
          Generator 1: {signZZ === 1 ? '+ZZ' : '−ZZ'}
        </button>
        <button
          type="button"
          className="widget-answer"
          aria-pressed={signXX === -1}
          onClick={() => setSignXX(signXX === 1 ? -1 : 1)}
        >
          Generator 2: {signXX === 1 ? '+XX' : '−XX'}
        </button>
      </div>
      <figure>
        <BarSpectrumSvg
          label={`Bell stabilizer state amplitudes for ${bellName}`}
          max={1}
          signed
          bars={['00', '01', '10', '11'].map((ket, idx) => ({
            label: `|${ket}⟩`,
            value: amp[idx],
            display: amp[idx] === 0 ? '0' : amp[idx] > 0 ? '+1/√2' : '−1/√2'
          }))}
        />
        <figcaption>
          ±ZZ selects equal-parity vs opposite-parity pairs; ±XX fixes their relative sign.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Stabilizer generators', `⟨${signZZ === 1 ? '+ZZ' : '−ZZ'}, ${signXX === 1 ? '+XX' : '−XX'}⟩`],
          ['Unique state pinned', bellName]
        ]}
      />
    </>
  );
}

type TableauPreset = 'init' | 'h1' | 'bell' | 'z1';
const TABLEAU_STATES: Record<
  TableauPreset,
  {
    label: string;
    destab: [string, string];
    stab: [string, string];
    rows: readonly (readonly [string, number, number, number, number])[];
  }
> = {
  init: {
    label: '1. Start |00⟩',
    destab: ['+XI', '+IX'],
    stab: ['+ZI', '+IZ'],
    rows: [
      ['+', 1, 0, 0, 0],
      ['+', 0, 1, 0, 0],
      ['+', 0, 0, 1, 0],
      ['+', 0, 0, 0, 1]
    ]
  },
  h1: {
    label: '2. Apply H₁ → |+0⟩',
    destab: ['+ZI', '+IX'],
    stab: ['+XI', '+IZ'],
    rows: [
      ['+', 0, 0, 1, 0],
      ['+', 0, 1, 0, 0],
      ['+', 1, 0, 0, 0],
      ['+', 0, 0, 0, 1]
    ]
  },
  bell: {
    label: '3. Apply CNOT(1→2) → |Φ⁺⟩',
    destab: ['+ZI', '+ZZ'],
    stab: ['+XX', '+ZZ'],
    rows: [
      ['+', 0, 0, 1, 0],
      ['+', 0, 1, 0, 0],
      ['+', 1, 1, 0, 0],
      ['+', 0, 0, 1, 1]
    ]
  },
  z1: {
    label: '4. Apply Z₁ → |Φ⁻⟩',
    destab: ['+ZI', '+ZZ'],
    stab: ['−XX', '+ZZ'],
    rows: [
      ['+', 0, 0, 1, 0],
      ['+', 0, 1, 0, 0],
      ['−', 1, 1, 0, 0],
      ['+', 0, 0, 1, 1]
    ]
  }
};

function AaronsonGottesmanWidget() {
  const [stage, setStage] = useState<TableauPreset>('bell');
  const st = TABLEAU_STATES[stage];

  return (
    <>
      <WidgetSelect
        label="Circuit checkpoint"
        options={Object.entries(TABLEAU_STATES).map(([k, v]) => [k as TableauPreset, v.label])}
        value={stage}
        onChange={setStage}
      />
      <figure>
        <MatrixGridSvg
          label={`Aaronson-Gottesman 2n by 2n+1 tableau at ${st.label}`}
          rowHeaders={['Destab 1', 'Destab 2', 'Stab 1', 'Stab 2']}
          colHeaders={['r', 'x₁', 'x₂', 'z₁', 'z₂']}
          rows={st.rows.map(([sign, x1, x2, z1, z2], idx) => [
            { text: sign, tone: sign === '−' ? 'secondary' : idx >= 2 ? 'primary' : 'none' },
            { text: String(x1), tone: x1 ? 'primary' : 'none' },
            { text: String(x2), tone: x2 ? 'primary' : 'none' },
            { text: String(z1), tone: z1 ? 'secondary' : 'none' },
            { text: String(z2), tone: z2 ? 'secondary' : 'none' }
          ])}
        />
      </figure>
      <WidgetValues
        values={[
          ['Destabilizer rows', st.destab.join(', ')],
          ['Stabilizer generators', st.stab.join(', ')]
        ]}
      />
    </>
  );
}

function TableauRowUpdateWidget() {
  const [op, setOp] = useState<'H' | 'S' | 'Z'>('S');
  const [x, setX] = useState(1);
  const [z, setZ] = useState(1);
  const [r, setR] = useState(0);

  let nx = x,
    nz = z,
    nr = r;
  if (op === 'H') {
    nr = r ^ (x & z);
    nx = z;
    nz = x;
  } else if (op === 'S') {
    nr = r ^ (x & z);
    nz = x ^ z;
  } else {
    nr = r ^ x;
  }
  const opName = (bx: number, bz: number, br: number) =>
    `${br ? '−' : '+'}${bx ? (bz ? 'Y' : 'X') : bz ? 'Z' : 'I'}`;

  return (
    <>
      <div className="widget-actions">
        <button type="button" className="widget-answer" aria-pressed={Boolean(x)} onClick={() => setX(1 - x)}>
          x = {x}
        </button>
        <button type="button" className="widget-answer" aria-pressed={Boolean(z)} onClick={() => setZ(1 - z)}>
          z = {z}
        </button>
        <button type="button" className="widget-answer" aria-pressed={Boolean(r)} onClick={() => setR(1 - r)}>
          Sign bit r = {r} ({r ? '−' : '+'})
        </button>
      </div>
      <WidgetSelect
        label="Clifford gate"
        options={[
          ['H', 'Hadamard H'],
          ['S', 'Phase gate S'],
          ['Z', 'Pauli Z']
        ]}
        value={op}
        onChange={setOp}
      />
      <figure>
        <MatrixGridSvg
          label={`Deterministic bitwise row update for ${op}`}
          rowHeaders={['Before', 'After']}
          colHeaders={['r', 'x', 'z', 'Pauli']}
          rows={[
            [
              { text: String(r), tone: r ? 'secondary' : 'none' },
              { text: String(x), tone: x ? 'primary' : 'none' },
              { text: String(z), tone: z ? 'primary' : 'none' },
              { text: opName(x, z, r), tone: 'none' }
            ],
            [
              { text: String(nr), tone: nr ? 'secondary' : 'none' },
              { text: String(nx), tone: nx ? 'primary' : 'none' },
              { text: String(nz), tone: nz ? 'primary' : 'none' },
              { text: opName(nx, nz, nr), tone: 'primary' }
            ]
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Input row', opName(x, z, r)],
          ['Updated row', opName(nx, nz, nr)]
        ]}
      />
    </>
  );
}

function StabilizerMeasurementWidget() {
  const [scenario, setScenario] = useState<'determ' | 'randomSingle' | 'collapseBell'>('collapseBell');
  const details =
    scenario === 'determ'
      ? {
          state: '|00⟩ (+ZI, +IZ)',
          meas: 'Measure Z₁',
          anticommuting: 'None (Z₁ commutes with every stabilizer)',
          outcome: 'Deterministic: +1 (100%)',
          post: '+ZI, +IZ (unchanged)',
          bars: [1, 0]
        }
      : scenario === 'randomSingle'
        ? {
            state: '|+0⟩ (+XI, +IZ)',
            meas: 'Measure Z₁',
            anticommuting: 'Row 1 (+XI anticommutes with Z₁)',
            outcome: 'Random 50% (+1) / 50% (−1)',
            post: 'Replace +XI with ±Z₁ (promote +XI to destabilizer)',
            bars: [0.5, 0.5]
          }
        : {
            state: '|Φ⁺⟩ (+XX, +ZZ)',
            meas: 'Measure Z₁',
            anticommuting: 'Row 1 (+XX anticommutes with Z₁)',
            outcome: 'Random 50% (+1 → |00⟩) / 50% (−1 → |11⟩)',
            post: 'Row 1 → ±ZI; Row 2 XORed → ±IZ (entanglement collapses)',
            bars: [0.5, 0.5]
          };

  return (
    <>
      <WidgetSelect
        label="Measurement case"
        options={[
          ['determ', 'Deterministic: Z₁ on |00⟩'],
          ['randomSingle', 'Random: Z₁ on |+0⟩'],
          ['collapseBell', 'Bell collapse: Z₁ on |Φ⁺⟩']
        ]}
        value={scenario}
        onChange={setScenario}
      />
      <figure>
        <BarSpectrumSvg
          label={`Outcome probabilities for ${details.meas} on ${details.state}`}
          max={1}
          bars={[
            { label: 'P(+1)', value: details.bars[0] },
            { label: 'P(−1)', value: details.bars[1], secondary: true }
          ]}
        />
        <figcaption>{details.post}</figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Anticommuting stabilizer rows', details.anticommuting],
          ['Measurement outcome', details.outcome]
        ]}
      />
    </>
  );
}

function GottesmanKnillWidget() {
  const [n, setN] = useState(12);
  const tableauBits = (2 * n + 1) * (2 * n + 1);
  const stateAmplitudes = 2 ** n;

  return (
    <>
      <WidgetRange label="Qubits n" min={4} max={24} step={2} value={n} onChange={setN} />
      <figure>
        <BarSpectrumSvg
          label={`Log10 storage size comparison at n = ${n} qubits`}
          max={8}
          bars={[
            {
              label: 'Tableau bits (O(n²))',
              value: Math.log10(tableauBits),
              display: tableauBits.toLocaleString()
            },
            {
              label: 'Statevector (2ⁿ)',
              value: Math.log10(stateAmplitudes),
              display: stateAmplitudes.toLocaleString(),
              secondary: true
            }
          ]}
        />
        <figcaption>
          Even maximally entangled stabilizer circuits (e.g. GHZ, cluster states) store only a quadratic
          tableau rather than 2ⁿ complex amplitudes.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Tableau entries (2n+1)²', tableauBits.toLocaleString()],
          ['Statevector amplitudes 2ⁿ', stateAmplitudes.toLocaleString()]
        ]}
      />
    </>
  );
}

function MagicStateInjectionWidget() {
  const [outcome, setOutcome] = useState<0 | 1>(1);
  const applyS = outcome === 1;

  return (
    <>
      <div className="widget-actions">
        <button
          type="button"
          className="widget-answer"
          aria-pressed={outcome === 0}
          onClick={() => setOutcome(0)}
        >
          Ancilla readout m = 0
        </button>
        <button
          type="button"
          className="widget-answer"
          aria-pressed={outcome === 1}
          onClick={() => setOutcome(1)}
        >
          Ancilla readout m = 1
        </button>
      </div>
      <figure>
        <CircuitLaneSvg
          label={`Magic state T-gate injection with ancilla readout m = ${outcome}`}
          wires={['Data |ψ⟩', 'Magic |A⟩']}
          steps={[
            { type: 'cnot', wire: 1, target: 0, active: true },
            { type: 'measure', wire: 0 },
            ...(applyS ? [{ type: 'single' as const, wire: 1, label: 'S', active: true }] : [])
          ]}
          outputTags={[`m = ${outcome}`, 'T|ψ⟩ exact']}
        />
        <figcaption>
          Measuring m = 0 leaves e^(iπ/4) on |1⟩ directly; measuring m = 1 flips |0⟩/|1⟩ phases and requires
          an S (= T²) Clifford fixup.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Ancilla outcome probability', '50%'],
          ['Feedforward Clifford gate', applyS ? 'Apply S (= T²)' : 'Identity (none)'],
          ['Final logical gate', 'T on surviving wire']
        ]}
      />
    </>
  );
}

function CompilerRouterWidget() {
  const [hasNonClifford, setHasNonClifford] = useState(false);
  const [hasNoise, setHasNoise] = useState(true);
  const [qubits, setQubits] = useState(128);
  const backend = hasNonClifford
    ? qubits > 28
      ? 'Sliced Statevector / MPS'
      : 'Dense Statevector'
    : hasNoise
      ? 'Batched Pauli Frame + Tableau'
      : 'Aaronson-Gottesman Tableau';

  return (
    <>
      <div className="widget-actions">
        <button
          type="button"
          className="widget-answer"
          aria-pressed={hasNonClifford}
          onClick={() => setHasNonClifford(!hasNonClifford)}
        >
          {hasNonClifford ? 'Gates: Clifford + T (Non-Clifford)' : 'Gates: Pure Clifford'}
        </button>
        <button
          type="button"
          className="widget-answer"
          aria-pressed={hasNoise}
          onClick={() => setHasNoise(!hasNoise)}
        >
          {hasNoise ? 'Shot Noise Channels: Enabled' : 'Shot Noise Channels: Ideal'}
        </button>
      </div>
      <WidgetRange label="Circuit qubits" min={8} max={256} step={8} value={qubits} onChange={setQubits} />
      <figure>
        <NetworkGraphSvg
          label={`Compiler backend route selected: ${backend}`}
          height={180}
          nodes={[
            { id: 'ir', x: 64, y: 92, label: 'Program IR', highlight: 'primary' },
            {
              id: 'tab',
              x: 185,
              y: 40,
              label: 'Tableau',
              highlight: !hasNonClifford && !hasNoise ? 'secondary' : undefined
            },
            {
              id: 'pf',
              x: 185,
              y: 95,
              label: 'Pauli Frame',
              highlight: !hasNonClifford && hasNoise ? 'secondary' : undefined
            },
            {
              id: 'sv',
              x: 185,
              y: 148,
              label: 'Statevec/MPS',
              highlight: hasNonClifford ? 'secondary' : undefined
            },
            { id: 'out', x: 304, y: 92, label: 'Samples', highlight: 'primary' }
          ]}
          edges={[
            { from: 0, to: 1, active: !hasNonClifford && !hasNoise },
            { from: 0, to: 2, active: !hasNonClifford && hasNoise },
            { from: 0, to: 3, active: hasNonClifford },
            { from: 1, to: 4, active: !hasNonClifford && !hasNoise },
            { from: 2, to: 4, active: !hasNonClifford && hasNoise },
            { from: 3, to: 4, active: hasNonClifford }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Selected simulation backend', backend],
          ['Asymptotic time per gate', hasNonClifford ? 'O(2ⁿ) worst-case' : 'O(n) or O(1) word-packed']
        ]}
      />
    </>
  );
}

function PauliFrameBatchWidget() {
  const [faultGate, setFaultGate] = useState<'CNOT' | 'H'>('CNOT');
  const initialFaults = [1, 0, 1, 0, 0, 1];
  const xOut = initialFaults;
  const zOut = faultGate === 'CNOT' ? initialFaults : initialFaults.map((v) => v);
  const spreadToQ2 = faultGate === 'CNOT' ? initialFaults : initialFaults.map(() => 0);

  return (
    <>
      <WidgetSelect
        label="Downstream Clifford gate"
        options={[
          ['CNOT', 'CNOT(q₁ → q₂) spreads X errors'],
          ['H', 'H on q₁ swaps X ↔ Z frame']
        ]}
        value={faultGate}
        onChange={setFaultGate}
      />
      <figure>
        <MatrixGridSvg
          label={`Bit-packed Pauli frames across 6 independent noisy shots through ${faultGate}`}
          rowHeaders={
            faultGate === 'CNOT' ? ['Input X₁', 'Out X₁', 'Out X₂'] : ['Input X₁', 'Out X₁', 'Out Z₁']
          }
          colHeaders={['Shot 1', 'Shot 2', 'Shot 3', 'Shot 4', 'Shot 5', 'Shot 6']}
          rows={[
            xOut.map((v) => ({ text: String(v), tone: v ? 'secondary' : 'none' })),
            (faultGate === 'H' ? [0, 0, 0, 0, 0, 0] : xOut).map((v) => ({
              text: String(v),
              tone: v ? 'primary' : 'none'
            })),
            (faultGate === 'CNOT' ? spreadToQ2 : zOut).map((v) => ({
              text: String(v),
              tone: v ? 'secondary' : 'none'
            }))
          ]}
        />
        <figcaption>
          One base tableau runs once; thousands of fault trajectories advance via bitwise XOR across SIMD u64
          lanes.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Base tableau evaluations', '1 (shared)'],
          ['Shot XOR word ops per gate', 'O(shots / 64)']
        ]}
      />
    </>
  );
}

function StateSlicingWidget() {
  const [cuts, setCuts] = useState(2);
  const qubits = 30;
  const sliceMb = Math.round((2 ** (qubits - cuts) * 16) / (1024 * 1024));
  const branches = 2 ** cuts;

  return (
    <>
      <WidgetRange label="Sliced two-qubit gates c" min={0} max={5} value={cuts} onChange={setCuts} />
      <figure>
        <BarSpectrumSvg
          label={`Memory in GB versus path-sum branches at ${cuts} sliced gates`}
          max={18}
          bars={[
            {
              label: 'Slice RAM (GB)',
              value: Math.min(18, sliceMb / 1024),
              display: `${(sliceMb / 1024).toFixed(2)} GB`
            },
            { label: 'Path branches (log₂)', value: cuts * 3, display: `${branches} paths`, secondary: true }
          ]}
        />
        <figcaption>
          Each sliced gate halves peak statevector RAM while doubling independent path-sum branches.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Peak memory for 30 qubits', `${(sliceMb / 1024).toFixed(2)} GB`],
          ['Summed path branches 2ᶜ', String(branches)]
        ]}
      />
    </>
  );
}

export const STABILIZER_ARCH_WIDGETS = {
  stabilizerFilter: {
    title: 'Pin Bell states with ±ZZ and ±XX',
    Component: StabilizerStateFilterWidget,
    check: {
      question: 'Why do n independent commuting stabilizers define a unique pure state?',
      options: [
        {
          label: 'Each independent ±1 projector halves the 2ⁿ-dimensional space down to 1 ray',
          correct: true,
          feedback: 'Projecting n times divides 2ⁿ by 2ⁿ = 1.'
        },
        {
          label: 'Because stabilizers have zero determinant',
          feedback: 'Pauli operators are unitary with eigenvalues ±1.'
        }
      ]
    }
  },
  agTableau: {
    title: 'Inspect a 2-qubit Aaronson-Gottesman tableau',
    Component: AaronsonGottesmanWidget,
    check: {
      question: 'Why does the tableau carry destabilizers in addition to stabilizers?',
      options: [
        {
          label:
            'They make anticommuting search and Gaussian elimination deterministic in O(n²) per measurement',
          correct: true,
          feedback: 'Destabilizers track conjugate degrees of freedom needed for random outcome projection.'
        },
        {
          label: 'They double the number of physical qubits',
          feedback: 'Only n physical qubits exist; 2n rows span X and Z constraints.'
        }
      ]
    }
  },
  tableauRowUpdate: {
    title: 'Compute bitwise row updates (H, S, Z)',
    Component: TableauRowUpdateWidget,
    check: {
      question: 'Under Phase gate S, when does the stabilizer sign bit r flip?',
      options: [
        {
          label: 'Exactly when x = 1 and z = 1 (the Y component)',
          correct: true,
          feedback: 'S Y S† = −X, while S X S† = +Y and S Z S† = +Z.'
        },
        { label: 'Whenever x = 1', feedback: 'For (x,z) = (1,0), S maps +X to +Y with positive sign.' }
      ]
    }
  },
  stabilizerMeas: {
    title: 'Compare deterministic and random measurements',
    Component: StabilizerMeasurementWidget,
    check: {
      question: 'When does measuring Pauli P yield a random ±1 outcome on a stabilizer state?',
      options: [
        {
          label: 'When at least one stabilizer generator anticommutes with P',
          correct: true,
          feedback: 'Then ±P is outside the stabilizer group and occurs with exact probability 1/2.'
        },
        {
          label: 'Whenever P has weight 2',
          feedback: 'ZZ has weight 2 yet measures +1 deterministically on |Φ⁺⟩.'
        }
      ]
    }
  },
  gottesmanKnill: {
    title: 'Compare tableau memory against 2ⁿ statevectors',
    Component: GottesmanKnillWidget,
    check: {
      question: 'Does entanglement alone prevent polynomial classical simulation?',
      options: [
        {
          label: 'No; Clifford circuits produce maximal Bell/GHZ entanglement yet simulate in O(n²–n³)',
          correct: true,
          feedback: 'Hardness requires non-Clifford interference such as T gates, not entanglement alone.'
        },
        {
          label: 'Yes; every maximally entangled state requires 2ⁿ bits',
          feedback: 'Stabilizer states are compactly described by O(n²) generator bits.'
        }
      ]
    }
  },
  magicInjection: {
    title: 'Inject a non-Clifford T gate via |A⟩',
    Component: MagicStateInjectionWidget,
    check: {
      question: 'What correction turns a random m = 1 ancilla readout back into T|ψ⟩?',
      options: [
        {
          label: 'A Clifford phase gate S (= T²)',
          correct: true,
          feedback: 'S restores T⁻¹ up to global phase into T.'
        },
        {
          label: 'Another non-Clifford T gate',
          feedback: 'Conditioned Clifford feedback eliminates any further T gates.'
        }
      ]
    }
  },
  compilerRoutes: {
    title: 'Route a quantum program to its optimal backend',
    Component: CompilerRouterWidget,
    check: {
      question: 'When can a noisy Clifford circuit skip running separate full state evolutions per shot?',
      options: [
        {
          label: 'When propagating Pauli faults in parallel bit-packed frames after one ideal pass',
          correct: true,
          feedback: 'Clifford conjugation sends Pauli noise linearly to Pauli frames.'
        },
        {
          label: 'Whenever qubits exceed 10',
          feedback: 'Qubit count alone does not authorize Pauli-frame shortcuts if T gates appear.'
        }
      ]
    }
  },
  pauliFrameBatch: {
    title: 'Simulate batched Pauli fault frames',
    Component: PauliFrameBatchWidget,
    check: {
      question: 'How does CNOT propagate an X error bit present on the control qubit?',
      options: [
        {
          label: 'It copies X onto the target frame via bitwise XOR',
          correct: true,
          feedback: 'CNOT maps XI ↦ XX across all 64 shots in one word instruction.'
        },
        {
          label: 'It erases the error from the control wire',
          feedback: 'The control keeps its X bit and flips the target too.'
        }
      ]
    }
  },
  stateSlicing: {
    title: 'Trade memory against path-sum branches',
    Component: StateSlicingWidget,
    check: {
      question: 'What happens to host RAM and runtime when you slice c entangling gates?',
      options: [
        {
          label: 'Slice RAM shrinks by 2ᶜ while summed path branches multiply by 2ᶜ',
          correct: true,
          feedback: 'Schmidt / basis decomposition splits memory limits into parallelizable time branches.'
        },
        {
          label: 'Both RAM and time stay constant',
          feedback: 'Slicing exchanges spatial memory footprint for branch count.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
