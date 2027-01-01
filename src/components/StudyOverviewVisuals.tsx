import { Link } from 'react-router-dom';
import { ALL_LECTURES, FOUR_HOUR_MASTERY_PATH, TOPICS } from '../lib/curriculumCatalog';
import { getTopicSubfield, SUBFIELDS } from '../lib/topicDiscovery';

export function DashboardStudyVisual({
  completedIds,
  inProgressIds
}: {
  completedIds: ReadonlySet<string>;
  inProgressIds: ReadonlySet<string>;
}) {
  const rows = SUBFIELDS.map((field) => {
    const fieldTopics = TOPICS.filter((t) => getTopicSubfield(t.id).id === field.id);
    const lectureIds = fieldTopics.flatMap((t) => t.lectureIds);
    const doneCount = lectureIds.filter((id) => completedIds.has(id)).length;
    const activeCount = lectureIds.filter((id) => !completedIds.has(id) && inProgressIds.has(id)).length;
    return {
      field,
      total: Math.max(1, lectureIds.length),
      rawTotal: lectureIds.length,
      doneCount,
      activeCount
    };
  });

  const barMaxWidth = 186;
  const barX = 210;
  const height = 28 + rows.length * 26;

  return (
    <section className="nonlecture-visual-card" aria-label="Curriculum progress by subfield">
      <div className="nonlecture-visual-head">
        <div>
          <strong>Curriculum map by subfield</strong>
          <small>
            {completedIds.size} of {ALL_LECTURES.length} lectures completed across {TOPICS.length} topics
          </small>
        </div>
        <Link className="text-link" to="/graph">
          Open full graph
        </Link>
      </div>
      <figure>
        <svg
          className="nonlecture-svg"
          viewBox={`0 0 460 ${height}`}
          role="img"
          aria-label={`Subfield progress across ${rows.length} domains, ${completedIds.size} of ${ALL_LECTURES.length} lectures complete`}
        >
          {rows.map((row, idx) => {
            const y = 20 + idx * 26;
            const doneW = (row.doneCount / row.total) * barMaxWidth;
            const activeW = (row.activeCount / row.total) * barMaxWidth;
            return (
              <g key={row.field.id}>
                <text x="8" y={y + 4} className="visual-sub">
                  {row.field.title}
                </text>
                <rect x={barX} y={y - 8} width={barMaxWidth} height="13" rx="6" className="visual-track" />
                {activeW > 0 && (
                  <rect
                    x={barX + doneW}
                    y={y - 8}
                    width={Math.max(4, activeW)}
                    height="13"
                    rx="6"
                    className="visual-secondary"
                  />
                )}
                {doneW > 0 && (
                  <rect
                    x={barX}
                    y={y - 8}
                    width={Math.max(4, doneW)}
                    height="13"
                    rx="6"
                    className="visual-dot"
                  />
                )}
                <text x="452" y={y + 4} textAnchor="end" className="visual-sub">
                  {row.doneCount}/{row.rawTotal}
                </text>
              </g>
            );
          })}
        </svg>
      </figure>
    </section>
  );
}

export function TopicSubfieldOverviewSvg({
  completedIds,
  selectedFieldId
}: {
  completedIds: ReadonlySet<string>;
  selectedFieldId?: string;
}) {
  const rows = SUBFIELDS.map((field) => {
    const fieldTopics = TOPICS.filter((t) => getTopicSubfield(t.id).id === field.id);
    const lectureIds = fieldTopics.flatMap((t) => t.lectureIds);
    const doneCount = lectureIds.filter((id) => completedIds.has(id)).length;
    return {
      field,
      topicsCount: fieldTopics.length,
      lectureCount: lectureIds.length,
      doneCount
    };
  });
  const maxLectures = Math.max(1, ...rows.map((r) => r.lectureCount));
  const barWidth = 178;

  return (
    <section className="nonlecture-visual-card compact" aria-label="Topic distribution across subfields">
      <div className="nonlecture-visual-head">
        <strong>Lecture distribution & mastery across subfields</strong>
        <small>Solid fill shows completed lessons</small>
      </div>
      <svg
        className="nonlecture-svg"
        viewBox={`0 0 460 ${20 + rows.length * 22}`}
        role="img"
        aria-label="Horizontal bar chart comparing lecture counts and completion across subfields"
      >
        {rows.map((row, i) => {
          const y = 20 + i * 22;
          const totalW = (row.lectureCount / maxLectures) * barWidth;
          const doneW = (row.doneCount / Math.max(1, row.lectureCount)) * totalW;
          const dimmed = Boolean(selectedFieldId && selectedFieldId !== row.field.id);
          return (
            <g key={row.field.id} style={{ opacity: dimmed ? 0.45 : 1 }}>
              <text x="8" y={y + 4} className="visual-sub">
                {row.field.title}
              </text>
              <rect x="210" y={y - 7} width={totalW} height="12" rx="4" className="visual-track" />
              {doneW > 0 && (
                <rect
                  x="210"
                  y={y - 7}
                  width={Math.max(4, doneW)}
                  height="12"
                  rx="4"
                  className="visual-dot"
                />
              )}
              <text x="452" y={y + 4} textAnchor="end" className="visual-sub">
                {row.topicsCount}t · {row.lectureCount}l
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}

export function StudyPathRoadmapSvg({
  completedIds,
  currentPackNumber,
  packsPerPage,
  onSelectPack
}: {
  completedIds: ReadonlySet<string>;
  currentPackNumber: number;
  packsPerPage: number;
  onSelectPack: (packNumber: number, pageIndex: number) => void;
}) {
  const packs = FOUR_HOUR_MASTERY_PATH.packs;
  const cols = packs.length === 38 ? 8 : packs.length === 28 ? 7 : 9;
  const rows = Math.ceil(packs.length / cols);
  const tileW = 46;
  const tileH = 28;
  const gap = 8;
  const svgHeight = 14 + rows * (tileH + 7);

  return (
    <section className="nonlecture-visual-card" aria-label={`${packs.length}-pack study roadmap overview`}>
      <div className="nonlecture-visual-head">
        <div>
          <strong>{packs.length}-Pack mastery roadmap</strong>
          <small>Select any pack tile to jump straight to its page</small>
        </div>
        <small>Highlighted = Current pack</small>
      </div>
      <div className="roadmap-grid" role="list" aria-label={`Study packs 1 to ${packs.length}`}>
        {packs.map((pack, idx) => {
          const done = pack.lectureIds.filter((id) => completedIds.has(id)).length;
          const full = done === pack.lectureIds.length && done > 0;
          const isCurrent = pack.packNumber === currentPackNumber;
          const targetPage = Math.floor(idx / packsPerPage);
          return (
            <button
              key={pack.id}
              type="button"
              className={`roadmap-pack-pill ${full ? 'done' : done > 0 ? 'partial' : ''} ${isCurrent ? 'current' : ''}`}
              title={`Pack ${pack.packNumber}: ${pack.title} (${done}/${pack.lectureIds.length} complete)`}
              onClick={() => onSelectPack(pack.packNumber, targetPage)}
            >
              <span>P{pack.packNumber}</span>
              <small>
                {done}/{pack.lectureIds.length}
              </small>
            </button>
          );
        })}
      </div>
      <svg
        className="nonlecture-svg"
        viewBox={`0 0 ${cols * (tileW + gap) + 8} ${svgHeight}`}
        role="img"
        aria-label={`Progression strip for ${packs.length} study packs`}
      >
        {packs.map((pack, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const x = 8 + col * (tileW + gap);
          const y = 10 + row * (tileH + 7);
          const done = pack.lectureIds.filter((id) => completedIds.has(id)).length;
          const ratio = done / Math.max(1, pack.lectureIds.length);
          const isCurrent = pack.packNumber === currentPackNumber;
          return (
            <g key={pack.id}>
              <rect
                x={x}
                y={y}
                width={tileW}
                height={tileH}
                rx="5"
                className={isCurrent ? 'visual-card-accent' : 'visual-matrix-cell'}
              />
              {ratio > 0 && (
                <rect
                  x={x + 2}
                  y={y + tileH - 6}
                  width={(tileW - 4) * ratio}
                  height="4"
                  rx="2"
                  className="visual-dot"
                />
              )}
              <text x={x + tileW / 2} y={y + 17} textAnchor="middle" className="visual-sub">
                {pack.packNumber}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}

export function PaperPipelineSvg() {
  return (
    <section className="nonlecture-visual-card compact" aria-label="Paper extraction workflow overview">
      <div className="nonlecture-visual-head">
        <strong>How Paper to Tree works</strong>
        <small>Extracts proofs & maps theorems back to lectures</small>
      </div>
      <svg
        className="nonlecture-svg"
        viewBox="0 0 480 92"
        role="img"
        aria-label="Four-stage pipeline: Source paper, Theorem parsing, Prerequisite DAG, Interactive study tree"
      >
        {[
          { x: 10, title: '1. Source', sub: 'PDF / LaTeX / Text' },
          { x: 128, title: '2. Parse', sub: 'Claim & Lemmas' },
          { x: 246, title: '3. Connect', sub: 'Catalog Prereqs' },
          { x: 364, title: '4. Study', sub: 'Interactive Tree' }
        ].map((step, i) => (
          <g key={step.title}>
            <rect
              x={step.x}
              y="14"
              width="102"
              height="60"
              rx="8"
              className={i === 3 ? 'visual-card-accent' : 'visual-tensor'}
            />
            <text x={step.x + 51} y="39" textAnchor="middle" className="visual-label">
              {step.title}
            </text>
            <text x={step.x + 51} y="57" textAnchor="middle" className="visual-sub">
              {step.sub}
            </text>
            {i < 3 && (
              <path
                d={`M ${step.x + 105} 44 H ${step.x + 123} M ${step.x + 118} 39 L ${step.x + 123} 44 L ${step.x + 118} 49`}
                fill="none"
                className="visual-vector"
              />
            )}
          </g>
        ))}
      </svg>
    </section>
  );
}
