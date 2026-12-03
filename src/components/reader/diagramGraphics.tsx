import { PlaneArrow, VectorPlane, planePolygon } from './WidgetParts';
import { BarSpectrumSvg, CircuitLaneSvg, MatrixGridSvg, NetworkGraphSvg } from './WidgetSvgPrimitives';

export function signedAreaSvg(ux: number, uy: number, vx: number, vy: number, captionLabel: string) {
  const sum = [ux + vx, uy + vy] as const;
  return () => (
    <VectorPlane label={captionLabel}>
      {ux * vy - uy * vx !== 0 && (
        <polygon points={planePolygon([[0, 0], [ux, uy], sum, [vx, vy]])} className="widget-mapped-area" />
      )}
      <PlaneArrow from={[0, 0]} to={[ux, uy]} />
      <PlaneArrow from={[0, 0]} to={[vx, vy]} secondary />
    </VectorPlane>
  );
}

export function basisTransformSvg(
  e1: readonly [number, number],
  e2: readonly [number, number],
  label: string
) {
  return () => (
    <VectorPlane label={label}>
      <polygon
        points={planePolygon([
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1]
        ])}
        className="widget-original-area"
      />
      <polygon
        points={planePolygon([[0, 0], e1, [e1[0] + e2[0], e1[1] + e2[1]], e2])}
        className="widget-mapped-area"
      />
      <PlaneArrow from={[0, 0]} to={e1} />
      <PlaneArrow from={[0, 0]} to={e2} secondary />
    </VectorPlane>
  );
}

export function phasorCircleSvg(angleRad: number, label: string, sublabel: string) {
  return () => {
    const cx = 180;
    const cy = 110;
    const r = 74;
    const px = cx + r * Math.cos(angleRad);
    const py = cy - r * Math.sin(angleRad);
    return (
      <svg viewBox="0 0 360 220" role="img" aria-label={label}>
        <circle cx={cx} cy={cy} r={r} className="visual-outline" />
        <path d={`M ${cx - 96} ${cy} H ${cx + 96} M ${cx} ${cy - 92} V ${cy + 92}`} className="visual-axis" />
        <text x={cx + 82} y={cy - 8} className="visual-sub">
          +1
        </text>
        <text x={cx + 8} y={cy - 78} className="visual-sub">
          +i
        </text>
        <line x1={cx} y1={cy} x2={px} y2={py} className="visual-vector" />
        <circle cx={px} cy={py} r="6" className="visual-dot" />
        <text x={cx} y="210" textAnchor="middle" className="visual-label">
          {sublabel}
        </text>
      </svg>
    );
  };
}

export function cyclicPauliSvg(reverse: boolean, label: string) {
  return () => (
    <NetworkGraphSvg
      label={label}
      height={190}
      nodes={[
        { id: 'x', x: 96, y: 146, label: 'X', highlight: 'primary' },
        { id: 'y', x: 180, y: 44, label: 'Y', highlight: 'secondary' },
        { id: 'z', x: 264, y: 146, label: 'Z', highlight: 'primary' }
      ]}
      edges={[
        { from: 0, to: 1, label: reverse ? '−iZ' : '+iZ', active: !reverse },
        { from: 1, to: 2, label: reverse ? '−iX' : '+iX', active: !reverse },
        { from: 2, to: 0, label: reverse ? '−iY' : '+iY', active: !reverse }
      ]}
    />
  );
}

export function swapCircuitSvg(inputBits: string) {
  return () => (
    <CircuitLaneSvg
      label={`Three-CNOT SWAP circuit acting on basis state ${inputBits}`}
      wires={[`q₁ |${inputBits[0]}⟩`, `q₂ |${inputBits[1]}⟩`]}
      steps={[
        { type: 'cnot', wire: 0, target: 1, active: true },
        { type: 'cnot', wire: 1, target: 0 },
        { type: 'cnot', wire: 0, target: 1, active: true }
      ]}
      outputTags={[`|${inputBits[1]}⟩`, `|${inputBits[0]}⟩`]}
    />
  );
}

export function tableauStateSvg(signZ: '+' | '−', label: string) {
  return () => (
    <MatrixGridSvg
      label={label}
      rowHeaders={['Destab', 'Stab']}
      colHeaders={['Sign', 'x', 'z']}
      rows={[
        [
          { text: '+', tone: 'none' },
          { text: '1', tone: 'primary' },
          { text: '0', tone: 'none' }
        ],
        [
          { text: signZ, tone: signZ === '−' ? 'secondary' : 'primary' },
          { text: '0', tone: 'none' },
          { text: '1', tone: 'primary' }
        ]
      ]}
    />
  );
}

export function coloredRingGraphSvg() {
  return () => (
    <NetworkGraphSvg
      label="Six-term three-spin anticommutation graph"
      height={210}
      nodes={[
        { id: 'xx12', x: 180, y: 36, label: 'X₁X₂', highlight: 'primary' },
        { id: 'z2', x: 274, y: 88, label: 'Z₂', highlight: 'secondary' },
        { id: 'xx23', x: 266, y: 168, label: 'X₂X₃', highlight: 'primary' },
        { id: 'z3', x: 94, y: 168, label: 'Z₃', highlight: 'secondary' },
        { id: 'xx31', x: 86, y: 88, label: 'X₃X₁', highlight: 'primary' },
        { id: 'z1', x: 180, y: 118, label: 'Z₁', highlight: 'secondary' }
      ]}
      edges={[
        { from: 0, to: 1, active: true },
        { from: 0, to: 5, active: true },
        { from: 2, to: 1, active: true },
        { from: 2, to: 3, active: true },
        { from: 4, to: 3, active: true },
        { from: 4, to: 5, active: true }
      ]}
    />
  );
}

export function xorStepSvg(src: string, dst: string, sign: '+1' | '−1') {
  return () => (
    <MatrixGridSvg
      label={`Matrix-free XOR update from ${src} to ${dst} with phase ${sign}`}
      rowHeaders={['Basis', 'Flip']}
      colHeaders={['q₁ (X)', 'q₂ (Z)', 'Phase']}
      rows={[
        [
          { text: src[0], tone: 'none' },
          { text: src[1], tone: 'none' },
          { text: '+1', tone: 'none' }
        ],
        [
          { text: dst[0], tone: 'primary' },
          { text: dst[1], tone: 'primary' },
          { text: sign, tone: sign === '−1' ? 'secondary' : 'primary' }
        ]
      ]}
    />
  );
}

export function cliqueCoverGraphSvg(groupPair: 'XZ' | 'XI') {
  return () => (
    <NetworkGraphSvg
      label={`Commutation graph grouped with XX paired with ${groupPair === 'XZ' ? 'ZZ' : 'XI'}`}
      height={185}
      nodes={[
        { id: 'xx', x: 90, y: 94, label: 'XX', highlight: 'primary' },
        { id: 'zz', x: 256, y: 46, label: 'ZZ', highlight: groupPair === 'XZ' ? 'primary' : 'secondary' },
        { id: 'xi', x: 256, y: 144, label: 'XI', highlight: groupPair === 'XI' ? 'primary' : 'secondary' }
      ]}
      edges={[
        { from: 0, to: 1, label: 'commute', active: groupPair === 'XZ' },
        { from: 0, to: 2, label: 'commute', active: groupPair === 'XI' },
        { from: 1, to: 2, label: 'anti', dashed: true }
      ]}
    />
  );
}

export function bellMeasurementCircuitSvg(outBits: string) {
  return () => (
    <CircuitLaneSvg
      label={`Bell basis diagonalization circuit measuring XX and ZZ into bits ${outBits}`}
      wires={['q₁', 'q₂']}
      steps={[
        { type: 'cnot', wire: 0, target: 1, active: true },
        { type: 'single', wire: 0, label: 'H', active: true },
        { type: 'measure', wire: 0 },
        { type: 'measure', wire: 1 }
      ]}
      outputTags={[`XX bit ${outBits[0]}`, `ZZ bit ${outBits[1]}`]}
    />
  );
}

export function energyLadderSvg(levels: readonly string[], anharmonicShift: boolean, label: string) {
  return () => (
    <svg viewBox="0 0 360 205" role="img" aria-label={label}>
      <path d="M 78 24 Q 180 218 282 24" className="visual-outline" fill="none" />
      {[0, 1, 2].map((lvl) => {
        const y = lvl === 0 ? 156 : lvl === 1 ? 104 : anharmonicShift ? 56 : 52;
        return (
          <g key={lvl}>
            <line
              x1="112"
              y1={y}
              x2="248"
              y2={y}
              className={lvl === 2 && anharmonicShift ? 'visual-edge-active' : 'visual-vector'}
            />
            <text x="98" y={y + 5} textAnchor="end" className="visual-sub">
              |{lvl}⟩
            </text>
            <text x="260" y={y + 5} className="visual-sub">
              {levels[lvl]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function dispersivePeaksSvg(activeState: 0 | 1) {
  const lorentz = (x: number, x0: number) => 1 / (1 + ((x - x0) / 0.45) ** 2);
  const pathFor = (x0: number) =>
    Array.from({ length: 49 }, (_, i) => {
      const f = -3 + i * 0.125;
      const sx = 46 + ((f + 3) / 6) * 268;
      const sy = 166 - lorentz(f, x0) * 118;
      return `${sx.toFixed(1)},${sy.toFixed(1)}`;
    }).join(' ');
  return () => (
    <svg
      viewBox="0 0 360 198"
      role="img"
      aria-label="Dispersive resonator peaks for qubit states zero and one"
    >
      <path d="M 42 166 H 320" className="visual-axis" />
      <polyline points={pathFor(-1)} className={activeState === 0 ? 'widget-plot-line' : 'visual-curve'} />
      <polyline
        points={pathFor(1)}
        className={activeState === 1 ? 'widget-plot-line-secondary' : 'visual-curve'}
      />
      <text x="135" y="34" textAnchor="middle" className="visual-label">
        |0⟩ (−10 MHz)
      </text>
      <text x="225" y="34" textAnchor="middle" className="visual-label">
        |1⟩ (+10 MHz)
      </text>
    </svg>
  );
}

export function residualBarsSvg(leftVal: number, rightVal: number, label: string) {
  return () => (
    <BarSpectrumSvg
      label={label}
      max={1}
      bars={[
        { label: 'Solution err', value: leftVal, display: leftVal.toExponential(0) },
        {
          label: 'Residual',
          value: rightVal,
          display: rightVal === 1 ? '1' : rightVal.toExponential(0),
          secondary: rightVal < 0.01
        }
      ]}
    />
  );
}

export function butterfly4Svg(outputs: readonly string[], label: string) {
  return () => (
    <CircuitLaneSvg
      label={label}
      wires={['x[0]', 'x[2]', 'x[1]', 'x[3]']}
      steps={[
        { type: 'cnot', wire: 0, target: 1, active: true },
        { type: 'cnot', wire: 2, target: 3, active: true },
        { type: 'single', wire: 3, label: '−i', active: false },
        { type: 'cnot', wire: 0, target: 2, active: true },
        { type: 'cnot', wire: 1, target: 3, active: true }
      ]}
      outputTags={outputs}
    />
  );
}

export function homomorphismKernelSvg() {
  return () => (
    <NetworkGraphSvg
      label="Homomorphism collapsing kernel {0, 3} into identity coset"
      height={216}
      nodes={[
        { id: 'z0', x: 80, y: 32, label: '0 ∈ ker', highlight: 'secondary' },
        { id: 'z3', x: 80, y: 80, label: '3 ∈ ker', highlight: 'secondary' },
        { id: 'z1', x: 80, y: 136, label: '1', highlight: 'primary' },
        { id: 'z4', x: 80, y: 184, label: '4', highlight: 'primary' },
        { id: 'out0', x: 280, y: 56, label: 'im 0', highlight: 'secondary' },
        { id: 'out2', x: 280, y: 160, label: 'im 2', highlight: 'primary' }
      ]}
      edges={[
        { from: 0, to: 4, label: 'φ(0)=0', active: true },
        { from: 1, to: 4, label: 'φ(3)=0', active: true },
        { from: 2, to: 5, label: 'φ(1)=2', active: true },
        { from: 3, to: 5, label: 'φ(4)=2', active: true }
      ]}
    />
  );
}

export function quotientFactorizationSvg() {
  return () => (
    <NetworkGraphSvg
      label="First Isomorphism Theorem triangle G -> G/ker(phi) ~= im(phi)"
      height={185}
      nodes={[
        { id: 'g', x: 75, y: 48, label: 'G (Z/6Z)', highlight: 'primary' },
        { id: 'im', x: 285, y: 48, label: 'im(φ)', highlight: 'secondary' },
        { id: 'q', x: 180, y: 142, label: 'G / ker(φ)', highlight: 'primary' }
      ]}
      edges={[
        { from: 0, to: 1, label: 'φ', active: true },
        { from: 0, to: 2, label: 'π (mod K)' },
        { from: 2, to: 1, label: 'φ̄ (≅)', active: true }
      ]}
    />
  );
}

export function morphismHierarchySvg(invertible: boolean) {
  return () => (
    <MatrixGridSvg
      label="Classification of structure-preserving maps by domain and bijectivity"
      rowHeaders={['General A→B', 'Self A→A']}
      colHeaders={['Preserves op', 'Injective', 'Bijective']}
      rows={[
        [
          { text: 'Homo', tone: 'primary' },
          { text: 'Mono', tone: 'primary' },
          { text: 'Iso (≅)', tone: invertible ? 'secondary' : 'primary' }
        ],
        [
          { text: 'Endo', tone: 'primary' },
          { text: 'Endo (1-1)', tone: 'none' },
          { text: 'Auto (Aut)', tone: invertible ? 'secondary' : 'primary' }
        ]
      ]}
    />
  );
}

export function similarityDiagramSvg() {
  return () => (
    <NetworkGraphSvg
      label="Change of basis matrix P^-1 A P conjugating endomorphism T"
      height={175}
      nodes={[
        { id: 'vb', x: 75, y: 48, label: 'Fⁿ (B)', highlight: 'primary' },
        { id: 'wb', x: 285, y: 48, label: 'Fⁿ (B)', highlight: 'primary' },
        { id: 'vc', x: 75, y: 132, label: 'Fⁿ (C)', highlight: 'secondary' },
        { id: 'wc', x: 285, y: 132, label: 'Fⁿ (C)', highlight: 'secondary' }
      ]}
      edges={[
        { from: 0, to: 1, label: 'A', active: true },
        { from: 2, to: 3, label: 'P⁻¹AP', active: true },
        { from: 2, to: 0, label: 'P' },
        { from: 3, to: 1, label: 'P' }
      ]}
    />
  );
}
