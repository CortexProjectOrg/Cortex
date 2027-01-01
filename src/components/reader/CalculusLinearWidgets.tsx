import { useState } from 'react';
import {
  PlaneArrow,
  VectorPlane,
  WidgetRange,
  WidgetSelect,
  WidgetValues,
  type WidgetSpec
} from './WidgetParts';
import { MatrixGridSvg, type MatrixCell } from './WidgetSvgPrimitives';

function GaussianRrefWidget() {
  const [step, setStep] = useState(2);
  const stages: { desc: string; rows: MatrixCell[][]; pivots: number }[] = [
    {
      desc: 'Initial augmented matrix',
      rows: [
        [{ text: '2' }, { text: '4' }, { text: '6', tone: 'secondary' }],
        [{ text: '1' }, { text: '5' }, { text: '9', tone: 'secondary' }]
      ],
      pivots: 0
    },
    {
      desc: 'R1 ← ½ R1; R2 ← R2 − R1 (row echelon)',
      rows: [
        [{ text: '1', tone: 'primary' }, { text: '2' }, { text: '3', tone: 'secondary' }],
        [{ text: '0' }, { text: '3', tone: 'primary' }, { text: '6', tone: 'secondary' }]
      ],
      pivots: 2
    },
    {
      desc: 'R2 ← ⅓ R2; R1 ← R1 − 2R2 (unique RREF)',
      rows: [
        [{ text: '1', tone: 'primary' }, { text: '0' }, { text: '−1', tone: 'secondary' }],
        [{ text: '0' }, { text: '1', tone: 'primary' }, { text: '2', tone: 'secondary' }]
      ],
      pivots: 2
    }
  ];
  const cur = stages[step];

  return (
    <>
      <WidgetRange label="Elimination stage" min={0} max={2} value={step} onChange={setStep} />
      <figure>
        <MatrixGridSvg
          label={`Gaussian elimination stage ${step}: ${cur.desc}`}
          colHeaders={['x₁', 'x₂', 'RHS']}
          rows={cur.rows}
        />
        <figcaption>
          {cur.desc}. Pivot columns determine rank r, leaving n − r free variables in ker(A).
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Row-echelon rank r', String(cur.pivots)],
          ['Nullity dim ker(A)', String(2 - cur.pivots)]
        ]}
      />
    </>
  );
}

function DeterminantAreaWidget() {
  const [shear, setShear] = useState(1.0);
  const [scaleY, setScaleY] = useState(1.5);
  // T = [[1, shear], [0, scaleY]] has det = scaleY
  const det = scaleY;
  const map = (x: number, y: number): [number, number] => [140 + x * 46, 136 - y * 46];
  const p0 = map(0, 0);
  const p1 = map(1, 0);
  const p2 = map(1 + shear, scaleY);
  const p3 = map(shear, scaleY);
  const pts = [p0, p1, p2, p3].map((p) => p.join(',')).join(' ');

  return (
    <>
      <WidgetRange
        label="Horizontal shear k"
        min={-1}
        max={1.5}
        step={0.5}
        value={shear}
        onChange={setShear}
        formatValue={(v) => v.toFixed(1)}
      />
      <WidgetRange
        label="Vertical scale s"
        min={0.5}
        max={2}
        step={0.5}
        value={scaleY}
        onChange={setScaleY}
        formatValue={(v) => v.toFixed(1)}
      />
      <figure>
        <svg
          viewBox="0 0 360 175"
          role="img"
          aria-label="Unit square sheared and scaled with oriented area det A"
        >
          <line x1="30" y1="136" x2="330" y2="136" className="visual-axis" />
          <line x1="140" y1="16" x2="140" y2="156" className="visual-axis" />
          <rect x="140" y="90" width="46" height="46" className="visual-original-area" />
          <polygon points={pts} className="visual-target" />
        </svg>
        <figcaption>
          Shearing preserves area completely (det = 1); only scaling s multiplies the oriented determinant
          det(A) = {det.toFixed(1)}.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['det([[1, k], [0, s]])', det.toFixed(2)],
          ['Area scaling |det A|', Math.abs(det).toFixed(2)]
        ]}
      />
    </>
  );
}

function SpectralRayleighWidget() {
  const [angleDeg, setAngleDeg] = useState(30);
  const rad = (angleDeg * Math.PI) / 180;
  const x = Math.cos(rad);
  const y = Math.sin(rad);
  // Symmetric A = diag(3, 1): Rayleigh quotient x^T A x = 3 cos^2 + 1 sin^2
  const rq = 3 * x * x + y * y;

  return (
    <>
      <WidgetRange
        label="Unit test direction angle θ (deg)"
        min={0}
        max={90}
        step={5}
        value={angleDeg}
        onChange={setAngleDeg}
      />
      <figure>
        <VectorPlane label="Eigenbasis directions and Rayleigh test vector for diag(3, 1)">
          <PlaneArrow from={[0, 0]} to={[3 * x, y]} secondary />
          <PlaneArrow from={[0, 0]} to={[x, y]} />
        </VectorPlane>
        <figcaption>
          For symmetric A = diag(3, 1), A·v aligns with v at principal axes θ = 0° (λ₁ = 3) and θ = 90° (λ₂ =
          1).
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Rayleigh quotient vᵀAv', rq.toFixed(3)],
          ['Eigenvalue bracket', 'λ₂ = 1.0 ≤ R(v) ≤ λ₁ = 3.0']
        ]}
      />
    </>
  );
}

function SvdStretchWidget() {
  const [s1, setS1] = useState(2.2);
  const [s2, setS2] = useState(0.8);

  return (
    <>
      <WidgetRange
        label="Singular value σ₁"
        min={0.5}
        max={2.5}
        step={0.1}
        value={s1}
        onChange={setS1}
        formatValue={(v) => v.toFixed(1)}
      />
      <WidgetRange
        label="Singular value σ₂"
        min={0.2}
        max={2}
        step={0.2}
        value={s2}
        onChange={setS2}
        formatValue={(v) => v.toFixed(1)}
      />
      <figure>
        <svg
          viewBox="0 0 360 190"
          role="img"
          aria-label="Unit circle mapped to SVD ellipse with semi-axes σ₁ and σ₂"
        >
          <line x1="40" y1="95" x2="320" y2="95" className="visual-axis" />
          <line x1="180" y1="15" x2="180" y2="175" className="visual-axis" />
          <circle cx="180" cy="95" r="46" className="visual-original-area" />
          <ellipse cx="180" cy="95" rx={s1 * 46} ry={s2 * 46} className="visual-target" />
        </svg>
        <figcaption>
          Any matrix A = UΣVᵀ rotates (Vᵀ), stretches perpendicular semi-axes by σ₁, σ₂, and rotates again
          (U).
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Operator norm ||A||₂ = σₘₐₓ', Math.max(s1, s2).toFixed(2)],
          ['Rank-1 relative energy σ₁²/(σ₁²+σ₂²)', ((s1 * s1) / (s1 * s1 + s2 * s2)).toFixed(3)]
        ]}
      />
    </>
  );
}

function SequenceEpsilonWidget() {
  const [epsStr, setEpsStr] = useState('0.2');
  const eps = Number(epsStr);
  const thresholdN = Math.floor(1 / eps) + 1;
  const pts = Array.from({ length: 12 }, (_, idx) => {
    const n = idx + 1;
    const x = 32 + idx * 27;
    const val = 1 / n;
    const y = 148 - val * 105;
    const inside = val < eps;
    return { n, x, y, inside };
  });
  const bandY = 148 - eps * 105;

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Challenge tolerance ε > 0"
          value={epsStr}
          onChange={setEpsStr}
          options={[
            ['0.5', 'ε = 0.50'],
            ['0.25', 'ε = 0.25'],
            ['0.2', 'ε = 0.20'],
            ['0.12', 'ε = 0.12']
          ]}
        />
      </div>
      <figure>
        <svg viewBox="0 0 360 175" role="img" aria-label={`Sequence 1/n entering epsilon band ${eps}`}>
          <rect x="24" y={bandY} width="320" height={148 - bandY} className="visual-original-area" />
          <line x1="24" y1="148" x2="344" y2="148" className="visual-axis" />
          <line x1="24" y1={bandY} x2="344" y2={bandY} className="visual-curve" />
          {pts.map((p) => (
            <circle
              key={p.n}
              cx={p.x}
              cy={p.y}
              r="4.5"
              className={p.inside ? 'visual-dot' : 'visual-secondary'}
            />
          ))}
        </svg>
        <figcaption>
          Choosing N = ⌊1/ε⌋ + 1 = {thresholdN} puts every tail term n ≥ N strictly inside (−ε, ε).
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Required threshold N(ε)', String(thresholdN)],
          ['Tail error 1/N', (1 / thresholdN).toFixed(4)]
        ]}
      />
    </>
  );
}

function BisectionIvtWidget() {
  const [steps, setSteps] = useState(3);
  let lo = 1;
  let hi = 2;
  for (let i = 0; i < steps; i += 1) {
    const mid = (lo + hi) / 2;
    if (mid * mid - 2 < 0) lo = mid;
    else hi = mid;
  }
  const mapX = (v: number) => 40 + (v - 1) * 280;

  return (
    <>
      <WidgetRange
        label="Bisection halving steps k for x² − 2 = 0"
        min={0}
        max={8}
        value={steps}
        onChange={setSteps}
      />
      <figure>
        <svg viewBox="0 0 360 110" role="img" aria-label={`IVT bisection bracket after ${steps} steps`}>
          <line x1="30" y1="60" x2="330" y2="60" className="visual-axis" />
          <line x1={mapX(lo)} y1="60" x2={mapX(hi)} y2="60" className="visual-vector" />
          <circle cx={mapX(Math.SQRT2)} cy="60" r="5" className="visual-secondary" />
          <text x={mapX(lo)} y="40" textAnchor="middle" className="visual-sub">
            {lo.toFixed(3)}
          </text>
          <text x={mapX(hi)} y="84" textAnchor="middle" className="visual-sub">
            {hi.toFixed(3)}
          </text>
        </svg>
        <figcaption>
          Sign opposition f(a) &lt; 0 &lt; f(b) shrinks the nested bracket [aₖ, bₖ] by 2⁻ᵏ toward √2 ≈ 1.4142.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Bracket [aₖ, bₖ]', `[${lo.toFixed(4)}, ${hi.toFixed(4)}]`],
          ['Width 2⁻ᵏ', (hi - lo).toFixed(5)]
        ]}
      />
    </>
  );
}

function MvtSlopeWidget() {
  const [c, setC] = useState(1.0);
  // f(x) = x^2 on [0, 2]: secant slope = 2, tangent slope = 2c
  const mapX = (x: number) => 60 + x * 110;
  const mapY = (y: number) => 165 - y * 34;
  const path = Array.from({ length: 21 }, (_, i) => {
    const x = i * 0.1;
    return `${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(x * x).toFixed(1)}`;
  }).join(' ');
  const yC = c * c;
  const slope = 2 * c;

  return (
    <>
      <WidgetRange
        label="Interior test point c ∈ (0, 2)"
        min={0.2}
        max={1.8}
        step={0.2}
        value={c}
        onChange={setC}
        formatValue={(v) => v.toFixed(1)}
      />
      <figure>
        <svg viewBox="0 0 360 190" role="img" aria-label="Mean Value Theorem secant vs tangent line on x^2">
          <line x1="40" y1="165" x2="320" y2="165" className="visual-axis" />
          <path d={path} className="visual-curve" fill="none" />
          <line x1={mapX(0)} y1={mapY(0)} x2={mapX(2)} y2={mapY(4)} className="visual-axis" />
          <line
            x1={mapX(Math.max(0, c - 0.5))}
            y1={mapY(yC - slope * Math.min(0.5, c))}
            x2={mapX(Math.min(2, c + 0.5))}
            y2={mapY(yC + slope * Math.min(0.5, 2 - c))}
            className="visual-vector"
          />
          <circle cx={mapX(c)} cy={mapY(yC)} r="5" className="visual-dot" />
        </svg>
        <figcaption>
          On f(x) = x² over [0, 2], the secant slope is 2; tangent slope 2c matches the secant uniquely at c =
          1.0.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Secant slope (f(2)−f(0))/2', '2.00'],
          [`Tangent slope f'(${c.toFixed(1)})`, slope.toFixed(2)]
        ]}
      />
    </>
  );
}

function RiemannDarbouxWidget() {
  const [n, setN] = useState(4);
  // Integrate x^2 on [0, 1], exact = 1/3
  const dx = 1 / n;
  const lower = Array.from({ length: n }, (_, k) => (k * dx) ** 2 * dx).reduce((a, b) => a + b, 0);
  const upper = Array.from({ length: n }, (_, k) => ((k + 1) * dx) ** 2 * dx).reduce((a, b) => a + b, 0);

  return (
    <>
      <WidgetRange
        label="Uniform partition subintervals n"
        min={2}
        max={16}
        step={2}
        value={n}
        onChange={setN}
      />
      <figure>
        <svg
          viewBox="0 0 360 185"
          role="img"
          aria-label={`Lower and upper Darboux sums on [0, 1] with n=${n}`}
        >
          <line x1="40" y1="158" x2="320" y2="158" className="visual-axis" />
          {Array.from({ length: n }, (_, k) => {
            const w = 240 / n;
            const x = 60 + k * w;
            const hUp = ((k + 1) / n) ** 2 * 124;
            const hLow = (k / n) ** 2 * 124;
            return (
              <g key={k}>
                <rect x={x} y={158 - hUp} width={w} height={hUp} className="visual-original-area" />
                <rect x={x} y={158 - hLow} width={w} height={hLow} className="visual-tensor" />
              </g>
            );
          })}
        </svg>
        <figcaption>
          For monotone x² on [0, 1], U(f, Pₙ) − L(f, Pₙ) = (1 − 0)/n = {dx.toFixed(3)} collapses to 0 around
          1/3 ≈ 0.3333.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Lower Darboux sum L(f, P)', lower.toFixed(4)],
          ['Upper Darboux sum U(f, P)', upper.toFixed(4)],
          ['Gap U − L', (upper - lower).toFixed(4)]
        ]}
      />
    </>
  );
}

function TaylorRemainderWidget() {
  const [deg, setDeg] = useState(2);
  const [xVal, setXVal] = useState(1.0);
  const fact = (m: number): number => (m <= 1 ? 1 : m * fact(m - 1));
  let approx = 0;
  for (let k = 0; k <= deg; k += 1) {
    approx += xVal ** k / fact(k);
  }
  const exact = Math.exp(xVal);
  const rem = Math.abs(exact - approx);

  return (
    <>
      <WidgetRange label="Taylor polynomial degree n" min={0} max={5} value={deg} onChange={setDeg} />
      <WidgetRange
        label="Evaluation point x"
        min={0.5}
        max={1.5}
        step={0.25}
        value={xVal}
        onChange={setXVal}
        formatValue={(v) => v.toFixed(2)}
      />
      <figure>
        <MatrixGridSvg
          label={`Taylor approximation T_${deg}(${xVal}) vs e^${xVal}`}
          colHeaders={['Degree n', `Tₙ(${xVal.toFixed(2)})`, `Exact e^x`, 'Remainder |Rₙ|']}
          rows={[
            [
              { text: String(deg), tone: 'primary' },
              { text: approx.toFixed(5) },
              { text: exact.toFixed(5) },
              { text: rem.toExponential(2), tone: 'secondary' }
            ]
          ]}
        />
        <figcaption>
          Lagrange remainder bounds |e^x − Tₙ(x)| ≤ e^x |x|ⁿ⁺¹/(n+1)! shrinking factorially with n.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Polynomial sum Tₙ(x)', approx.toFixed(5)],
          ['Remainder error |Rₙ(x)|', rem.toExponential(2)]
        ]}
      />
    </>
  );
}

function GradientSteepestWidget() {
  const [thetaDeg, setThetaDeg] = useState(45);
  const rad = (thetaDeg * Math.PI) / 180;
  const gx = 2;
  const gy = 1;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const dirDeriv = gx * ux + gy * uy;

  return (
    <>
      <WidgetRange
        label="Unit direction u angle θ (deg)"
        min={0}
        max={180}
        step={15}
        value={thetaDeg}
        onChange={setThetaDeg}
      />
      <figure>
        <VectorPlane label="Gradient vector (2, 1) and unit direction u">
          <PlaneArrow from={[0, 0]} to={[gx, gy]} />
          <PlaneArrow from={[0, 0]} to={[ux * 1.5, uy * 1.5]} secondary />
        </VectorPlane>
        <figcaption>
          Directional derivative Dᵤf = ∇f · u reaches ||∇f|| = √5 ≈ 2.236 when u aligns with ∇f = (2, 1) near
          26.6°.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Dᵤf = ∇f · u', dirDeriv.toFixed(3)],
          ['Max ||∇f|| = √5', Math.sqrt(5).toFixed(3)]
        ]}
      />
    </>
  );
}

function GaussianPolarWidget() {
  const [radius, setRadius] = useState(1.5);
  const diskIntegral = Math.PI * (1 - Math.exp(-(radius * radius)));
  const rPx = radius * 32;

  return (
    <>
      <WidgetRange
        label="Disk radius R"
        min={0.5}
        max={2.5}
        step={0.25}
        value={radius}
        onChange={setRadius}
        formatValue={(v) => v.toFixed(2)}
      />
      <figure>
        <svg viewBox="0 0 360 190" role="img" aria-label={`Polar Gaussian disk of radius ${radius}`}>
          <line x1="60" y1="95" x2="300" y2="95" className="visual-axis" />
          <line x1="180" y1="15" x2="180" y2="175" className="visual-axis" />
          <rect
            x={180 - rPx}
            y={95 - rPx}
            width={2 * rPx}
            height={2 * rPx}
            className="visual-original-area"
          />
          <circle cx="180" cy="95" r={rPx} className="visual-target" />
        </svg>
        <figcaption>
          Squeezing [-R, R]² between disks D_R and D_(√2 R) evaluates ∬ e^(-(x²+y²)) r dr dθ → π, giving ∫
          e^(-x²) dx = √π.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['∬_(D_R) e^(-(x²+y²)) dA', diskIntegral.toFixed(4)],
          ['Asymptotic limit π', Math.PI.toFixed(4)]
        ]}
      />
    </>
  );
}

function MatrixExponentialFlowWidget() {
  const [t, setT] = useState(1.0);
  // A = [[0, -1], [1, 0]] => exp(tA) * (1, 0) = (cos t, sin t)
  const px = Math.cos(t) * 2;
  const py = Math.sin(t) * 2;

  return (
    <>
      <WidgetRange
        label="Flow time t (radians)"
        min={0}
        max={6.0}
        step={0.5}
        value={t}
        onChange={setT}
        formatValue={(v) => v.toFixed(1)}
      />
      <figure>
        <VectorPlane label={`Skew-symmetric matrix exponential e^(tA) at t=${t}`}>
          <circle cx="180" cy="160" r="64" className="visual-outline" fill="none" />
          <PlaneArrow from={[0, 0]} to={[2, 0]} secondary />
          <PlaneArrow from={[0, 0]} to={[px, py]} />
        </VectorPlane>
        <figcaption>
          Skew-Hermitian generators satisfy Aᵀ = −A, forcing e^(tA) to stay orthogonal with constant
          trajectory radius.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['x(t) = (cos t, sin t)', `(${Math.cos(t).toFixed(2)}, ${Math.sin(t).toFixed(2)})`],
          ['Norm ||e^(tA) x₀||', '1.0000']
        ]}
      />
    </>
  );
}

export const CALCULUS_LINEAR_WIDGETS = {
  gaussianRref: {
    title: 'Step through row reduction (RREF)',
    Component: GaussianRrefWidget,
    check: {
      question: 'When a system A x = b has r pivots across n columns, what is the dimension of ker(A)?',
      options: [
        {
          label: 'n − r (the non-pivot free columns)',
          correct: true,
          feedback: 'Rank–Nullity pairs r pivot dimensions with n − r free directions.'
        },
        { label: 'Always 0', feedback: 'Zero nullspace occurs only when r = n.' }
      ]
    }
  },
  determinantArea: {
    title: 'Shear and scale the unit square',
    Component: DeterminantAreaWidget,
    check: {
      question: 'Adding a multiple of row 1 to row 2 changes det(A) how?',
      options: [
        {
          label: 'It leaves det(A) completely unchanged',
          correct: true,
          feedback: 'Row replacement shears preserve parallelotope volume.'
        },
        {
          label: 'It flips the sign of det(A)',
          feedback: 'Swapping two rows flips the sign; row replacement preserves both magnitude and sign.'
        }
      ]
    }
  },
  spectralRayleigh: {
    title: 'Optimize the Rayleigh quotient',
    Component: SpectralRayleighWidget,
    check: {
      question: 'For a symmetric matrix A, where do eigenvectors sit relative to distinct eigenvalues?',
      options: [
        {
          label: 'Mutually orthogonal (⟨u, v⟩ = 0)',
          correct: true,
          feedback: 'λ₁⟨u,v⟩ = ⟨Au,v⟩ = ⟨u,Av⟩ = λ₂⟨u,v⟩ forces orthogonality when λ₁ ≠ λ₂.'
        },
        { label: 'Parallel to each other', feedback: 'Distinct eigenvalues cannot share an eigenvector.' }
      ]
    }
  },
  svdStretch: {
    title: 'Deform the unit circle via SVD',
    Component: SvdStretchWidget,
    check: {
      question: 'How does the largest singular value σ₁ relate to eigenvalues of AᵀA?',
      options: [
        {
          label: 'σ₁ = √(λ_max(AᵀA))',
          correct: true,
          feedback: '||Ax||² = xᵀ(AᵀA)x achieves maximum λ_max on unit vectors.'
        },
        {
          label: 'σ₁ = λ_max(A) always',
          feedback: 'True for symmetric PSD matrices, not arbitrary rectangular or asymmetric A.'
        }
      ]
    }
  },
  sequenceEpsilon: {
    title: 'Challenge ε with threshold N',
    Component: SequenceEpsilonWidget,
    check: {
      question: 'Why does the order ∀ε ∃N differ from ∃N ∀ε?',
      options: [
        {
          label: 'N is allowed to depend on the given ε',
          correct: true,
          feedback: 'Swapping quantifiers would force a constant sequence equal to L from some index onward.'
        },
        {
          label: 'Quantifier order does not matter',
          feedback: 'Order reversal fundamentally alters the logical claim.'
        }
      ]
    }
  },
  bisectionIvt: {
    title: 'Trap √2 by bisection',
    Component: BisectionIvtWidget,
    check: {
      question: 'How many bisection steps halve an interval of length 1 down below 2⁻⁶?',
      options: [
        { label: '6 steps', correct: true, feedback: 'Each step multiplies width by 1/2.' },
        { label: '64 steps', feedback: 'Bisection shrinks width exponentially, not linearly.' }
      ]
    }
  },
  mvtSlope: {
    title: 'Match secant and tangent slopes',
    Component: MvtSlopeWidget,
    check: {
      question: 'What follows everywhere on an interval if f′(x) = 0 for all x ∈ (a, b)?',
      options: [
        {
          label: 'f is constant on [a, b]',
          correct: true,
          feedback: 'MVT gives f(y) − f(x) = f′(c)(y − x) = 0 for any pair.'
        },
        { label: 'f has a root at 0', feedback: 'Constant functions can take any constant value.' }
      ]
    }
  },
  riemannDarboux: {
    title: 'Squeeze upper and lower Darboux sums',
    Component: RiemannDarbouxWidget,
    check: {
      question: 'Which condition guarantees bounded f is Riemann integrable on [a, b]?',
      options: [
        {
          label: '∀ε > 0 there exists P with U(f,P) − L(f,P) < ε',
          correct: true,
          feedback: 'Squeezing Darboux gaps to zero equates sup L and inf U.'
        },
        { label: 'U(f,P) = 1 for all P', feedback: 'Exact integral depends on f, not necessarily 1.' }
      ]
    }
  },
  taylorRemainder: {
    title: 'Track Taylor polynomial remainder',
    Component: TaylorRemainderWidget,
    check: {
      question: 'What controls |f(x) − Tₙ(x)| on [a − r, a + r]?',
      options: [
        {
          label: 'The (n+1)-th derivative bound M |x−a|ⁿ⁺¹ / (n+1)!',
          correct: true,
          feedback: 'Both Lagrange and integral remainders scale with f^{(n+1)}/(n+1)!.'
        },
        { label: 'The value f(a) alone', feedback: 'Tₙ already matches derivatives up to order n at a.' }
      ]
    }
  },
  gradientSteepest: {
    title: 'Sweep directional derivative Dᵤf',
    Component: GradientSteepestWidget,
    check: {
      question: 'If all partial derivatives ∂f/∂x_j exist at a, is f guaranteed differentiable at a?',
      options: [
        {
          label: 'No — partial derivatives only test along coordinate axes',
          correct: true,
          feedback: 'Continuous partial derivatives or linear o(||h||) approximation is needed.'
        },
        {
          label: 'Yes — existence of partials always implies continuity',
          feedback: 'Functions like xy/(x²+y²) have zero axis partials yet jump along y = x.'
        }
      ]
    }
  },
  gaussianPolar: {
    title: 'Trap the 2D Gaussian integral',
    Component: GaussianPolarWidget,
    check: {
      question: 'Why does changing to polar coordinates introduce a factor r?',
      options: [
        {
          label: '|det J_Φ(r, θ)| = r scales small polar rectangles dA = r dr dθ',
          correct: true,
          feedback: 'Arc width expands linearly with radius r.'
        },
        {
          label: 'Because 2π is irrational',
          feedback: 'The Jacobian determinant r is strictly geometric area scaling.'
        }
      ]
    }
  },
  matrixExponentialFlow: {
    title: 'Evolve e^(tA) along an ODE trajectory',
    Component: MatrixExponentialFlowWidget,
    check: {
      question: 'When does e^(A+B) = e^A e^B hold for square matrices?',
      options: [
        {
          label: 'Whenever A and B commute (AB = BA)',
          correct: true,
          feedback: 'Commutativity lets binomial powers factor term by term inside the series.'
        },
        {
          label: 'Always for all matrices',
          feedback: 'Nonzero commutators [A, B] produce Baker–Campbell–Hausdorff corrections.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
