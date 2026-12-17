/** One row in an exercise table. */
export interface Exercise {
  name: string;
  /** Second column, e.g. "30 sec", "3x8", "2 min : 1 min". Left out = blank cell. */
  dose?: string;
  /** Third column, e.g. "Each Side", "—". Left out = blank cell. */
  weight?: string;
  /** YouTube video id. When set, tapping the exercise plays the demo. */
  video?: string;
}

/** A numbered block (table) inside a column, e.g. "Prep" or "Intervals (2 sets)". */
export interface ExerciseBlock {
  title: string;
  /** Rest note shown beside the block title, e.g. "Rest 3 min · Between Rounds". */
  rest?: string;
  /** Table header labels, e.g. ["Exercise", "Sets x Time", "%/WT"]. */
  columns: [string, string, string];
  rows: Exercise[];
}

/** A column on a session page, e.g. "Warm up" or "Main set". Blocks are numbered by position. */
export interface Column {
  title: string;
  subtitle?: string;
  blocks: ExerciseBlock[];
}

/** One tab on a block's board, e.g. "Week 1" or "Gym Accessories". */
export interface Session {
  id: string;
  tab: string;
  /** Shorter tab label used on phones, e.g. "Wk1". Falls back to `tab`. */
  tabShort?: string;
  tabSub?: string;
  /** Shown in the "Date" chip in the banner. */
  date?: string;
  /** Shown in the "Session" chip in the banner. */
  focus?: string;
  /** Note shown on the right of the footer. */
  foot?: string;
  /** Column layout: "solo" = 1 column, default = 2, "trio" = 3. */
  layout?: "solo" | "trio";
  /** Push this tab to the right-hand end of the tab bar. */
  alignRight?: boolean;
  columns: Column[];
}

/** A training block: one landing-page tile and one board. */
export interface Block {
  /** URL segment: /blocks/<slug>/ */
  slug: string;
  number: number;
  name: string;
  sessions: Session[];
}
