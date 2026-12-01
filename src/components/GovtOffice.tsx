import * as React from "react";

/**
 * Government of Karnataka — Vidhana Soudha chamber components.
 * A richly detailed minister's desk: brass, teak, aged paper,
 * rubber stamps, wax seals, and the dome of the Soudha itself.
 */

/* ============================================================
   MASTHEAD — Government of Karnataka letterhead
   ============================================================ */

export const GovtMasthead = ({ subtitle }: { subtitle?: string }) => (
  <div className="govt-masthead rounded-t-md">
    <div className="flex items-center justify-center gap-4">
      {/* Gandaberunda-inspired emblem */}
      <div className="emblem" aria-hidden>🦅</div>
      <div>
        <div className="title">Government of Karnataka</div>
        <div className="title-kannada">ಕರ್ನಾಟಕ ಸರ್ಕಾರ</div>
        <div className="subtitle">Vidhana Soudha · Bengaluru — 560 001</div>
      </div>
      <div className="emblem" aria-hidden>🏛️</div>
    </div>
    {subtitle && (
      <div className="mt-3 inline-block text-[11px] font-bold text-red-800 uppercase tracking-[0.2em] border-y border-amber-700/40 py-1 px-4">
        {subtitle}
      </div>
    )}
  </div>
);

/* ============================================================
   NAMEPLATE — brass plate on the desk
   ============================================================ */

export const Nameplate = ({ name, designation }: { name: string; designation: string }) => (
  <div className="flex flex-col items-center gap-1.5">
    <div className="nameplate text-sm px-8">{name}</div>
    <div className="text-[10px] uppercase tracking-[0.25em] text-amber-200/60 font-serif">{designation}</div>
  </div>
);

/* ============================================================
   OFFICIAL DOCUMENT — paper with letterhead, file no, seal
   ============================================================ */

export const OfficialDoc = ({
  children,
  fileNo,
  date,
  className = "",
  confidential = false,
}: {
  children: React.ReactNode;
  fileNo?: string;
  date?: string;
  className?: string;
  confidential?: boolean;
}) => (
  <div className={`paper-texture ${className}`}>
    <div className="paper-clip" />
    <div className="flex justify-between items-start mb-4 pb-3 border-b border-amber-900/25">
      <div className="flex items-center gap-2">
        {fileNo && <span className="file-number">File No: {fileNo}</span>}
        <span className="file-number">Diary No: {Math.floor(Math.random() * 9000) + 1000}/FD</span>
      </div>
      <div className="flex items-center gap-3">
        {confidential && <span className="confidential-stamp">Confidential</span>}
        {date && <span className="text-[11px] text-amber-900/60 font-serif italic">{date}</span>}
      </div>
    </div>
    {children}
    <div className="mt-5 pt-3 border-t border-amber-900/25 flex justify-between items-end">
      <div>
        <span className="text-[9px] text-amber-900/50 font-serif uppercase tracking-[0.2em]">
          Finance Department · Government of Karnataka
        </span>
        <div className="karnataka-accent-bar w-32 mt-1" />
      </div>
      <div className="official-seal w-14 h-14 text-[8px] rotate-[-12deg]">
        <span className="relative z-10 leading-tight">Govt of<br/>Karnataka<br/>★</span>
      </div>
    </div>
  </div>
);

/* ============================================================
   FILE FOLDER TAB
   ============================================================ */

export const FileFolderTab = ({
  label,
  active = false,
  onClick,
  color = "amber",
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
  color?: "amber" | "green" | "red" | "blue";
}) => {
  const colors = {
    amber: active ? "bg-amber-700 text-amber-50" : "bg-amber-600/80 text-amber-100 hover:bg-amber-600",
    green: active ? "bg-emerald-800 text-emerald-50" : "bg-emerald-700/80 text-emerald-100 hover:bg-emerald-700",
    red: active ? "bg-red-800 text-red-50" : "bg-red-700/80 text-red-100 hover:bg-red-700",
    blue: active ? "bg-blue-800 text-blue-50" : "bg-blue-700/80 text-blue-100 hover:bg-blue-700",
  };
  return (
    <button
      onClick={onClick}
      className={`file-folder text-sm transition-all ${colors[color]} ${active ? "shadow-lg" : "translate-y-[3px]"}`}
    >
      <span className="relative z-10">📁 {label}</span>
    </button>
  );
};

/* ============================================================
   RUBBER STAMP
   ============================================================ */

export const RubberStamp = ({
  text,
  type = "approved",
  size = "md",
  animate = false,
}: {
  text: string;
  type?: "approved" | "rejected" | "pending" | "noted";
  size?: "sm" | "md" | "lg";
  animate?: boolean;
}) => {
  const colors = {
    approved: "text-emerald-700",
    rejected: "text-red-800",
    pending: "text-amber-700",
    noted: "text-blue-800",
  };
  const rotations: Record<string, string> = {
    approved: "-8deg",
    rejected: "7deg",
    pending: "-3deg",
    noted: "-5deg",
  };
  const sizes = {
    sm: "w-[4.5rem] h-[4.5rem] text-[8px]",
    md: "w-24 h-24 text-[10px]",
    lg: "w-28 h-28 text-xs",
  };
  return (
    <div
      className={`stamp ${colors[type]} ${sizes[size]} ${animate ? "stamp-slam" : ""}`}
      style={{ ["--stamp-rot" as string]: rotations[type] }}
    >
      <span className="text-center leading-tight px-1">{text}</span>
    </div>
  );
};

/* ============================================================
   DESK PANEL — wooden frame
   ============================================================ */

export const DeskPanel = ({
  children,
  title,
  className = "",
}: {
  children: React.ReactNode;
  title?: string;
  className?: string;
}) => (
  <div className={`desk-panel p-6 ${className}`}>
    {title && (
      <div className="mb-4 pb-3 border-b border-amber-200/15 flex items-center justify-between">
        <h3 className="text-amber-100 font-serif text-lg tracking-wide">{title}</h3>
        <div className="drawer-handle" />
      </div>
    )}
    {children}
  </div>
);

/* ============================================================
   BRASS PLAQUE
   ============================================================ */

export const BrassPlaque = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`brass-plaque text-center ${className}`}>{children}</div>
);

/* ============================================================
   AGED PAPER with stains
   ============================================================ */

export const AgedPaper = ({
  children,
  className = "",
  stains = true,
  ledger = false,
}: {
  children: React.ReactNode;
  className?: string;
  stains?: boolean;
  ledger?: boolean;
}) => (
  <div className={`${ledger ? "ledger-paper" : "paper-texture"} rounded-sm p-6 relative ${className}`}>
    {stains && (
      <>
        <div className="coffee-stain top-6 right-10 w-16 h-16" />
        <div className="coffee-stain bottom-10 left-16 w-12 h-12 opacity-70" />
      </>
    )}
    <div className="relative z-10">{children}</div>
  </div>
);

/* ============================================================
   TYPEWRITER TEXT
   ============================================================ */

export const TypewriterText = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`typewriter ${className}`}>{children}</div>
);

/* ============================================================
   KARNATAKA FLAG
   ============================================================ */

export const KarnatakaFlag = ({ className = "" }: { className?: string }) => (
  <div className={`karnataka-accent-bar ${className}`} />
);

/* ============================================================
   DESK DRAWER
   ============================================================ */

export const DeskDrawer = ({ label, children }: { label: string; children?: React.ReactNode }) => (
  <div className="drawer-panel p-4">
    <div className="flex items-center justify-between mb-3">
      <span className="text-[10px] uppercase tracking-[0.25em] text-amber-200/70 font-serif">{label}</span>
      <div className="drawer-handle" />
    </div>
    {children}
  </div>
);

/* ============================================================
   DESK ACCESSORIES — decorative items around the chamber
   ============================================================ */

/** Black bakelite telephone — the classic government office phone */
export const Telephone = ({ className = "" }: { className?: string }) => (
  <div className={`relative ${className}`} aria-hidden>
    {/* Base */}
    <div className="w-24 h-14 bg-gradient-to-b from-stone-800 to-stone-950 rounded-t-2xl rounded-b-md shadow-xl border border-stone-700 relative">
      {/* Dial */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-stone-600 border-2 border-stone-500 shadow-inner flex items-center justify-center">
        <div className="w-4 h-4 rounded-full bg-stone-800" />
      </div>
    </div>
    {/* Handset resting on top */}
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-5 bg-gradient-to-b from-stone-700 to-stone-900 rounded-full shadow-lg border border-stone-600" />
  </div>
);

/** Newspaper — folded, on the corner of the desk */
export const Newspaper = ({ className = "" }: { className?: string }) => (
  <div className={`relative ${className}`} aria-hidden>
    <div className="paper-texture w-28 h-36 rounded-sm p-2 rotate-[4deg] shadow-lg">
      <div className="text-[7px] font-serif font-bold text-amber-900 border-b border-amber-900/30 pb-0.5 text-center">
        Deccan Herald
      </div>
      <div className="mt-1 space-y-1">
        <div className="h-1 bg-amber-900/20 rounded w-full" />
        <div className="h-1 bg-amber-900/20 rounded w-5/6" />
        <div className="h-1 bg-amber-900/20 rounded w-full" />
        <div className="h-6 bg-amber-900/15 rounded mt-1" />
        <div className="h-1 bg-amber-900/20 rounded w-4/6" />
        <div className="h-1 bg-amber-900/20 rounded w-full" />
      </div>
    </div>
  </div>
);

/** Reading spectacles */
export const Spectacles = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center ${className}`} aria-hidden>
    <div className="w-9 h-7 rounded-full border-[3px] border-amber-900/70 bg-amber-100/10 shadow-md" />
    <div className="w-5 h-[3px] bg-amber-900/70 -mx-0.5" />
    <div className="w-9 h-7 rounded-full border-[3px] border-amber-900/70 bg-amber-100/10 shadow-md" />
    <div className="w-6 h-[3px] bg-amber-900/70 rotate-[20deg] ml-0" />
    <div className="w-6 h-[3px] bg-amber-900/70 rotate-[-20deg]" />
  </div>
);

/** Ink bottle with quill */
export const InkBottle = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-10 h-14 ${className}`} aria-hidden>
    <div className="absolute bottom-0 w-10 h-9 bg-gradient-to-b from-blue-950 via-blue-900 to-blue-950 rounded-md border border-blue-800 shadow-lg" />
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-4 h-4 bg-amber-900 rounded-t-sm" />
    {/* Quill */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-1 h-8 bg-amber-100 rotate-[15deg] rounded-t-full shadow" />
    <div className="absolute bottom-10 left-[55%] w-3 h-6 bg-amber-50/80 rotate-[30deg] rounded-t-[50%] origin-bottom" />
  </div>
);

/** Pen holder with pens and a pencil */
export const PenHolder = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-12 h-16 ${className}`} aria-hidden>
    <div className="absolute bottom-9 left-1 w-2 h-8 bg-red-800 rounded-t-full -rotate-12 shadow" />
    <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-2 h-10 bg-blue-900 rounded-t-full shadow" />
    <div className="absolute bottom-9 right-1 w-2 h-7 bg-amber-700 rounded-t-full rotate-12 shadow" />
    <div className="absolute bottom-9 left-[30%] w-1.5 h-6 bg-yellow-500 rounded-t-full rotate-6 shadow" />
    <div className="absolute bottom-0 w-12 h-8 bg-gradient-to-b from-amber-800 via-amber-900 to-amber-950 rounded-md border border-amber-700 shadow-xl" />
  </div>
);

/** Stack of manila files */
export const FileStack = ({ count = 4, className = "" }: { count?: number; className?: string }) => (
  <div className={`relative w-20 h-24 ${className}`} aria-hidden>
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="absolute w-20 h-6 rounded-sm shadow-md"
        style={{
          bottom: `${i * 5}px`,
          transform: `rotate(${(i - count / 2) * 2.5}deg)`,
          background: `linear-gradient(160deg, hsl(${35 + i * 4}, 45%, ${62 - i * 4}%), hsl(${32 + i * 4}, 40%, ${52 - i * 4}%))`,
          zIndex: i,
        }}
      />
    ))}
    <div className="absolute top-0 left-2 w-8 h-2 bg-amber-100/80 rounded-t-sm shadow" />
  </div>
);

/** Brass paperweight */
export const Paperweight = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-14 h-10 ${className}`} aria-hidden>
    <div className="absolute bottom-0 w-14 h-5 bg-gradient-to-b from-slate-400 to-slate-600 rounded-full shadow-lg border border-slate-500" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-8 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 rounded-full shadow-md border border-amber-500" />
    <div className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[9px]">🏛️</div>
  </div>
);

/** Desk calendar showing the fiscal year */
export const DeskCalendar = ({ month, year, className = "" }: { month: string; year: string; className?: string }) => (
  <div className={`paper-texture rounded-sm p-2 w-24 text-center shadow-lg rotate-[-3deg] ${className}`} aria-hidden>
    <div className="bg-red-800 text-amber-50 text-[10px] font-bold py-1 rounded-t-sm -mx-2 -mt-2 mb-1.5 font-serif uppercase tracking-wider">
      {month}
    </div>
    <div className="text-3xl font-serif font-bold text-amber-900">{year}</div>
    <div className="text-[8px] text-amber-900/60 font-serif">FY {year}–{String(parseInt(year) + 1).slice(2)}</div>
    <div className="karnataka-accent-bar mt-1.5" />
  </div>
);

/** Signature line */
export const SignatureLine = ({ label, className = "" }: { label: string; className?: string }) => (
  <div className={`mt-6 pt-1.5 border-t border-amber-900/30 w-52 ${className}`}>
    <div className="text-[10px] text-amber-900/60 font-serif italic">{label}</div>
  </div>
);

/** Wax seal */
export const WaxSeal = ({ color = "red", className = "" }: { color?: "red" | "gold" | "green"; className?: string }) => {
  const gradients = {
    red: "from-red-700 via-red-800 to-red-950",
    gold: "from-amber-500 via-amber-600 to-amber-800",
    green: "from-emerald-600 via-emerald-700 to-emerald-900",
  };
  return (
    <div className={`wax-seal w-11 h-11 bg-gradient-to-br ${gradients[color]} ${className}`} aria-hidden />
  );
};

/* ============================================================
   VIDHANA SOUDHA BACKDROP — dome & columns behind the desk
   ============================================================ */

export const VidhanaBackdrop = () => (
  <div className="vidhana-backdrop" aria-hidden>
    <div className="dome" />
    <div className="columns">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ height: `${180 + (i % 2) * 20}px` }} />
      ))}
    </div>
  </div>
);

/* ============================================================
   DESK SCENE — full chamber wrapper with lamp glow and accessories
   ============================================================ */

export const DeskScene = ({ children }: { children: React.ReactNode }) => (
  <div className="relative min-h-screen">
    <VidhanaBackdrop />
    {/* Warm lamp glow overlay */}
    <div className="lamp-glow fixed top-0 left-0 w-[600px] h-[400px] pointer-events-none z-0"
      style={{ background: "radial-gradient(ellipse at top left, rgba(255,214,140,0.10) 0%, transparent 70%)" }}
      aria-hidden
    />
    {/* Desk accessories — visible on large screens */}
    <div className="fixed top-6 left-6 z-10 hidden xl:block opacity-80 hover:opacity-100 transition-opacity" aria-hidden>
      <InkBottle />
    </div>
    <div className="fixed top-6 right-6 z-10 hidden xl:flex items-end gap-5 opacity-80 hover:opacity-100 transition-opacity" aria-hidden>
      <PenHolder />
      <Spectacles className="mb-1 rotate-[8deg]" />
    </div>
    <div className="fixed bottom-8 left-6 z-10 hidden xl:block opacity-70 hover:opacity-100 transition-opacity" aria-hidden>
      <FileStack count={5} />
    </div>
    <div className="fixed bottom-8 right-6 z-10 hidden xl:flex items-end gap-6 opacity-70 hover:opacity-100 transition-opacity" aria-hidden>
      <Newspaper />
      <Telephone />
    </div>
    <div className="fixed bottom-24 right-32 z-10 hidden xl:block opacity-70 hover:opacity-100 transition-opacity" aria-hidden>
      <Paperweight />
    </div>
    <div className="fixed top-24 right-8 z-10 hidden xl:block opacity-80" aria-hidden>
      <DeskCalendar month="March" year="2024" />
    </div>
    <div className="relative z-10">{children}</div>
  </div>
);
