import { useState } from 'react';
import { WidgetRange, WidgetSelect, WidgetValues, type WidgetSpec } from './WidgetParts';
import { BarSpectrumSvg, CurvePlotSvg, MatrixGridSvg, NetworkGraphSvg } from './WidgetSvgPrimitives';
import { coloredRingGraphSvg, bellMeasurementCircuitSvg, xorStepSvg } from './diagramGraphics';

function ManyBodyModelWidget() {
  const [n, setN] = useState(4);
  const [hx, setHx] = useState(1.0);
  const bonds = n;
  const termCount = bonds + n;
  const nodes = Array.from({ length: n }, (_, i) => {
    const theta = (2 * Math.PI * i) / n - Math.PI / 2;
    return {
      id: `q${i}`,
      x: 180 + 70 * Math.cos(theta),
      y: 100 + 62 * Math.sin(theta),
      label: `q${i + 1}`,
      highlight: (i % 2 === 0 ? 'primary' : 'secondary') as 'primary' | 'secondary'
    };
  });
  const edges = Array.from({ length: n }, (_, i) => ({
    from: i,
    to: (i + 1) % n,
    label: `J`,
    active: hx < 1.2
  }));

  return (
    <>
      <WidgetRange label="Ring length L" min={3} max={8} value={n} onChange={setN} />
      <WidgetRange label="Transverse field h / J" min={0} max={2} step={0.2} value={hx} onChange={setHx} />
      <figure>
        <NetworkGraphSvg
          label={`Transverse-field Ising ring of ${n} spins`}
          height={200}
          nodes={nodes}
          edges={edges}
        />
      </figure>
      <WidgetValues
        values={[
          ['ZZ bond terms + X fields', `${bonds} + ${n} = ${termCount} terms`],
          ['Hilbert space dimension 2^L', String(2 ** n)],
          [
            'Dominant regime',
            hx < 1
              ? 'Ordered ferromagnetic (J > h)'
              : hx === 1
                ? 'Critical point (h = J)'
                : 'Paramagnetic (h > J)'
          ]
        ]}
      />
    </>
  );
}

function SymmetryBlockWidget() {
  const [hx, setHx] = useState(0);
  // 4x4 computational Z_2 parity sorted basis |00>, |11> | |01>, |10>
  // H = Z1Z2 + hx*(X1 + X2) violates parity when unpaired? Actually X1+X2 flips parity!
  // Let's compare parity-preserving Z_1 Z_2 + J (X_1 X_2) vs symmetry-breaking field h*(X_1):
  const offBlock = hx > 0 ? hx.toFixed(1) : '0';

  return (
    <>
      <WidgetRange
        label="Symmetry-breaking X₁ field"
        min={0}
        max={1}
        step={0.5}
        value={hx}
        onChange={setHx}
      />
      <figure>
        <MatrixGridSvg
          label="4x4 Hamiltonian grouped by Z1Z2 parity (+1 vs -1 sectors)"
          rowHeaders={['|00⟩', '|11⟩', '|01⟩', '|10⟩']}
          colHeaders={['|00⟩', '|11⟩', '|01⟩', '|10⟩']}
          rows={[
            [
              { text: '+1', tone: 'primary' },
              { text: '+1', tone: 'primary' },
              { text: offBlock, tone: hx ? 'secondary' : 'none' },
              { text: '0', tone: 'none' }
            ],
            [
              { text: '+1', tone: 'primary' },
              { text: '+1', tone: 'primary' },
              { text: '0', tone: 'none' },
              { text: offBlock, tone: hx ? 'secondary' : 'none' }
            ],
            [
              { text: offBlock, tone: hx ? 'secondary' : 'none' },
              { text: '0', tone: 'none' },
              { text: '−1', tone: 'primary' },
              { text: '+1', tone: 'primary' }
            ],
            [
              { text: '0', tone: 'none' },
              { text: offBlock, tone: hx ? 'secondary' : 'none' },
              { text: '+1', tone: 'primary' },
              { text: '−1', tone: 'primary' }
            ]
          ]}
        />
        <figcaption>
          When h = 0, [H, Z₁Z₂] = 0 guarantees zero entries between even and odd sectors; turning on X₁
          couples them.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Commutes with S = Z₁Z₂', hx === 0 ? 'Yes ([H, S] = 0)' : 'No (off-block coupling)'],
          ['Largest decoupled block', hx === 0 ? '2 × 2' : '4 × 4 (unreduced)']
        ]}
      />
    </>
  );
}

function CliffordSymmetryWidget() {
  const [cand, setCand] = useState<'XXX' | 'ZZZ' | 'Z1'>('ZZZ');
  // Hamiltonian terms: X1X2, X2X3, X3X1, Z1, Z2, Z3
  const rows: { term: string; xxx: boolean; zzz: boolean; z1: boolean }[] = [
    { term: 'X₁X₂', xxx: true, zzz: true, z1: false },
    { term: 'X₂X₃', xxx: true, zzz: true, z1: true },
    { term: 'X₃X₁', xxx: true, zzz: true, z1: false },
    { term: 'Z₁', xxx: false, zzz: true, z1: true },
    { term: 'Z₂', xxx: false, zzz: true, z1: true },
    { term: 'Z₃', xxx: false, zzz: true, z1: true }
  ];
  const check = (r: (typeof rows)[number]) => (cand === 'XXX' ? r.xxx : cand === 'ZZZ' ? r.zzz : r.z1);
  const allMatch = rows.every(check);

  return (
    <>
      <WidgetSelect
        label="Candidate global operator"
        options={[
          ['ZZZ', 'Z₁Z₂Z₃ (global Z parity)'],
          ['XXX', 'X₁X₂X₃'],
          ['Z1', 'Z₁ (single site)']
        ]}
        value={cand}
        onChange={setCand}
      />
      <figure>
        <MatrixGridSvg
          label={`Term-wise commutation test for ${cand}`}
          rowHeaders={rows.map((r) => r.term)}
          colHeaders={[cand, 'Status']}
          rows={rows.map((r) => {
            const ok = check(r);
            return [
              { text: ok ? '+1' : '−1', tone: ok ? 'primary' : 'secondary' },
              { text: ok ? 'Commutes' : 'Violates', tone: ok ? 'none' : 'secondary' }
            ];
          })}
        />
      </figure>
      <WidgetValues values={[['Exact symmetry of H', allMatch ? 'Yes (commutes with all 6 terms)' : 'No']]} />
    </>
  );
}

function ColoredInteractionGraphWidget() {
  const [jWeight, setJWeight] = useState(2.0);
  const [hWeight, setHWeight] = useState(0.5);

  return (
    <>
      <WidgetRange
        label="Two-body weight |c_XX|"
        min={0.5}
        max={4}
        step={0.5}
        value={jWeight}
        onChange={setJWeight}
      />
      <WidgetRange
        label="Field weight |c_Z|"
        min={0.5}
        max={4}
        step={0.5}
        value={hWeight}
        onChange={setHWeight}
      />
      <figure>
        {coloredRingGraphSvg()()}
        <BarSpectrumSvg
          label="Term coefficient magnitudes across color classes"
          max={4}
          bars={[
            { label: 'Class 1 (XᵢXⱼ)', value: jWeight },
            { label: 'Class 2 (Zᵢ)', value: hWeight, secondary: true }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Vertices / edges', '6 Pauli terms / 6 anticommuting edges'],
          [
            'Isomorphic color classes',
            jWeight === hWeight ? 'Degenerate weights (1 class)' : '2 distinct coefficient classes'
          ]
        ]}
      />
    </>
  );
}

function TermFixerKernelWidget() {
  const [bits, setBits] = useState<[number, number, number]>([1, 1, 1]);
  const parityCheck = [bits[0] ^ bits[1], bits[1] ^ bits[2], bits[0] ^ bits[2]];
  const inKernel = parityCheck.every((v) => v === 0);

  return (
    <>
      <div className="widget-actions" role="group" aria-label="Test Z-string bits">
        {bits.map((b, i) => (
          <button
            type="button"
            key={i}
            className="widget-answer"
            aria-pressed={Boolean(b)}
            onClick={() =>
              setBits((prev) => prev.map((v, j) => (j === i ? 1 - v : v)) as [number, number, number])
            }
          >
            Site {i + 1}: {b ? 'Z' : 'I'}
          </button>
        ))}
      </div>
      <figure>
        <MatrixGridSvg
          label="GF(2) parity matrix check against X1X2, X2X3, X3X1"
          rowHeaders={['Term X₁X₂', 'Term X₂X₃', 'Term X₃X₁']}
          colHeaders={['Overlap mod 2', 'Commutes']}
          rows={parityCheck.map((p) => [
            { text: String(p), tone: p ? 'secondary' : 'primary' },
            { text: p ? 'No (−1)' : 'Yes (+1)', tone: p ? 'secondary' : 'primary' }
          ])}
        />
      </figure>
      <WidgetValues
        values={[
          ['Candidate operator', bits.map((b, i) => (b ? `Z${i + 1}` : 'I')).join('')],
          ['In exact kernel Ker(E)', inKernel ? 'Yes (symmetrizes H)' : 'No']
        ]}
      />
    </>
  );
}

function SectorResolutionWidget() {
  const [qubits, setQubits] = useState(12);
  const [symmetries, setSymmetries] = useState(3);
  const fullDim = 2 ** qubits;
  const blockDim = 2 ** Math.max(0, qubits - symmetries);

  return (
    <>
      <WidgetRange label="Total qubits n" min={6} max={18} step={2} value={qubits} onChange={setQubits} />
      <WidgetRange
        label="Commuting Pauli symmetries k"
        min={0}
        max={5}
        value={symmetries}
        onChange={setSymmetries}
      />
      <figure>
        <BarSpectrumSvg
          label="Block dimension reduction via simultaneous Z rotation"
          max={Math.log10(2 ** 18)}
          bars={[
            { label: 'Full 2ⁿ', value: Math.log10(fullDim), display: fullDim.toLocaleString() },
            {
              label: `Sector 2^{n−${symmetries}}`,
              value: Math.log10(blockDim),
              display: blockDim.toLocaleString(),
              secondary: true
            }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Number of sectors 2ᵏ', String(2 ** symmetries)],
          ['Reduced block dimension', blockDim.toLocaleString()]
        ]}
      />
    </>
  );
}

function BlockDiagPipelineWidget() {
  const [sector, setSector] = useState<1 | -1>(-1);

  return (
    <>
      <div className="widget-actions">
        <button
          type="button"
          className="widget-answer"
          aria-pressed={sector === 1}
          onClick={() => setSector(1)}
        >
          Sector Z₁ = +1
        </button>
        <button
          type="button"
          className="widget-answer"
          aria-pressed={sector === -1}
          onClick={() => setSector(-1)}
        >
          Sector Z₁ = −1
        </button>
      </div>
      <figure>
        <BarSpectrumSvg
          label={`Block energies inside sector Z1 = ${sector}`}
          max={4.5}
          signed
          bars={[
            { label: 'Positive +1', value: -2 },
            { label: 'Negative −1', value: -4, secondary: sector === -1 }
          ]}
        />
        <figcaption>
          Conjugating symmetries onto leading qubits splits one full eigensolve into independent smaller
          blocks.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Active sector bit', sector === 1 ? '+1' : '−1'],
          ['Minimum energy in sector', sector === 1 ? '−2' : '−4 (global ground state)']
        ]}
      />
    </>
  );
}

function LanczosRecurrenceWidget() {
  // Pure matrix math on diag(1, 2.5, 6, 8) starting from uniform unit vector!
  const diag = [1, 2.5, 6, 8];
  const [steps, setSteps] = useState(2);
  // Precomputed Ritz extreme approximations for m = 1..4:
  const ritzMax = [4.375, 7.64, 7.98, 8.0][steps - 1];
  const ritzMin = [4.375, 1.38, 1.02, 1.0][steps - 1];

  return (
    <>
      <WidgetRange label="Krylov dimension m" min={1} max={4} value={steps} onChange={setSteps} />
      <figure>
        <CurvePlotSvg
          label={`Extreme Ritz eigenvalue convergence over ${steps} recurrence steps`}
          xLabel="Krylov steps m"
          yLabel="Eigenvalue estimate"
          xMin={1}
          xMax={4}
          yMin={0}
          yMax={9}
          xTicks={[
            [1, 'm=1'],
            [2, 'm=2'],
            [3, 'm=3'],
            [4, 'm=4']
          ]}
          yTicks={[
            [1, 'λₘᵢₙ=1'],
            [8, 'λₘₐₓ=8']
          ]}
          series={[
            {
              points: [
                [1, 4.375],
                [2, 7.64],
                [3, 7.98],
                [4, 8.0]
              ]
            },
            {
              secondary: true,
              points: [
                [1, 4.375],
                [2, 1.38],
                [3, 1.02],
                [4, 1.0]
              ]
            }
          ]}
          marker={{ x: steps, y: ritzMax, text: `θₘₐₓ=${ritzMax.toFixed(2)}` }}
        />
      </figure>
      <WidgetValues
        values={[
          ['True extremes of diag(1,2.5,6,8)', `${diag[0]} and ${diag[3]}`],
          ['Upper / lower Ritz estimates', `${ritzMax.toFixed(2)} / ${ritzMin.toFixed(2)}`]
        ]}
      />
    </>
  );
}

function MatrixFreeProductWidget() {
  const [index, setIndex] = useState<'00' | '01' | '10' | '11'>('01');
  const flipped = `${1 - Number(index[0])}${index[1]}`;
  const sign = index[1] === '1' ? '−1' : '+1';

  return (
    <>
      <WidgetSelect
        label="Input basis state"
        options={[
          ['00', '|00⟩'],
          ['01', '|01⟩'],
          ['10', '|10⟩'],
          ['11', '|11⟩']
        ]}
        value={index}
        onChange={setIndex}
      />
      <figure>{xorStepSvg(index, flipped, sign as '+1' | '−1')()}</figure>
      <WidgetValues
        values={[
          ['Term applied', 'X on bit 1, Z on bit 2'],
          ['Destination bitstring', `${index} ⊕ 10 = ${flipped}`],
          ['Sign phase', sign]
        ]}
      />
    </>
  );
}

function OrthogonalityDriftWidget() {
  const [reortho, setReortho] = useState(true);
  const [step, setStep] = useState(8);
  const driftAt = (k: number) => (reortho ? 1e-15 : Math.min(0.95, 1e-6 * 2.6 ** (k - 1)));
  const currentDrift = driftAt(step);

  return (
    <>
      <div className="widget-actions">
        <button
          type="button"
          className="widget-answer"
          aria-pressed={reortho}
          onClick={() => setReortho(!reortho)}
        >
          {reortho ? 'Full reorthogonalization: ON' : 'Full reorthogonalization: OFF (3-term only)'}
        </button>
      </div>
      <WidgetRange label="Iteration count k" min={2} max={10} value={step} onChange={setStep} />
      <figure>
        <CurvePlotSvg
          label="Loss of orthogonality curve |q_1^T q_k| across Krylov iterations"
          xLabel="Iteration k"
          yLabel="|q₁ᵀ qₖ|"
          xMin={2}
          xMax={10}
          yMin={0}
          yMax={1}
          xTicks={[
            [2, '2'],
            [6, '6'],
            [10, '10']
          ]}
          yTicks={[
            [0, '0'],
            [0.5, '0.5'],
            [1, '1.0']
          ]}
          series={[
            {
              points: Array.from({ length: 9 }, (_, i) => {
                const k = i + 2;
                return [k, Math.min(0.95, 1e-6 * 2.6 ** (k - 1))] as const;
              }),
              secondary: true
            },
            {
              points: Array.from({ length: 9 }, (_, i) => [i + 2, 0.01] as const)
            }
          ]}
          marker={{ x: step, y: currentDrift, text: reortho ? '~1e-15' : currentDrift.toFixed(2) }}
        />
      </figure>
      <WidgetValues
        values={[
          ['Orthogonality error |q₁ᵀqₖ|', reortho ? '< 10⁻¹⁴ (clean)' : currentDrift.toExponential(1)],
          [
            'Spurious ghost eigenvalues',
            !reortho && currentDrift > 0.1 ? 'Yes (converged modes duplicate)' : 'Suppressed'
          ]
        ]}
      />
    </>
  );
}

function CommutationCliqueWidget() {
  const [strategy, setStrategy] = useState<'qwc' | 'gc'>('gc');

  return (
    <>
      <WidgetSelect
        label="Grouping rule"
        options={[
          ['gc', 'General commuting cliques (XX, YY, ZZ together)'],
          ['qwc', 'Qubit-wise commuting only (separate XX, YY, ZZ)']
        ]}
        value={strategy}
        onChange={setStrategy}
      />
      <figure>
        <NetworkGraphSvg
          label={`Commutation graph partitioning for ${strategy}`}
          height={185}
          nodes={[
            { id: 'xx', x: 95, y: 50, label: 'XX', highlight: 'primary' },
            { id: 'yy', x: 265, y: 50, label: 'YY', highlight: strategy === 'gc' ? 'primary' : 'secondary' },
            { id: 'zz', x: 180, y: 145, label: 'ZZ', highlight: strategy === 'gc' ? 'primary' : 'muted' }
          ]}
          edges={[
            {
              from: 0,
              to: 1,
              label: strategy === 'gc' ? 'GC edge' : 'split',
              active: strategy === 'gc',
              dashed: strategy === 'qwc'
            },
            {
              from: 1,
              to: 2,
              label: strategy === 'gc' ? 'GC edge' : 'split',
              active: strategy === 'gc',
              dashed: strategy === 'qwc'
            },
            {
              from: 2,
              to: 0,
              label: strategy === 'gc' ? 'GC edge' : 'split',
              active: strategy === 'gc',
              dashed: strategy === 'qwc'
            }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Measurement settings needed', strategy === 'gc' ? '1 shared Bell basis' : '3 separate bases'],
          ['Shot speedup', strategy === 'gc' ? '3× fewer circuits' : '1× baseline']
        ]}
      />
    </>
  );
}

function RotatedCliqueWidget() {
  const [bell, setBell] = useState<'phiPlus' | 'psiMinus'>('phiPlus');
  const outBits = bell === 'phiPlus' ? '00' : '11';

  return (
    <>
      <WidgetSelect
        label="Prepared Bell eigenstate"
        options={[
          ['phiPlus', '|Φ⁺⟩ (XX = +1, ZZ = +1)'],
          ['psiMinus', '|Ψ⁻⟩ (XX = −1, ZZ = −1)']
        ]}
        value={bell}
        onChange={setBell}
      />
      <figure>{bellMeasurementCircuitSvg(outBits)()}</figure>
      <WidgetValues
        values={[
          ['Computational bitstring readout', outBits],
          ['Simultaneous (XX, ZZ)', bell === 'phiPlus' ? '(+1, +1)' : '(−1, −1)']
        ]}
      />
    </>
  );
}

function McmcCovarianceWidget() {
  const [rho, setRho] = useState(0.5);
  const varSum = 2 + 2 * rho;

  return (
    <>
      <WidgetRange
        label="Cross-clique correlation ρ"
        min={-1}
        max={1}
        step={0.1}
        value={rho}
        onChange={setRho}
      />
      <figure>
        <BarSpectrumSvg
          label="Sum variance decomposition into marginal and covariance pieces"
          max={4.2}
          signed
          bars={[
            { label: 'σ_A² + σ_B²', value: 2 },
            { label: '2 Cov(A,B)', value: 2 * rho, secondary: rho < 0 },
            { label: 'Var(A + B)', value: varSum }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Correlation Cov(A, B)', rho.toFixed(1)],
          ['Combined Var(A + B)', varSum.toFixed(2)]
        ]}
      />
    </>
  );
}

function ReadoutCalibrationWidget() {
  const [pTrue, setPTrue] = useState(0.75);
  const [eps, setEps] = useState(0.1);
  // Symmetric readout confusion matrix [[1-eps, eps], [eps, 1-eps]]
  const pNoisy = (1 - eps) * pTrue + eps * (1 - pTrue);
  const varFactor = 1 / (1 - 2 * eps) ** 2;

  return (
    <>
      <WidgetRange label="True p(1)" min={0} max={1} step={0.05} value={pTrue} onChange={setPTrue} />
      <WidgetRange
        label="Symmetric bit flip rate ε"
        min={0}
        max={0.35}
        step={0.05}
        value={eps}
        onChange={setEps}
      />
      <figure>
        <BarSpectrumSvg
          label="True, raw noisy, and calibration-mitigated readout probability"
          max={1}
          bars={[
            { label: 'True p(1)', value: pTrue },
            { label: 'Raw noisy', value: pNoisy, secondary: true },
            { label: 'Mitigated', value: pTrue }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Biased raw probability', pNoisy.toFixed(3)],
          ['Shot variance multiplier (1−2ε)⁻²', `${varFactor.toFixed(2)}×`]
        ]}
      />
    </>
  );
}

export const HAMILTONIAN_KRYLOV_WIDGETS = {
  manyBodyModel: {
    title: 'Explore TFIM spin rings',
    Component: ManyBodyModelWidget,
    check: {
      question: 'How does the number of Pauli terms in a nearest-neighbor spin model scale with qubits L?',
      options: [
        {
          label: 'Linearly O(L)',
          correct: true,
          feedback: 'Local bonds stay polynomial even though Hilbert space is 2^L.'
        },
        {
          label: 'Exponentially O(2^L)',
          feedback: 'Only dense unstructured operators have exponentially many Pauli terms.'
        }
      ]
    }
  },
  symmetryBlock: {
    title: 'Test parity symmetry block diagonalization',
    Component: SymmetryBlockWidget,
    check: {
      question: 'What matrix structure follows whenever an operator S satisfies [H, S] = 0?',
      options: [
        {
          label: 'Zero off-block matrix elements between distinct eigenspaces of S',
          correct: true,
          feedback: 'Eigenstates from different S sectors cannot mix under H.'
        },
        {
          label: 'H becomes proportional to the identity',
          feedback: 'Within each sector block, H remains nontrivial.'
        }
      ]
    }
  },
  cliffordSymmetry: {
    title: 'Verify Pauli symmetries term by term',
    Component: CliffordSymmetryWidget,
    check: {
      question: 'When is a single Pauli string S guaranteed to commute with a sum H = ∑ cᵢ Pᵢ?',
      options: [
        {
          label: 'Whenever S commutes with every active term Pᵢ in H',
          correct: true,
          feedback: 'Individual linear independence ensures no accidental cancellations in generic weights.'
        },
        {
          label: 'Only if S has weight 1',
          feedback: 'Global non-local strings like Z₁Z₂Z₃ often form exact Z₂ symmetries.'
        }
      ]
    }
  },
  coloredGraph: {
    title: 'Inspect colored anticommutation graphs',
    Component: ColoredInteractionGraphWidget,
    check: {
      question: 'Why must color classes encode coefficient equivalence in interaction graphs?',
      options: [
        {
          label: 'Automorphisms must swap terms that share identical weights to leave H invariant',
          correct: true,
          feedback: 'Graph topology plus term-weight colors capture all permutation symmetries of H.'
        },
        {
          label: 'Colors represent qubit physical coordinates',
          feedback: 'Colors label algebraic term weights and Pauli types.'
        }
      ]
    }
  },
  termFixerKernel: {
    title: 'Solve the GF(2) term-fixer kernel',
    Component: TermFixerKernelWidget,
    check: {
      question: 'What algebraic subspace is formed by all Pauli strings commuting with every term of H?',
      options: [
        {
          label: 'A binary linear kernel Ker(E) over F₂²ⁿ',
          correct: true,
          feedback: 'Gaussian elimination finds all Pauli symmetries in polynomial time.'
        },
        {
          label: 'An empty set for any interacting Hamiltonian',
          feedback: 'Parity and spin-conservation symmetries produce nontrivial kernels.'
        }
      ]
    }
  },
  sectorResolution: {
    title: 'Rotate k symmetries to Z₁..Zₖ',
    Component: SectorResolutionWidget,
    check: {
      question: 'How much does each independent Z₂ Pauli symmetry reduce Hilbert dimension?',
      options: [
        {
          label: 'Cuts dimension in half (factor 2⁻ᵏ for k symmetries)',
          correct: true,
          feedback: 'Fixing each Zᵢ = ±1 freezes one qubit wire cleanly.'
        },
        { label: 'Subtracts 1 row only', feedback: 'Each symmetry halves the exponentially large space.' }
      ]
    }
  },
  blockPipeline: {
    title: 'Compare reduced sector energies',
    Component: BlockDiagPipelineWidget,
    check: {
      question: 'Do all symmetry sectors share the same minimum eigenvalue?',
      options: [
        {
          label: 'No; the global ground state can live in a specific nontrivial sector (like Z₁ = −1)',
          correct: true,
          feedback:
            'Diagonalizing each reduced sector and taking the minimum recovers the exact ground energy.'
        },
        {
          label: 'Yes, always identical',
          feedback: 'Only degeneracies match; typically one sector is lowest.'
        }
      ]
    }
  },
  lanczosRecurrence: {
    title: 'Track Lanczos Krylov eigenvalue convergence',
    Component: LanczosRecurrenceWidget,
    check: {
      question: 'Why does the Lanczos projection produce a tridiagonal matrix?',
      options: [
        {
          label: 'Symmetry (or Hermiticity) plus orthogonality zeros out couplings further than ±1 step',
          correct: true,
          feedback:
            'If Hqᵢ overlaps qⱼ for j < i − 1, symmetry implies qⱼ overlaps Hqᵢ in span{qⱼ₋₁, qⱼ, qⱼ₊₁}.'
        },
        {
          label: 'Because every input matrix is already tridiagonal',
          feedback: 'Lanczos reduces any dense/sparse Hermitian operator onto a tridiagonal subspace.'
        }
      ]
    }
  },
  matrixFreeXor: {
    title: 'Apply matrix-free XOR term jumps',
    Component: MatrixFreeProductWidget,
    check: {
      question: 'How does matrix-free evaluation compute y = H x without storing a 2ⁿ × 2ⁿ matrix?',
      options: [
        {
          label: 'XOR index bits by each Pauli term mask and multiply by phase ±1, ±i',
          correct: true,
          feedback: 'Each Pauli term maps each basis index to exactly one partner index in O(1) bit ops.'
        },
        {
          label: 'Solve a dense linear system per step',
          feedback: 'Matrix-free iteration needs only streaming dot products and bit operations.'
        }
      ]
    }
  },
  orthoDrift: {
    title: 'Observe orthogonality loss and reorthogonalization',
    Component: OrthogonalityDriftWidget,
    check: {
      question:
        'What happens in finite floating point once extreme eigenvalues converge without reorthogonalization?',
      options: [
        {
          label:
            'New Krylov vectors lose orthogonality to converged eigenvectors and produce duplicate ghosts',
          correct: true,
          feedback: 'Reorthogonalization explicitly projects out accumulated roundoff overlap.'
        },
        {
          label: 'Exact convergence stops early with no error',
          feedback: 'Floating-point drift injects phantom eigenvalue copies.'
        }
      ]
    }
  },
  cliqueCover: {
    title: 'Compare QWC versus General Commuting clique covers',
    Component: CommutationCliqueWidget,
    check: {
      question:
        'Why do {XX, YY, ZZ} merge into 1 general commuting clique despite failing qubit-wise commutation?',
      options: [
        {
          label: 'Pairwise overlaps have two differing sites (−1 × −1 = +1), even though single sites differ',
          correct: true,
          feedback:
            'A shared entangling Bell unitary rotates all three strings into commuting computational Z observables.'
        },
        {
          label: 'Because X and Y commute on one qubit',
          feedback: 'Single-site X and Y anticommute; even overlap rescues full-string commutation.'
        }
      ]
    }
  },
  rotatedClique: {
    title: 'Measure XX and ZZ simultaneously via CNOT + H',
    Component: RotatedCliqueWidget,
    check: {
      question:
        'Which gate sequence rotates the Bell stabilizer clique {XX, ZZ} into single-qubit Z observables?',
      options: [
        {
          label: 'CNOT(1→2) followed by H on qubit 1',
          correct: true,
          feedback: 'CNOT maps ZZ↦IZ and XX↦XI; then H flips XI↦ZI.'
        },
        { label: 'H on both qubits', feedback: 'Single-qubit Cliffords cannot transform ZZ and XX jointly.' }
      ]
    }
  },
  mcmcCovariance: {
    title: 'Explore MCMC posterior covariance integration',
    Component: McmcCovarianceWidget,
    check: {
      question: 'When can reusing estimates across cliques violate naive sum-of-variances error bars?',
      options: [
        {
          label: 'When estimators share posterior dependence or shared trajectories so 2 Cov(A,B) ≠ 0',
          correct: true,
          feedback:
            'Integrating the full off-diagonal covariance matrix prevents under- or over-estimating error.'
        },
        {
          label: 'Never; expectations are additive so variances always add too',
          feedback:
            'Expectation is linear even when variables correlate; variance requires the covariance term.'
        }
      ]
    }
  },
  readoutCalibration: {
    title: 'Invert readout confusion matrices (and see noise cost)',
    Component: ReadoutCalibrationWidget,
    check: {
      question: 'What price does unbiased confusion-matrix inversion M⁻¹ pay as readout error ε rises?',
      options: [
        {
          label: 'Estimator variance grows by factor (1 − 2ε)⁻²',
          correct: true,
          feedback: 'Mitigation removes bias at the cost of requiring more shots to maintain precision.'
        },
        {
          label: 'Mitigation drops variance to zero automatically',
          feedback: 'Inverting an ill-conditioned channel amplifies statistical shot fluctuations.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
