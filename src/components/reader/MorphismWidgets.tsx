import { useId, useState } from 'react';
import { WidgetRange, WidgetSelect, WidgetValues, type WidgetSpec } from './WidgetParts';
import { BarSpectrumSvg, MatrixGridSvg, NetworkGraphSvg } from './WidgetSvgPrimitives';

function HomomorphismKernelWidget() {
  const arrowId = useId();
  const [multiplier, setMultiplier] = useState(2);
  const [modTarget, setModTarget] = useState(6);
  const inputs = [0, 1, 2, 3, 4, 5];
  const outputs = inputs.map((x) => (multiplier * x) % modTarget);
  const kernel = inputs.filter((_, idx) => outputs[idx] === 0);
  const image = Array.from(new Set(outputs)).sort((a, b) => a - b);
  const injective = kernel.length === 1;
  const surjective = image.length === modTarget;
  const bijective = injective && surjective;
  const fiberSize = kernel.length;

  return (
    <>
      <p className="widget-prompt">
        Explore the modular map φ(x) = {multiplier}x mod {modTarget} from Z/6Z. Watch how kernel size governs
        every fiber multiplicity.
      </p>
      <WidgetSelect
        label="Codomain Z/mZ"
        value={modTarget}
        options={[
          [6, 'Z/6Z'],
          [3, 'Z/3Z'],
          [2, 'Z/2Z']
        ]}
        onChange={(next) => {
          setModTarget(next);
          if (next === 3) setMultiplier(1);
          if (next === 2) setMultiplier(1);
        }}
      />
      <WidgetRange label="Multiplier k" min={0} max={5} value={multiplier} onChange={setMultiplier} />
      <figure>
        <svg
          viewBox="0 0 360 245"
          role="img"
          aria-label={`Homomorphism mapping 6 elements into Z/${modTarget}Z with kernel size ${kernel.length}`}
        >
          <defs>
            <marker id={arrowId} markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6" className="visual-dot" />
            </marker>
          </defs>
          <text x="68" y="20" textAnchor="middle" className="visual-sub">
            Domain Z/6Z
          </text>
          <text x="288" y="20" textAnchor="middle" className="visual-sub">
            Codomain Z/{modTarget}Z
          </text>
          {inputs.map((x) => {
            const yFrom = 44 + x * 36;
            const target = outputs[x];
            const yTo =
              modTarget === 2 ? 78 + target * 96 : modTarget === 3 ? 56 + target * 68 : 44 + target * 36;
            const isKer = target === 0;
            return (
              <line
                key={x}
                x1="88"
                y1={yFrom}
                x2="262"
                y2={yTo}
                className={isKer ? 'widget-arrow-secondary' : 'visual-edge-active'}
                markerEnd={`url(#${arrowId})`}
              />
            );
          })}
          {inputs.map((x) => (
            <g key={x}>
              <circle
                cx="68"
                cy={44 + x * 36}
                r="14"
                className={outputs[x] === 0 ? 'visual-card-accent' : 'visual-tensor'}
              />
              <text x="68" y={49 + x * 36} textAnchor="middle" className="visual-label">
                {x}
              </text>
            </g>
          ))}
          {Array.from({ length: modTarget }, (_, y) => {
            const yTo = modTarget === 2 ? 78 + y * 96 : modTarget === 3 ? 56 + y * 68 : 44 + y * 36;
            const hit = image.includes(y);
            return (
              <g key={y}>
                <circle cx="288" cy={yTo} r="14" className={hit ? 'visual-tensor' : 'visual-outline'} />
                <text x="288" y={yTo + 5} textAnchor="middle" className="visual-label">
                  {y}
                </text>
              </g>
            );
          })}
        </svg>
        <figcaption>
          Amber lines highlight ker(φ) collapsing to 0. Every element in im(φ) receives exactly |ker(φ)| ={' '}
          {fiberSize} arrows.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Kernel ker(φ)', `{${kernel.join(', ')}} (size ${kernel.length})`],
          ['Image im(φ)', `{${image.join(', ')}} (size ${image.length})`],
          [
            'Morphism class',
            bijective
              ? 'Isomorphism (Mono + Epi)'
              : injective
                ? 'Monomorphism only'
                : surjective
                  ? 'Epimorphism only'
                  : 'General homomorphism'
          ]
        ]}
      />
    </>
  );
}

function QuotientIsomorphismWidget() {
  const [groupChoice, setGroupChoice] = useState<'z4_vs_v4' | 'z6_mod_2'>('z6_mod_2');

  return (
    <>
      <WidgetSelect
        label="Quotient and invariant comparison"
        options={[
          ['z6_mod_2', 'Quotient Z/6Z mod {0,3} ≅ im(2x) = {0,2,4}'],
          ['z4_vs_v4', 'Compare order-4 groups: Cyclic Z/4Z vs Klein V₄']
        ]}
        value={groupChoice}
        onChange={setGroupChoice}
      />
      <figure>
        {groupChoice === 'z6_mod_2' ? (
          <MatrixGridSvg
            label="Cosets of kernel {0, 3} mapped isomorphically onto image {0, 2, 4}"
            rowHeaders={['Coset class', 'Image under 2x']}
            colHeaders={['Coset 0+K', 'Coset 1+K', 'Coset 2+K']}
            rows={[
              [
                { text: '{0, 3}', tone: 'secondary' },
                { text: '{1, 4}', tone: 'primary' },
                { text: '{2, 5}', tone: 'primary' }
              ],
              [
                { text: '0 (id)', tone: 'secondary' },
                { text: '2', tone: 'primary' },
                { text: '4', tone: 'primary' }
              ]
            ]}
          />
        ) : (
          <BarSpectrumSvg
            label="Element order counts distinguishing Z/4Z from Klein four-group V4"
            max={3.5}
            bars={[
              { label: 'Z/4Z ord 2', value: 1, display: '1 elem' },
              { label: 'Z/4Z ord 4', value: 2, display: '2 elems' },
              { label: 'V₄ ord 2', value: 3, display: '3 elems', secondary: true },
              { label: 'V₄ ord 4', value: 0, display: '0 elems', secondary: true }
            ]}
          />
        )}
        <figcaption>
          {groupChoice === 'z6_mod_2'
            ? 'First Isomorphism Theorem: collapsing each kernel coset produces an exact bijection G/ker(φ) ≅ im(φ).'
            : 'Z/4Z and V₄ both have 4 elements and commute, yet their element-order signatures prove they cannot be isomorphic.'}
        </figcaption>
      </figure>
      <WidgetValues
        values={
          groupChoice === 'z6_mod_2'
            ? [
                ['Quotient order |G/K|', '6 / 2 = 3'],
                ['Induced isomorphism', '[g] + K ↦ 2g mod 6']
              ]
            : [
                ['Element orders in Z/4Z', '1, 4, 2, 4'],
                ['Isomorphic', 'No (no order-4 element in V₄)']
              ]
        }
      />
    </>
  );
}

function EndomorphismAutomorphismWidget() {
  const [n, setN] = useState(5);
  const [factor, setFactor] = useState(2);
  const mapVal = (x: number) => (factor * x) % n;
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const isAuto = factor > 0 && gcd(factor, n) === 1;
  const elements = Array.from({ length: n }, (_, i) => i);
  const autoCount = elements.filter((k) => k > 0 && gcd(k, n) === 1).length;

  const nodes = elements.map((el) => {
    const theta = (2 * Math.PI * el) / n - Math.PI / 2;
    return {
      id: `n${el}`,
      x: 180 + 74 * Math.cos(theta),
      y: 102 + 66 * Math.sin(theta),
      label: String(el),
      highlight: (mapVal(el) === 0 && el !== 0 ? 'secondary' : 'primary') as 'primary' | 'secondary'
    };
  });
  const edges = elements.map((el) => ({
    from: el,
    to: mapVal(el),
    active: isAuto && el !== mapVal(el),
    dashed: !isAuto
  }));

  return (
    <>
      <WidgetSelect
        label="Additive cyclic group Z/nZ"
        options={[
          [5, 'Z/5Z (prime: |Aut| = 4)'],
          [6, 'Z/6Z (composite: |Aut| = 2)']
        ]}
        value={n}
        onChange={(next) => {
          setN(next);
          setFactor(Math.min(factor, next - 1));
        }}
      />
      <WidgetRange label="Self-map multiplier k" min={0} max={n - 1} value={factor} onChange={setFactor} />
      <figure>
        <NetworkGraphSvg
          label={`Self-map x -> ${factor}x mod ${n} on Z/${n}Z`}
          height={204}
          nodes={nodes}
          edges={edges}
        />
        <figcaption>
          Every x ↦ kx mod {n} belongs to End(Z/{n}Z); it belongs to the automorphism group Aut(Z/{n}Z)
          exactly when gcd(k, {n}) = 1.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Self-map α(x)', `${factor}x mod ${n}`],
          [
            'In End(Z/nZ) vs Aut(Z/nZ)',
            isAuto ? 'Both End and Aut (invertible symmetry)' : 'Endomorphism only (collapses elements)'
          ],
          ['Total |End| / |Aut|', `${n} / ${autoCount}`]
        ]}
      />
    </>
  );
}

function RingLinearMorphismWidget() {
  const [mode, setMode] = useState<'frobenius' | 'notRing' | 'similarity'>('frobenius');
  const [bVal, setBVal] = useState(1);
  // Over F_4 or similarity:
  // In F_2[x]/(x^2+x+1): (1 + alpha)^2 = 1 + alpha^2 = alpha. Check Frobenius preserves +, *, 1.
  // In Z/4Z doubling phi(x)=2x: phi(1+1)=0=phi(1)+phi(1) (group), yet phi(1*1)=2 != phi(1)*phi(1)=0 (NOT ring!)
  // Similarity: eigenvalues of [[2, 1], [0, 3]] remain (2, 3) for any P!
  const f4Elem = bVal ? '1 + α' : 'α';
  const f4Sq = bVal ? 'α' : '1 + α';

  return (
    <>
      <WidgetSelect
        label="Higher-structure morphism"
        options={[
          ['frobenius', 'Field automorphism: Frobenius x ↦ x² on F₄'],
          ['notRing', 'Trap: Double map x ↦ 2x mod 4 (group yes, ring no)'],
          ['similarity', 'Linear endomorphism: Conjugation P⁻¹AP preserves spectrum']
        ]}
        value={mode}
        onChange={setMode}
      />
      {mode === 'frobenius' && (
        <WidgetRange
          label="Test element in F₄"
          min={0}
          max={1}
          value={bVal}
          onChange={setBVal}
          formatValue={(v) => (v ? '1+α' : 'α')}
        />
      )}
      <figure>
        {mode === 'frobenius' ? (
          <MatrixGridSvg
            label="Frobenius field automorphism x -> x^2 on finite field F4"
            rowHeaders={['Input x', 'Frob(x) = x²']}
            colHeaders={['0', '1', 'α', '1 + α']}
            rows={[
              [
                { text: '0', tone: 'none' },
                { text: '1', tone: 'primary' },
                { text: 'α', tone: bVal === 0 ? 'secondary' : 'primary' },
                { text: '1+α', tone: bVal === 1 ? 'secondary' : 'primary' }
              ],
              [
                { text: '0', tone: 'none' },
                { text: '1', tone: 'primary' },
                { text: '1+α', tone: bVal === 0 ? 'secondary' : 'primary' },
                { text: 'α', tone: bVal === 1 ? 'secondary' : 'primary' }
              ]
            ]}
          />
        ) : mode === 'notRing' ? (
          <BarSpectrumSvg
            label="Group addition vs ring multiplication test on x -> 2x mod 4"
            max={4}
            bars={[
              { label: 'φ(1+1)', value: 0, display: '0 = ok' },
              { label: 'φ(1)+φ(1)', value: 0, display: '0 = ok' },
              { label: 'φ(1·1)', value: 2, display: '2', secondary: true },
              { label: 'φ(1)·φ(1)', value: 0, display: '0 (mismatch!)', secondary: true }
            ]}
          />
        ) : (
          <BarSpectrumSvg
            label="Eigenvalue invariants preserved across basis change P^-1 A P"
            max={4}
            bars={[
              { label: 'λ₁ (std basis)', value: 2, display: '2' },
              { label: 'λ₂ (std basis)', value: 3, display: '3' },
              { label: 'λ₁ (eigenbasis)', value: 2, display: '2', secondary: true },
              { label: 'λ₂ (eigenbasis)', value: 3, display: '3', secondary: true }
            ]}
          />
        )}
      </figure>
      <WidgetValues
        values={
          mode === 'frobenius'
            ? [
                [`Frob(${f4Elem})`, f4Sq],
                ['Fixes prime field F₂', 'Yes (0²=0, 1²=1) and swaps roots α ↔ 1+α']
              ]
            : mode === 'notRing'
              ? [
                  ['Preserves +', 'Yes: 2(a+b) ≡ 2a + 2b mod 4'],
                  ['Preserves × and 1', 'No: φ(1) = 2 ≠ 1 and 2(ab) ≠ 4ab']
                ]
              : [
                  ['Trace & Det(A) vs P⁻¹AP', '5 and 6 (invariant across all bases)'],
                  ['Algebra morphism', 'Inner conjugation in End(R²) ≅ R^{2×2}']
                ]
        }
      />
    </>
  );
}

export const MORPHISM_WIDGETS = {
  homomorphismKernel: {
    title: 'Inspect modular homomorphisms and kernels',
    Component: HomomorphismKernelWidget,
    check: {
      question: 'When is a group homomorphism φ : G → H guaranteed to be injective (a monomorphism)?',
      options: [
        {
          label: 'Exactly when its kernel contains only the domain identity ker(φ) = {e}',
          correct: true,
          feedback: 'Every fiber is a coset of ker(φ), so trivial kernel forces 1-to-1 fibers everywhere.'
        },
        {
          label: 'Whenever im(φ) equals H',
          feedback: 'Surjectivity gives an epimorphism, not necessarily injectivity.'
        }
      ]
    }
  },
  quotientIso: {
    title: 'Explore quotients and structural invariants',
    Component: QuotientIsomorphismWidget,
    check: {
      question: 'Why does G/N form a well-defined quotient group when N = ker(φ)?',
      options: [
        {
          label: 'Every kernel is normal (g N g⁻¹ = N), so coset products depend only on cosets',
          correct: true,
          feedback: 'This produces the First Isomorphism Theorem G / ker(φ) ≅ im(φ).'
        },
        {
          label: 'Because any subset N gives a group quotient',
          feedback: 'Non-normal subgroups make coset multiplication depend on representative choice.'
        }
      ]
    }
  },
  endoAuto: {
    title: 'Distinguish End(Z/nZ) from Aut(Z/nZ)',
    Component: EndomorphismAutomorphismWidget,
    check: {
      question: 'How does an automorphism differ from a general endomorphism of G?',
      options: [
        {
          label:
            'An automorphism is bijective (invertible), whereas an endomorphism can collapse G onto a smaller subgroup',
          correct: true,
          feedback: 'The invertible endomorphisms form the symmetry group Aut(G) inside End(G).'
        },
        {
          label: 'Automorphisms map into a completely different group H',
          feedback: 'Both endomorphisms and automorphisms map G back into G.'
        }
      ]
    }
  },
  ringLinearMorphism: {
    title: 'Compare Frobenius, ring, and linear morphisms',
    Component: RingLinearMorphismWidget,
    check: {
      question: 'Why does the Frobenius map x ↦ x² preserve addition over characteristic-2 fields?',
      options: [
        {
          label: 'Because the cross term 2ab vanishes modulo 2, leaving (a + b)² = a² + b²',
          correct: true,
          feedback: 'In any characteristic-p field, intermediate binomial coefficients divisible by p vanish.'
        },
        {
          label: 'Because multiplication is always ignored in field automorphisms',
          feedback: 'Field automorphisms must preserve both addition and multiplication simultaneously.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
