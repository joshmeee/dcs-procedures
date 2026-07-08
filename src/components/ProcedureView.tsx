import { AlertTriangle, CheckCircle2, Download, FileText, Printer, RotateCcw } from "lucide-react";
import type { Procedure } from "../lib/types";
import { exportKneeboardPng, exportProcedureCards, printPdf } from "../lib/exporters";

type Props = {
  procedure: Procedure;
  moduleName: string;
  checked: Set<string>;
  allProcedures: Procedure[];
  catalogProcedures: Procedure[];
  onToggle: (stepId: string) => void;
  onReset: () => void;
};

export const ProcedureView = ({ procedure, moduleName, checked, allProcedures, catalogProcedures, onToggle, onReset }: Props) => {
  const complete = procedure.steps.length > 0 && procedure.steps.every((step) => checked.has(step.id));

  return (
    <main className="procedure-shell">
      <section className="procedure-main">
        <div className="procedure-heading">
          <div>
            <p className="module-label">{procedure.module.toUpperCase()}</p>
            <h1>{procedure.title}</h1>
            <p className="module-name">{moduleName}</p>
            <p>{procedure.summary}</p>
          </div>
          <div className={`severity ${procedure.severity}`}>{procedure.severity}</div>
        </div>

        <div className={`source-status ${procedure.verification}`}>
          <AlertTriangle size={18} />
          <span>{procedure.verification === "source-checked" ? "Source checked" : "Not source checked"}</span>
          <strong>{procedure.sourceRef}</strong>
        </div>

        {procedure.citations.length ? (
          <div className="citation-strip">
            <strong>Procedure citations</strong>
            {procedure.citations.map((citation) => (
              <span key={`${citation.sourceId}-${citation.locator}`}>
                {citation.sourceId} / {citation.locator}
              </span>
            ))}
          </div>
        ) : null}

        <div className="notes">
          {procedure.notes.map((note) => (
            <article key={`${note.level}-${note.text}`} className={`note ${note.level}`}>
              <strong>{note.level}</strong>
              <span>{note.text}</span>
            </article>
          ))}
        </div>

        <ol className="steps">
          {procedure.steps.map((step, index) => (
            <li key={step.id} className={checked.has(step.id) ? "done" : ""}>
              <button type="button" onClick={() => onToggle(step.id)} aria-label={`Toggle step ${index + 1}`}>
                <CheckCircle2 size={22} />
              </button>
              <div>
                <div className="step-meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <em>{step.kind}</em>
                  <em>{step.confidence} confidence</em>
                </div>
                <p>{step.text}</p>
                {step.branches ? (
                  <div className="branches">
                    {step.branches.map((branch) => (
                      <button key={branch.label} type="button">
                        {branch.label}
                        {branch.next ? <span>{branch.next}</span> : null}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <aside className="export-panel">
        <div className="completion">
          <span>{complete ? "complete" : `${checked.size}/${procedure.steps.length}`}</span>
          <p>Checklist progress</p>
        </div>
        <button type="button" onClick={onReset}>
          <RotateCcw size={18} />
          Reset checks
        </button>
        <button type="button" onClick={printPdf}>
          <Printer size={18} />
          Print / PDF
        </button>
        <button type="button" onClick={() => exportProcedureCards(allProcedures)}>
          <FileText size={18} />
          Export module cards
        </button>
        <button type="button" onClick={() => exportProcedureCards(catalogProcedures, "dcs-all-procedure-cards.tsv")}>
          <FileText size={18} />
          Export all cards
        </button>
        <button type="button" onClick={() => exportKneeboardPng(procedure)}>
          <Download size={18} />
          Export kneeboard PNG
        </button>
        <div className="export-help">
          <strong>Kneeboard target</strong>
          <p>Save PNGs into your DCS kneeboard aircraft folder after review. This app does not write to Saved Games automatically.</p>
        </div>
      </aside>
    </main>
  );
};
