import { createPortal } from "react-dom";
import { X, Trash2, Maximize2 } from "lucide-react";

// Renders the parsed registration rows of an event submission.
// - S.NO column (if present) is renumbered from 1 for display.
// - onDeleteRow(rowIndex) enables a per-row delete button.
export function EventRegTable({ reg, onDeleteRow, deletingRow }) {
  if (!reg || !reg.headers) return null;
  const snoIdx = reg.headers.findIndex(h => /^s\.?\s*no/i.test(String(h || "").trim()));
  return (
    <table className="w-full text-xs">
      <thead className="sticky top-0 bg-[#0c1a2c]">
        <tr className="text-white/40 uppercase tracking-wider">
          {reg.headers.map((h, i) => (
            <th key={i} className="text-left px-3 py-2 font-bold whitespace-nowrap">{h || "—"}</th>
          ))}
          {onDeleteRow && <th className="px-3 py-2" />}
        </tr>
      </thead>
      <tbody>
        {(reg.rows || []).map((row, ri) => (
          <tr key={ri} className="border-t border-white/5 text-white/70 hover:bg-white/[0.03]">
            {reg.headers.map((_, ci) => (
              <td key={ci} className="px-3 py-2 whitespace-nowrap">
                {ci === snoIdx ? ri + 1 : (row[ci] || "—")}
              </td>
            ))}
            {onDeleteRow && (
              <td className="px-3 py-2 text-right">
                <button onClick={() => onDeleteRow(ri)} disabled={deletingRow === ri}
                  className="p-1.5 rounded-lg text-white/30 hover:text-rose-400 hover:bg-rose-500/10 transition-colors disabled:opacity-40" title="Delete this registration">
                  {deletingRow === ri
                    ? <span className="h-3.5 w-3.5 border-2 border-white/20 border-t-white/60 rounded-full animate-spin inline-block" />
                    : <Trash2 className="h-3.5 w-3.5" />}
                </button>
              </td>
            )}
          </tr>
        ))}
        {(reg.rows || []).length === 0 && (
          <tr><td colSpan={reg.headers.length + (onDeleteRow ? 1 : 0)} className="px-3 py-6 text-center text-white/30">No registrations.</td></tr>
        )}
      </tbody>
    </table>
  );
}

export function FullscreenButton({ onClick }) {
  return (
    <button onClick={onClick} className="p-2 rounded-lg text-white/40 hover:text-secondary hover:bg-secondary/10 transition-colors" title="View full screen">
      <Maximize2 className="h-4 w-4" />
    </button>
  );
}

// Fullscreen modal for viewing all details comfortably.
export function EventRegFullscreen({ reg, subtitle, onClose, onDeleteRow, deletingRow }) {
  if (!reg) return null;
  return createPortal(
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex flex-col p-3 sm:p-6" onClick={onClose}>
      <div className="bg-[#0c1a2c] border border-white/10 rounded-2xl flex flex-col flex-1 min-h-0 overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-white/10 flex-shrink-0">
          <div className="min-w-0">
            <h3 className="text-white font-bold truncate">{reg.event_name}</h3>
            <p className="text-white/40 text-xs mt-0.5 truncate">
              {subtitle ? subtitle + " · " : ""}{reg.original_name} · {(reg.rows || []).length} registration(s)
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-white/50 hover:text-white transition-colors flex-shrink-0" title="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 min-h-0 overflow-auto">
          <EventRegTable reg={reg} onDeleteRow={onDeleteRow} deletingRow={deletingRow} />
        </div>
      </div>
    </div>,
    document.body
  );
}
