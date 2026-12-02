import { useState } from 'react';
import {
  PlaneArrow,
  VectorPlane,
  WidgetRange,
  WidgetSelect,
  WidgetValues,
  type WidgetSpec
} from './WidgetParts';
import { BarSpectrumSvg, CircuitLaneSvg, CurvePlotSvg, NetworkGraphSvg } from './WidgetSvgPrimitives';
import { butterfly4Svg } from './diagramGraphics';

function ConditioningSolveWidget() {
  const [kappa, setKappa] = useState(100);
  const dx = 1 / kappa;
  const residual = 1 / kappa;
  const solutionError = 1;

  return (
    <>
      <WidgetRange
        label="Condition number κ = σₘₐₓ/σₘᵢₙ"
        min={1}
        max={1000}
        step={25}
        value={kappa}
        onChange={setKappa}
      />
      <figure>
        <BarSpectrumSvg
          label={`Ill-conditioned linear solve comparison at condition number ${kappa}`}
          max={1.1}
          bars={[
            { label: 'Residual ||Ax−b||', value: residual, display: residual.toFixed(3), secondary: true },
            { label: 'Solution err ||x−x*||', value: solutionError, display: '1.000' }
          ]}
        />
        <figcaption>
          With diag(1, 1/κ), perturbing x₂ by 1 leaves Ax − b smaller by factor 1/κ = {dx.toFixed(4)}!
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Amplification bound κ(A)', String(kappa)],
          ['Observed residual / error ratio', `1 / ${kappa}`]
        ]}
      />
    </>
  );
}

function LeastSquaresQrSvdWidget() {
  const [collinearity, setCollinearity] = useState(0.01);
  const kappaA = 1 / Math.max(1e-4, collinearity);
  const kappaNormal = kappaA * kappaA;

  return (
    <>
      <WidgetRange
        label="Feature separation δ"
        min={0.01}
        max={0.5}
        step={0.01}
        value={collinearity}
        onChange={setCollinearity}
        formatValue={(v) => v.toFixed(2)}
      />
      <figure>
        <VectorPlane label="Orthogonal residual r perpendicular to column space span{(1,0)}">
          <PlaneArrow from={[0, 0]} to={[2, 2]} secondary />
          <PlaneArrow from={[0, 0]} to={[2, 0]} />
          <PlaneArrow from={[2, 0]} to={[2, 2]} />
        </VectorPlane>
        <figcaption>
          Optimal Ax̂ projects target b orthogonally so r = b − Ax̂ ⊥ Col(A); QR/SVD keeps condition κ instead
          of normal-equation κ².
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['QR / SVD condition κ(A)', kappaA.toFixed(0)],
          ['Normal equations κ(AᵀA) = κ²', Math.round(kappaNormal).toLocaleString()]
        ]}
      />
    </>
  );
}

const FFT_SIGNALS = {
  cos: { name: '(1, 0, −1, 0) cosine at k = 1,3', bins: [0, 2, 0, 2], tags: ['0', '2', '0', '2'] },
  shift: { name: '(0, 1, 0, −1) shifted cosine', bins: [0, 2, 0, 2], tags: ['0', '−2i', '0', '2i'] },
  dc: { name: '(1, 1, 1, 1) constant signal', bins: [4, 0, 0, 0], tags: ['4', '0', '0', '0'] }
} as const;

function DftFftWidget() {
  const [sigKey, setSigKey] = useState<keyof typeof FFT_SIGNALS>('shift');
  const sig = FFT_SIGNALS[sigKey];

  return (
    <>
      <WidgetSelect
        label="4-point input signal x"
        options={Object.entries(FFT_SIGNALS).map(([k, v]) => [k as keyof typeof FFT_SIGNALS, v.name])}
        value={sigKey}
        onChange={setSigKey}
      />
      <figure>
        {butterfly4Svg(sig.tags, `4-point radix-2 FFT butterfly on ${sig.name}`)()}
        <BarSpectrumSvg
          label="Discrete Fourier transform magnitudes |X[k]|"
          max={4}
          bars={sig.bins.map((v, k) => ({
            label: `|X[${k}]|`,
            value: v,
            display: sig.tags[k],
            secondary: k === 1
          }))}
        />
      </figure>
      <WidgetValues
        values={[
          ['FFT output tuple', `(${sig.tags.join(', ')})`],
          ['Divide-and-conquer cost', 'O(N log N) via even/odd butterflies']
        ]}
      />
    </>
  );
}

function BayesUrnWidget() {
  const [priorPct, setPriorPct] = useState(20);
  const [redDraws, setRedDraws] = useState(1);
  // Urn A has p(Red) = 0.75, Urn B has p(Red) = 0.25 -> likelihood ratio = 3^k
  const pA = priorPct / 100;
  const likRatio = 3 ** redDraws;
  const postA = (pA * likRatio) / (pA * likRatio + (1 - pA));

  return (
    <>
      <WidgetRange
        label="Prior P(Urn A) %"
        min={10}
        max={90}
        step={5}
        value={priorPct}
        onChange={setPriorPct}
      />
      <WidgetRange label="Sequential red draws k" min={0} max={4} value={redDraws} onChange={setRedDraws} />
      <figure>
        <BarSpectrumSvg
          label="Prior versus posterior belief in Urn A"
          max={1}
          bars={[
            { label: 'Prior P(A)', value: pA, display: `${(100 * pA).toFixed(0)}%` },
            {
              label: 'Posterior P(A|k red)',
              value: postA,
              display: `${(100 * postA).toFixed(1)}%`,
              secondary: true
            }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Likelihood ratio (0.75/0.25)^k', `${likRatio} : 1`],
          ['Updated posterior P(A | data)', `${(100 * postA).toFixed(1)}%`]
        ]}
      />
    </>
  );
}

function MonteCarloCovarianceWidget() {
  const [corr, setCorr] = useState(0);
  // Two unit-variance variables X, Y: Var(X-Y) = 2 - 2*corr, Var(X+Y) = 2 + 2*corr
  const varDiff = 2 - 2 * corr;
  const varSum = 2 + 2 * corr;

  return (
    <>
      <WidgetRange
        label="Sample correlation Cov(X, Y)"
        min={-1}
        max={1}
        step={0.2}
        value={corr}
        onChange={setCorr}
      />
      <figure>
        <BarSpectrumSvg
          label="Monte Carlo variance of X−Y versus X+Y under shared randomness"
          max={4}
          bars={[
            { label: 'Var(X − Y)', value: varDiff, display: varDiff.toFixed(1) },
            { label: 'Var(X + Y)', value: varSum, display: varSum.toFixed(1), secondary: true }
          ]}
        />
        <figcaption>
          Positive correlation cancels variance when taking differences A−B (common random numbers) and
          increases it on sums!
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Variance of difference X − Y', varDiff.toFixed(2)],
          ['Variance of sum X + Y', varSum.toFixed(2)]
        ]}
      />
    </>
  );
}

function MarkovMixingWidget() {
  const [bridge, setBridge] = useState(0.08);
  const [steps, setSteps] = useState(15);
  // Two symmetric halves linked by transition probability `bridge`: lambda2 = 1 - 2*bridge
  const lambda2 = Math.max(0, 1 - 2 * bridge);
  const distFromStationary = 0.5 * lambda2 ** steps;

  return (
    <>
      <WidgetRange
        label="Bridge rate ε between clusters"
        min={0.02}
        max={0.4}
        step={0.02}
        value={bridge}
        onChange={setBridge}
        formatValue={(v) => v.toFixed(2)}
      />
      <WidgetRange label="Chain steps t" min={0} max={50} value={steps} onChange={setSteps} />
      <figure>
        <NetworkGraphSvg
          label="Two-cluster Markov chain with tunable bottleneck bridge"
          height={155}
          nodes={[
            { id: 'c1', x: 105, y: 78, label: 'Cluster L', highlight: 'primary' },
            { id: 'c2', x: 255, y: 78, label: 'Cluster R', highlight: 'secondary' }
          ]}
          edges={[
            {
              from: 0,
              to: 1,
              label: `bridge ε = ${bridge.toFixed(2)}`,
              active: bridge > 0.1,
              dashed: bridge <= 0.1
            }
          ]}
        />
        <CurvePlotSvg
          label="Total variation distance convergence toward stationary law"
          xLabel="Markov steps t"
          yLabel="|P_t − π|"
          xMin={0}
          xMax={50}
          yMin={0}
          yMax={0.55}
          series={[
            { points: Array.from({ length: 26 }, (_, i) => [i * 2, 0.5 * lambda2 ** (i * 2)] as const) }
          ]}
          marker={{ x: steps, y: distFromStationary, text: distFromStationary.toFixed(2) }}
        />
      </figure>
      <WidgetValues
        values={[
          ['Spectral gap 1 − λ₂', (2 * bridge).toFixed(2)],
          ['Distance from stationary law', distFromStationary.toFixed(3)]
        ]}
      />
    </>
  );
}

function HamiltonianPhaseWidget() {
  const [deltaE, setDeltaE] = useState(2);
  const [t, setT] = useState(0.8);
  const probPlus = Math.cos((deltaE * t) / 2) ** 2;

  return (
    <>
      <WidgetRange label="Energy gap ΔE" min={0.5} max={4} step={0.5} value={deltaE} onChange={setDeltaE} />
      <WidgetRange
        label="Evolution time t"
        min={0}
        max={4}
        step={0.1}
        value={t}
        onChange={setT}
        formatValue={(v) => v.toFixed(1)}
      />
      <figure>
        <CurvePlotSvg
          label="Ramsey oscillation P(|+⟩) = cos²(ΔE t / 2)"
          xLabel="Time t"
          yLabel="P(|+⟩)"
          xMin={0}
          xMax={4}
          yMin={0}
          yMax={1}
          series={[
            {
              points: Array.from({ length: 41 }, (_, i) => {
                const tm = i * 0.1;
                return [tm, Math.cos((deltaE * tm) / 2) ** 2] as const;
              })
            }
          ]}
          marker={{ x: t, y: probPlus, text: `${(100 * probPlus).toFixed(0)}%` }}
        />
      </figure>
      <WidgetValues
        values={[
          ['Accumulated relative phase ΔE·t', `${(deltaE * t).toFixed(2)} rad`],
          ['Interferometer probability P(|+⟩)', `${(100 * probPlus).toFixed(1)}%`]
        ]}
      />
    </>
  );
}

function SpinRotationWidget() {
  const [tiltDeg, setTiltDeg] = useState(60);
  const rad = (tiltDeg * Math.PI) / 180;
  const pUp = Math.cos(rad / 2) ** 2;
  const pDown = 1 - pUp;

  return (
    <>
      <WidgetRange
        label="Analyzer tilt angle θ"
        min={0}
        max={180}
        step={5}
        value={tiltDeg}
        onChange={setTiltDeg}
        formatValue={(v) => `${v}°`}
      />
      <figure>
        <VectorPlane label={`Spin-up (+z) measured along tilted analyzer at ${tiltDeg} degrees`}>
          <PlaneArrow from={[0, 0]} to={[0, 3]} />
          <PlaneArrow from={[0, 0]} to={[3 * Math.sin(rad), 3 * Math.cos(rad)]} secondary />
        </VectorPlane>
        <BarSpectrumSvg
          label="Stern-Gerlach spin outcomes cos²(θ/2) and sin²(θ/2)"
          max={1}
          bars={[
            { label: 'P(+ up)', value: pUp },
            { label: 'P(− down)', value: pDown, secondary: true }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['P(+) = cos²(θ/2)', `${(100 * pUp).toFixed(1)}%`],
          ['Expectation ⟨σ·n̂⟩ = cos θ', Math.cos(rad).toFixed(3)]
        ]}
      />
    </>
  );
}

function ThermalStatesWidget() {
  const [temp, setTemp] = useState(1.2);
  const energies = [0, 1, 2.5];
  const weights = energies.map((e) => Math.exp(-e / temp));
  const z = weights.reduce((a, b) => a + b, 0);
  const probs = weights.map((w) => w / z);

  return (
    <>
      <WidgetRange
        label="Thermal energy k_B T / Δ"
        min={0.2}
        max={5}
        step={0.2}
        value={temp}
        onChange={setTemp}
        formatValue={(v) => v.toFixed(1)}
      />
      <figure>
        <BarSpectrumSvg
          label={`Gibbs Boltzmann thermal weights at k_B T = ${temp}`}
          max={1}
          bars={probs.map((p, i) => ({
            label: `E${i}=${energies[i]}`,
            value: p,
            display: `${(100 * p).toFixed(1)}%`,
            secondary: i > 0
          }))}
        />
      </figure>
      <WidgetValues
        values={[
          ['Partition function Z', z.toFixed(3)],
          ['Ground-state population', `${(100 * probs[0]).toFixed(1)}%`]
        ]}
      />
    </>
  );
}

function InputSizeTrapWidget() {
  const [bits, setBits] = useState(10);
  const valN = 2 ** bits;

  return (
    <>
      <WidgetRange label="Bit length n = ⌈log₂ N⌉" min={2} max={16} value={bits} onChange={setBits} />
      <figure>
        <BarSpectrumSvg
          label="Poly-time in n vs pseudo-polynomial in magnitude N = 2^n"
          max={5}
          bars={[
            { label: 'Poly O(n²)', value: Math.log10(bits * bits), display: `${bits * bits} ops` },
            {
              label: 'Trial div O(N)',
              value: Math.log10(valN),
              display: `${valN.toLocaleString()} ops`,
              secondary: true
            }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Binary input size (bits)', String(bits)],
          ['Numeric value N = 2ⁿ', valN.toLocaleString()]
        ]}
      />
    </>
  );
}

function NpReduction3SatWidget() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const [outY, setOutY] = useState(1);
  // Gate Y = A AND B Tseitin clauses: (¬A ∨ ¬B ∨ Y), (A ∨ ¬Y), (B ∨ ¬Y)
  const c1 = !a || !b || Boolean(outY);
  const c2 = Boolean(a) || !outY;
  const c3 = Boolean(b) || !outY;

  return (
    <>
      <div className="widget-actions">
        <button type="button" className="widget-answer" aria-pressed={Boolean(a)} onClick={() => setA(1 - a)}>
          Input A = {a}
        </button>
        <button type="button" className="widget-answer" aria-pressed={Boolean(b)} onClick={() => setB(1 - b)}>
          Input B = {b}
        </button>
        <button
          type="button"
          className="widget-answer"
          aria-pressed={Boolean(outY)}
          onClick={() => setOutY(1 - outY)}
        >
          Output wire Y = {outY}
        </button>
      </div>
      <figure>
        <CircuitLaneSvg
          label="Tseitin reduction encoding an AND gate as 3-CNF clauses"
          wires={[`A = ${a}`, `B = ${b}`]}
          steps={[{ type: 'cnot', wire: 0, target: 1, active: a === 1 && b === 1 }]}
          outputTags={[`True AND = ${a & b}`, `Assigned Y = ${outY}`]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Clauses (¬A∨¬B∨Y), (A∨¬Y), (B∨¬Y)', `${c1 ? '✓' : '✗'}, ${c2 ? '✓' : '✗'}, ${c3 ? '✓' : '✗'}`],
          ['Consistent AND evaluation', c1 && c2 && c3 ? 'All satisfied' : 'Conflict (unsatisfied)']
        ]}
      />
    </>
  );
}

function SavitchReachabilityWidget() {
  const [maxHops, setMaxHops] = useState(8);
  const levels = Math.ceil(Math.log2(maxHops));

  return (
    <>
      <WidgetRange
        label="Max path length 2ᵏ"
        min={2}
        max={16}
        step={2}
        value={maxHops}
        onChange={setMaxHops}
      />
      <figure>
        <NetworkGraphSvg
          label="Savitch midpoint halving recursion tree reusing stack space"
          height={175}
          nodes={[
            { id: 'root', x: 180, y: 40, label: 'Reach(s,t,k)', highlight: 'secondary' },
            { id: 'left', x: 96, y: 125, label: 'Reach(s,m,k/2)', highlight: 'primary' },
            { id: 'right', x: 264, y: 125, label: 'Reach(m,t,k/2)', highlight: 'muted' }
          ]}
          edges={[
            { from: 0, to: 1, label: 'run 1st', active: true },
            { from: 0, to: 2, label: 'reuse frame', dashed: true }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Stack recursion depth ⌈log₂ k⌉', `${levels} frames (O(log² n) bits)`],
          ['Space saving mechanism', 'Second half-call overwrites memory of first half-call']
        ]}
      />
    </>
  );
}

function PhaseKickbackWidget() {
  const [secret, setSecret] = useState<'10' | '11' | '01'>('11');

  return (
    <>
      <WidgetSelect
        label="Hidden parity string s"
        options={[
          ['11', 's = 11 (Z₁Z₂ phase kickback)'],
          ['10', 's = 10 (Z₁ only)'],
          ['01', 's = 01 (Z₂ only)']
        ]}
        value={secret}
        onChange={setSecret}
      />
      <figure>
        <CircuitLaneSvg
          label={`Bernstein-Vazirani phase kickback exposing secret ${secret}`}
          wires={['x₁ |0⟩', 'x₂ |0⟩', 'anc |−⟩']}
          steps={[
            { type: 'single', wire: 0, label: 'H', active: true },
            { type: 'single', wire: 1, label: 'H', active: true },
            ...(secret[0] === '1' ? [{ type: 'cnot' as const, wire: 0, target: 2, active: true }] : []),
            ...(secret[1] === '1' ? [{ type: 'cnot' as const, wire: 1, target: 2, active: true }] : []),
            { type: 'single', wire: 0, label: 'H', active: true },
            { type: 'single', wire: 1, label: 'H', active: true }
          ]}
          outputTags={[`out ${secret[0]}`, `out ${secret[1]}`, '|−⟩ unchanged']}
        />
      </figure>
      <WidgetValues
        values={[
          ['Quantum queries required', '1 query'],
          ['Measured data output', `|${secret}⟩ with 100% probability`]
        ]}
      />
    </>
  );
}

function QpeResolutionWidget() {
  const [phi, setPhi] = useState(0.3125);
  const [tBits, setTBits] = useState(3);
  const bins = 2 ** tBits;
  const probs = Array.from({ length: bins }, (_, k) => {
    const delta = k / bins - phi;
    if (Math.abs(delta) < 1e-9) return 1;
    return (Math.sin(Math.PI * bins * delta) / (bins * Math.sin(Math.PI * delta))) ** 2;
  });
  const bestIdx = probs.indexOf(Math.max(...probs));

  return (
    <>
      <WidgetRange
        label="True eigenphase φ ∈ [0, 1)"
        min={0.05}
        max={0.9}
        step={0.0625}
        value={phi}
        onChange={setPhi}
        formatValue={(v) => v.toFixed(4)}
      />
      <WidgetRange label="Precision qubits t" min={2} max={4} value={tBits} onChange={setTBits} />
      <figure>
        <BarSpectrumSvg
          label={`QPE Inverse-QFT histogram across ${bins} phase bins`}
          max={1}
          bars={probs.slice(0, 8).map((pr, k) => ({
            label: `${k}/${bins}`,
            value: pr,
            display: `${(100 * pr).toFixed(0)}%`,
            secondary: k === bestIdx
          }))}
        />
      </figure>
      <WidgetValues
        values={[
          ['Peak bin k / 2ᵗ', `${bestIdx} / ${bins} = ${(bestIdx / bins).toFixed(4)}`],
          ['Peak capture probability', `${(100 * probs[bestIdx]).toFixed(1)}%`]
        ]}
      />
    </>
  );
}

function ShorOrderWidget() {
  const [a, setA] = useState<7 | 4>(7);
  // N = 15: a = 7 -> sequence 1, 7, 4, 13, 1, 7 (period r = 4); a = 4 -> 1, 4, 1, 4 (period r = 2)
  const seq = Array.from({ length: 6 }, (_, x) => (a === 7 ? [1, 7, 4, 13, 1, 7][x] : [1, 4, 1, 4, 1, 4][x]));
  const r = a === 7 ? 4 : 2;
  const half = a === 7 ? 4 : 4; // a^(r/2) mod 15: 7^2 = 4, 4^1 = 4 -> gcd(4±1, 15) = 3, 5!

  return (
    <>
      <WidgetSelect
        label="Coprime base a modulo N = 15"
        options={[
          [7, 'a = 7 (order r = 4)'],
          [4, 'a = 4 (order r = 2)']
        ]}
        value={a}
        onChange={setA}
      />
      <figure>
        <BarSpectrumSvg
          label={`Modular power sequence a^x mod 15 for a = ${a}`}
          max={15}
          bars={seq.map((val, x) => ({
            label: `x=${x}`,
            value: val,
            display: String(val),
            secondary: val === 1
          }))}
        />
      </figure>
      <WidgetValues
        values={[
          ['Periodic order r', String(r)],
          [`Nontrivial factors gcd(${half} ± 1, 15)`, '3 and 5 (15 = 3 × 5)']
        ]}
      />
    </>
  );
}

function BqpCircuitWidget() {
  const [reps, setReps] = useState(5);
  // 2/3 acceptance amplified via majority vote
  const comb = (n: number, k: number) => {
    let res = 1;
    for (let i = 1; i <= k; i++) res = (res * (n - k + i)) / i;
    return res;
  };
  let majOk = 0;
  for (let k = Math.ceil(reps / 2); k <= reps; k++)
    majOk += comb(reps, k) * (2 / 3) ** k * (1 / 3) ** (reps - k);

  return (
    <>
      <WidgetRange label="Majority repetitions" min={1} max={15} step={2} value={reps} onChange={setReps} />
      <figure>
        <BarSpectrumSvg
          label="BQP error margin amplification from 2/3 threshold"
          max={1}
          bars={[
            { label: 'Accept P(YES)', value: majOk, display: `${(100 * majOk).toFixed(2)}%` },
            {
              label: 'Wrong tail',
              value: 1 - majOk,
              display: `${(100 * (1 - majOk)).toFixed(2)}%`,
              secondary: true
            }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Amplified completeness', `${(100 * majOk).toFixed(3)}%`],
          ['Complexity containment', 'BQP ⊆ PP ⊆ PSPACE']
        ]}
      />
    </>
  );
}

function QmaWitnessWidget() {
  const [witness, setWitness] = useState<'ground' | 'wrong'>('ground');
  const clauseEnergies = witness === 'ground' ? [0.1, 0.1, 0.2] : [0.9, 0.7, 0.8];
  const avgEnergy = clauseEnergies.reduce((a, b) => a + b, 0) / clauseEnergies.length;

  return (
    <>
      <WidgetSelect
        label="Arthur-Merlin quantum witness state |ψ⟩"
        options={[
          ['ground', 'Valid low-energy ground witness'],
          ['wrong', 'Spurious orthogonal product witness']
        ]}
        value={witness}
        onChange={setWitness}
      />
      <figure>
        <BarSpectrumSvg
          label="Clause violation energies for Local Hamiltonian QMA verifier"
          max={1}
          bars={clauseEnergies.map((e, i) => ({ label: `H_${i + 1}`, value: e, secondary: e > 0.5 }))}
        />
      </figure>
      <WidgetValues
        values={[
          ['Expected energy ⟨ψ|H|ψ⟩/m', avgEnergy.toFixed(2)],
          ['Arthur threshold accept', avgEnergy < 0.35 ? 'Accept (energy ≤ a)' : 'Reject (energy ≥ b)']
        ]}
      />
    </>
  );
}

function StrongWeakSimulationWidget() {
  const [shots, setShots] = useState(200);
  // Sample distribution across 4 bitstrings where top bin has p = 0.45
  const ideal = [0.45, 0.25, 0.2, 0.1];
  const stdErr = Math.sqrt((0.45 * 0.55) / shots);

  return (
    <>
      <WidgetRange
        label="Weak simulation samples N"
        min={50}
        max={1000}
        step={50}
        value={shots}
        onChange={setShots}
      />
      <figure>
        <BarSpectrumSvg
          label="Additive sampling precision versus exact #P probability"
          max={0.6}
          bars={ideal.map((p, i) => ({
            label: `|${i.toString(2).padStart(2, '0')}⟩`,
            value: p,
            display: `±${(100 * stdErr).toFixed(1)}%`
          }))}
        />
      </figure>
      <WidgetValues
        values={[
          ['Weak simulation precision (~1/√N)', `±${(100 * stdErr).toFixed(2)} pp additive`],
          ['Strong simulation requirement', 'Multiplicative #P-hard exact probability p(x)']
        ]}
      />
    </>
  );
}

export const MATH_PROB_DYNAMICS_COMPLEXITY_WIDGETS = {
  conditioningSolve: {
    title: 'Compare residual and forward solution error',
    Component: ConditioningSolveWidget,
    check: {
      question: 'When can a residual ||Ax − b|| = 10⁻⁶ hide an O(1) error in x?',
      options: [
        {
          label: 'When the matrix has a small singular value ~ 10⁻⁶ so condition κ(A) ≥ 10⁶',
          correct: true,
          feedback: 'Error in the singular direction scales by 1/σ_min while the residual shrinks by σ_min.'
        },
        {
          label: 'Whenever A is diagonal',
          feedback:
            'Diagonal condition number depends on the ratio between largest and smallest diagonal entries.'
        }
      ]
    }
  },
  leastSquaresQr: {
    title: 'Avoid squaring κ with QR and SVD',
    Component: LeastSquaresQrSvdWidget,
    check: {
      question: 'Why does QR/SVD outperform solving AᵀAx = Aᵀb on nearly collinear columns?',
      options: [
        {
          label: 'Orthogonal factorization works directly at condition κ(A) rather than κ(A)²',
          correct: true,
          feedback: 'Squaring κ loses twice as many precision digits.'
        },
        {
          label: 'Normal equations change the true minimizer x̂',
          feedback: 'Both solve the exact same least-squares problem up to rounding.'
        }
      ]
    }
  },
  dftFft: {
    title: 'Trace radix-2 FFT butterflies',
    Component: DftFftWidget,
    check: {
      question: 'Why can an N-point DFT split into two N/2-point transforms?',
      options: [
        {
          label: 'Powers of ω² on even and odd indices reuse half-size DFTs combined via twiddle factors',
          correct: true,
          feedback: 'Sharing butterflies cuts O(N²) down to O(N log N).'
        },
        {
          label: 'Because half of the output frequencies vanish always',
          feedback: 'Zero bins depend on signal symmetry; the structural decomposition works for all inputs.'
        }
      ]
    }
  },
  bayesUrn: {
    title: 'Update urn hypotheses with Bayes rule',
    Component: BayesUrnWidget,
    check: {
      question: 'How do independent identical observations multiply in Bayes rule?',
      options: [
        {
          label: 'Their individual likelihood ratios multiply onto prior odds',
          correct: true,
          feedback: 'Sequential Bayesian updating yields the same posterior as batch updating.'
        },
        {
          label: 'Likelihoods add linearly regardless of prior',
          feedback: 'Odds multiply, then normalization converts back to probabilities.'
        }
      ]
    }
  },
  mcCovariance: {
    title: 'Control Monte Carlo variance via correlation',
    Component: MonteCarloCovarianceWidget,
    check: {
      question: 'When does sharing random numbers between two runs REDUCE total variance?',
      options: [
        {
          label: 'When estimating a difference E[X − Y] with positive Cov(X, Y) > 0',
          correct: true,
          feedback: 'Var(X − Y) = Var(X) + Var(Y) − 2 Cov(X, Y) drops sharply.'
        },
        {
          label: 'When estimating a sum with positive covariance',
          feedback: 'Positive covariance adds onto sums and increases variance.'
        }
      ]
    }
  },
  markovMixing: {
    title: 'See spectral bottlenecks slow Markov mixing',
    Component: MarkovMixingWidget,
    check: {
      question: 'Which quantity governs how fast a reversible chain forgets its starting cluster?',
      options: [
        {
          label: 'The spectral gap 1 − |λ₂| between 1 and second eigenvalue',
          correct: true,
          feedback: 'A narrow bridge makes λ₂ close to 1 and mixing time ~ 1/(1−λ₂).'
        },
        {
          label: 'Only the number of vertices n',
          feedback: 'Sparse bottlenecks matter much more than raw vertex count.'
        }
      ]
    }
  },
  hamiltonianPhase: {
    title: 'Watch energy gaps drive phase interference',
    Component: HamiltonianPhaseWidget,
    check: {
      question: 'What determines the oscillation rate between |+⟩ and |−⟩ under H = (ΔE/2)Z?',
      options: [
        {
          label: 'The energy splitting ΔE = E₁ − E₀, not global energy offset',
          correct: true,
          feedback: 'Uniform constant energy shifts enter only as an unobservable global phase.'
        },
        {
          label: 'Only the ground energy E₀',
          feedback: 'Relative phase depends solely on eigenvalue differences.'
        }
      ]
    }
  },
  spinRotation: {
    title: 'Measure spin-½ along a tilted axis',
    Component: SpinRotationWidget,
    check: {
      question: 'Why does tilting the Stern-Gerlach magnet by 90° yield 50%/50% instead of half magnitude?',
      options: [
        {
          label: 'Outcomes remain discrete eigenvalues ±1 while probabilities follow cos²(θ/2) and sin²(θ/2)',
          correct: true,
          feedback: 'Half-angles arise from spin-½ SU(2) spinor transformations.'
        },
        {
          label: 'Spin magnitude shrinks continuously with cos θ',
          feedback: 'Expected average ⟨σ·n̂⟩ = cos θ, while every single shot reads ±1.'
        }
      ]
    }
  },
  thermalStates: {
    title: 'Inspect Gibbs Boltzmann populations vs temperature',
    Component: ThermalStatesWidget,
    check: {
      question: 'What state emerges in the zero-temperature limit β → ∞ (T → 0)?',
      options: [
        {
          label: 'The uniform distribution on lowest ground-energy states',
          correct: true,
          feedback: 'Higher energy levels decay exponentially as e^{−(E−E₀)/k_BT} → 0.'
        },
        {
          label: 'Maximally mixed I / d',
          feedback: 'Maximally mixed corresponds to the infinite-temperature limit T → ∞ (β → 0).'
        }
      ]
    }
  },
  inputSizeTrap: {
    title: 'Separate input bit length from numeric value',
    Component: InputSizeTrapWidget,
    check: {
      question: 'Why is trial division up to √N exponential in complexity theory?',
      options: [
        {
          label: 'Input length is n = ⌈log₂ N⌉ bits, so √N = 2^{n/2} grows exponentially in n',
          correct: true,
          feedback: 'Algorithm complexity is measured against bit representation size, not integer value.'
        },
        {
          label: 'Because integer division cannot run in loops',
          feedback:
            'Individual divisions take poly(n) bit ops; exponential count comes from O(2^{n/2}) iterations.'
        }
      ]
    }
  },
  npReduction3Sat: {
    title: 'Encode logic gates into 3-SAT clauses',
    Component: NpReduction3SatWidget,
    check: {
      question: 'How does Tseitin encoding keep circuit-to-3SAT reductions polynomial in size?',
      options: [
        {
          label:
            'Each gate uses one local wire variable and ~3–4 short 3-CNF clauses instead of multiplying out global formulas',
          correct: true,
          feedback: 'Equisatisfiability preserves yes/no answers without exponential blowup.'
        },
        {
          label: 'By solving every circuit gate in advance',
          feedback: 'Polynomial reductions run in P without solving the NP problem.'
        }
      ]
    }
  },
  savitchReachability: {
    title: 'Save space via recursive midpoint halving',
    Component: SavitchReachabilityWidget,
    check: {
      question: 'Why does Savitch’s theorem achieve O(log² n) space instead of O(n)?',
      options: [
        {
          label:
            'It loops over candidate midpoints m and reuses the exact same stack frame for both subproblems',
          correct: true,
          feedback: 'Memory is reusable across sequential branches, trading runtime for quadratic space.'
        },
        {
          label: 'It stores all visited vertices in a bitset',
          feedback: 'Storing an n-vertex visited table requires Ω(n) space.'
        }
      ]
    }
  },
  phaseKickback: {
    title: 'Recover hidden parity with 1 phase query',
    Component: PhaseKickbackWidget,
    check: {
      question: 'Why must the target ancilla start in |−⟩ for Bernstein-Vazirani phase kickback?',
      options: [
        {
          label:
            'Adding s·x mod 2 to |−⟩ turns XOR bit-flip action into a (−1)^{s·x} phase eigenvalue back onto the input register',
          correct: true,
          feedback:
            'Starting the ancilla in |0⟩ only flips bits classically without phase encoding across superposition.'
        },
        {
          label: 'Because Hadamard cannot act on |0⟩',
          feedback: 'Hadamard creates |−⟩ from |1⟩ and |+⟩ from |0⟩.'
        }
      ]
    }
  },
  qpeResolution: {
    title: 'Focus eigenphase peaks via QPE precision bits',
    Component: QpeResolutionWidget,
    check: {
      question: 'How does adding one extra ancilla precision qubit affect phase resolution?',
      options: [
        {
          label: 'Doubles discrete bins 2ᵗ and halves phase quantization grid width',
          correct: true,
          feedback: 'Controlled U^{2^j} probes exponentially finer scales of φ.'
        },
        {
          label: 'Removes the need for an inverse QFT',
          feedback: 'Inverse QFT converts relative binary phases into computational basis bitstrings.'
        }
      ]
    }
  },
  shorOrder: {
    title: 'Extract factors from modular order r',
    Component: ShorOrderWidget,
    check: {
      question: 'When does knowing the multiplicative order r of a mod N factor N?',
      options: [
        {
          label: 'When r is even and a^{r/2} ≢ −1 (mod N), giving nontrivial gcd(a^{r/2} ± 1, N)',
          correct: true,
          feedback: '(a^{r/2} − 1)(a^{r/2} + 1) ≡ 0 (mod N) splits prime factors across the two terms.'
        },
        { label: 'Only when r equals N', feedback: 'Order r divides φ(N) < N.' }
      ]
    }
  },
  bqpCircuit: {
    title: 'Amplify bounded-error BQP probability gaps',
    Component: BqpCircuitWidget,
    check: {
      question: 'Why does BQP require a uniform polynomial-size gate family?',
      options: [
        {
          label:
            'So the classical compiler cannot smuggle uncomputable answers into hardcoded circuit descriptions',
          correct: true,
          feedback: 'Uniformity ties quantum circuits cleanly to Turing-machine feasibility.'
        },
        {
          label: 'Because unitary gates cannot act on odd qubit counts',
          feedback: 'Gate dimensions are arbitrary; uniformity prevents cheating via non-computable families.'
        }
      ]
    }
  },
  qmaWitness: {
    title: 'Certify ground states in QMA Local Hamiltonian',
    Component: QmaWitnessWidget,
    check: {
      question: 'Why can Arthur verify a ground state without solving the Hamiltonian himself?',
      options: [
        {
          label:
            'Merlin supplies quantum witness |ψ⟩; Arthur measures random local terms Hᵢ directly in poly time',
          correct: true,
          feedback:
            'The promised gap between ≤ a (YES) and ≥ b (NO) makes a small witness measurement test sound.'
        },
        {
          label: 'Because any product bitstring matches the ground energy',
          feedback: 'Often the witness must be highly entangled.'
        }
      ]
    }
  },
  strongWeakSim: {
    title: 'Compare weak sampling against strong probabilities',
    Component: StrongWeakSimulationWidget,
    check: {
      question:
        'Why is weak sampling from uniform-weight circuits often easier than computing exact output probabilities?',
      options: [
        {
          label:
            'Weak sampling tolerates additive 1/poly(n) noise per bin, whereas strong simulation demands exponential #P accuracy',
          correct: true,
          feedback:
            'Estimating tiny 2⁻ⁿ amplitudes to multiplicative precision is #P-hard even when sampling is trivial.'
        },
        {
          label: 'Because weak sampling skips executing CNOT gates',
          feedback:
            'Both model the full unitary; the difference is additive sampling vs multiplicative exactness.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
