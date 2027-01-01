import { useState } from 'react';
import { WidgetRange, WidgetSelect, WidgetValues, type WidgetSpec } from './WidgetParts';
import { BarSpectrumSvg, MatrixGridSvg, NetworkGraphSvg } from './WidgetSvgPrimitives';

function RootsOfUnityWidget() {
  const [n, setN] = useState(5);
  const [freq, setFreq] = useState(1);
  const cx = 180;
  const cy = 95;
  const R = 68;
  const roots = Array.from({ length: n }, (_, k) => {
    const ang = (2 * Math.PI * k * freq) / n;
    return {
      k,
      x: cx + R * Math.cos(ang),
      y: cy - R * Math.sin(ang),
      re: Math.cos(ang),
      im: Math.sin(ang)
    };
  });
  const sumRe = roots.reduce((s, r) => s + r.re, 0);
  const sumIm = roots.reduce((s, r) => s + r.im, 0);

  return (
    <>
      <WidgetRange label="Root order N" min={3} max={8} value={n} onChange={setN} />
      <WidgetRange label="Frequency multiplier j" min={1} max={n} value={freq} onChange={setFreq} />
      <figure>
        <svg viewBox="0 0 360 190" role="img" aria-label={`Complex roots of unity e^(2pi i j k / ${n})`}>
          <line x1="60" y1={cy} x2="300" y2={cy} className="visual-axis" />
          <line x1={cx} y1="14" x2={cx} y2="176" className="visual-axis" />
          <circle cx={cx} cy={cy} r={R} className="visual-outline" fill="none" />
          {roots.map((r) => (
            <g key={r.k}>
              <line x1={cx} y1={cy} x2={r.x} y2={r.y} className="visual-edge-active" />
              <circle cx={r.x} cy={r.y} r="5" className="visual-dot" />
            </g>
          ))}
        </svg>
        <figcaption>
          Summing e^(2π i j k / N) over k = 0..N−1 cancels to 0 unless N | j, where all N spokes align on +1.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Sum ∑ ω^(jk)', `${sumRe.toFixed(2)} + ${sumIm.toFixed(2)}i`],
          ['N divides j?', freq % n === 0 ? `Yes (sum = ${n})` : 'No (cancels to 0)']
        ]}
      />
    </>
  );
}

function FtaMinModulusWidget() {
  const [shiftR, setShiftR] = useState(0.5);
  // Inspect shifted minimum argument for P(z) = z^2 + 1 near z0 = 0
  const val0 = 1;
  const probe = Math.abs(1 - shiftR * shiftR);

  return (
    <>
      <WidgetRange
        label="Step radius t along steepest descent direction"
        min={0}
        max={1.2}
        step={0.1}
        value={shiftR}
        onChange={setShiftR}
        formatValue={(v) => v.toFixed(1)}
      />
      <figure>
        <BarSpectrumSvg
          label="Comparison of |P(z)| at z=0 vs lowered step z=i·t for P(z)=z²+1"
          max={1.2}
          bars={[
            { label: '|P(0)|', value: val0, display: '1.00', secondary: true },
            { label: '|P(i·t)|', value: probe, display: probe.toFixed(2) }
          ]}
        />
        <figcaption>
          If P(z₀) ≠ 0, shifting along w₀ solving w₀ᵐ = −1/aₘ strictly drops |P(z₀ + t w₀)| below |P(z₀)|
          until hitting a root!
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Current |P(i·t)|', probe.toFixed(3)],
          ['Root reached?', probe < 0.05 ? 't = 1 hits z = i!' : 'Slide toward t = 1']
        ]}
      />
    </>
  );
}

function BanachContractionWidget() {
  const [alpha, setAlpha] = useState(0.5);
  const [iters, setIters] = useState(4);
  // Tx = alpha * x + (1 - alpha) with fixed point x* = 1 starting from x0 = 0
  const seq = [0];
  for (let i = 0; i < iters; i += 1) {
    seq.push(alpha * seq[seq.length - 1] + (1 - alpha));
  }
  const xLast = seq[seq.length - 1];

  return (
    <>
      <WidgetRange
        label="Contraction factor α ∈ (0, 1)"
        min={0.2}
        max={0.8}
        step={0.2}
        value={alpha}
        onChange={setAlpha}
        formatValue={(v) => v.toFixed(1)}
      />
      <WidgetRange label="Iteration count n" min={1} max={8} value={iters} onChange={setIters} />
      <figure>
        <MatrixGridSvg
          label={`Picard-Banach iterates converging toward fixed point x*=1`}
          colHeaders={seq.slice(-5).map((_, idx) => `step ${Math.max(0, seq.length - 5) + idx}`)}
          rows={[seq.slice(-5).map((v) => ({ text: v.toFixed(4), tone: 'primary' }))]}
        />
        <figcaption>
          Successive gaps shrink as |xₙ₊₁ − xₙ| ≤ αⁿ |x₁ − x₀|, forcing Cauchy convergence to unique x* = Tx*.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          [`Current iterate x_${iters}`, xLast.toFixed(5)],
          ['Guaranteed bound αⁿ/(1−α)', ((alpha ** iters * (1 - alpha)) / (1 - alpha)).toExponential(2)]
        ]}
      />
    </>
  );
}

function FourierHarmonicsWidget() {
  const [harmonics, setHarmonics] = useState(3);
  const mapX = (x: number) => 180 + x * 46;
  const mapY = (y: number) => 95 - y * 44;
  // Square wave Fourier partial sum: (4/pi) sum_{m odd}^{2k-1} sin(mx)/m
  const pts = Array.from({ length: 81 }, (_, i) => {
    const theta = -Math.PI + (2 * Math.PI * i) / 80;
    let y = 0;
    for (let k = 0; k < harmonics; k += 1) {
      const m = 2 * k + 1;
      y += ((4 / Math.PI) * Math.sin(m * theta)) / m;
    }
    return `${i === 0 ? 'M' : 'L'} ${mapX(theta).toFixed(1)} ${mapY(y).toFixed(1)}`;
  }).join(' ');
  const energyCaptured = Array.from(
    { length: harmonics },
    (_, k) => 8 / (Math.PI * Math.PI * (2 * k + 1) ** 2)
  ).reduce((a, b) => a + b, 0);

  return (
    <>
      <WidgetRange label="Odd harmonics K" min={1} max={9} value={harmonics} onChange={setHarmonics} />
      <figure>
        <svg
          viewBox="0 0 360 190"
          role="img"
          aria-label={`Fourier partial sum with ${harmonics} odd harmonics`}
        >
          <line x1="25" y1="95" x2="335" y2="95" className="visual-axis" />
          <path d={pts} className="visual-curve" fill="none" />
        </svg>
        <figcaption>
          Orthonormal harmonics e^(inθ) add energy monotonically by Parseval’s identity toward total L² energy
          1.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Odd harmonics summed', String(harmonics)],
          ['Parseval L² energy fraction', `${(100 * energyCaptured).toFixed(1)}%`]
        ]}
      />
    </>
  );
}

function ExpectationCovarianceWidget() {
  const [law, setLaw] = useState<'indep' | 'zeroCov' | 'neg'>('zeroCov');
  const data = {
    indep: { ex: 0, ey: 0.5, exy: 0, cov: 0, indepText: 'Yes: P(X,Y) = P(X)P(Y)' },
    zeroCov: { ex: 0, ey: 2 / 3, exy: 0, cov: 0, indepText: 'No: (X=0, Y=1) has probability 0 ≠ 2/9!' },
    neg: { ex: 0, ey: 0, exy: -1, cov: -1, indepText: 'No: Y = −X directly' }
  }[law];

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Joint pair (X, Y)"
          value={law}
          onChange={(v) => setLaw(v as 'indep' | 'zeroCov' | 'neg')}
          options={[
            ['indep', 'Independent coin & die mod 2'],
            ['zeroCov', 'Uncorrelated yet dependent: X∈{−1,0,1}, Y=X²'],
            ['neg', 'Negatively correlated: Y = −X']
          ]}
        />
      </div>
      <figure>
        <BarSpectrumSvg
          label="Expectations E[X], E[XY], and Cov(X,Y)"
          max={1.2}
          bars={[
            { label: 'E[Y]', value: Math.abs(data.ey), display: data.ey.toFixed(2) },
            {
              label: '|Cov(X,Y)|',
              value: Math.abs(data.cov),
              display: Math.abs(data.cov).toFixed(2),
              secondary: true
            }
          ]}
        />
        <figcaption>
          Uncorrelated (Cov = 0) captures linear dependence only — nonlinear couplings like Y = X² retain
          Cov(X,Y) = 0!
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Cov(X, Y)', String(data.cov)],
          ['Independent?', data.indepText]
        ]}
      />
    </>
  );
}

function PoissonBinomialLimitWidget() {
  const [n, setN] = useState(20);
  const lambda = 3;
  const p = lambda / n;
  const fact = (m: number): number => (m <= 1 ? 1 : m * fact(m - 1));
  const choose = (N: number, k: number): number => {
    let r = 1;
    for (let i = 1; i <= k; i += 1) r = (r * (N - i + 1)) / i;
    return r;
  };
  const ks = [0, 1, 2, 3, 4, 5, 6];
  const pois = ks.map((k) => (Math.exp(-lambda) * lambda ** k) / fact(k));
  const binom = ks.map((k) => (k <= n ? choose(n, k) * p ** k * (1 - p) ** (n - k) : 0));
  const tvDiff = 0.5 * ks.reduce((s, _, i) => s + Math.abs(binom[i] - pois[i]), 0);

  return (
    <>
      <WidgetRange
        label="Binomial trials n (with np = λ = 3 fixed)"
        min={6}
        max={60}
        step={6}
        value={n}
        onChange={setN}
      />
      <figure>
        <BarSpectrumSvg
          label={`Binomial(${n}, ${p.toFixed(3)}) at k = 2 vs Poisson(3)`}
          max={0.28}
          bars={[
            { label: `Bin(${n},3/${n}) P(X=2)`, value: binom[2], display: binom[2].toFixed(4) },
            { label: 'Pois(3) P(X=2)', value: pois[2], display: pois[2].toFixed(4), secondary: true }
          ]}
        />
        <figcaption>
          As n grows with np = 3 fixed, Binomial(n, 3/n) probabilities converge pointwise to e⁻³ 3ᵏ / k!.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Binomial P(X = 3)', binom[3].toFixed(4)],
          ['L1 error on k = 0..6', tvDiff.toFixed(4)]
        ]}
      />
    </>
  );
}

function TailHierarchyWidget() {
  const [n, setN] = useState(40);
  const eps = 0.25;
  // Bernoulli(1/2) sample mean deviation >= eps = 0.25:
  // Chebyshev: Var(Xbar) / eps^2 = (0.25/n) / 0.0625 = 4/n
  // Hoeffding: 2 exp(-2 n eps^2) = 2 exp(-n/8)
  const cheb = Math.min(1, 4 / n);
  const hoeff = Math.min(1, 2 * Math.exp(-2 * n * eps * eps));

  return (
    <>
      <WidgetRange
        label="i.i.d. coin toss count n (deviation ε = 0.25)"
        min={10}
        max={100}
        step={10}
        value={n}
        onChange={setN}
      />
      <figure>
        <BarSpectrumSvg
          label={`Chebyshev 4/n vs Hoeffding 2exp(-2n eps^2) at n=${n}`}
          max={1}
          bars={[
            { label: 'Chebyshev O(1/n)', value: cheb, display: cheb.toFixed(4), secondary: true },
            { label: 'Chernoff–Hoeffding', value: hoeff, display: hoeff.toExponential(1) }
          ]}
        />
        <figcaption>
          Chebyshev decays polynomially as 4/n, whereas moment generating functions crush tails exponentially
          as 2e^(−n/8).
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Chebyshev upper bound', cheb.toFixed(4)],
          ['Hoeffding–Chernoff upper bound', hoeff.toExponential(2)]
        ]}
      />
    </>
  );
}

function EntropyKlWidget() {
  const [p, setP] = useState(0.5);
  const h2 = (x: number) => (x <= 0 ? 0 : -x * Math.log2(x)) + (x >= 1 ? 0 : -(1 - x) * Math.log2(1 - x));
  const H = h2(p);
  // KL(p || 0.5) = 1 - H(p)
  const dkl = 1 - H;
  const tv2 = 2 * (p - 0.5) ** 2;

  return (
    <>
      <WidgetRange
        label="Bernoulli parameter p"
        min={0.05}
        max={0.95}
        step={0.05}
        value={p}
        onChange={setP}
        formatValue={(v) => v.toFixed(2)}
      />
      <figure>
        <BarSpectrumSvg
          label={`Binary entropy H(p) and KL divergence from uniform at p=${p}`}
          max={1.05}
          bars={[
            { label: 'Entropy H(p) bits', value: H, display: H.toFixed(3) },
            { label: 'D_KL(p || 0.5)', value: dkl, display: dkl.toFixed(3), secondary: true }
          ]}
        />
        <figcaption>
          Maximum entropy occurs cleanly at uniform p = 0.5 (1 bit), while Gibbs’ inequality keeps D_KL ≥ 0
          everywhere.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['H(p) bits', H.toFixed(4)],
          ['D_KL(p || 1/2) bits', dkl.toFixed(4)],
          ['Pinsker ½||p−u||₁² (nats scaled)', (tv2 / Math.LN2).toFixed(4)]
        ]}
      />
    </>
  );
}

function TreesHandshakingWidget() {
  const [extraEdge, setExtraEdge] = useState<'tree' | 'cycle'>('tree');
  const edges = [
    { from: 0, to: 1, active: false },
    { from: 1, to: 2, active: false },
    { from: 1, to: 3, active: false },
    ...(extraEdge === 'cycle' ? [{ from: 2, to: 3, active: true }] : [])
  ];

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="4-vertex connected graph"
          value={extraEdge}
          onChange={(v) => setExtraEdge(v as 'tree' | 'cycle')}
          options={[
            ['tree', 'Tree: |E| = n − 1 = 3 edges'],
            ['cycle', 'Add edge {v₂, v₃}: |E| = 4 edges']
          ]}
        />
      </div>
      <figure>
        <NetworkGraphSvg
          label={`4-vertex graph with ${edges.length} edges`}
          nodes={[
            { id: 'v0', x: 65, y: 90, label: 'v₀', highlight: 'primary' },
            { id: 'v1', x: 165, y: 90, label: 'v₁' },
            { id: 'v2', x: 270, y: 48, label: 'v₂', highlight: 'secondary' },
            { id: 'v3', x: 270, y: 132, label: 'v₃', highlight: 'secondary' }
          ]}
          edges={edges}
          height={175}
        />
        <figcaption>
          Any connected 4-vertex graph with 3 edges is a tree; adding a 4th edge forces ∑ deg(v) = 8 and
          closes a cycle!
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Degree sum ∑ deg(v) = 2|E|', String(2 * edges.length)],
          ['Cycle present?', extraEdge === 'cycle' ? 'Yes (C₃ on v₁-v₂-v₃)' : 'No (unique paths)']
        ]}
      />
    </>
  );
}

function DagTopologicalWidget() {
  const [peeled, setPeeled] = useState(1);
  // 4-node DAG: 0->1, 0->2, 1->3, 2->3
  const order = ['A', 'B', 'C', 'D'];

  return (
    <>
      <WidgetRange label="Kahn peeling steps completed" min={0} max={4} value={peeled} onChange={setPeeled} />
      <figure>
        <NetworkGraphSvg
          label={`Kahn source peeling on diamond DAG (${peeled} vertices ordered)`}
          nodes={[
            { id: 'A', x: 60, y: 85, label: 'A', highlight: peeled >= 1 ? 'muted' : 'primary' },
            {
              id: 'B',
              x: 180,
              y: 42,
              label: 'B',
              highlight: peeled >= 2 ? 'muted' : peeled === 1 ? 'primary' : undefined
            },
            {
              id: 'C',
              x: 180,
              y: 128,
              label: 'C',
              highlight: peeled >= 3 ? 'muted' : peeled >= 1 ? 'primary' : undefined
            },
            {
              id: 'D',
              x: 300,
              y: 85,
              label: 'D',
              highlight: peeled >= 4 ? 'muted' : peeled >= 3 ? 'primary' : undefined
            }
          ]}
          edges={[
            { from: 0, to: 1, active: peeled < 1 },
            { from: 0, to: 2, active: peeled < 1 },
            { from: 1, to: 3, active: peeled < 2 },
            { from: 2, to: 3, active: peeled < 3 }
          ]}
          height={170}
        />
        <figcaption>
          Removing an in-degree-0 source at each step outputs a prerequisite-first topological sort iff no
          cycle exists.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Topological prefix L', peeled === 0 ? '(empty)' : order.slice(0, peeled).join(' → ')],
          ['Remaining nodes', String(4 - peeled)]
        ]}
      />
    </>
  );
}

function HallColoringWidget() {
  const [missingEdge, setMissingEdge] = useState<'hall' | 'blocked'>('hall');
  const blocked = missingEdge === 'blocked';
  const edges = blocked
    ? [
        { from: 0, to: 3, active: true },
        { from: 1, to: 3, active: true },
        { from: 2, to: 4 }
      ]
    : [
        { from: 0, to: 3, active: true },
        { from: 1, to: 4, active: true },
        { from: 2, to: 5, active: true }
      ];

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Bipartite neighborhood structure"
          value={missingEdge}
          onChange={(v) => setMissingEdge(v as 'hall' | 'blocked')}
          options={[
            ['hall', 'Expansion holds: ∀S⊆A, |N(S)| ≥ |S|'],
            ['blocked', 'Bottleneck S={a₁,a₂}: |N(S)| = 1 < 2']
          ]}
        />
      </div>
      <figure>
        <NetworkGraphSvg
          label="Bipartite matching and Hall bottleneck witness"
          nodes={[
            { id: 'a1', x: 85, y: 36, label: 'a₁', highlight: 'primary' },
            { id: 'a2', x: 85, y: 90, label: 'a₂', highlight: 'primary' },
            { id: 'a3', x: 85, y: 144, label: 'a₃' },
            { id: 'b1', x: 275, y: 36, label: 'b₁', highlight: 'secondary' },
            { id: 'b2', x: 275, y: 90, label: 'b₂' },
            { id: 'b3', x: 275, y: 144, label: 'b₃' }
          ]}
          edges={edges}
          height={180}
        />
        <figcaption>
          Hall’s Marriage Theorem makes |N(S)| ≥ |S| for all S ⊆ A both necessary and sufficient for a full
          matching covering A.
        </figcaption>
      </figure>
      <WidgetValues
        values={[['Matching size ν(G)', blocked ? '2 (cannot match both a₁, a₂)' : '3 (perfect matching)']]}
      />
    </>
  );
}

function GraphLaplacianFiedlerWidget() {
  const [graphType, setGraphType] = useState<'disconnected' | 'path4' | 'k4'>('path4');
  // Eigenvalues of L = D - A:
  // two K2 edges (disconnected): 0, 0, 2, 2 => lambda2 = 0, components = 2
  // Path P4: 0, 2 - sqrt(2) ≈ 0.586, 2, 2 + sqrt(2) ≈ 3.414 => lambda2 = 0.586
  // K4: 0, 4, 4, 4 => lambda2 = 4
  const cfg = {
    disconnected: {
      lambda2: 0,
      comp: 2,
      edges: [
        { from: 0, to: 1 },
        { from: 2, to: 3 }
      ]
    },
    path4: {
      lambda2: 2 - Math.SQRT2,
      comp: 1,
      edges: [
        { from: 0, to: 1 },
        { from: 1, to: 2, active: true },
        { from: 2, to: 3 }
      ]
    },
    k4: {
      lambda2: 4,
      comp: 1,
      edges: [
        { from: 0, to: 1 },
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 0, to: 2 },
        { from: 0, to: 3 },
        { from: 1, to: 3 }
      ]
    }
  }[graphType];

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="4-vertex graph topology"
          value={graphType}
          onChange={(v) => setGraphType(v as 'disconnected' | 'path4' | 'k4')}
          options={[
            ['disconnected', 'Disconnected 2 × K₂ (two components)'],
            ['path4', 'Path P₄ (connected, sparse bottleneck)'],
            ['k4', 'Complete graph K₄ (dense expander)']
          ]}
        />
      </div>
      <figure>
        <NetworkGraphSvg
          label={`Graph Laplacian connectivity for ${graphType}`}
          nodes={[
            { id: '1', x: 75, y: 50, label: 'v₁', highlight: 'primary' },
            { id: '2', x: 75, y: 135, label: 'v₂', highlight: 'primary' },
            { id: '3', x: 285, y: 50, label: 'v₃', highlight: 'secondary' },
            { id: '4', x: 285, y: 135, label: 'v₄', highlight: 'secondary' }
          ]}
          edges={cfg.edges}
          height={180}
        />
        <figcaption>
          Multiplicity of eigenvalue 0 counts connected components, while Fiedler value λ₂(L) bounds min-cut
          expansion.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Algebraic connectivity λ₂(L)', cfg.lambda2.toFixed(3)],
          ['Components dim ker(L)', String(cfg.comp)]
        ]}
      />
    </>
  );
}

export const ANALYSIS_PROB_GRAPH_WIDGETS = {
  rootsOfUnity: {
    title: 'Rotate N-th roots of unity',
    Component: RootsOfUnityWidget,
    check: {
      question: 'When does ∑_{k=0}^{N-1} e^{2π i j k / N} fail to cancel to 0?',
      options: [
        {
          label: 'When j is an integer multiple of N (N | j)',
          correct: true,
          feedback: 'Every term then equals 1, summing to N.'
        },
        { label: 'Whenever j is odd', feedback: 'Odd j only skips cancellation if N = 1 or N divides j.' }
      ]
    }
  },
  ftaMinModulus: {
    title: 'Descend |P(z)| to a complex root',
    Component: FtaMinModulusWidget,
    check: {
      question: 'Why does |P(z)| achieve a global minimum somewhere inside a closed disk |z| ≤ R?',
      options: [
        {
          label: '|P(z)| → ∞ outside R and |P| is continuous on compact {|z| ≤ R}',
          correct: true,
          feedback:
            'Compactness + continuity guarantees an interior global minimum where any nonzero value can be reduced.'
        },
        {
          label: 'Because polynomials are always bounded on C',
          feedback: 'Any nonconstant polynomial is unbounded as |z| → ∞.'
        }
      ]
    }
  },
  banachContraction: {
    title: 'Iterate a contraction mapping',
    Component: BanachContractionWidget,
    check: {
      question:
        'Can a 1-Lipschitz map d(Tx, Ty) < d(x, y) without uniform α < 1 lack a fixed point on a complete space?',
      options: [
        {
          label: 'Yes — strict α < 1 uniform gap is essential',
          correct: true,
          feedback: 'E.g. x + ln(1 + e^{-x}) on R shrinks distances without α < 1 and has no fixed point.'
        },
        {
          label: 'No — any distance-decreasing map has a fixed point',
          feedback: 'Without α < 1, distances can shrink ever closer to ratio 1 without converging.'
        }
      ]
    }
  },
  fourierHarmonics: {
    title: 'Synthesize harmonics & Parseval energy',
    Component: FourierHarmonicsWidget,
    check: {
      question: 'If f is smoother (C^k periodic), how fast do its Fourier coefficients |f̂ₙ| decay?',
      options: [
        {
          label: 'At least O(1 / |n|^k)',
          correct: true,
          feedback: 'k integrations by parts pull out (in)^k in the denominator.'
        },
        { label: 'Slower as k increases', feedback: 'More smoothness forces faster high-frequency decay.' }
      ]
    }
  },
  expectationCovariance: {
    title: 'Compare zero covariance vs independence',
    Component: ExpectationCovarianceWidget,
    check: {
      question: 'Which statement holds for ANY two random variables without independence?',
      options: [
        {
          label: 'E[X + Y] = E[X] + E[Y]',
          correct: true,
          feedback: 'Linearity of expectation requires zero independence assumption.'
        },
        { label: 'E[XY] = E[X]E[Y]', feedback: 'Multiplicativity of expectation needs Cov(X, Y) = 0.' }
      ]
    }
  },
  poissonBinomialLimit: {
    title: 'Converge Binomial(n, λ/n) → Poisson(λ)',
    Component: PoissonBinomialLimitWidget,
    check: {
      question: 'In a Poisson(λ) random variable, what equals Var(X)?',
      options: [
        {
          label: 'λ (matching the mean E[X])',
          correct: true,
          feedback: 'Binomial variance np(1−p) → λ as p = λ/n → 0.'
        },
        { label: 'λ²', feedback: 'Poisson has variance equal to λ, not λ².' }
      ]
    }
  },
  tailHierarchy: {
    title: 'Contrast Chebyshev vs Chernoff tails',
    Component: TailHierarchyWidget,
    check: {
      question: 'What moment assumption does Chebyshev require beyond Markov?',
      options: [
        {
          label: 'Finite second moment / variance σ² < ∞',
          correct: true,
          feedback: 'Chebyshev applies Markov to (X − μ)².'
        },
        {
          label: 'Existence of all exponential moments E[e^{tX}]',
          feedback: 'Exponential moments give Chernoff; variance suffices for Chebyshev.'
        }
      ]
    }
  },
  entropyKl: {
    title: 'Maximize H(p) and inspect D_KL',
    Component: EntropyKlWidget,
    check: {
      question: 'When does relative entropy D_KL(p || q) vanish?',
      options: [
        {
          label: 'If and only if p and q are identical everywhere',
          correct: true,
          feedback: 'Strict concavity of log forces equality iff q/p = 1.'
        },
        {
          label: 'Whenever p and q have the same mean',
          feedback: 'Two distinct distributions with equal means still satisfy D_KL > 0.'
        }
      ]
    }
  },
  treesHandshaking: {
    title: 'Verify tree edge count and parity',
    Component: TreesHandshakingWidget,
    check: {
      question: 'Why must every finite simple graph have an even number of odd-degree vertices?',
      options: [
        {
          label: '∑ deg(v) = 2|E| is always even',
          correct: true,
          feedback: 'Each edge adds 2 to the total degree sum.'
        },
        {
          label: 'Because every vertex has at least 2 edges',
          feedback: 'Leaves have degree 1, yet odd vertices still come in pairs.'
        }
      ]
    }
  },
  dagTopological: {
    title: 'Peel sources in Kahn’s algorithm',
    Component: DagTopologicalWidget,
    check: {
      question: 'What happens in Kahn’s algorithm if a finite digraph contains a cycle?',
      options: [
        {
          label: 'Cycle vertices never hit in-degree 0, so peeling stalls early',
          correct: true,
          feedback: 'A nonempty subgraph with min in-degree ≥ 1 halts Kahn with |L| < |V|.'
        },
        {
          label: 'Kahn sorts the cycle clockwise',
          feedback: 'No linear ordering can satisfy every arc around a directed cycle.'
        }
      ]
    }
  },
  hallColoring: {
    title: 'Probe Hall expansion bottlenecks',
    Component: HallColoringWidget,
    check: {
      question: 'In any graph with maximum degree Δ, greedy coloring never uses more than how many colors?',
      options: [
        {
          label: 'Δ + 1 colors',
          correct: true,
          feedback: 'At most Δ colored neighbors leave at least 1 free color out of Δ + 1.'
        },
        { label: '2 colors always', feedback: 'Odd cycles require 3 colors and K_n requires n.' }
      ]
    }
  },
  graphLaplacianFiedler: {
    title: 'Connect Fiedler λ₂(L) to cuts',
    Component: GraphLaplacianFiedlerWidget,
    check: {
      question: 'For a finite undirected graph G, what equals the multiplicity of eigenvalue 0 of L = D − A?',
      options: [
        {
          label: 'The number of connected components of G',
          correct: true,
          feedback: 'xᵀLx = ∑ (x_u − x_v)² = 0 iff x is constant on each component.'
        },
        {
          label: 'The number of triangles in G',
          feedback: 'Triangles relate to tr(A³), whereas ker(L) counts components.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
