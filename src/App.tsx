import { useMemo, useState } from "react";
import { BookOpen, Search, ShieldAlert } from "lucide-react";
import { modules } from "./data/modules";
import { extractionRules, moduleBacklogSeeds, sourceDiscoveryChannels, sourceTiers } from "./data/source-guides";
import { ProcedureView } from "./components/ProcedureView";

const firstModule = modules[0];

export const App = () => {
  const [activeId, setActiveId] = useState(firstModule.procedures[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const [checkedByProcedure, setCheckedByProcedure] = useState<Record<string, string[]>>({});

  const procedures = firstModule.procedures;
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return procedures;
    return procedures.filter((procedure) =>
      [procedure.title, procedure.category, procedure.summary, procedure.tags.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }, [procedures, query]);

  const active = procedures.find((procedure) => procedure.id === activeId) ?? procedures[0];
  const checked = new Set(checkedByProcedure[active.id] ?? []);

  const toggleStep = (stepId: string) => {
    setCheckedByProcedure((current) => {
      const existing = new Set(current[active.id] ?? []);
      if (existing.has(stepId)) existing.delete(stepId);
      else existing.add(stepId);
      return { ...current, [active.id]: [...existing] };
    });
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <ShieldAlert size={28} />
          <div>
            <strong>DCS Procedures</strong>
            <span>{firstModule.name}</span>
          </div>
        </div>

        <label className="search">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search emergency procedures" />
        </label>

        <nav className="procedure-list" aria-label="Procedures">
          {filtered.map((procedure) => (
            <button
              key={procedure.id}
              type="button"
              className={procedure.id === active.id ? "active" : ""}
              onClick={() => setActiveId(procedure.id)}
            >
              <span>{procedure.category}</span>
              <strong>{procedure.title}</strong>
              <em>{procedure.verification}</em>
            </button>
          ))}
        </nav>

        <section className="source-drawer" aria-label="Source strategy">
          <div className="source-title">
            <BookOpen size={17} />
            <strong>Research Stack</strong>
          </div>
          <div className="source-counts">
            {sourceTiers.map((tier) => (
              <span key={tier.tier}>{tier.tier}</span>
            ))}
          </div>
          <details>
            <summary>Sources for {firstModule.shortName}</summary>
            {firstModule.sources.map((source) => (
              <a key={source.id} href={source.url} target="_blank" rel="noreferrer">
                <strong>{source.title}</strong>
                <span>{source.reliability} / {source.kind}</span>
              </a>
            ))}
          </details>
          <details>
            <summary>Extraction rules</summary>
            <ul>
              {extractionRules.slice(0, 4).map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </details>
          <details>
            <summary>Discovery channels</summary>
            <ul>
              {sourceDiscoveryChannels.slice(0, 5).map((source) => (
                <li key={source.channel}>{source.channel}</li>
              ))}
            </ul>
          </details>
          <details>
            <summary>Module backlog</summary>
            <ul>
              {moduleBacklogSeeds.slice(0, 8).map((module) => (
                <li key={module}>{module}</li>
              ))}
            </ul>
          </details>
        </section>
      </aside>

      {active ? (
        <ProcedureView
          procedure={active}
          allProcedures={procedures}
          checked={checked}
          onToggle={toggleStep}
          onReset={() => setCheckedByProcedure((current) => ({ ...current, [active.id]: [] }))}
        />
      ) : null}
    </div>
  );
};
