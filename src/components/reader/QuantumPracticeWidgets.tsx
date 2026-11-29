import { useState } from 'react';
import { measurementShots, realCircuit, type RealGate } from '../../lib/lessonWidgets';
import { WidgetRange, WidgetValues, type WidgetSpec } from './WidgetParts';

function GateWidget() {
  const [gates, setGates] = useState<RealGate[]>([]);
  const amplitudes = realCircuit(gates);
  return (
    <>
      <p className="widget-prompt">
        Start at |0⟩. Try H twice, then compare H → Z → H. Watch signs as well as probabilities.
      </p>
      <div className="widget-actions" role="group" aria-label="Circuit gates">
        {(['H', 'X', 'Z'] as const).map((gate) => (
          <button
            type="button"
            className="button secondary"
            key={gate}
            disabled={gates.length >= 8}
            onClick={() => setGates([...gates, gate])}
          >
            Apply {gate}
          </button>
        ))}
        <button
          type="button"
          className="button secondary"
          disabled={!gates.length}
          onClick={() => setGates(gates.slice(0, -1))}
        >
          Undo gate
        </button>
      </div>
      {gates.length >= 8 && <p role="status">Circuit full. Undo a gate or reset to try another sequence.</p>}
      <svg
        viewBox="0 0 380 64"
        role="img"
        aria-label={`Circuit: input zero${gates.length ? `, then ${gates.join(', then ')}` : ', no gates'}`}
      >
        <text x="8" y="38">
          |0⟩
        </text>
        <line x1="44" y1="32" x2="366" y2="32" className="visual-axis" />
        {gates.map((gate, i) => (
          <g key={i}>
            <rect x={52 + i * 38} y="15" width="28" height="34" rx="4" className="visual-tensor" />
            <text x={66 + i * 38} y="38" textAnchor="middle">
              {gate}
            </text>
          </g>
        ))}
      </svg>
      <figure>
        <svg
          viewBox="0 0 360 270"
          role="img"
          aria-label={`Signed real amplitudes: zero ${amplitudes[0].toFixed(3)}, one ${amplitudes[1].toFixed(3)}`}
        >
          <path d="M 45 40 V 220 M 45 130 H 325" className="visual-axis" />
          <text x="15" y="55">
            +1
          </text>
          <text x="25" y="136">
            0
          </text>
          <text x="15" y="217">
            −1
          </text>
          {amplitudes.map((value, i) => (
            <g key={i}>
              <rect
                x={82 + i * 140}
                y={value >= 0 ? 130 - value * 80 : 130}
                width="60"
                height={Math.abs(value) * 80}
                className={value >= 0 ? 'visual-dot' : 'visual-secondary'}
              />
              <text
                x={112 + i * 140}
                y={value >= 0 ? 120 - value * 80 : 152 - value * 80}
                textAnchor="middle"
              >
                {Math.abs(value) < 1e-10 ? '0.000' : value.toFixed(3)}
              </text>
              <text x={112 + i * 140} y="255" textAnchor="middle">
                |{i}⟩
              </text>
            </g>
          ))}
        </svg>
        <figcaption>
          These gates keep amplitudes real. Measurement probabilities are their squares; relative minus signs
          can change what a later H gate does.
        </figcaption>
      </figure>
      <WidgetValues values={amplitudes.map((a, i) => [`Measure ${i}`, `${(100 * a * a).toFixed(1)}%`])} />
    </>
  );
}

function SamplingWidget() {
  const [probability, setProbability] = useState(50);
  const [count, setCount] = useState(0);
  const shots = measurementShots(probability / 100, count);
  const ones = shots.filter(Boolean).length;
  const error = count ? Math.sqrt(((probability / 100) * (1 - probability / 100)) / count) : null;
  return (
    <>
      <p className="widget-prompt">
        Repeat a two-outcome measurement. Does the observed frequency match the probability after every batch?
      </p>
      <WidgetRange
        label="Probability of 1 (%)"
        min={0}
        max={100}
        step={5}
        value={probability}
        onChange={(value) => {
          setProbability(value);
          setCount(0);
        }}
      />
      <div className="widget-actions">
        {[10, 100].map((batch) => (
          <button
            type="button"
            className="button secondary"
            key={batch}
            disabled={count >= 2000}
            onClick={() => setCount(Math.min(2000, count + batch))}
          >
            Take {batch} shots
          </button>
        ))}
      </div>
      <figure>
        <svg
          viewBox="0 0 340 270"
          role="img"
          aria-label={`${count} simulated shots, ${ones} outcomes of one. Showing the first ${Math.min(count, 100)} outcomes.`}
        >
          {!count && (
            <text x="170" y="135" textAnchor="middle">
              Take a few shots
            </text>
          )}
          {shots.slice(0, 100).map((one, i) => (
            <circle
              key={i}
              cx={35 + (i % 10) * 30}
              cy={24 + Math.floor(i / 10) * 25}
              r="8"
              className={one ? 'visual-dot' : 'widget-shot-zero'}
            />
          ))}
        </svg>
        <figcaption>
          Filled = 1, empty = 0.{' '}
          {count > 100 ? 'Only the first 100 shots are drawn; totals use every shot. ' : ''}Reset repeats the
          same simulated sequence. Changing the probability starts a fresh run.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Total shots', count],
          ['Observed frequency of 1', count ? `${((100 * ones) / count).toFixed(1)}%` : '—'],
          ['Expected standard error', error === null ? '—' : `${(100 * error).toFixed(1)} pp`]
        ]}
      />
      <p className="widget-note">
        Standard error uses the chosen probability and independent shots. It describes typical variation in
        percentage points, not a guaranteed error bound.
      </p>
      {count === 2000 && <p role="status">2,000 shots reached. Reset to start again.</p>}
    </>
  );
}

function PurityWidget() {
  const [coherencePercent, setCoherencePercent] = useState(100);
  const c = coherencePercent / 100;
  const purity = (1 + c * c) / 2;
  const eigenPlus = (1 + c) / 2;
  const eigenMinus = (1 - c) / 2;
  return (
    <>
      <p className="widget-prompt">
        Reduce the off-diagonal coherence c between |00⟩ and |11⟩ from 1 (Bell state) to 0 (classical 50/50
        mixture). Notice that the single-qubit marginal stays I/2 throughout.
      </p>
      <WidgetRange
        label="Off-diagonal coherence c"
        min={0}
        max={100}
        step={5}
        value={coherencePercent}
        formatValue={(n) => (n / 100).toFixed(2)}
        onChange={setCoherencePercent}
      />
      <figure>
        <svg
          viewBox="0 0 360 210"
          role="img"
          aria-label={`Density matrix purity ${purity.toFixed(3)}, joint X⊗X expectation ${c.toFixed(2)}, eigenvalues ${eigenPlus.toFixed(2)} and ${eigenMinus.toFixed(2)}`}
        >
          <path d="M 45 28 V 176 M 45 176 H 330" className="visual-axis" />
          <text x="15" y="34">
            1.0
          </text>
          <text x="15" y="106">
            0.5
          </text>
          <text x="15" y="178">
            0.0
          </text>
          {[
            { label: 'Tr(ρ²)', val: purity, cls: 'visual-dot' },
            { label: '⟨X⊗X⟩', val: c, cls: 'visual-secondary' },
            { label: 'Marginal p₀', val: 0.5, cls: 'visual-axis' }
          ].map((bar, i) => (
            <g key={bar.label}>
              <rect
                x={76 + i * 86}
                y={176 - bar.val * 140}
                width="48"
                height={Math.max(2, bar.val * 140)}
                className={bar.cls}
              />
              <text x={100 + i * 86} y={168 - bar.val * 140} textAnchor="middle">
                {bar.val.toFixed(2)}
              </text>
              <text x={100 + i * 86} y="198" textAnchor="middle">
                {bar.label}
              </text>
            </g>
          ))}
        </svg>
        <figcaption>
          Two states sharing the exact reduced matrix ρ_A = I/2 can differ completely in purity Tr(ρ²) and
          joint correlation ⟨X⊗X⟩ = c.
        </figcaption>
      </figure>
      <WidgetValues
        values={[
          ['Purity Tr(ρ²)', purity.toFixed(3)],
          ['Joint expectation ⟨X⊗X⟩', c.toFixed(2)],
          ['Eigenvalues in {|00⟩,|11⟩}', `${eigenPlus.toFixed(2)}, ${eigenMinus.toFixed(2)}`],
          ['Marginal ρ_A eigenvalues', '0.500, 0.500']
        ]}
      />
    </>
  );
}

export const QUANTUM_PRACTICE_WIDGETS = {
  purity: {
    title: 'Purity versus reduced states',
    Component: PurityWidget,
    check: {
      question: 'Why do |Φ⁺⟩ and the classical 50/50 mixture share the same marginal ρ_A = I/2?',
      options: [
        {
          label: 'Tracing out qubit B erases off-diagonal |00⟩⟨11| coherences',
          correct: true,
          feedback:
            'Yes: the partial trace sums ⟨0_B|·|0_B⟩ + ⟨1_B|·|1_B⟩, eliminating off-diagonal coherence while leaving diagonal populations 1/2.'
        },
        {
          label: 'Both states have the same global purity Tr(ρ²)',
          feedback: 'The Bell state has Tr(ρ²) = 1 while the equal 50/50 mixture has Tr(ρ²) = 0.5.'
        }
      ]
    }
  },
  gates: {
    title: 'Build a quantum circuit',
    Component: GateWidget,
    check: {
      question: 'Starting at |0⟩, what does H → Z → H produce?',
      options: [
        {
          label: '|0⟩',
          feedback:
            'Z flips the relative sign after the first H. Try the last H and watch the amplitudes interfere.'
        },
        {
          label: '|1⟩',
          correct: true,
          feedback: 'H creates |+⟩, Z turns it into |−⟩, and H turns |−⟩ into |1⟩.'
        },
        {
          label: 'A 50–50 measurement',
          feedback: 'That is true after the first H, but the remaining gates change the state.'
        }
      ]
    }
  },
  sampling: {
    title: 'Measurement and sampling',
    Component: SamplingWidget,
    check: {
      question: 'Going from 100 to 400 independent shots changes standard error by what factor?',
      options: [
        {
          label: 'One half',
          correct: true,
          feedback: 'Standard error scales as 1/√N. Four times as many shots halves it.'
        },
        {
          label: 'One quarter',
          feedback: 'Variance falls by a factor of four; standard error is its square root.'
        },
        {
          label: 'No change',
          feedback:
            'More independent shots reduce typical sampling uncertainty, though individual estimates still fluctuate.'
        }
      ]
    }
  }
} satisfies Record<string, WidgetSpec>;
