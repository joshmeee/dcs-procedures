import type { Procedure } from "./types";

const escapeCell = (value: string) => value.replace(/\t/g, " ").replace(/\r?\n/g, "<br>");

export const downloadText = (filename: string, text: string, type = "text/plain;charset=utf-8") => {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

export const exportProcedureCards = (procedures: Procedure[], filename?: string) => {
  const rows = procedures.flatMap((procedure) =>
    procedure.flashcards.map((card) => [
      escapeCell(`${procedure.title}: ${card.front}`),
      escapeCell(card.back),
      procedure.module,
      procedure.category,
    ]),
  );
  const tsv = rows.map((row) => row.join("\t")).join("\n");
  downloadText(filename ?? `dcs-${procedures[0]?.module ?? "procedures"}-procedure-cards.tsv`, tsv, "text/tab-separated-values;charset=utf-8");
};

export const printPdf = () => {
  window.print();
};

export const exportKneeboardPng = async (procedure: Procedure) => {
  const width = 768;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#0b1014";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#f4f7f8";
  ctx.font = "700 34px Arial";
  wrapText(ctx, procedure.title.toUpperCase(), 42, 70, 690, 40);

  ctx.fillStyle = procedure.severity === "critical" ? "#ffb44c" : "#52d6ff";
  ctx.font = "700 20px Arial";
  ctx.fillText(`${procedure.category.toUpperCase()} / ${procedure.verification.toUpperCase()}`, 42, 150);

  ctx.fillStyle = "#b8c4ca";
  ctx.font = "18px Arial";
  wrapText(ctx, procedure.summary, 42, 195, 690, 28);

  let y = 300;
  procedure.notes.forEach((note) => {
    ctx.fillStyle = note.level === "warning" ? "#ffb44c" : "#52d6ff";
    ctx.font = "700 18px Arial";
    ctx.fillText(note.level.toUpperCase(), 42, y);
    ctx.fillStyle = "#f4f7f8";
    ctx.font = "18px Arial";
    y = wrapText(ctx, note.text, 155, y, 560, 26) + 18;
  });

  y += 12;
  procedure.steps.forEach((step, index) => {
    ctx.fillStyle = "#f4f7f8";
    ctx.font = "700 22px Arial";
    ctx.fillText(`${index + 1}.`, 42, y);
    ctx.font = "22px Arial";
    y = wrapText(ctx, step.text, 88, y, 620, 30) + 20;
    step.branches?.forEach((branch) => {
      ctx.fillStyle = "#52d6ff";
      ctx.font = "18px Arial";
      y = wrapText(ctx, `> ${branch.label}: ${branch.next ?? ""}`, 110, y, 580, 24) + 10;
    });
  });

  ctx.fillStyle = "#61717a";
  ctx.font = "16px Arial";
  wrapText(ctx, `Source: ${procedure.sourceRef}`, 42, 970, 690, 22);

  const url = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = url;
  link.download = `${procedure.id}-kneeboard.png`;
  link.click();
};

const wrapText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) => {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  words.forEach((word) => {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  });
  ctx.fillText(line, x, currentY);
  return currentY;
};
