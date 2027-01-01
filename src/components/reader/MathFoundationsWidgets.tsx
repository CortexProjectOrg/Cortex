import { useState } from 'react';
import { WidgetRange, WidgetSelect, WidgetValues, type WidgetSpec } from './WidgetParts';
import { MatrixGridSvg, NetworkGraphSvg } from './WidgetSvgPrimitives';

function PropositionalTruthWidget() {
  const [pVal, setPVal] = useState<'T' | 'F'>('T');
  const [qVal, setQVal] = useState<'T' | 'F'>('F');
  const p = pVal === 'T';
  const q = qVal === 'T';
  const implies = !p || q;
  const converse = !q || p;
  const contra = q || !p;

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Proposition P"
          value={pVal}
          onChange={(v) => setPVal(v as 'T' | 'F')}
          options={[
            ['T', 'True (⊤)'],
            ['F', 'False (⊥)']
          ]}
        />
        <WidgetSelect
          label="Proposition Q"
          value={qVal}
          onChange={(v) => setQVal(v as 'T' | 'F')}
          options={[
            ['T', 'True (⊤)'],
            ['F', 'False (⊥)']
          ]}
        />
      </div>
      <figure>
        <MatrixGridSvg
          label={`Truth evaluation for P=${pVal} and Q=${qVal}`}
          colHeaders={['P ⇒ Q', '¬Q ⇒ ¬P', 'Q ⇒ P (conv.)']}
          rowHeaders={[`(P=${pVal}, Q=${qVal})`]}
          rows={[
            [
              { text: implies ? '⊤' : '⊥', tone: implies ? 'primary' : 'secondary' },
              { text: contra ? '⊤' : '⊥', tone: contra ? 'primary' : 'secondary' },
              { text: converse ? '⊤' : '⊥', tone: converse === implies ? 'none' : 'muted' }
            ]
          ]}
        />
        <figcaption>
          P ⇒ Q and its contrapositive ¬Q ⇒ ¬P match on all 4 truth rows, while converse Q ⇒ P diverges when P
          and Q differ.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['P ⇒ Q', implies ? 'True (⊤)' : 'False (⊥)'],
          ['Contrapositive ¬Q ⇒ ¬P', contra ? 'True (⊤)' : 'False (⊥)']
        ]}
      />
    </>
  );
}

function OrderedFieldTriangleWidget() {
  const [x, setX] = useState(2.5);
  const [y, setY] = useState(-1.5);
  const absSum = Math.abs(x + y);
  const sumAbs = Math.abs(x) + Math.abs(y);
  const revDiff = Math.abs(Math.abs(x) - Math.abs(y));
  const mapX = (v: number) => 180 + v * 28;

  return (
    <>
      <WidgetRange
        label="Real number x"
        min={-3}
        max={3}
        step={0.5}
        value={x}
        onChange={setX}
        formatValue={(v) => v.toFixed(1)}
      />
      <WidgetRange
        label="Real number y"
        min={-3}
        max={3}
        step={0.5}
        value={y}
        onChange={setY}
        formatValue={(v) => v.toFixed(1)}
      />
      <figure>
        <svg viewBox="0 0 360 120" role="img" aria-label="Number line showing triangle inequality distances">
          <line x1="20" y1="68" x2="340" y2="68" className="visual-axis" />
          <line x1="180" y1="56" x2="180" y2="80" className="visual-axis" />
          <text x="180" y="98" textAnchor="middle" className="visual-sub">
            0
          </text>
          <circle cx={mapX(x)} cy="68" r="5" className="visual-dot" />
          <text x={mapX(x)} y="50" textAnchor="middle" className="visual-sub">
            x={x}
          </text>
          <circle cx={mapX(x + y)} cy="68" r="5" className="visual-secondary" />
          <text x={mapX(x + y)} y="98" textAnchor="middle" className="visual-sub">
            x+y={x + y}
          </text>
        </svg>
        <figcaption>
          Triangle inequality ||x| − |y|| ≤ |x + y| ≤ |x| + |y| tightens to equality iff x and y share sign.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['||x| − |y|| (lower)', revDiff.toFixed(1)],
          ['|x + y| (actual)', absSum.toFixed(1)],
          ['|x| + |y| (upper)', sumAbs.toFixed(1)]
        ]}
      />
    </>
  );
}

function ElementaryLogExpWidget() {
  const [thetaDeg, setThetaDeg] = useState(45);
  const rad = (thetaDeg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const px = 180 + c * 74;
  const py = 100 - s * 74;

  return (
    <>
      <WidgetRange
        label="Angle θ (degrees)"
        min={0}
        max={360}
        step={15}
        value={thetaDeg}
        onChange={setThetaDeg}
      />
      <figure>
        <svg viewBox="0 0 360 200" role="img" aria-label={`Unit circle at ${thetaDeg} degrees`}>
          <line x1="60" y1="100" x2="300" y2="100" className="visual-axis" />
          <line x1="180" y1="14" x2="180" y2="186" className="visual-axis" />
          <circle cx="180" cy="100" r="74" className="visual-outline" fill="none" />
          <line x1="180" y1="100" x2={px} y2="100" className="visual-edge-active" />
          <line x1={px} y1="100" x2={px} y2={py} className="visual-vector" />
          <line x1="180" y1="100" x2={px} y2={py} className="visual-axis" />
          <circle cx={px} cy={py} r="5" className="visual-dot" />
        </svg>
        <figcaption>
          Pythagorean identity cos²θ + sin²θ = 1 keeps (cos θ, sin θ) on the unit circle for all angles θ.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['cos θ', c.toFixed(3)],
          ['sin θ', s.toFixed(3)],
          ['cos²θ + sin²θ', (c * c + s * s).toFixed(4)]
        ]}
      />
    </>
  );
}

function RelationsEquivalenceWidget() {
  const [mod, setMod] = useState('3');
  const m = Number(mod);
  const nums = [0, 1, 2, 3, 4, 5];
  const nodes = nums.map((k, i) => ({
    id: String(k),
    x: 42 + i * 55,
    y: 72 + ((k % m) - (m - 1) / 2) * 28,
    label: String(k),
    highlight: (k % m === 0 ? 'primary' : k % m === 1 ? 'secondary' : undefined) as
      'primary' | 'secondary' | undefined
  }));
  const edges = nums.flatMap((a) =>
    nums.filter((b) => b > a && b % m === a % m).map((b) => ({ from: a, to: b, active: true }))
  );

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Equivalence modulo n"
          value={mod}
          onChange={setMod}
          options={[
            ['2', 'a ≡ b (mod 2)'],
            ['3', 'a ≡ b (mod 3)'],
            ['4', 'a ≡ b (mod 4)']
          ]}
        />
      </div>
      <figure>
        <NetworkGraphSvg
          label={`Equivalence partition of {0..5} modulo ${m}`}
          nodes={nodes}
          edges={edges}
          height={150}
        />
        <figcaption>
          Congruence classes partition {'{0,…,5}'} into disjoint cliques — reflexivity, symmetry, and
          transitivity forbid overlaps.
        </figcaption>
      </figure>
      <WidgetValues values={[['Equivalence classes count', String(Math.min(m, nums.length))]]} />
    </>
  );
}

function EuclideanBezoutWidget() {
  const [a, setA] = useState(42);
  const [b, setB] = useState(18);
  const trace = (x: number, y: number) => {
    let r0 = x;
    let r1 = y;
    let s0 = 1;
    let s1 = 0;
    let t0 = 0;
    let t1 = 1;
    let steps = 0;
    while (r1 !== 0) {
      const q = Math.floor(r0 / r1);
      [r0, r1] = [r1, r0 - q * r1];
      [s0, s1] = [s1, s0 - q * s1];
      [t0, t1] = [t1, t0 - q * t1];
      steps += 1;
    }
    return { gcd: r0, s: s0, t: t0, steps };
  };
  const { gcd, s, t, steps } = trace(a, b);

  return (
    <>
      <WidgetRange label="Integer a" min={12} max={60} step={2} value={a} onChange={setA} />
      <WidgetRange label="Integer b" min={6} max={48} step={2} value={b} onChange={setB} />
      <figure>
        <MatrixGridSvg
          label={`Extended Euclidean Bézout relation for ${a} and ${b}`}
          colHeaders={['gcd(a,b)', 'Bézout s', 'Bézout t', 'sa + tb']}
          rows={[
            [
              { text: String(gcd), tone: 'primary' },
              { text: String(s) },
              { text: String(t) },
              { text: String(s * a + t * b), tone: 'secondary' }
            ]
          ]}
        />
        <figcaption>
          Euclidean remainders preserve the ideal gcd(a,b)Z and construct exact integer coefficients s, t with
          sa + tb = gcd(a,b).
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['gcd(a, b)', String(gcd)],
          ['Division steps', String(steps)],
          ['Bézout linear combination', `${s}·${a} + (${t})·${b} = ${gcd}`]
        ]}
      />
    </>
  );
}

function ChineseRemainderWidget() {
  const [r3, setR3] = useState('2');
  const [r5, setR5] = useState('3');
  const a = Number(r3);
  const b = Number(r5);
  // x ≡ a (mod 3), x ≡ b (mod 5) mod 15: 3*2≡1(mod 5) => 6; 5*2≡1(mod 3) => 10
  const x = (a * 10 + b * 6) % 15;

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="x mod 3"
          value={r3}
          onChange={setR3}
          options={[
            ['0', '0 mod 3'],
            ['1', '1 mod 3'],
            ['2', '2 mod 3']
          ]}
        />
        <WidgetSelect
          label="x mod 5"
          value={r5}
          onChange={setR5}
          options={[
            ['0', '0 mod 5'],
            ['1', '1 mod 5'],
            ['2', '2 mod 5'],
            ['3', '3 mod 5'],
            ['4', '4 mod 5']
          ]}
        />
      </div>
      <figure>
        <MatrixGridSvg
          label={`CRT solution x=${x} modulo 15`}
          colHeaders={['0', '1', '2', '3', '4']}
          rowHeaders={['0 mod 3', '1 mod 3', '2 mod 3']}
          rows={[0, 1, 2].map((rm3) =>
            [0, 1, 2, 3, 4].map((rm5) => {
              const val = (rm3 * 10 + rm5 * 6) % 15;
              const match = val === x;
              return { text: String(val), tone: match ? 'primary' : 'none' };
            })
          )}
        />
        <figcaption>
          Every residue pair (a mod 3, b mod 5) picks out a unique integer in {'{0,…,14}'} under the ring
          isomorphism Z/15Z ≅ Z/3Z × Z/5Z.
        </figcaption>
      </figure>
      <WidgetValues values={[['Unique x ∈ Z/15Z', String(x)]]} />
    </>
  );
}

function MultiplicativeOrderWidget() {
  const [baseStr, setBaseStr] = useState('2');
  const a = Number(baseStr);
  const powers: number[] = [];
  let cur = 1;
  for (let k = 1; k <= 6; k += 1) {
    cur = (cur * a) % 7;
    powers.push(cur);
  }
  const order = powers.findIndex((v) => v === 1) + 1;

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Unit a ∈ (Z/7Z)×"
          value={baseStr}
          onChange={setBaseStr}
          options={[
            ['1', 'a = 1'],
            ['2', 'a = 2'],
            ['3', 'a = 3 (primitive root)'],
            ['6', 'a = 6 (≡ −1)']
          ]}
        />
      </div>
      <figure>
        <MatrixGridSvg
          label={`Powers of ${a} modulo 7`}
          colHeaders={['k=1', 'k=2', 'k=3', 'k=4', 'k=5', 'k=6']}
          rows={[
            powers.map((v, idx) => ({
              text: String(v),
              tone: idx + 1 === order ? 'primary' : v === 1 ? 'secondary' : 'none'
            }))
          ]}
        />
        <figcaption>
          Lagrange divides φ(7) = 6 by every unit order ord₇(a): only primitive roots reach order 6 and
          generate all of (Z/7Z)×.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Multiplicative order ord₇(a)', String(order)],
          ['Divisor of φ(7)=6', `6 / ${order} = ${6 / order}`]
        ]}
      />
    </>
  );
}

function ContinuedFractionWidget() {
  const [k, setK] = useState(3);
  const convs: [number, number][] = [];
  let pPrev = 1;
  let pCurr = 1;
  let qPrev = 0;
  let qCurr = 1;
  for (let i = 0; i <= k; i += 1) {
    convs.push([pCurr, qCurr]);
    const aNext = 2;
    [pPrev, pCurr] = [pCurr, aNext * pCurr + pPrev];
    [qPrev, qCurr] = [qCurr, aNext * qCurr + qPrev];
  }
  const [pk, qk] = convs[convs.length - 1];
  const err = Math.abs(pk / qk - Math.SQRT2);

  return (
    <>
      <WidgetRange
        label="Convergent step k for √2 = [1; 2, 2, ...]"
        min={0}
        max={5}
        value={k}
        onChange={setK}
      />
      <figure>
        <MatrixGridSvg
          label={`Continued fraction convergents of √2 through step ${k}`}
          colHeaders={convs.map((_, i) => `k=${i}`)}
          rows={[
            convs.map(([p, q], i) => ({
              text: `${p}/${q}`,
              tone: i === convs.length - 1 ? 'primary' : 'none'
            }))
          ]}
        />
        <figcaption>
          Odd and even convergents bracket √2 tightly from both sides with |pₖ/qₖ − √2| &lt; 1/qₖ², and
          satisfy Pell’s norm |pₖ² − 2qₖ²| = 1.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          [`Convergent p_${k}/q_${k}`, `${pk}/${qk} ≈ ${(pk / qk).toFixed(6)}`],
          ['Error |p/q − √2|', err.toExponential(2)]
        ]}
      />
    </>
  );
}

function PigeonholeWidget() {
  const [pigeons, setPigeons] = useState(7);
  const boxes = 4;
  const minMax = Math.ceil(pigeons / boxes);

  return (
    <>
      <WidgetRange
        label="Objects n placed into 4 bins"
        min={1}
        max={12}
        value={pigeons}
        onChange={setPigeons}
      />
      <figure>
        <MatrixGridSvg
          label={`${pigeons} items distributed across 4 bins`}
          colHeaders={['Bin 1', 'Bin 2', 'Bin 3', 'Bin 4']}
          rows={[
            [0, 1, 2, 3].map((b) => {
              const count = Math.floor(pigeons / boxes) + (b < pigeons % boxes ? 1 : 0);
              return { text: `${count} items`, tone: count >= minMax ? 'primary' : 'none' };
            })
          ]}
        />
        <figcaption>
          Generalized Pigeonhole Principle guarantees at least one bin holds ⌈n/m⌉ = ⌈{pigeons}/4⌉ = {minMax}{' '}
          items.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Forced maximum bin ≥ ⌈n/4⌉', String(minMax)],
          ['Double-counting total', String(pigeons)]
        ]}
      />
    </>
  );
}

function BinomialPascalWidget() {
  const [rowN, setRowN] = useState(5);
  const choose = (n: number, k: number): number =>
    k === 0 || k === n ? 1 : choose(n - 1, k - 1) + choose(n - 1, k);
  const coeffs = Array.from({ length: rowN + 1 }, (_, k) => choose(rowN, k));
  const altSum = coeffs.reduce((s, c, k) => s + (k % 2 === 0 ? c : -c), 0);

  return (
    <>
      <WidgetRange label="Binomial power n" min={1} max={6} value={rowN} onChange={setRowN} />
      <figure>
        <MatrixGridSvg
          label={`Row ${rowN} of Pascal's triangle`}
          colHeaders={coeffs.map((_, k) => `C(${rowN},${k})`)}
          rows={[coeffs.map((c) => ({ text: String(c), tone: 'primary' }))]}
        />
        <figcaption>
          Pascal symmetry C(n,k) = C(n,n−k) sums to 2ⁿ while its alternating signed sum cancels completely to
          0.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Row sum ∑ C(n, k) = 2ⁿ', String(coeffs.reduce((a, b) => a + b, 0))],
          ['Alternating sum (1−1)ⁿ', String(altSum)]
        ]}
      />
    </>
  );
}

function InclusionExclusionWidget() {
  const [n, setN] = useState(5);
  const fact = (m: number): number => (m <= 1 ? 1 : m * fact(m - 1));
  let derangements = 0;
  for (let k = 0; k <= n; k += 1) {
    derangements += (k % 2 === 0 ? 1 : -1) * Math.round(fact(n) / fact(k));
  }
  const ratio = derangements / fact(n);

  return (
    <>
      <WidgetRange label="Permutation size n" min={2} max={7} value={n} onChange={setN} />
      <figure>
        <svg viewBox="0 0 360 170" role="img" aria-label="Euler Venn overlap and Inclusion Exclusion">
          <circle cx="136" cy="85" r="52" className="visual-outline" fill="none" />
          <circle cx="224" cy="85" r="52" className="visual-target" fill="none" />
          <text x="110" y="88" textAnchor="middle" className="visual-label">
            Fix(1)
          </text>
          <text x="250" y="88" textAnchor="middle" className="visual-label">
            Fix(2)
          </text>
          <text x="180" y="88" textAnchor="middle" className="visual-sub">
            1∩2
          </text>
        </svg>
        <figcaption>
          Inclusion–Exclusion removes and restores k-fold overlaps to count exact derangements Dₙ / n! → 1/e ≈
          0.3679.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Derangements Dₙ', String(derangements)],
          ['Fraction Dₙ / n!', ratio.toFixed(4)]
        ]}
      />
    </>
  );
}

function RecurrenceGrowthWidget() {
  const [n, setN] = useState(6);
  let f0 = 0;
  let f1 = 1;
  const vals: number[] = [];
  for (let i = 1; i <= n; i += 1) {
    vals.push(f1);
    [f0, f1] = [f1, f0 + f1];
  }
  const phiRatio = n >= 2 ? vals[n - 1] / vals[n - 2] : 1;

  return (
    <>
      <WidgetRange label="Fibonacci index n" min={2} max={8} value={n} onChange={setN} />
      <figure>
        <MatrixGridSvg
          label={`Fibonacci recurrence through F_${n}`}
          colHeaders={vals.map((_, i) => `F_${i + 1}`)}
          rows={[vals.map((v, i) => ({ text: String(v), tone: i === vals.length - 1 ? 'primary' : 'none' }))]}
        />
        <figcaption>
          Characteristic roots r² − r − 1 = 0 lock Fₙ ~ φⁿ / √5 onto exponential growth base φ ≈ 1.6180.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          [`F_${n}`, String(vals[vals.length - 1])],
          ['Successive ratio Fₙ / Fₙ₋₁', phiRatio.toFixed(4)]
        ]}
      />
    </>
  );
}

function QuotientRingWidget() {
  const [mStr, setMStr] = useState('5');
  const m = Number(mStr);
  const zeroDivisorCount = Array.from({ length: m }, (_, x) => x)
    .slice(1)
    .filter((x) =>
      Array.from({ length: m }, (_, y) => y)
        .slice(1)
        .some((y) => (x * y) % m === 0)
    ).length;
  const isField = zeroDivisorCount === 0;

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Quotient ring Z / mZ"
          value={mStr}
          onChange={setMStr}
          options={[
            ['4', 'Z / 4Z (m = 4, reducible ideal)'],
            ['5', 'Z / 5Z (m = 5, prime ideal)'],
            ['6', 'Z / 6Z (m = 6, composite ideal)']
          ]}
        />
      </div>
      <figure>
        <MatrixGridSvg
          label={`Multiplication table of Z/${m}Z highlighting zero divisors`}
          colHeaders={Array.from({ length: m }, (_, c) => String(c))}
          rowHeaders={Array.from({ length: m }, (_, r) => String(r))}
          rows={Array.from({ length: m }, (_, r) =>
            Array.from({ length: m }, (_, c) => {
              const prod = (r * c) % m;
              const isZd = r > 0 && c > 0 && prod === 0;
              return { text: String(prod), tone: isZd ? 'secondary' : prod === 1 ? 'primary' : 'none' };
            })
          )}
        />
        <figcaption>
          Nonzero products equal to 0 appear iff (m) fails to be a prime/maximal ideal in Z.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Quotient classification', isField ? 'Field (maximal ideal)' : 'Has zero divisors'],
          ['Zero divisors in (Z/mZ)\\{0}', String(zeroDivisorCount)]
        ]}
      />
    </>
  );
}

function PolynomialDivisionWidget() {
  const [rootStr, setRootStr] = useState('2');
  const a = Number(rootStr);
  // Divide f(x) = x^2 - 3x + 2 by (x - a): quotient x + (a - 3), remainder f(a) = a^2 - 3a + 2
  const rem = a * a - 3 * a + 2;
  const qConst = a - 3;

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Test divisor (x − a) on f(x) = x² − 3x + 2"
          value={rootStr}
          onChange={setRootStr}
          options={[
            ['0', 'a = 0'],
            ['1', 'a = 1 (root)'],
            ['2', 'a = 2 (root)'],
            ['3', 'a = 3']
          ]}
        />
      </div>
      <figure>
        <MatrixGridSvg
          label={`Polynomial division x^2 - 3x + 2 by x - ${a}`}
          colHeaders={['Quotient q(x)', 'Remainder r = f(a)', '(x − a) | f(x)?']}
          rows={[
            [
              { text: qConst >= 0 ? `x + ${qConst}` : `x − ${Math.abs(qConst)}` },
              { text: String(rem), tone: rem === 0 ? 'primary' : 'secondary' },
              { text: rem === 0 ? 'Yes' : 'No', tone: rem === 0 ? 'primary' : 'none' }
            ]
          ]}
        />
        <figcaption>
          Remainder Theorem guarantees f(x) = (x − a)q(x) + f(a), so (x − a) divides f(x) iff a is a root.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Remainder f(a)', String(rem)],
          ['Root factorization', rem === 0 ? 'Divisible (remainder 0)' : 'Nonzero remainder']
        ]}
      />
    </>
  );
}

function GaloisExtensionWidget() {
  const [polyStr, setPolyStr] = useState('irred');
  const irred = polyStr === 'irred';

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Modulus polynomial over F₂"
          value={polyStr}
          onChange={setPolyStr}
          options={[
            ['irred', 'p(x) = x² + x + 1 (irreducible)'],
            ['red', 'q(x) = x² + 1 = (x+1)² (reducible)']
          ]}
        />
      </div>
      <figure>
        <MatrixGridSvg
          label={`F2[x] multiplication modulo ${irred ? 'x^2+x+1' : 'x^2+1'}`}
          colHeaders={['1', 'x', 'x + 1']}
          rowHeaders={['1', 'x', 'x + 1']}
          rows={
            irred
              ? [
                  [{ text: '1', tone: 'primary' }, { text: 'x' }, { text: 'x+1' }],
                  [{ text: 'x' }, { text: 'x+1' }, { text: '1', tone: 'primary' }],
                  [{ text: 'x+1' }, { text: '1', tone: 'primary' }, { text: 'x' }]
                ]
              : [
                  [{ text: '1', tone: 'primary' }, { text: 'x' }, { text: 'x+1' }],
                  [{ text: 'x' }, { text: '1', tone: 'primary' }, { text: 'x+1' }],
                  [{ text: 'x+1' }, { text: 'x+1' }, { text: '0', tone: 'secondary' }]
                ]
          }
        />
        <figcaption>
          Quotienting F₂[x] by irreducible x² + x + 1 builds GF(4); reducible (x+1)² creates nonzero product
          (x+1)² = 0.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Quotient F₂[x]/(p(x))', irred ? 'Field GF(4) of 4 elements' : 'Has nilpotent zero divisor (x+1)']
        ]}
      />
    </>
  );
}

function SymmetricGroupParityWidget() {
  const [permKey, setPermKey] = useState('cycle3');
  const perms = {
    id: { cycles: '(1)(2)(3)', trans: 0, sgn: '+1', parity: 'Even ∈ A₃' },
    swap: { cycles: '(1 2)(3)', trans: 1, sgn: '−1', parity: 'Odd ∉ A₃' },
    cycle3: { cycles: '(1 2 3) = (1 3)(1 2)', trans: 2, sgn: '+1', parity: 'Even ∈ A₃' }
  };
  const info = perms[permKey as keyof typeof perms];

  return (
    <>
      <div className="widget-selects">
        <WidgetSelect
          label="Permutation σ ∈ S₃"
          value={permKey}
          onChange={setPermKey}
          options={[
            ['id', 'Identity e'],
            ['swap', 'Transposition (1 2)'],
            ['cycle3', '3-cycle (1 2 3)']
          ]}
        />
      </div>
      <figure>
        <MatrixGridSvg
          label={`Cycle parity data for ${info.cycles}`}
          colHeaders={['Cycle form', 'Transpositions', 'sgn(σ)', 'Alternating A₃']}
          rows={[
            [
              { text: info.cycles },
              { text: String(info.trans) },
              { text: info.sgn, tone: info.sgn === '+1' ? 'primary' : 'secondary' },
              { text: info.parity }
            ]
          ]}
        />
        <figcaption>
          A k-cycle decomposes into k − 1 transpositions, so 3-cycles stay even (+1) inside alternating
          subgroup A₃.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Sign sgn(σ)', info.sgn],
          ['Parity class', info.parity]
        ]}
      />
    </>
  );
}

export const MATH_FOUNDATIONS_WIDGETS = {
  propositionalTruth: {
    title: 'Test implication & contrapositive',
    Component: PropositionalTruthWidget,
    check: {
      question: 'When is P ⇒ Q false?',
      options: [
        { label: 'When P is true and Q is false', correct: true, feedback: 'Only T ⇒ F evaluates to false.' },
        { label: 'Whenever P is false', feedback: 'False antecedent makes P ⇒ Q vacuously true.' }
      ]
    }
  },
  orderedFieldTriangle: {
    title: 'Check the triangle inequality',
    Component: OrderedFieldTriangleWidget,
    check: {
      question: 'When does |x + y| equal |x| + |y|?',
      options: [
        {
          label: 'When x and y have the same sign (or zero)',
          correct: true,
          feedback: 'No cancellation occurs between aligned terms.'
        },
        { label: 'When x = −y', feedback: 'Opposite equals cancel completely to zero.' }
      ]
    }
  },
  elementaryLogExp: {
    title: 'Trace unit circle trigonometry',
    Component: ElementaryLogExpWidget,
    check: {
      question: 'What identity holds for every θ ∈ R?',
      options: [
        { label: 'cos²θ + sin²θ = 1', correct: true, feedback: 'Every angle stays on the radius-1 circle.' },
        { label: 'cos θ + sin θ = 1', feedback: 'Only true at special angles such as 0 and π/2.' }
      ]
    }
  },
  relationsEquivalence: {
    title: 'Partition sets into equivalence classes',
    Component: RelationsEquivalenceWidget,
    check: {
      question: 'Can two distinct equivalence classes share an element?',
      options: [
        {
          label: 'No — classes are either identical or disjoint',
          correct: true,
          feedback: 'Transitivity and symmetry merge overlapping classes.'
        },
        {
          label: 'Yes — if the relation is only reflexive',
          feedback: 'A partition requires symmetry and transitivity too.'
        }
      ]
    }
  },
  euclideanBezout: {
    title: 'Run Extended Euclidean Bézout solver',
    Component: EuclideanBezoutWidget,
    check: {
      question: 'Why does gcd(a, b) divide every integer ax + by?',
      options: [
        {
          label: 'It divides both a and b separately',
          correct: true,
          feedback: 'Dividing each term forces divisibility of any Z-linear combination.'
        },
        { label: 'Because a + b is prime', feedback: 'Linear combinations need no primality assumption.' }
      ]
    }
  },
  chineseRemainder: {
    title: 'Locate the unique CRT residue',
    Component: ChineseRemainderWidget,
    check: {
      question: 'Why does Z/15Z ≅ Z/3Z × Z/5Z require gcd(3, 5) = 1?',
      options: [
        {
          label: 'Coprimality prevents two congruences from imposing conflicting divisors',
          correct: true,
          feedback: 'Bézout guarantees an inverse for 3 mod 5 and 5 mod 3.'
        },
        { label: 'Because 15 is prime', feedback: '15 is composite; coprime factors are what matter.' }
      ]
    }
  },
  multiplicativeOrder: {
    title: 'Find unit orders modulo 7',
    Component: MultiplicativeOrderWidget,
    check: {
      question: 'Why does a = 3 generate all of (Z/7Z)× while a = 2 stops at order 3?',
      options: [
        {
          label: 'ord₇(3) = 6 = φ(7), whereas 2³ ≡ 1 (mod 7)',
          correct: true,
          feedback: 'Only an element of full order φ(p) = p−1 generates the cyclic unit group.'
        },
        {
          label: 'Because 3 is odd',
          feedback: 'Oddness is not what creates primitive roots; order modulo 7 is.'
        }
      ]
    }
  },
  continuedFraction: {
    title: 'Bracket √2 by convergents',
    Component: ContinuedFractionWidget,
    check: {
      question: 'What relation do denominators qₖ satisfy relative to error |pₖ/qₖ − α|?',
      options: [
        {
          label: 'Smaller than 1/(qₖ qₖ₊₁) < 1/qₖ²',
          correct: true,
          feedback: 'Convergents deliver quadratically small Diophantine approximation errors.'
        },
        { label: 'Exactly 1', feedback: 'Consecutive errors shrink rapidly to zero.' }
      ]
    }
  },
  pigeonhole: {
    title: 'Force collisions by Pigeonhole',
    Component: PigeonholeWidget,
    check: {
      question: 'With 9 objects in 4 bins, what maximum bin count is guaranteed?',
      options: [
        {
          label: 'At least 3 items (⌈9/4⌉)',
          correct: true,
          feedback: 'At most 2 items per bin only holds 8 objects total.'
        },
        { label: 'At most 2 items', feedback: '4 × 2 = 8 falls strictly short of 9 objects.' }
      ]
    }
  },
  binomialPascal: {
    title: 'Inspect Pascal row sums',
    Component: BinomialPascalWidget,
    check: {
      question: 'Why is ∑_{k=0}^n (−1)^k C(n, k) = 0 for all n ≥ 1?',
      options: [
        {
          label: 'Expand (1 − 1)^n by the Binomial Theorem',
          correct: true,
          feedback: 'Evaluating x = 1, y = −1 yields 0^n = 0.'
        },
        { label: 'Only when n is even', feedback: 'It holds for every positive integer n ≥ 1.' }
      ]
    }
  },
  inclusionExclusion: {
    title: 'Subtract and restore overlaps',
    Component: InclusionExclusionWidget,
    check: {
      question: 'In |A ∪ B ∪ C|, how many times do triple intersections A ∩ B ∩ C get added with (+)?',
      options: [
        {
          label: '+3 single, −3 pairwise, +1 triple = net 1',
          correct: true,
          feedback: 'Alternating binomial signs leave net weight 1 on every element in the union.'
        },
        {
          label: 'Zero times',
          feedback: 'Every member of the triple intersection must be counted once overall.'
        }
      ]
    }
  },
  recurrenceGrowth: {
    title: 'Follow characteristic root growth',
    Component: RecurrenceGrowthWidget,
    check: {
      question: 'What determines the exponential growth base of a linear recurrence?',
      options: [
        {
          label: 'The largest-magnitude characteristic polynomial root',
          correct: true,
          feedback: 'Other root powers become exponentially negligible as n grows.'
        },
        {
          label: 'The initial condition a₀ alone',
          feedback: 'Initial conditions set constants, not the exponential base.'
        }
      ]
    }
  },
  quotientRing: {
    title: 'Detect zero divisors in Z/mZ',
    Component: QuotientRingWidget,
    check: {
      question: 'When is a commutative quotient ring R/I a field?',
      options: [
        {
          label: 'When I is a maximal ideal',
          correct: true,
          feedback: 'Every nonzero coset then generates all of R modulo I and has an inverse.'
        },
        {
          label: 'Whenever R has finitely many elements',
          feedback: 'Z/6Z is finite yet has zero divisors 2·3 ≡ 0.'
        }
      ]
    }
  },
  polynomialDivision: {
    title: 'Divide f(x) by x − a',
    Component: PolynomialDivisionWidget,
    check: {
      question: 'What is the remainder when dividing any f ∈ F[x] by (x − a)?',
      options: [
        {
          label: 'f(a)',
          correct: true,
          feedback: 'Evaluating f(x) = (x − a)q(x) + r at x = a gives r = f(a).'
        },
        { label: 'a·f(0)', feedback: 'Only the value at a enters the remainder.' }
      ]
    }
  },
  galoisExtension: {
    title: 'Construct GF(4) via irreducible polynomials',
    Component: GaloisExtensionWidget,
    check: {
      question: 'Why does GF(4) not equal Z/4Z?',
      options: [
        {
          label: 'In Z/4Z, 2·2 = 0 (zero divisor), whereas F₂[x]/(x²+x+1) is a field',
          correct: true,
          feedback:
            'Finite fields of composite size pᵏ come from irreducible polynomial quotients, not Z/pᵏZ.'
        },
        { label: 'Because 4 is too small', feedback: 'GF(4) exists uniquely as a field of size 4.' }
      ]
    }
  },
  symmetricGroupParity: {
    title: 'Check permutation sign parity',
    Component: SymmetricGroupParityWidget,
    check: {
      question: 'Is a 3-cycle (1 2 3) even or odd?',
      options: [
        {
          label: 'Even (3 − 1 = 2 transpositions)',
          correct: true,
          feedback: '(1 2 3) = (1 3)(1 2) has sign +1.'
        },
        {
          label: 'Odd because its length is 3',
          feedback: 'Sign is (−1)^{k−1}, opposite the parity of cycle length k.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
