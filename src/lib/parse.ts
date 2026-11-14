export const MAX_FILE_BYTES = 5 * 1024 * 1024;

export interface ParsedResume {
  text: string;
  pages: number | null;
  format: "PDF" | "DOCX" | "TXT";
}

export class ParseError extends Error {}

function extensionOf(name: string) {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot + 1).toLowerCase();
}

/** Checks extension, size and the file's real signature (not just its name). */
export async function validateFile(file: File): Promise<ParsedResume["format"]> {
  const ext = extensionOf(file.name);
  if (!["pdf", "docx", "txt"].includes(ext)) {
    throw new ParseError("Please upload a PDF, DOCX or TXT file.");
  }
  if (file.size === 0) throw new ParseError("This file is empty.");
  if (file.size > MAX_FILE_BYTES) throw new ParseError("Files must be 5 MB or smaller.");

  const head = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  if (ext === "pdf") {
    const isPdf = String.fromCharCode(...head) === "%PDF-";
    if (!isPdf) throw new ParseError("This file has a .pdf name but isn't a valid PDF.");
    return "PDF";
  }
  if (ext === "docx") {
    const isZip = head[0] === 0x50 && head[1] === 0x4b;
    if (!isZip) throw new ParseError("This file has a .docx name but isn't a valid Word document.");
    return "DOCX";
  }
  return "TXT";
}

async function readPdf(file: File): Promise<ParsedResume> {
  const pdfjs = await import("pdfjs-dist");
  const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;

  const task = pdfjs.getDocument({ data: await file.arrayBuffer() });
  const doc = await task.promise;
  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    let out = "";
    for (const item of content.items) {
      if (!("str" in item)) continue;
      out += item.str;
      out += item.hasEOL ? "\n" : item.str.endsWith(" ") ? "" : " ";
    }
    pages.push(out);
  }
  const pageCount = doc.numPages;
  await task.destroy();
  return { text: pages.join("\n"), pages: pageCount, format: "PDF" };
}

async function readDocx(file: File): Promise<ParsedResume> {
  const mammoth = await import("mammoth");
  const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return { text: result.value, pages: null, format: "DOCX" };
}

export async function parseResume(file: File): Promise<ParsedResume> {
  const format = await validateFile(file);
  try {
    if (format === "PDF") return await readPdf(file);
    if (format === "DOCX") return await readDocx(file);
    return { text: await file.text(), pages: null, format };
  } catch (err) {
    if (err instanceof ParseError) throw err;
    throw new ParseError("We couldn't read this file. It may be password-protected or damaged.");
  }
}
