import { useState } from 'react';
import { WidgetRange, WidgetSelect, WidgetValues, type WidgetSpec } from './WidgetParts';
import { BarSpectrumSvg, CurvePlotSvg, MatrixGridSvg, NetworkGraphSvg } from './WidgetSvgPrimitives';
import { dispersivePeaksSvg, energyLadderSvg } from './diagramGraphics';

function QuantifierGridWidget() {
  const [order, setOrder] = useState<'forallExists' | 'existsForall'>('forallExists');
  const [xChoice, setXChoice] = useState(2);
  const grid = [1, 2, 3, 4];

  return (
    <>
      <WidgetSelect
        label="Quantifier order over {1, 2, 3, 4}"
        options={[
          ['forallExists', '∀x ∃y : y > x (on {1..4})'],
          ['existsForall', '∃y ∀x : y ≥ x']
        ]}
        value={order}
        onChange={setOrder}
      />
      <WidgetRange label="Adversary test choice" min={1} max={4} value={xChoice} onChange={setXChoice} />
      <figure>
        <MatrixGridSvg
          label={`Winning predicate table for ${order}`}
          rowHeaders={grid.map((r) => `x = ${r}`)}
          colHeaders={grid.map((c) => `y = ${c}`)}
          rows={grid.map((x) =>
            grid.map((y) => {
              const ok = order === 'forallExists' ? y > x : y >= x;
              return {
                text: ok ? '✓' : '✗',
                tone: x === xChoice ? (ok ? 'primary' : 'secondary') : ok ? 'none' : 'muted'
              };
            })
          )}
        />
        <figcaption>
          On {'{1,2,3,4}'}, row x = 4 has no strictly larger y, disproving ∀x∃y (y &gt; x), whereas column y =
          4 wins every row for y ≥ x!
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          [
            'Claim truth on {1..4}',
            order === 'forallExists' ? 'False (counterexample x = 4)' : 'True (witness y = 4)'
          ]
        ]}
      />
    </>
  );
}

function ProofStrategyWidget() {
  const [n, setN] = useState(5);
  const sq = n * n;
  const nOdd = n % 2 === 1;
  const [mode, setMode] = useState<'direct' | 'contra'>('contra');

  return (
    <>
      <WidgetSelect
        label="Proof direction for (n² even ⇒ n even)"
        options={[
          ['contra', 'Contrapositive (n odd ⇒ n² odd)'],
          ['direct', 'Direct root check on n²']
        ]}
        value={mode}
        onChange={setMode}
      />
      <WidgetRange label="Integer n" min={1} max={8} value={n} onChange={setN} />
      <figure>
        <NetworkGraphSvg
          label={`Proof inference flow for n = ${n}`}
          height={150}
          nodes={[
            {
              id: 'p',
              x: 75,
              y: 75,
              label: nOdd ? 'n odd' : 'n even',
              highlight: nOdd && mode === 'contra' ? 'secondary' : 'primary'
            },
            { id: 'mid', x: 180, y: 75, label: `n² = ${sq}`, highlight: 'primary' },
            { id: 'q', x: 285, y: 75, label: sq % 2 === 0 ? 'n² even' : 'n² odd', highlight: 'secondary' }
          ]}
          edges={[
            { from: 0, to: 1, label: 'square', active: true },
            { from: 1, to: 2, label: 'mod 2', active: true }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Implication tested', mode === 'contra' ? '¬Q (n odd) ⇒ ¬P (n² odd)' : 'P (n² even) ⇒ Q (n even)'],
          ['Parity', `n is ${nOdd ? 'odd' : 'even'}; n² is ${sq % 2 === 0 ? 'even' : 'odd'}`]
        ]}
      />
    </>
  );
}

function InductionStructureWidget() {
  const [kind, setKind] = useState<'weak' | 'strong'>('strong');

  return (
    <>
      <WidgetSelect
        label="Induction structure"
        options={[
          ['weak', 'Ordinary (weak): ∑ odd numbers → (n+1)² uses n'],
          ['strong', 'Strong: Factoring 12 = 3 × 4 uses arbitrary < 12']
        ]}
        value={kind}
        onChange={setKind}
      />
      <figure>
        <NetworkGraphSvg
          label={`Inductive dependency graph (${kind})`}
          height={175}
          nodes={
            kind === 'weak'
              ? [
                  { id: 's1', x: 64, y: 90, label: 'P(1)', highlight: 'primary' },
                  { id: 's2', x: 142, y: 90, label: 'P(2)', highlight: 'primary' },
                  { id: 's3', x: 220, y: 90, label: 'P(3)', highlight: 'primary' },
                  { id: 's4', x: 298, y: 90, label: 'P(4)', highlight: 'secondary' }
                ]
              : [
                  { id: 'n12', x: 180, y: 40, label: '12', highlight: 'secondary' },
                  { id: 'n3', x: 96, y: 120, label: '3 (prime)', highlight: 'primary' },
                  { id: 'n4', x: 264, y: 120, label: '4 = 2×2', highlight: 'primary' }
                ]
          }
          edges={
            kind === 'weak'
              ? [
                  { from: 0, to: 1, active: true },
                  { from: 1, to: 2, active: true },
                  { from: 2, to: 3, active: true }
                ]
              : [
                  { from: 1, to: 0, label: 'divisor', active: true },
                  { from: 2, to: 0, label: 'divisor', active: true }
                ]
          }
        />
      </figure>
      <WidgetValues
        values={[
          [
            'Hypothesis needed for target step',
            kind === 'weak' ? 'Immediate predecessor P(n−1) only' : 'All prior cases k < n'
          ]
        ]}
      />
    </>
  );
}

function LcResonatorWidget() {
  const [inductanceNh, setInductanceNh] = useState(10);
  const [capFf, setCapFf] = useState(100);
  const freqGhz = 1e9 / (2 * Math.PI * Math.sqrt(inductanceNh * 1e-9 * capFf * 1e-15)) / 1e9;
  const fText = freqGhz.toFixed(2);

  return (
    <>
      <WidgetRange
        label="Inductance L (nH)"
        min={4}
        max={20}
        value={inductanceNh}
        onChange={setInductanceNh}
      />
      <WidgetRange
        label="Capacitance C (fF)"
        min={50}
        max={200}
        step={10}
        value={capFf}
        onChange={setCapFf}
      />
      <figure>
        {energyLadderSvg(
          [`½ · ${fText} GHz`, `3/2 · ${fText} GHz`, `5/2 · ${fText} GHz`],
          false,
          `Quantum LC resonator ladder with photon frequency ${fText} GHz`
        )()}
      </figure>
      <WidgetValues
        values={[
          ['Resonance f₀ = 1/(2π√LC)', `${fText} GHz`],
          ['Uniform photon step hf₀', `${fText} GHz`]
        ]}
      />
    </>
  );
}

function TransmonLeakageWidget() {
  const [pulseNs, setPulseNs] = useState(8);
  const [alphaMhz, setAlphaMhz] = useState(250);
  // Rough spectral overlap scaling: (linewidth / alpha)^2 where linewidth ~ 500 MHz / pulseNs
  const linewidth = 500 / pulseNs;
  const leakageProb = Math.min(0.45, (linewidth / alphaMhz) ** 2 * 0.15);

  return (
    <>
      <WidgetRange
        label="Anharmonicity |α|/2π (MHz)"
        min={100}
        max={350}
        step={25}
        value={alphaMhz}
        onChange={setAlphaMhz}
      />
      <WidgetRange
        label="Control pulse width σ (ns)"
        min={3}
        max={20}
        value={pulseNs}
        onChange={setPulseNs}
      />
      <figure>
        {energyLadderSvg(
          ['0 GHz', '6.075 GHz', `+${(6.075 - alphaMhz / 1000).toFixed(3)} GHz`],
          true,
          `Transmon ladder with ${alphaMhz} MHz anharmonicity`
        )()}
        <BarSpectrumSvg
          label="Control drive spectral leakage into |2⟩"
          max={0.5}
          bars={[
            { label: 'Desired |0⟩↔|1⟩', value: 0.45 },
            {
              label: 'Leakage |1⟩→|2⟩',
              value: leakageProb,
              display: `${(100 * leakageProb).toFixed(1)}%`,
              secondary: true
            }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Spectral bandwidth ~1/(2πσ)', `${Math.round(linewidth)} MHz`],
          ['Estimated |2⟩ leakage proxy', `${(100 * leakageProb).toFixed(1)}%`]
        ]}
      />
    </>
  );
}

function DispersiveReadoutWidget() {
  const [state, setState] = useState<0 | 1>(0);
  const [chiMhz, setChiMhz] = useState(10);

  return (
    <>
      <div className="widget-actions">
        <button
          type="button"
          className="widget-answer"
          aria-pressed={state === 0}
          onClick={() => setState(0)}
        >
          Qubit in |0⟩
        </button>
        <button
          type="button"
          className="widget-answer"
          aria-pressed={state === 1}
          onClick={() => setState(1)}
        >
          Qubit in |1⟩
        </button>
      </div>
      <WidgetRange label="Dispersive shift χ/2π (MHz)" min={2} max={15} value={chiMhz} onChange={setChiMhz} />
      <figure>{dispersivePeaksSvg(state)()}</figure>
      <WidgetValues
        values={[
          ['Cavity frequency shift', `${state === 0 ? '−' : '+'}${chiMhz} MHz`],
          ['Peak separation 2χ', `${2 * chiMhz} MHz`]
        ]}
      />
    </>
  );
}

function KnillLaflammeWidget() {
  const [code, setCode] = useState<'3rep' | '2parity'>('3rep');
  const valid = code === '3rep';

  return (
    <>
      <WidgetSelect
        label="Code and single-qubit X errors"
        options={[
          ['3rep', '3-qubit repetition code: corrects {I, X₁, X₂, X₃}'],
          ['2parity', '2-qubit parity {|00⟩, |11⟩}: cannot distinguish X₁ vs X₂']
        ]}
        value={code}
        onChange={setCode}
      />
      <figure>
        <MatrixGridSvg
          label="Knill-Laflamme inner product matrix P E_a^dag E_b P = c_ab P"
          rowHeaders={['E₁=X₁', 'E₂=X₂']}
          colHeaders={['E₁=X₁', 'E₂=X₂']}
          rows={
            valid
              ? [
                  [
                    { text: 'P (diag)', tone: 'primary' },
                    { text: '0 (orthog)', tone: 'primary' }
                  ],
                  [
                    { text: '0 (orthog)', tone: 'primary' },
                    { text: 'P (diag)', tone: 'primary' }
                  ]
                ]
              : [
                  [
                    { text: 'P', tone: 'primary' },
                    { text: '≠ scalar·P', tone: 'secondary' }
                  ],
                  [
                    { text: '≠ scalar·P', tone: 'secondary' },
                    { text: 'P', tone: 'primary' }
                  ]
                ]
          }
        />
        <figcaption>
          On the 2-qubit parity code, X₁|00⟩ = X₂|11⟩ = |10⟩, violating P X₁†X₂ P ∝ P because logical flips
          mix!
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          [
            'KL conditions satisfied',
            valid ? 'Yes (syndrome subspaces disjoint)' : 'No (X₁ and X₂ collide logically)'
          ]
        ]}
      />
    </>
  );
}

const STEANE_PARITY = [
  [0, 0, 0, 1, 1, 1, 1], // qubits 4,5,6,7
  [0, 1, 1, 0, 0, 1, 1], // qubits 2,3,6,7
  [1, 0, 1, 0, 1, 0, 1] // qubits 1,3,5,7
] as const;

function SteaneCodeWidget() {
  const [errQubit, setErrQubit] = useState(5); // 1..7 or 0 for none
  const s = errQubit === 0 ? [0, 0, 0] : STEANE_PARITY.map((row) => row[errQubit - 1]);
  const decoded = s[0] * 4 + s[1] * 2 + s[2];

  return (
    <>
      <WidgetRange
        label="Injected single-qubit error (0 = none)"
        min={0}
        max={7}
        value={errQubit}
        onChange={setErrQubit}
      />
      <figure>
        <MatrixGridSvg
          label={`Steane [[7,1,3]] parity check matrix H with error on qubit ${errQubit}`}
          rowHeaders={['g₁ (4567)', 'g₂ (2367)', 'g₃ (1357)']}
          colHeaders={['q₁', 'q₂', 'q₃', 'q₄', 'q₅', 'q₆', 'q₇']}
          rows={STEANE_PARITY.map((row, r) =>
            row.map((bit, c) => ({
              text: String(bit),
              tone: c + 1 === errQubit && bit ? 'secondary' : s[r] && bit ? 'primary' : 'none'
            }))
          )}
        />
        <figcaption>
          The 3-bit Hamming syndrome reads out the exact binary index (4s₁ + 2s₂ + s₃) of any single X or Z
          error.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Syndrome bits (g₁g₂g₃)', s.join('')],
          ['Decoded error site', decoded ? `Qubit ${decoded}` : 'No error']
        ]}
      />
    </>
  );
}

function SurfaceCodeSyndromesWidget() {
  const [errType, setErrType] = useState<'data' | 'meas'>('data');

  return (
    <>
      <WidgetSelect
        label="Surface code space-time fault"
        options={[
          ['data', 'Data qubit flip in round 2 (spatial pair)'],
          ['meas', 'Ancilla measurement readout glitch in round 2 (timelike pair)']
        ]}
        value={errType}
        onChange={setErrType}
      />
      <figure>
        <MatrixGridSvg
          label={`Space-time syndrome detection grid for ${errType} error`}
          rowHeaders={['Round t=1', 'Round t=2', 'Round t=3']}
          colHeaders={['Check A', 'Check B', 'Check C']}
          rows={
            errType === 'data'
              ? [
                  [
                    { text: '0', tone: 'none' },
                    { text: '0', tone: 'none' },
                    { text: '0', tone: 'none' }
                  ],
                  [
                    { text: '●', tone: 'secondary' },
                    { text: '●', tone: 'secondary' },
                    { text: '0', tone: 'none' }
                  ],
                  [
                    { text: '0', tone: 'none' },
                    { text: '0', tone: 'none' },
                    { text: '0', tone: 'none' }
                  ]
                ]
              : [
                  [
                    { text: '0', tone: 'none' },
                    { text: '0', tone: 'none' },
                    { text: '0', tone: 'none' }
                  ],
                  [
                    { text: '0', tone: 'none' },
                    { text: '●', tone: 'secondary' },
                    { text: '0', tone: 'none' }
                  ],
                  [
                    { text: '0', tone: 'none' },
                    { text: '●', tone: 'secondary' },
                    { text: '0', tone: 'none' }
                  ]
                ]
          }
        />
        <figcaption>
          Two adjacent defects in the same round match horizontally across space (data error); two defects
          across rounds t and t+1 match vertically in time (measurement fault).
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          [
            'Defect geometry',
            errType === 'data' ? 'Spatial edge (A ↔ B in round 2)' : 'Timelike edge (Check B: t=2 ↔ t=3)'
          ],
          [
            'Decoder conclusion',
            errType === 'data' ? 'Apply data flip recovery' : 'Ignore transient readout spike'
          ]
        ]}
      />
    </>
  );
}

function RelaxationRamseyWidget() {
  const [time, setTime] = useState(15);
  const [staticNoise, setStaticNoise] = useState(0.5);
  const t1 = 40;
  const t2Star = 12 / (0.4 + staticNoise);
  const t2Echo = 28;
  const pT1 = Math.exp(-time / t1);
  const pRamsey = Math.exp(-((time / t2Star) ** 2));
  const pEcho = Math.exp(-time / t2Echo);

  return (
    <>
      <WidgetRange label="Delay t (μs)" min={0} max={50} value={time} onChange={setTime} />
      <WidgetRange
        label="Slow frequency drift amplitude"
        min={0}
        max={1.5}
        step={0.25}
        value={staticNoise}
        onChange={setStaticNoise}
      />
      <figure>
        <CurvePlotSvg
          label="Population T1, Ramsey T2*, and Hahn Echo T2 decay curves"
          xLabel="Delay time t (μs)"
          yLabel="Contrast"
          xMin={0}
          xMax={50}
          yMin={0}
          yMax={1}
          xTicks={[
            [0, '0'],
            [25, '25'],
            [50, '50']
          ]}
          yTicks={[
            [0, '0'],
            [0.5, '0.5'],
            [1, '1']
          ]}
          series={[
            {
              points: Array.from({ length: 26 }, (_, i) => [i * 2, Math.exp(-(i * 2) / t1)] as const)
            },
            {
              secondary: true,
              points: Array.from(
                { length: 26 },
                (_, i) => [i * 2, Math.exp(-(((i * 2) / t2Star) ** 2))] as const
              )
            }
          ]}
          marker={{ x: time, y: pRamsey, text: `T₂*=${(100 * pRamsey).toFixed(0)}%`, secondary: true }}
        />
      </figure>
      <WidgetValues
        values={[
          ['T₁ population survival', `${(100 * pT1).toFixed(1)}%`],
          ['Ramsey coherence (T₂*)', `${(100 * pRamsey).toFixed(1)}%`],
          ['Hahn Echo coherence (T₂)', `${(100 * pEcho).toFixed(1)}%`]
        ]}
      />
    </>
  );
}

function RandomizedBenchmarkingWidget() {
  const [p, setP] = useState(0.985);
  const [lengthM, setLengthM] = useState(60);
  const epc = (1 - p) / 2;
  const survival = 0.45 * p ** lengthM + 0.5;

  return (
    <>
      <WidgetRange
        label="Depolarizing parameter p"
        min={0.95}
        max={0.999}
        step={0.003}
        value={p}
        onChange={setP}
        formatValue={(v) => v.toFixed(3)}
      />
      <WidgetRange
        label="Clifford sequence length m"
        min={5}
        max={120}
        step={5}
        value={lengthM}
        onChange={setLengthM}
      />
      <figure>
        <CurvePlotSvg
          label="Randomized benchmarking survival decay F(m) = A p^m + 0.5"
          xLabel="Sequence depth m"
          yLabel="Survival F(m)"
          xMin={0}
          xMax={120}
          yMin={0.45}
          yMax={1}
          thresholdY={{ y: 0.5, label: '0.5 floor' }}
          xTicks={[
            [0, '0'],
            [60, '60'],
            [120, '120']
          ]}
          yTicks={[
            [0.5, '0.5'],
            [0.75, '0.75'],
            [1, '1.0']
          ]}
          series={[
            {
              points: Array.from({ length: 25 }, (_, i) => [i * 5, 0.45 * p ** (i * 5) + 0.5] as const)
            }
          ]}
          marker={{ x: lengthM, y: survival, text: `${(100 * survival).toFixed(1)}%` }}
        />
      </figure>
      <WidgetValues
        values={[
          ['Error per Clifford (1−p)/2', `${(100 * epc).toFixed(3)}%`],
          [`Survival at m = ${lengthM}`, `${(100 * survival).toFixed(2)}%`]
        ]}
      />
    </>
  );
}

export const PROOFS_PHYSICS_QEC_NOISE_WIDGETS = {
  quantifierGrid: {
    title: 'Test ∀x∃y versus ∃y∀x on a finite grid',
    Component: QuantifierGridWidget,
    check: {
      question: 'What kind of object suffices to refute a universal statement ∀x P(x)?',
      options: [
        {
          label: 'One single counterexample x where P(x) fails',
          correct: true,
          feedback: 'Here x = 4 alone disproves ∀x∃y (y > x) on {1..4}.'
        },
        {
          label: 'Showing P(x) fails for every x',
          feedback: 'Only existential statements require checking the entire domain to refute.'
        }
      ]
    }
  },
  proofStrategies: {
    title: 'Compare direct and contrapositive proofs',
    Component: ProofStrategyWidget,
    check: {
      question: 'Why does proving ¬Q ⇒ ¬P establish P ⇒ Q?',
      options: [
        {
          label: 'They are logically equivalent truth tables (a false Q cannot follow a true P)',
          correct: true,
          feedback: 'Contraposition flips both hypothesis and conclusion alongside negation.'
        },
        {
          label: 'It actually proves the converse Q ⇒ P',
          feedback: 'The converse Q ⇒ P is independent and need not hold.'
        }
      ]
    }
  },
  inductionModes: {
    title: 'Compare ordinary and strong induction',
    Component: InductionStructureWidget,
    check: {
      question: 'Why does proving fundamental prime factorization require strong induction?',
      options: [
        {
          label: 'A composite n = a × b splits into factors far smaller than n − 1',
          correct: true,
          feedback: 'Knowing only P(n−1) tells us nothing about divisors a, b of n.'
        },
        {
          label: 'Because base cases start at 12',
          feedback: 'Base cases still start at the smallest valid integers.'
        }
      ]
    }
  },
  lcResonator: {
    title: 'Tune an LC resonator energy ladder',
    Component: LcResonatorWidget,
    check: {
      question: 'Can a single fixed-frequency photon excite |1⟩ → |2⟩ without anharmonicity?',
      options: [
        {
          label: 'Yes; evenly spaced levels mean |0⟩→|1⟩ and |1⟩→|2⟩ share frequency f₀',
          correct: true,
          feedback: 'Equidistant levels prevent isolating a two-level computational qubit.'
        },
        {
          label: 'No; selection rules forbid |1⟩→|2⟩ in harmonic oscillators',
          feedback: 'Dipole matrix elements allow adjacent ladder transitions.'
        }
      ]
    }
  },
  transmonLeakage: {
    title: 'Explore transmon anharmonicity and leakage',
    Component: TransmonLeakageWidget,
    check: {
      question: 'Why do shorter, faster drive pulses increase |2⟩ leakage?',
      options: [
        {
          label: 'Fourier uncertainty broadens pulse frequency width ~ 1/σ enough to overlap ω₁₂ = ω₀₁ + α',
          correct: true,
          feedback: 'DRAG pulse shaping carves a spectral notch at ω₁₂ to cancel leakage.'
        },
        {
          label: 'Longer pulses have wider bandwidth',
          feedback: 'Longer duration narrows frequency bandwidth.'
        }
      ]
    }
  },
  dispersiveReadout: {
    title: 'Measure qubit state via dispersive χ-shift',
    Component: DispersiveReadoutWidget,
    check: {
      question: 'How does measuring the far-detuned cavity distinguish |0⟩ from |1⟩?',
      options: [
        {
          label: 'The qubit shifts resonator resonance by ±χ, changing reflected probe phase and amplitude',
          correct: true,
          feedback: 'In the dispersive limit g ≪ |Δ|, H contains χ σ_z a†a.'
        },
        {
          label: 'The cavity destroys the qubit by absorbing a photon from |1⟩ directly',
          feedback: 'Far detuning suppresses direct energy exchange, enabling QND readout.'
        }
      ]
    }
  },
  knillLaflamme: {
    title: 'Check the Knill-Laflamme recovery conditions',
    Component: KnillLaflammeWidget,
    check: {
      question: 'Why can distinct syndromes still fail recovery if α_ab fails to be a pure scalar?',
      options: [
        {
          label:
            'If P Eₐ†E_b P depends on the logical state, measurement leaks or distorts quantum information',
          correct: true,
          feedback: 'The scalar c_ab guarantees zero logical measurement back-action.'
        },
        {
          label: 'Diagonal errors always cause uncorrectable phase flips',
          feedback: 'Wait-and-correct works precisely when off-logical matrix elements vanish.'
        }
      ]
    }
  },
  steaneCode: {
    title: 'Decode syndromes in the [[7,1,3]] Steane code',
    Component: SteaneCodeWidget,
    check: {
      question: 'Why do the X and Z stabilizers of the Steane code commute automatically?',
      options: [
        {
          label: 'The Hamming parity rows satisfy H · Hᵀ = 0 mod 2 (self-orthogonal dual-containing code)',
          correct: true,
          feedback: 'Every pair of rows overlaps on an even number (0 or 2) of qubits.'
        },
        {
          label: 'Because X and Z checks sit on separate qubits',
          feedback: 'Every check spans 4 of the same 7 physical qubits.'
        }
      ]
    }
  },
  surfaceSyndromes: {
    title: 'Decode space-time surface code defects',
    Component: SurfaceCodeSyndromesWidget,
    check: {
      question: 'Why must a surface code repeat stabilizer rounds instead of measuring checks once?',
      options: [
        {
          label:
            'To separate single-round ancilla readout flips (timelike pairs) from persistent data errors',
          correct: true,
          feedback: 'Repeating d rounds makes fault-tolerant matching robust in 3D space-time.'
        },
        {
          label: 'Because stabilizer circuits erase the logical state after one round',
          feedback: 'Non-destructive syndrome rounds preserve the encoded logical qubit.'
        }
      ]
    }
  },
  relaxationRamsey: {
    title: 'Compare T₁, Ramsey T₂*, and Hahn Echo T₂',
    Component: RelaxationRamseyWidget,
    check: {
      question: 'Why does Hahn Echo T₂ exceed Ramsey T₂* in the presence of slow frequency drift?',
      options: [
        {
          label: 'A midpoint π pulse reverses static detuning phase before the second free-evolution window',
          correct: true,
          feedback:
            'Refocusing removes quasi-static inhomogeneous broadening while irreversible noise remains.'
        },
        {
          label: 'The π pulse restores lost energy photons into |1⟩',
          feedback: 'Energy relaxation T₁ limits echo as T₂ ≤ 2T₁.'
        }
      ]
    }
  },
  randomizedBench: {
    title: 'Fit Randomized Benchmarking survival curves',
    Component: RandomizedBenchmarkingWidget,
    check: {
      question: 'Why can Randomized Benchmarking measure tiny gate errors reliably despite noisy readout?',
      options: [
        {
          label: 'SPAM errors change amplitude A only, leaving the exponential decay base p untouched',
          correct: true,
          feedback: 'Twirling over random Cliffords maps gate error cleanly onto decay rate p^m.'
        },
        {
          label: 'Because Clifford circuits cancel all SPAM noise at m = 0',
          feedback: 'SPAM affects m = 0 as much as long m, factoring cleanly out of the slope.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
