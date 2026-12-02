import { useState } from 'react';
import {
  PlaneArrow,
  VectorPlane,
  WidgetRange,
  WidgetSelect,
  WidgetValues,
  planePoint,
  planePolygon,
  type WidgetSpec
} from './WidgetParts';
import { BarSpectrumSvg, NetworkGraphSvg } from './WidgetSvgPrimitives';

function BilinearFormWidget() {
  const [ux, setUx] = useState(2);
  const [vy, setVy] = useState(1);
  const [vx, setVx] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const u: readonly [number, number] = swapped ? [vx, vy] : [ux, 0];
  const v: readonly [number, number] = swapped ? [ux, 0] : [vx, vy];
  const area = u[0] * v[1] - u[1] * v[0];
  const sum: readonly [number, number] = [u[0] + v[0], u[1] + v[1]];

  return (
    <>
      <p className="widget-prompt">
        Adjust the two vectors, then swap their order to observe skew-symmetry B(v, u) = −B(u, v).
      </p>
      <WidgetRange label="uₓ coordinate" min={-3} max={3} value={ux} onChange={setUx} />
      <WidgetRange label="vₓ coordinate" min={-2} max={2} value={vx} onChange={setVx} />
      <WidgetRange label="vᵧ height" min={-3} max={3} value={vy} onChange={setVy} />
      <div className="widget-actions">
        <button
          type="button"
          className="widget-answer"
          aria-pressed={swapped}
          onClick={() => setSwapped(!swapped)}
        >
          {swapped ? 'Order: B(v, u) (swapped)' : 'Order: B(u, v)'}
        </button>
      </div>
      <figure>
        <VectorPlane label={`Signed area parallelogram equals ${area}`}>
          {area !== 0 && (
            <polygon
              points={planePolygon([
                [0, 0],
                [u[0], u[1]],
                [sum[0], sum[1]],
                [v[0], v[1]]
              ])}
              className="widget-mapped-area"
            />
          )}
          <PlaneArrow from={[0, 0]} to={[u[0], u[1]]} />
          <PlaneArrow from={[0, 0]} to={[v[0], v[1]]} secondary />
        </VectorPlane>
        <figcaption>
          Nonzero area flips sign when the ordered pair reverses and collapses to zero on collinear vectors.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Signed area B(first, second)', String(area)],
          ['Magnitude |det|', String(Math.abs(area))],
          ['Collinear / degenerate', area === 0 ? 'Yes' : 'No']
        ]}
      />
    </>
  );
}

const F5_MATRICES = {
  shear: { name: 'Shear [[1, 2], [0, 1]]', a: 1, b: 2, c: 0, d: 1 },
  swapSign: { name: 'Rotation [[0, 4], [1, 0]]', a: 0, b: 4, c: 1, d: 0 },
  stretch: { name: 'Stretch [[2, 0], [0, 1]] (not Sp)', a: 2, b: 0, c: 0, d: 1 },
  singular: { name: 'Rank-1 [[1, 1], [1, 1]]', a: 1, b: 1, c: 1, d: 1 }
} as const;

function SymplecticGroupWidget() {
  const [choice, setChoice] = useState<keyof typeof F5_MATRICES>('shear');
  const m = F5_MATRICES[choice];
  const det = (((m.a * m.d - m.b * m.c) % 5) + 5) % 5;
  const preserved = det === 1;

  return (
    <>
      <WidgetSelect
        label="Linear map over F₅"
        options={Object.entries(F5_MATRICES).map(([k, item]) => [k as keyof typeof F5_MATRICES, item.name])}
        value={choice}
        onChange={setChoice}
      />
      <figure>
        <VectorPlane label={`Basis transform e1 to (${m.a}, ${m.c}), e2 to (${m.b}, ${m.d})`}>
          <polygon
            points={planePolygon([
              [0, 0],
              [1, 0],
              [1, 1],
              [0, 1]
            ])}
            className="widget-original-area"
          />
          {m.a * m.d - m.b * m.c !== 0 && (
            <polygon
              points={planePolygon([
                [0, 0],
                [m.a, m.c],
                [m.a + m.b, m.c + m.d],
                [m.b, m.d]
              ])}
              className="widget-mapped-area"
            />
          )}
          <PlaneArrow from={[0, 0]} to={[m.a, m.c]} />
          <PlaneArrow from={[0, 0]} to={[m.b, m.d]} secondary />
        </VectorPlane>
        <figcaption>
          In dimension 2, a linear map preserves the alternating form mod 5 exactly when det(M) ≡ 1 (mod 5).
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Image [e₁, e₂]', `(${m.a}, ${m.c}), (${m.b}, ${m.d})`],
          ['Pairing [Te₁, Te₂] mod 5', String(det)],
          ['In Sp(2, F₅)', preserved ? 'Yes' : 'No']
        ]}
      />
    </>
  );
}

const EIGEN_MATRICES = {
  identity: {
    name: 'Identity [[1, 0], [0, 1]]',
    rows: [
      [1, 0],
      [0, 1]
    ] as const,
    trace: '2',
    det: '1',
    charPoly: 'λ² − 2λ + 1',
    eigDim: '2 (entire plane)'
  },
  shear: {
    name: 'Defective shear [[1, 1], [0, 1]]',
    rows: [
      [1, 1],
      [0, 1]
    ] as const,
    trace: '2',
    det: '1',
    charPoly: 'λ² − 2λ + 1',
    eigDim: '1 (x-axis only)'
  },
  diag: {
    name: 'Diagonal [[2, 0], [0, 0.5]]',
    rows: [
      [2, 0],
      [0, 0.5]
    ] as const,
    trace: '2.5',
    det: '1',
    charPoly: 'λ² − 2.5λ + 1',
    eigDim: '2 distinct lines'
  },
  rotate: {
    name: 'Rotation [[0, −1], [1, 0]]',
    rows: [
      [0, -1],
      [1, 0]
    ] as const,
    trace: '0',
    det: '1',
    charPoly: 'λ² + 1 (complex roots ±i)',
    eigDim: '0 real eigenspaces'
  }
} as const;

function EigenvaluesWidget() {
  const [kind, setKind] = useState<keyof typeof EIGEN_MATRICES>('shear');
  const [vx, setVx] = useState(1);
  const [vy, setVy] = useState(1);
  const mat = EIGEN_MATRICES[kind];
  const tx = mat.rows[0][0] * vx + mat.rows[0][1] * vy;
  const ty = mat.rows[1][0] * vx + mat.rows[1][1] * vy;
  const collinear = Math.abs(vx * ty - vy * tx) < 1e-6;
  const [, y1] = planePoint([0, 0]);
  void y1;

  return (
    <>
      <WidgetSelect
        label="2×2 operator"
        options={Object.entries(EIGEN_MATRICES).map(([k, item]) => [
          k as keyof typeof EIGEN_MATRICES,
          item.name
        ])}
        value={kind}
        onChange={setKind}
      />
      <WidgetRange label="Probe vector x" min={-2} max={2} value={vx} onChange={setVx} />
      <WidgetRange label="Probe vector y" min={-2} max={2} value={vy} onChange={setVy} />
      <figure>
        <VectorPlane label={`Vector (${vx}, ${vy}) mapped to (${tx}, ${ty})`}>
          <PlaneArrow from={[0, 0]} to={[vx, vy]} />
          <PlaneArrow from={[0, 0]} to={[tx, ty]} secondary />
        </VectorPlane>
        <figcaption>
          Dashed amber vector is Tv. Notice Identity and Shear share λ² − 2λ + 1 yet differ in eigenspace
          count.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Trace / Determinant', `${mat.trace} / ${mat.det}`],
          ['Characteristic polynomial', mat.charPoly],
          ['Eigenspace count', mat.eigDim],
          ['Probe is invariant line', collinear ? 'Yes' : 'No']
        ]}
      />
    </>
  );
}

const F2_NONZERO: readonly (readonly [number, number, string])[] = [
  [1, 0, '(1,0)'],
  [0, 1, '(0,1)'],
  [1, 1, '(1,1)']
];

function TransvectionWidget() {
  const [pivotIdx, setPivotIdx] = useState(0);
  const h = F2_NONZERO[pivotIdx];
  const omega = (a: readonly [number, number], b: readonly [number, number]) =>
    (a[0] * b[1] + a[1] * b[0]) % 2;
  const applyT = (v: readonly [number, number]): readonly [number, number] => {
    const k = omega(v, [h[0], h[1]]);
    return [(v[0] ^ (k * h[0])) & 1, (v[1] ^ (k * h[1])) & 1];
  };
  const te1 = applyT([1, 0]);
  const te2 = applyT([0, 1]);
  const preserved = omega(te1, te2);

  return (
    <>
      <WidgetSelect
        label="Transvection pivot h ∈ F₂²"
        options={F2_NONZERO.map((vec, i) => [i, vec[2]])}
        value={pivotIdx}
        onChange={setPivotIdx}
      />
      <figure>
        <NetworkGraphSvg
          label={`Transvection Z_${h[2]} permuting nonzero points of F2 squared`}
          height={180}
          nodes={[
            { id: '10', x: 80, y: 130, label: '(1,0)', highlight: pivotIdx === 0 ? 'secondary' : 'primary' },
            { id: '01', x: 180, y: 45, label: '(0,1)', highlight: pivotIdx === 1 ? 'secondary' : 'primary' },
            { id: '11', x: 280, y: 130, label: '(1,1)', highlight: pivotIdx === 2 ? 'secondary' : 'primary' }
          ]}
          edges={F2_NONZERO.map(([vx, vy], idx) => {
            const img = applyT([vx, vy]);
            const toIdx = F2_NONZERO.findIndex(([px, py]) => px === img[0] && py === img[1]);
            return {
              from: idx,
              to: toIdx,
              label: idx === toIdx ? 'fixed' : 'swap',
              active: idx !== toIdx
            };
          })}
        />
        <BarSpectrumSvg
          label="Alternating pairing values before and after transvection"
          max={1}
          bars={[
            { label: '[e₁, e₂]', value: 1, display: '1' },
            { label: '[Te₁, Te₂]', value: preserved, display: String(preserved), secondary: true }
          ]}
        />
        <figcaption>
          A rank-one update v ↦ v + ω(v, h)h fixes h and swaps the other two vectors while conserving ω = 1.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['T(1, 0)', `(${te1[0]}, ${te1[1]})`],
          ['T(0, 1)', `(${te2[0]}, ${te2[1]})`],
          ['Pairing [Te₁, Te₂]', String(preserved)]
        ]}
      />
    </>
  );
}

export const SYMPLECTIC_ALGEBRA_WIDGETS = {
  bilinearForm: {
    title: 'Signed area and skew-symmetry',
    Component: BilinearFormWidget,
    check: {
      question: 'Why does reversing the input order negate an alternating bilinear form?',
      options: [
        {
          label: 'Because B(u+v, u+v) = 0 forces B(u, v) + B(v, u) = 0',
          correct: true,
          feedback: 'Bilinearity plus B(w, w) = 0 immediately forces skew-symmetry.'
        },
        {
          label: 'Because all linear maps reverse lengths',
          feedback: 'Length stays positive; orientation reverses.'
        }
      ]
    }
  },
  symplecticGroup: {
    title: 'Test matrices in Sp(2, F₅)',
    Component: SymplecticGroupWidget,
    check: {
      question: 'When is a 2×2 matrix M in the finite symplectic group Sp(2, F₅)?',
      options: [
        {
          label: 'When det(M) ≡ 1 (mod 5)',
          correct: true,
          feedback: 'Area conservation in dim 2 is det = 1.'
        },
        {
          label: 'Whenever M is invertible mod 5',
          feedback: 'Non-unit determinant scales the pairing by det(M).'
        }
      ]
    }
  },
  eigenvaluesNoDiag: {
    title: 'Trace, determinant, and eigenspaces',
    Component: EigenvaluesWidget,
    check: {
      question: 'Why is the shear [[1, 1], [0, 1]] not diagonalizable even with repeated eigenvalue 1?',
      options: [
        {
          label: 'Its eigenspace has dimension 1, fewer than the ambient dimension 2',
          correct: true,
          feedback: 'Geometric multiplicity (1) is strictly smaller than algebraic multiplicity (2).'
        },
        { label: 'Its determinant is zero', feedback: 'The shear has determinant 1, so it is invertible.' }
      ]
    }
  },
  transvections: {
    title: 'Rank-one transvections over F₂²',
    Component: TransvectionWidget,
    check: {
      question: 'Why does every transvection preserve the alternating pairing?',
      options: [
        {
          label: 'Because B(h, h) = 0 cancels the quadratic cross term',
          correct: true,
          feedback: 'Only the cross-terms B(u,h)B(v,h) + B(v,h)B(u,h) = 0 remain.'
        },
        {
          label: 'Because it sets half the coordinates to zero',
          feedback: 'Every transvection is invertible and its own inverse mod 2.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
