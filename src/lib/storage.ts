import type { Report } from "./analyze";

/*
 * Reports live only in this browser (localStorage). The resume text itself is never
 * stored or sent anywhere — only the analysis results.
 */
const REPORTS_KEY = "resumeiq.reports.v1";
const PROGRESS_KEY = "resumeiq.progress.v1";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the current session still works */
  }
}

let memoryReports: Report[] | null = null;

export function listReports(): Report[] {
  memoryReports ??= read<Report[]>(REPORTS_KEY, []);
  return memoryReports;
}

export function getReport(id: string) {
  return listReports().find((r) => r.id === id) ?? null;
}

export function saveReport(report: Report) {
  memoryReports = [report, ...listReports()].slice(0, 50);
  write(REPORTS_KEY, memoryReports);
}

export function deleteReport(id: string) {
  memoryReports = listReports().filter((r) => r.id !== id);
  write(REPORTS_KEY, memoryReports);
  const progress = read<Record<string, string[]>>(PROGRESS_KEY, {});
  delete progress[id];
  write(PROGRESS_KEY, progress);
}

export function clearReports() {
  memoryReports = [];
  write(REPORTS_KEY, []);
  write(PROGRESS_KEY, {});
}

export function getProgress(reportId: string): string[] {
  return read<Record<string, string[]>>(PROGRESS_KEY, {})[reportId] ?? [];
}

export function setProgress(reportId: string, done: string[]) {
  const all = read<Record<string, string[]>>(PROGRESS_KEY, {});
  all[reportId] = done;
  write(PROGRESS_KEY, all);
}
