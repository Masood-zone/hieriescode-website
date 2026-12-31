type Verdict = "runs" | "asks" | "refused";
const styles: Record<Verdict, string> = {
  runs: "bg-gold-tint text-success",
  asks: "bg-gold-tint text-gold-text",
  refused: "bg-surface-alt text-danger",
};
/** From src/permissions.js in the CLI. Order: Auto, Manual, Plan, UltraCode. */
const rows: [string, Verdict, Verdict, Verdict, Verdict][] = [
  ["Read and search project files", "runs", "asks", "runs", "runs"],
  ["Edit files in the project", "runs", "asks", "refused", "runs"],
  ["Read-only commands (git status, ls)", "runs", "asks", "runs", "runs"],
  ["Other safe commands (npm test)", "runs", "asks", "refused", "runs"],
  ["Risky or unknown commands", "asks", "asks", "refused", "runs"],
  ["Web search and fetch", "runs", "asks", "runs", "runs"],
  [".env files", "refused", "refused", "refused", "runs"],
];

export function ModeTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-surface" tabIndex={0} role="region" aria-label="What each permission mode does">
      <table className="w-full min-w-[600px] text-left">
        <thead className="border-b border-line bg-surface-alt text-label">
          <tr>{["Action", "Auto (default)", "Manual", "Plan", "UltraCode"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line text-body">
          {rows.map(([label, ...verdicts]) => (
            <tr key={label}>
              <th scope="row" className="px-4 py-3 font-normal">{label}</th>
              {verdicts.map((v, i) => <td key={i} className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-label font-medium ${styles[v]}`}>{v}</span></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
