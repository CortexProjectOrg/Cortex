import { useState } from 'react';
import { WidgetRange, WidgetSelect, WidgetValues, type WidgetSpec } from './WidgetParts';
import {
  BarSpectrumSvg,
  CircuitLaneSvg,
  CurvePlotSvg,
  MatrixGridSvg,
  NetworkGraphSvg
} from './WidgetSvgPrimitives';
import { phasorCircleSvg } from './diagramGraphics';

function MajoranaEncodingWidget() {
  const n = 8;
  const [mode, setMode] = useState(6);
  const clampedMode = Math.min(n - 1, mode);
  const jwWeight = clampedMode + 1;
  const bkWeight = Math.ceil(Math.log2(n)) + 1;

  return (
    <>
      <WidgetRange label="Spin-orbital mode index j" min={0} max={7} value={clampedMode} onChange={setMode} />
      <figure>
        <CircuitLaneSvg
          label={`Jordan-Wigner Pauli weight for mode ${clampedMode} of ${n}`}
          wires={['q₀..q₃', 'q₄..q_{j-1}', `mode q_${clampedMode}`, 'q_{j+1..7}']}
          steps={[
            { type: 'single', wire: 0, label: clampedMode > 0 ? 'Z..Z' : 'I', active: clampedMode > 0 },
            { type: 'single', wire: 1, label: clampedMode > 3 ? 'Z..Z' : 'I', active: clampedMode > 3 },
            { type: 'single', wire: 2, label: 'X / Y', active: true },
            { type: 'single', wire: 3, label: 'I', active: false }
          ]}
          outputTags={[`JW wt = ${jwWeight}`, '', `BK wt ≤ ${bkWeight}`, '']}
        />
        <BarSpectrumSvg
          label="Pauli weight scaling Jordan-Wigner versus Bravyi-Kitaev"
          max={10}
          bars={[
            { label: 'Jordan-Wigner', value: jwWeight, display: `${jwWeight} qubits` },
            { label: 'Bravyi-Kitaev', value: bkWeight, display: `≤ ${bkWeight} qubits`, secondary: true }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Jordan-Wigner Z-string weight', `${jwWeight} qubits (O(n))`],
          ['Bravyi-Kitaev Fenwick weight', `~${bkWeight} qubits (O(log n))`]
        ]}
      />
    </>
  );
}

function MatchgateGaussianWidget() {
  const [n, setN] = useState(6);
  const [angle, setAngle] = useState(45);
  const rad = (angle * Math.PI) / 180;
  const covEntries = (2 * n * (2 * n - 1)) / 2;
  const stateAmps = 2 ** n;

  return (
    <>
      <WidgetRange label="Fermionic modes n" min={2} max={12} step={2} value={n} onChange={setN} />
      <WidgetRange
        label="Matchgate rotation θ"
        min={0}
        max={90}
        step={15}
        value={angle}
        onChange={setAngle}
        formatValue={(v) => `${v}°`}
      />
      <figure>
        <MatrixGridSvg
          label="4x4 real antisymmetric Majorana covariance block Γ"
          rowHeaders={['γ₁', 'γ₂', 'γ₃', 'γ₄']}
          colHeaders={['γ₁', 'γ₂', 'γ₃', 'γ₄']}
          rows={[
            [
              { text: '0', tone: 'none' },
              { text: Math.cos(rad).toFixed(2), tone: 'primary' },
              { text: '0', tone: 'none' },
              { text: Math.sin(rad).toFixed(2), tone: 'secondary' }
            ],
            [
              { text: (-Math.cos(rad)).toFixed(2), tone: 'primary' },
              { text: '0', tone: 'none' },
              { text: (-Math.sin(rad)).toFixed(2), tone: 'secondary' },
              { text: '0', tone: 'none' }
            ],
            [
              { text: '0', tone: 'none' },
              { text: Math.sin(rad).toFixed(2), tone: 'secondary' },
              { text: '0', tone: 'none' },
              { text: Math.cos(rad).toFixed(2), tone: 'primary' }
            ],
            [
              { text: (-Math.sin(rad)).toFixed(2), tone: 'secondary' },
              { text: '0', tone: 'none' },
              { text: (-Math.cos(rad)).toFixed(2), tone: 'primary' },
              { text: '0', tone: 'none' }
            ]
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Free covariance entries n(2n−1)', String(covEntries)],
          ['Exact statevector entries 2ⁿ', String(stateAmps)]
        ]}
      />
    </>
  );
}

function QecAutomorphismWidget() {
  const [op, setOp] = useState<'swap12' | 'swap23' | 'hadamard'>('swap12');
  const effect =
    op === 'swap12'
      ? { checks: 'XXXX, ZZZZ unchanged', logical: 'Z̄₁ ↔ Z̄₁Z̄₂ (Logical CNOT)' }
      : op === 'swap23'
        ? { checks: 'XXXX, ZZZZ unchanged', logical: 'Logical SWAP (X̄₁↔X̄₂, Z̄₁↔Z̄₂)' }
        : { checks: 'XXXX ↔ ZZZZ (stabilizer group preserved)', logical: 'H̄₁H̄₂ + SWAP' };

  return (
    <>
      <WidgetSelect
        label="Physical [[4,2,2]] symmetry action"
        options={[
          ['swap12', 'Permute qubits (1↔2) only'],
          ['swap23', 'Permute qubits (2↔3)'],
          ['hadamard', 'Transversal H⊗⁴']
        ]}
        value={op}
        onChange={setOp}
      />
      <figure>
        <NetworkGraphSvg
          label={`[[4,2,2]] code automorphism ${op}`}
          height={185}
          nodes={[
            { id: 'q1', x: 110, y: 45, label: 'q₁', highlight: op === 'swap12' ? 'secondary' : 'primary' },
            { id: 'q2', x: 250, y: 45, label: 'q₂', highlight: op !== 'hadamard' ? 'secondary' : 'primary' },
            { id: 'q3', x: 250, y: 140, label: 'q₃', highlight: op === 'swap23' ? 'secondary' : 'primary' },
            { id: 'q4', x: 110, y: 140, label: 'q₄', highlight: 'primary' }
          ]}
          edges={[
            { from: 0, to: 1, label: op === 'swap12' ? 'swap' : 'Z̄₁', active: op === 'swap12' },
            { from: 1, to: 2, label: op === 'swap23' ? 'swap' : 'edge', active: op === 'swap23' },
            { from: 2, to: 3, label: 'check' },
            { from: 3, to: 0, label: 'Z̄₂' }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Stabilizer group effect', effect.checks],
          ['Induced logical gate', effect.logical]
        ]}
      />
    </>
  );
}

function CudaRooflineWidget() {
  const [terms, setTerms] = useState(8);
  const intensity = 0.25 * terms; // FLOPs per byte increases when fusing Pauli terms in shared/registers
  const memCeiling = 2000 * intensity; // GFLOP/s at 2 TB/s = 2000 GB/s
  const computePeak = 19500; // FP64 tensor peak GFLOP/s
  const achieved = Math.min(computePeak, memCeiling);

  return (
    <>
      <WidgetRange
        label="Fused Pauli terms per state load"
        min={1}
        max={64}
        value={terms}
        onChange={setTerms}
      />
      <figure>
        <CurvePlotSvg
          label="GPU Roofline model comparing memory bandwidth and compute limits"
          xLabel="Arithmetic intensity (FLOP/byte)"
          yLabel="Throughput (TFLOP/s)"
          xMin={0}
          xMax={16}
          yMin={0}
          yMax={22}
          thresholdY={{ y: 19.5, label: 'Peak FP64 (19.5 TF/s)' }}
          xTicks={[
            [2, '2'],
            [8, '8'],
            [16, '16']
          ]}
          yTicks={[
            [5, '5'],
            [10, '10'],
            [19.5, '19.5']
          ]}
          series={[
            {
              points: Array.from({ length: 17 }, (_, i) => [i, Math.min(19.5, i * 2)] as const)
            }
          ]}
          marker={{ x: intensity, y: achieved / 1000, text: `${(achieved / 1000).toFixed(1)} TF/s` }}
        />
      </figure>
      <WidgetValues
        values={[
          ['Arithmetic intensity', `${intensity.toFixed(2)} FLOP/byte`],
          [
            'Active regime',
            memCeiling < computePeak ? 'HBM memory bandwidth bound (2 TB/s)' : 'Compute peak bound'
          ]
        ]}
      />
    </>
  );
}

function BatchedGpuCovarianceWidget() {
  const [bellShare, setBellShare] = useState(50);
  const p = bellShare / 100;
  // Bell conditional var/cov = 1; product = 0; conditional means = +1 vs 0 -> Bernoulli mean p, var p(1-p)
  const withinCov = p;
  const acrossCov = p * (1 - p);
  const totalCov = withinCov + acrossCov;

  return (
    <>
      <WidgetRange
        label="Posterior weight on correlated draw (%)"
        min={0}
        max={100}
        step={10}
        value={bellShare}
        onChange={setBellShare}
        formatValue={(n) => `${n}%`}
      />
      <figure>
        <BarSpectrumSvg
          label="Law of total covariance components across posterior draws"
          max={1.3}
          bars={[
            { label: 'Mean shot cov E[Σ|θ]', value: withinCov },
            { label: 'Between-draw Cov(μ)', value: acrossCov, secondary: true },
            { label: 'Total posterior Cov', value: totalCov }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Mean conditional covariance', withinCov.toFixed(3)],
          ['Covariance of conditional means', acrossCov.toFixed(3)],
          ['Total Eq. 7 covariance', totalCov.toFixed(3)]
        ]}
      />
    </>
  );
}

function QuditClockShiftWidget() {
  const [dim, setDim] = useState(3);
  const [stateK, setStateK] = useState(1);
  const phaseAngle = (2 * Math.PI * (stateK % dim)) / dim;

  return (
    <>
      <WidgetRange label="Local dimension d" min={2} max={5} value={dim} onChange={setDim} />
      <WidgetRange label="Basis level |k⟩" min={0} max={dim - 1} value={stateK % dim} onChange={setStateK} />
      <figure>
        {phasorCircleSvg(
          phaseAngle,
          `Qudit clock eigenvalue omega^${stateK % dim} for dimension ${dim}`,
          `Z|${stateK % dim}⟩ = ω^${stateK % dim}|${stateK % dim}⟩ (d = ${dim})`
        )()}
        <figcaption>
          Clock Z attaches roots of unity ω^k = e^(2πik/d); Shift X maps |k⟩ ↦ |k+1 mod d⟩, giving XZ = ω⁻¹ZX.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          [`Shift X|${stateK % dim}⟩`, `|${(stateK + 1) % dim}⟩`],
          [`Clock phase angle`, `${Math.round((360 * (stateK % dim)) / dim)}°`],
          ['Commutation scalar ω⁻¹', `e^(−2πi/${dim})`]
        ]}
      />
    </>
  );
}

function KrausChannelWidget() {
  const [p, setP] = useState(0.2);
  // Bit-flip channel K0 = sqrt(1-p)I, K1 = sqrt(p)X acting on |+i> (y=1) or |+> (x=1)
  // On pure excited state |1⟩ (z=-1): p_excited = 1-p, p_ground = p; Bloch z = -(1-2p)
  const blochZ = 1 - 2 * p;
  const purity = 0.5 * (1 + blochZ * blochZ);
  const tracePreserved = 1 - p + p;

  return (
    <>
      <WidgetRange label="Channel flip rate p" min={0} max={0.5} step={0.05} value={p} onChange={setP} />
      <figure>
        <BarSpectrumSvg
          label="State purity and Kraus completeness sum"
          max={1.1}
          bars={[
            { label: '∑ Kᵢ†Kᵢ trace', value: tracePreserved },
            { label: 'Bloch |z|', value: Math.abs(blochZ) },
            { label: 'Purity Tr(ρ²)', value: purity, secondary: true }
          ]}
        />
      </figure>
      <WidgetValues
        values={[
          ['Completeness ∑ Kᵢ†Kᵢ', `${tracePreserved.toFixed(2)} I (exact trace preservation)`],
          ['Output Bloch coordinate z', blochZ.toFixed(2)],
          ['Output purity Tr(ρ²)', purity.toFixed(3)]
        ]}
      />
    </>
  );
}

export const ADVANCED_SYSTEMS_WIDGETS = {
  majoranaEncodings: {
    title: 'Compare Jordan-Wigner and Bravyi-Kitaev weight',
    Component: MajoranaEncodingWidget,
    check: {
      question: 'Why does Bravyi-Kitaev keep fermionic operator weight logarithmic instead of linear?',
      options: [
        {
          label: 'Fenwick trees store partial prefix parities across log₂ n hierarchy levels',
          correct: true,
          feedback: 'Both occupancy update and parity lookup touch only O(log n) nodes.'
        },
        { label: 'It drops half the fermion modes', feedback: 'All 2ⁿ Fock states are mapped bijectively.' }
      ]
    }
  },
  gaussianMatchgates: {
    title: 'Compress free fermions to 2n×2n covariance',
    Component: MatchgateGaussianWidget,
    check: {
      question: 'Why do nearest-neighbor matchgate circuits avoid the 2ⁿ statevector barrier?',
      options: [
        {
          label:
            'They preserve Gaussian states, whose Wick theorem reduces all expectations to a 2n×2n matrix Γ',
          correct: true,
          feedback: 'Quadratic Majorana generators evolve Γ by O(n) orthogonal rotations.'
        },
        {
          label: 'Because every matchgate is diagonal',
          feedback: 'Matchgates entangle qubits while preserving parity and Wick factorization.'
        }
      ]
    }
  },
  qecAutomorphisms: {
    title: 'Induce logical gates from [[4,2,2]] symmetries',
    Component: QecAutomorphismWidget,
    check: {
      question:
        'When does a physical unitary U implement a fault-tolerant logical operation on a stabilizer code?',
      options: [
        {
          label:
            'When U maps the stabilizer group S onto itself while transforming logical Paulis nontrivially',
          correct: true,
          feedback: 'Normalizing S keeps states inside the protected code space.'
        },
        {
          label: 'Only when U commutes with every logical operator too',
          feedback: 'Commuting with logicals yields logical Identity, not a computation gate.'
        }
      ]
    }
  },
  cudaRoofline: {
    title: 'Analyze GPU roofline arithmetic intensity',
    Component: CudaRooflineWidget,
    check: {
      question: 'How do custom CUDA kernels accelerate matrix-free Hx beyond naive per-term passes?',
      options: [
        {
          label:
            'Batch multiple Pauli terms in registers/shared memory per state load to raise arithmetic intensity',
          correct: true,
          feedback: 'Loading ψ once across k terms amortizes slow HBM bandwidth.'
        },
        {
          label: 'Store the full 2ⁿ × 2ⁿ matrix in L1 cache',
          feedback: 'Dense matrices cannot fit; bit-level matrix-free indexing wins.'
        }
      ]
    }
  },
  gpuCovariance: {
    title: 'Decompose posterior total covariance (Eq. 7)',
    Component: BatchedGpuCovarianceWidget,
    check: {
      question: 'What two terms combine in Bayesian covariance integration across MCMC samples?',
      options: [
        {
          label:
            'Average conditional shot covariance plus covariance of conditional means across parameter draws',
          correct: true,
          feedback: 'E[Cov(X|θ)] + Cov(E[X|θ]) follows directly from the law of total covariance.'
        },
        {
          label: 'Maximum variance minus minimum variance',
          feedback: 'Both positive-semidefinite matrices sum.'
        }
      ]
    }
  },
  quditWeyl: {
    title: 'Qudit shift and clock commutation',
    Component: QuditClockShiftWidget,
    check: {
      question: 'What replaces the qubit sign −1 when swapping shift X and clock Z in dimension d?',
      options: [
        {
          label: 'A primitive d-th root of unity ω⁻¹ = e^(−2πi/d)',
          correct: true,
          feedback: 'Z(X|k⟩) = ω^(k+1)|k+1⟩ whereas X(Z|k⟩) = ω^k|k+1⟩.'
        },
        { label: 'Always −1 for every d', feedback: 'Only d = 2 satisfies ω = ω⁻¹ = −1.' }
      ]
    }
  },
  krausChannel: {
    title: 'Inspect Kraus completeness and state purity',
    Component: KrausChannelWidget,
    check: {
      question: 'What algebraic identity ensures every Kraus map preserves total probability Tr(ρ) = 1?',
      options: [
        {
          label: '∑ᵢ Kᵢ† Kᵢ = I (trace-preserving completeness)',
          correct: true,
          feedback: 'Cyclicity gives Tr(∑ KᵢρKᵢ†) = Tr((∑ Kᵢ†Kᵢ)ρ) = Tr(ρ).'
        },
        {
          label: 'Every Kᵢ must itself be unitary',
          feedback: 'Kraus matrices generally scale down and project, only summing to I.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
