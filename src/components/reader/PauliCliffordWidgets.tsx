import { useState } from 'react';
import { WidgetRange, WidgetSelect, WidgetValues, type WidgetSpec } from './WidgetParts';
import { BarSpectrumSvg, CircuitLaneSvg, MatrixGridSvg, NetworkGraphSvg } from './WidgetSvgPrimitives';
import { cyclicPauliSvg, phasorCircleSvg } from './diagramGraphics';

const CLIFFORD_T_GATES = ['T', 'S', 'H'] as const;

function UniversalPhaseWidget() {
  const [tSteps, setTSteps] = useState(1);
  const [applyH, setApplyH] = useState(false);
  const theta = (tSteps * Math.PI) / 4;
  const prob0 = applyH ? Math.cos(theta / 2) ** 2 : 0.5;
  const prob1 = 1 - prob0;

  return (
    <>
      <WidgetRange
        label="Number of T gates after H"
        min={0}
        max={8}
        value={tSteps}
        onChange={setTSteps}
        formatValue={(n) => `${n}×(π/4)`}
      />
      <div className="widget-actions">
        <button
          type="button"
          className="widget-answer"
          aria-pressed={applyH}
          onClick={() => setApplyH(!applyH)}
        >
          {applyH ? 'Closing H gate: ON (interference)' : 'Closing H gate: OFF (phase only)'}
        </button>
      </div>
      <figure>
        {phasorCircleSvg(theta, `Relative phase after ${tSteps} T gates`, `φ = ${tSteps}π/4`)()}
        <BarSpectrumSvg
          label="Measurement probabilities with and without interference H"
          max={1}
          bars={[
            { label: 'P(|0⟩)', value: prob0 },
            { label: 'P(|1⟩)', value: prob1, secondary: true }
          ]}
        />
        <figcaption>
          Two T gates equal Clifford S = diag(1, i); odd counts create π/4 non-Clifford angles that drive
          dense rotations when interleaved with H.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Equatorial phase φ', `${(tSteps % 8) * 45}° (${tSteps % 8}π/4)`],
          ['Clifford equivalent', tSteps % 2 === 0 ? 'Yes (Sᵏ)' : 'No (requires T)']
        ]}
      />
    </>
  );
}

const PAULI_NAMES = ['I', 'X', 'Y', 'Z'] as const;
type PauliName = (typeof PAULI_NAMES)[number];
const MUL_TABLE: Record<PauliName, Record<PauliName, { sign: string; op: PauliName }>> = {
  I: {
    I: { sign: '+1', op: 'I' },
    X: { sign: '+1', op: 'X' },
    Y: { sign: '+1', op: 'Y' },
    Z: { sign: '+1', op: 'Z' }
  },
  X: {
    I: { sign: '+1', op: 'X' },
    X: { sign: '+1', op: 'I' },
    Y: { sign: '+i', op: 'Z' },
    Z: { sign: '−i', op: 'Y' }
  },
  Y: {
    I: { sign: '+1', op: 'Y' },
    X: { sign: '−i', op: 'Z' },
    Y: { sign: '+1', op: 'I' },
    Z: { sign: '+i', op: 'X' }
  },
  Z: {
    I: { sign: '+1', op: 'Z' },
    X: { sign: '+i', op: 'Y' },
    Y: { sign: '−i', op: 'X' },
    Z: { sign: '+1', op: 'I' }
  }
};

function PauliAlgebraWidget() {
  const [a, setA] = useState<PauliName>('X');
  const [b, setB] = useState<PauliName>('Y');
  const forward = MUL_TABLE[a][b];
  const backward = MUL_TABLE[b][a];
  const commutes = a === 'I' || b === 'I' || a === b;

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Left factor A"
          value={a}
          options={PAULI_NAMES.map((p) => [p, p])}
          onChange={setA}
        />
        <WidgetSelect
          label="Right factor B"
          value={b}
          options={PAULI_NAMES.map((p) => [p, p])}
          onChange={setB}
        />
      </div>
      <figure>
        {cyclicPauliSvg(a === 'Y' && b === 'X', `Product order ${a} times ${b}`)()}
        <figcaption>
          Cyclic swaps (X→Y→Z) carry +i; reversing swaps carries −i, while I commutes with everything.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          [`Product ${a}·${b}`, `${forward.sign === '+1' ? '' : forward.sign}${forward.op}`],
          [`Reversed ${b}·${a}`, `${backward.sign === '+1' ? '' : backward.sign}${backward.op}`],
          ['Algebraic relation', commutes ? 'Commute ([A,B] = 0)' : 'Anticommute ({A,B} = 0)']
        ]}
      />
    </>
  );
}

function PauliQuotientWidget() {
  const [qubits, setQubits] = useState(2);
  const fullOrder = 4 ** (qubits + 1);
  const quotientOrder = 4 ** qubits;

  return (
    <>
      <WidgetRange label="Number of qubits n" min={1} max={5} value={qubits} onChange={setQubits} />
      <figure>
        <BarSpectrumSvg
          label={`Log10 order comparison between P_${qubits} and projective quotient`}
          max={Math.log10(4 ** 6)}
          bars={[
            { label: 'Full Pₙ (4^{n+1})', value: Math.log10(fullOrder), display: fullOrder.toLocaleString() },
            {
              label: 'Pₙ / Z (4ⁿ)',
              value: Math.log10(quotientOrder),
              display: quotientOrder.toLocaleString(),
              secondary: true
            }
          ]}
        />
        <figcaption>
          Modding out the four-element center {'{±I, ±iI}'} collapses every non-commuting sign to an abelian
          group F₂²ⁿ.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Full group |Pₙ|', fullOrder.toLocaleString()],
          ['Abelian quotient |Pₙ / Z|', quotientOrder.toLocaleString()],
          ['Quotient structure', `Isomorphic to (F₂²)^${qubits}`]
        ]}
      />
    </>
  );
}

function SymplecticEncodingWidget() {
  const [bits, setBits] = useState<[number, number, number, number]>([1, 0, 1, 1]);
  const decode = (x: number, z: number): PauliName => (x ? (z ? 'Y' : 'X') : z ? 'Z' : 'I');
  const toggle = (i: number) =>
    setBits((prev) => prev.map((b, idx) => (idx === i ? 1 - b : b)) as [number, number, number, number]);
  const p1 = decode(bits[0], bits[1]);
  const p2 = decode(bits[2], bits[3]);
  const labels = ['x₁', 'z₁', 'x₂', 'z₂'] as const;

  return (
    <>
      <div className="widget-actions" role="group" aria-label="Symplectic bit vector">
        {bits.map((b, i) => (
          <button
            type="button"
            key={i}
            className="widget-answer"
            aria-pressed={Boolean(b)}
            onClick={() => toggle(i)}
          >
            {labels[i]} = {b}
          </button>
        ))}
      </div>
      <figure>
        <MatrixGridSvg
          label={`Symplectic encoding for ${p1}${p2}`}
          rowHeaders={['X block', 'Z block', 'Operator']}
          colHeaders={['Qubit 1', 'Qubit 2']}
          rows={[
            [
              { text: String(bits[0]), tone: bits[0] ? 'primary' : 'none' },
              { text: String(bits[2]), tone: bits[2] ? 'primary' : 'none' }
            ],
            [
              { text: String(bits[1]), tone: bits[1] ? 'secondary' : 'none' },
              { text: String(bits[3]), tone: bits[3] ? 'secondary' : 'none' }
            ],
            [
              { text: p1, tone: p1 === 'I' ? 'none' : 'primary' },
              { text: p2, tone: p2 === 'I' ? 'none' : 'primary' }
            ]
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Binary vector (x₁,x₂ | z₁,z₂)', `(${bits[0]}, ${bits[2]} | ${bits[1]}, ${bits[3]})`],
          ['Decoded Pauli string', `${p1} ⊗ ${p2}`]
        ]}
      />
    </>
  );
}

const XZ_OF: Record<PauliName, [number, number]> = {
  I: [0, 0],
  X: [1, 0],
  Z: [0, 1],
  Y: [1, 1]
};

function PhaseMod4Widget() {
  const [left, setLeft] = useState<PauliName>('X');
  const [right, setRight] = useState<PauliName>('Y');
  const [lx, lz] = XZ_OF[left];
  const [rx, rz] = XZ_OF[right];
  // Compute i^(lx*lz + rx*rz) * X^lx Z^lz * X^rx Z^rz = (-1)^(lz*rx) * i^(lx*lz + rx*rz - sum_x*sum_z)...
  // Exact 1-qubitHostens exponent in {0,1,2,3} where i^k gives the overall phase:
  const res = MUL_TABLE[left][right];
  const phasePow = res.sign === '+1' ? 0 : res.sign === '+i' ? 1 : res.sign === '−1' ? 2 : 3;

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="First Pauli P₁"
          value={left}
          options={PAULI_NAMES.map((p) => [p, p])}
          onChange={setLeft}
        />
        <WidgetSelect
          label="Second Pauli P₂"
          value={right}
          options={PAULI_NAMES.map((p) => [p, p])}
          onChange={setRight}
        />
      </div>
      <figure>
        {phasorCircleSvg(
          (phasePow * Math.PI) / 2,
          `Mod-4 phase clock at ${res.sign}`,
          `Phase i^${phasePow} = ${res.sign}`
        )()}
        <figcaption>
          Adding Y-counts minus product parities modulo 4 tracks the global factor in Z₄ = {'{1, i, −1, −i}'}.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['XOR bits (x₁⊕x₂, z₁⊕z₂)', `(${lx ^ rx}, ${lz ^ rz})`],
          ['Acquired phase mod 4', `k = ${phasePow} (${res.sign})`],
          ['Full product', `${res.sign === '+1' ? '' : res.sign}${res.op}`]
        ]}
      />
    </>
  );
}

const PROBE_STATES = {
  zerozero: { name: '|00⟩', zz: 1, xx: 0, zi: 1 },
  pluszero: { name: '|+0⟩', zz: 0, xx: 0, zi: 0 },
  bell: { name: 'Bell |Φ⁺⟩', zz: 1, xx: 1, zi: 0 }
} as const;

function PauliHamiltonianWidget() {
  const [stateKey, setStateKey] = useState<keyof typeof PROBE_STATES>('bell');
  const [cXX, setCXX] = useState(-1);
  const [cZZ, setCZZ] = useState(0.5);
  const st = PROBE_STATES[stateKey];
  const termXX = cXX * st.xx;
  const termZZ = cZZ * st.zz;
  const total = termXX + termZZ;

  return (
    <>
      <WidgetSelect
        label="Probe state"
        options={Object.entries(PROBE_STATES).map(([k, v]) => [k as keyof typeof PROBE_STATES, v.name])}
        value={stateKey}
        onChange={setStateKey}
      />
      <WidgetRange label="XX coupling" min={-2} max={2} step={0.5} value={cXX} onChange={setCXX} />
      <WidgetRange label="ZZ coupling" min={-2} max={2} step={0.5} value={cZZ} onChange={setCZZ} />
      <figure>
        <BarSpectrumSvg
          label="Signed term-by-term Pauli energy expectation values"
          max={4}
          signed
          bars={[
            { label: '⟨cₓₓ XX⟩', value: termXX },
            { label: '⟨c_zz ZZ⟩', value: termZZ },
            { label: 'Total ⟨H⟩', value: total, secondary: true }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['⟨XX⟩ / ⟨ZZ⟩', `${st.xx} / ${st.zz}`],
          ['Expectation ⟨H⟩', total.toFixed(2)]
        ]}
      />
    </>
  );
}

const CONJUGATORS = {
  H: { name: 'H (Clifford)', mapX: 'Z', mapZ: 'X', angle: Math.PI / 2, isClifford: true },
  S: { name: 'S (Clifford)', mapX: 'Y', mapZ: 'Z', angle: Math.PI / 2, isClifford: true },
  T: { name: 'T (Non-Clifford)', mapX: '(X + Y)/√2', mapZ: 'Z', angle: Math.PI / 4, isClifford: false }
} as const;

function CliffordNormalizerWidget() {
  const [gate, setGate] = useState<keyof typeof CONJUGATORS>('H');
  const item = CONJUGATORS[gate];

  return (
    <>
      <WidgetSelect
        label="Conjugating unitary U"
        options={Object.entries(CONJUGATORS).map(([k, v]) => [k as keyof typeof CONJUGATORS, v.name])}
        value={gate}
        onChange={setGate}
      />
      <figure>
        {phasorCircleSvg(item.angle, `Equatorial axis image for ${item.name}`, `U X U† = ${item.mapX}`)()}
        <figcaption>
          Clifford normalizers land back on discrete Pauli axes ±X, ±Y, ±Z; T stops halfway between X and Y.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['U X U†', item.mapX],
          ['U Z U†', item.mapZ],
          ['Maps P₁ onto P₁', item.isClifford ? 'Yes (Clifford)' : 'No']
        ]}
      />
    </>
  );
}

function CliffordGeneratorsWidget() {
  const [gate, setGate] = useState<'H1' | 'S1' | 'CNOT12'>('CNOT12');
  const rows =
    gate === 'H1'
      ? [
          ['X₁ → Z₁', 'Z₁ → X₁'],
          ['X₂ → X₂', 'Z₂ → Z₂']
        ]
      : gate === 'S1'
        ? [
            ['X₁ → Y₁', 'Z₁ → Z₁'],
            ['X₂ → X₂', 'Z₂ → Z₂']
          ]
        : [
            ['X₁ → X₁X₂', 'Z₁ → Z₁'],
            ['X₂ → X₂', 'Z₂ → Z₁Z₂']
          ];

  return (
    <>
      <WidgetSelect
        label="Generator U"
        options={[
          ['H1', 'H on qubit 1'],
          ['S1', 'S on qubit 1'],
          ['CNOT12', 'CNOT(1 → 2)']
        ]}
        value={gate}
        onChange={setGate}
      />
      <figure>
        <CircuitLaneSvg
          label={`Conjugation of generators through ${gate}`}
          wires={['q₁', 'q₂']}
          steps={
            gate === 'CNOT12'
              ? [{ type: 'cnot', wire: 0, target: 1, active: true }]
              : [{ type: 'single', wire: 0, label: gate[0], active: true }]
          }
          outputTags={[rows[0][0], rows[1][1]]}
        />
      </figure>
      <WidgetValues
        values={[
          ['U X₁ U† / U Z₁ U†', `${rows[0][0]}, ${rows[0][1]}`],
          ['U X₂ U† / U Z₂ U†', `${rows[1][0]}, ${rows[1][1]}`]
        ]}
      />
    </>
  );
}

function SymplecticIsomorphismWidget() {
  const [pauliTag, setPauliTag] = useState<PauliName>('X');
  const signs =
    pauliTag === 'I'
      ? ['+', '+']
      : pauliTag === 'X'
        ? ['+', '−']
        : pauliTag === 'Z'
          ? ['−', '+']
          : ['−', '−'];

  return (
    <>
      <WidgetSelect
        label="Pre-applied Pauli frame"
        options={PAULI_NAMES.map((p) => [p, `Apply ${p} before H`])}
        value={pauliTag}
        onChange={setPauliTag}
      />
      <figure>
        <MatrixGridSvg
          label={`Symplectic matrix of H with Pauli prefix ${pauliTag}`}
          rowHeaders={['Image X', 'Image Z']}
          colHeaders={['x', 'z', 'Sign']}
          rows={[
            [
              { text: '0', tone: 'none' },
              { text: '1', tone: 'primary' },
              { text: signs[0], tone: signs[0] === '−' ? 'secondary' : 'primary' }
            ],
            [
              { text: '1', tone: 'primary' },
              { text: '0', tone: 'none' },
              { text: signs[1], tone: signs[1] === '−' ? 'secondary' : 'primary' }
            ]
          ]}
        />
        <figcaption>
          Notice the 2×2 symplectic matrix [[0,1],[1,0]] stays identical across all four Pauli prefixes—only
          the sign column changes!
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Quotient element in Sp(2, F₂)', '[[0, 1], [1, 0]] (fixed)'],
          ['Sign bits (r_X, r_Z)', `(${signs[0]}, ${signs[1]})`]
        ]}
      />
    </>
  );
}

function CnotSwapSynthesisWidget() {
  const [step, setStep] = useState(0);
  const [b1, setB1] = useState(1);
  const [b2, setB2] = useState(0);
  const trace: [number, number][] = [[b1, b2]];
  trace.push([trace[0][0], trace[0][0] ^ trace[0][1]]);
  trace.push([trace[1][0] ^ trace[1][1], trace[1][1]]);
  trace.push([trace[2][0], trace[2][0] ^ trace[2][1]]);
  const cur = trace[step];

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Initial bits (q₁q₂)"
          value={`${b1}${b2}`}
          options={[
            ['00', '00'],
            ['01', '01'],
            ['10', '10'],
            ['11', '11']
          ]}
          onChange={(val) => {
            setB1(Number(val[0]));
            setB2(Number(val[1]));
          }}
        />
      </div>
      <WidgetRange label="CNOT synthesis step" min={0} max={3} value={step} onChange={setStep} />
      <figure>
        <CircuitLaneSvg
          label={`CNOT SWAP decomposition step ${step} on ${b1}${b2}`}
          wires={[`q₁ |${b1}⟩`, `q₂ |${b2}⟩`]}
          steps={[
            { type: 'cnot', wire: 0, target: 1, active: step === 1 },
            { type: 'cnot', wire: 1, target: 0, active: step === 2 },
            { type: 'cnot', wire: 0, target: 1, active: step === 3 }
          ]}
          outputTags={[`q₁=${cur[0]}`, `q₂=${cur[1]}`]}
        />
      </figure>
      <WidgetValues
        values={[
          ['State after step', `|${cur[0]}${cur[1]}⟩`],
          ['Full 3-CNOT output', `|${trace[3][0]}${trace[3][1]}⟩ = |${b2}${b1}⟩`]
        ]}
      />
    </>
  );
}

function CliffordSamplingWidget() {
  const [n, setN] = useState(2);
  const [v1Idx, setV1Idx] = useState(0);
  const vectors = ['(1, 0)', '(0, 1)', '(1, 1)'] as const;
  const partners = [
    ['(0, 1)', '(1, 1)'],
    ['(1, 0)', '(1, 1)'],
    ['(1, 0)', '(0, 1)']
  ][v1Idx];
  const cliffordOrder = (k: number) => {
    let prod = 2 ** (k * k + 2 * k);
    for (let j = 1; j <= k; j++) prod *= 4 ** j - 1;
    return prod;
  };

  return (
    <>
      <WidgetRange label="Qubits n" min={1} max={3} value={n} onChange={setN} />
      <WidgetSelect
        label="First symplectic vector (1-qubit slice)"
        options={vectors.map((v, i) => [i, v])}
        value={v1Idx}
        onChange={setV1Idx}
      />
      <figure>
        <NetworkGraphSvg
          label={`Compatible symplectic partners for ${vectors[v1Idx]}`}
          height={180}
          nodes={[
            { id: 'v0', x: 90, y: 120, label: '(1,0)', highlight: v1Idx === 0 ? 'secondary' : 'primary' },
            { id: 'v1', x: 180, y: 45, label: '(0,1)', highlight: v1Idx === 1 ? 'secondary' : 'primary' },
            { id: 'v2', x: 270, y: 120, label: '(1,1)', highlight: v1Idx === 2 ? 'secondary' : 'primary' }
          ]}
          edges={[0, 1, 2]
            .filter((idx) => idx !== v1Idx)
            .map((idx) => ({ from: v1Idx, to: idx, label: 'ω = 1', active: true }))}
        />
      </figure>
      <WidgetValues
        values={[
          ['Compatible second partners', partners.join(', ')],
          [`Group size |Cl_${n}|`, cliffordOrder(n).toLocaleString()],
          ['Symplectic pairs per 1-qubit', '3 × 2 = 6']
        ]}
      />
    </>
  );
}

export const PAULI_CLIFFORD_WIDGETS = {
  universalPhase: {
    title: 'Rotate phase with T and H',
    Component: UniversalPhaseWidget,
    check: {
      question: 'Which smallest power of T returns inside the Clifford group?',
      options: [
        { label: 'T² = S', correct: true, feedback: 'Two π/4 steps produce a π/2 phase gate S.' },
        { label: 'T³', feedback: 'Odd powers stay half-way between Clifford axes.' }
      ]
    }
  },
  pauliAlgebra: {
    title: 'Multiply single-qubit Paulis',
    Component: PauliAlgebraWidget,
    check: {
      question: 'How does swapping X and Y affect their product?',
      options: [
        {
          label: 'YX = −iZ negates XY = +iZ',
          correct: true,
          feedback: 'Distinct non-identity Paulis anticommute.'
        },
        { label: 'YX equals XY', feedback: 'Only powers of the same Pauli or identity commute.' }
      ]
    }
  },
  pauliQuotient: {
    title: 'Inspect the central quotient Pₙ / Z(Pₙ)',
    Component: PauliQuotientWidget,
    check: {
      question: 'Why does modding out phases {±1, ±i} turn Pₙ into an abelian group?',
      options: [
        {
          label: 'Because all commutators PQP⁻¹Q⁻¹ = ±I belong to the center',
          correct: true,
          feedback: 'Quotienting out commutators identifies +PQ and −PQ.'
        },
        {
          label: 'Because every Pauli has order four',
          feedback: 'Every n-qubit Pauli squares to +I or −I (Hermitian up to i).'
        }
      ]
    }
  },
  symplecticEncoding: {
    title: 'Encode Paulis as (x | z) bit pairs',
    Component: SymplecticEncodingWidget,
    check: {
      question: 'Which bit pair encodes the Hermitian operator Y = iXZ?',
      options: [
        { label: '(1, 1)', correct: true, feedback: 'Y carries both an X flip bit and a Z phase bit.' },
        { label: '(1, 0)', feedback: '(1, 0) encodes Pauli X.' }
      ]
    }
  },
  phaseMod4: {
    title: 'Track mod-4 phase acquisition',
    Component: PhaseMod4Widget,
    check: {
      question: 'Why is mod-2 arithmetic insufficient for full Pauli products?',
      options: [
        {
          label: 'Because phases span {1, i, −1, −i}, requiring modulo-4 tracking',
          correct: true,
          feedback: 'Factors of i multiply in Z₄ before reducing back to real ±1 for commuting products.'
        },
        {
          label: 'Because XOR only works for one qubit',
          feedback: 'Bitwise XOR scales to arbitrary qubits; phase needs mod 4.'
        }
      ]
    }
  },
  pauliHamiltonian: {
    title: 'Decompose Hamiltonian expectation values',
    Component: PauliHamiltonianWidget,
    check: {
      question: 'Why does measuring ⟨H⟩ split into term-by-term expectations?',
      options: [
        {
          label: 'Expectation Tr(ρ H) is linear in sums of Pauli strings',
          correct: true,
          feedback: 'Linearity lets each Pauli term be measured separately even when terms do not commute.'
        },
        { label: 'Because all Pauli terms commute', feedback: 'Hamiltonian terms frequently anticommute.' }
      ]
    }
  },
  cliffordNormalizer: {
    title: 'Test normalizer action U P U†',
    Component: CliffordNormalizerWidget,
    check: {
      question: 'What makes a unitary Clifford rather than merely unitary?',
      options: [
        {
          label: 'Conjugating any Pauli yields another single Pauli up to phase',
          correct: true,
          feedback: 'T maps X to (X+Y)/√2, which leaves the Pauli group.'
        },
        {
          label: 'Determinant equal to 1',
          feedback: 'Unit determinant alone does not preserve discrete Pauli axes.'
        }
      ]
    }
  },
  cliffordGenerators: {
    title: 'Propagate operators through H, S, CNOT',
    Component: CliffordGeneratorsWidget,
    check: {
      question: 'Which single-qubit Pauli spreads from control to target under CNOT(1→2)?',
      options: [
        {
          label: 'X₁ spreads to X₁X₂',
          correct: true,
          feedback: 'X spreads control-to-target, whereas Z spreads target-to-control.'
        },
        { label: 'Z₁ spreads to Z₁Z₂', feedback: 'Z₁ stays Z₁; Z₂ kicks back to Z₁Z₂.' }
      ]
    }
  },
  symplecticIsomorphism: {
    title: 'Compare Clifford gates and Sp(2, F₂)',
    Component: SymplecticIsomorphismWidget,
    check: {
      question: 'How many 1-qubit Cliffords (mod phases) share one 2×2 symplectic matrix?',
      options: [
        {
          label: '4 (one for each Pauli sign-bit mask)',
          correct: true,
          feedback: 'The kernel of Clₙ → Sp(2n, F₂) up to global phase is Pₙ / center.'
        },
        {
          label: 'Only 1',
          feedback: 'Applying X, Y, or Z preserves the symplectic matrix while flipping stabilizer signs.'
        }
      ]
    }
  },
  cnotSwapSynthesis: {
    title: 'Synthesize SWAP with three CNOTs',
    Component: CnotSwapSynthesisWidget,
    check: {
      question: 'What are the intermediate bits after the first CNOT(1→2) on |10⟩?',
      options: [
        {
          label: '|11⟩',
          correct: true,
          feedback: 'Control bit 1 flips target 0 to 1, preparing for control from 2.'
        },
        { label: '|01⟩', feedback: 'Two more CNOTs are required to complete the bit exchange.' }
      ]
    }
  },
  cliffordSampling: {
    title: 'Sample symplectic Clifford pairs',
    Component: CliffordSamplingWidget,
    check: {
      question: 'How does uniform Clifford sampling avoid exponential enumeration?',
      options: [
        {
          label: 'Choose random symplectic bases step-by-step and factor by transvections',
          correct: true,
          feedback: 'Choosing valid anticommuting pairs takes O(n²) work per qubit.'
        },
        {
          label: 'Draw random Haar unitaries and round them',
          feedback: 'Random unitaries lie outside the discrete Clifford normalizer.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
void CLIFFORD_T_GATES;
