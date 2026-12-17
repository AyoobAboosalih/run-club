import type { Block, Session } from "../types";
import { gymAccessories } from "../gym-accessories";

// Starting point: a copy of block 1. Edit the weeks below for the 3 min intervals.
export const weeks: Session[] = [
  {
    id: "week-1",
    tab: "Week 1",
    tabShort: "Wk1",
    focus: "Week 1",
    columns: [
      {
        title: "Warm up",
        blocks: [
          {
            title: "Prep",
            columns: ["Exercise", "Sets x Time", "%/WT"],
            rows: [
              { name: "1 Lap Jog", weight: "—" },
              { name: "Split Stance Heel Hover Iso", dose: "30 sec", weight: "Each Side" },
              { name: "Hamstring Bridge", dose: "30 sec", weight: "—" },
            ],
          },
          {
            title: "Dynamic Stretches",
            columns: ["Exercise", "Sets x Reps", "%/WT"],
            rows: [
              { name: "Knee hugs", weight: "—" },
              { name: "Ankle Sweeps", weight: "—" },
              { name: "Lunge & Twist", weight: "—" },
              { name: "Lunge & Reach", weight: "—" },
            ],
          },
          {
            title: "Plyos (2 sets each)",
            columns: ["Exercise", "Sets x Reps", "%/WT"],
            rows: [
              { name: "Pogo Hops", dose: "20", weight: "—" },
              { name: "Pogo Jumps", dose: "10", weight: "—" },
              { name: "High Knees", dose: "1 Length", weight: "—" },
              { name: "Butt Kicks (Knees up)", dose: "1 Length", weight: "—" },
              { name: "Straight Leg Bounds", dose: "1 Length", weight: "For Frequency" },
              { name: "Straight Leg Bounds", dose: "1 Length", weight: "For Length" },
            ],
          },
        ],
      },
      {
        title: "Main set",
        subtitle: "Day 1",
        blocks: [
          {
            title: "Intervals (2 sets)",
            rest: "Rest 3 min · Between Rounds",
            columns: ["Exercise", "Work : Active Jog", "Rounds"],
            rows: [
              { name: "Moderate - High Intensity pace", dose: "3 min : 1 min", weight: "3" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "week-2",
    tab: "Week 2",
    tabShort: "Wk2",
    focus: "Week 2",
    columns: [
      {
        title: "Warm up",
        blocks: [
          {
            title: "Prep",
            columns: ["Exercise", "Sets x Time", "%/WT"],
            rows: [
              { name: "1 Lap Jog", weight: "—" },
              { name: "Split Stance Heel Hover Iso", dose: "30 sec", weight: "Each Side" },
              { name: "Hamstring Bridge", dose: "30 sec", weight: "—" },
            ],
          },
          {
            title: "Dynamic Stretches",
            columns: ["Exercise", "Sets x Reps", "%/WT"],
            rows: [
              { name: "Knee hugs", weight: "—" },
              { name: "Ankle Sweeps", weight: "—" },
              { name: "Lunge & Twist", weight: "—" },
              { name: "Lunge & Reach", weight: "—" },
            ],
          },
          {
            title: "Plyos (2 sets each)",
            columns: ["Exercise", "Sets x Reps", "%/WT"],
            rows: [
              { name: "Pogo Hops", dose: "20", weight: "—" },
              { name: "Pogo Jumps", dose: "10", weight: "—" },
              { name: "High Knees", dose: "1 Length", weight: "—" },
              { name: "Butt Kicks (Knees up)", dose: "1 Length", weight: "—" },
              { name: "Straight Leg Bounds", dose: "1 Length", weight: "For Frequency" },
              { name: "Straight Leg Bounds", dose: "1 Length", weight: "For Length" },
            ],
          },
        ],
      },
      {
        title: "Main set",
        subtitle: "Day 1",
        blocks: [
          {
            title: "Intervals (2 sets)",
            rest: "Rest 3 min · Between Rounds",
            columns: ["Exercise", "Work : Active Jog", "Rounds"],
            rows: [
              { name: "Moderate - High Intensity pace", dose: "3 min : 1 min", weight: "3" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "week-3",
    tab: "Week 3",
    tabShort: "Wk3",
    focus: "Week 3",
    columns: [
      {
        title: "Warm up",
        blocks: [
          {
            title: "Prep",
            columns: ["Exercise", "Sets x Time", "%/WT"],
            rows: [
              { name: "1 Lap Jog", weight: "—" },
              { name: "Split Stance Heel Hover Iso", dose: "30 sec", weight: "Each Side" },
              { name: "Hamstring Bridge", dose: "30 sec", weight: "—" },
            ],
          },
          {
            title: "Dynamic Stretches",
            columns: ["Exercise", "Sets x Reps", "%/WT"],
            rows: [
              { name: "Knee hugs", weight: "—" },
              { name: "Ankle Sweeps", weight: "—" },
              { name: "Lunge & Twist", weight: "—" },
              { name: "Lunge & Reach", weight: "—" },
            ],
          },
          {
            title: "Plyos (2 sets each)",
            columns: ["Exercise", "Sets x Reps", "%/WT"],
            rows: [
              { name: "Pogo Hops", dose: "20", weight: "—" },
              { name: "Pogo Jumps", dose: "10", weight: "—" },
              { name: "High Knees", dose: "1 Length", weight: "—" },
              { name: "Butt Kicks (Knees up)", dose: "1 Length", weight: "—" },
              { name: "Straight Leg Bounds", dose: "1 Length", weight: "For Frequency" },
              { name: "Straight Leg Bounds", dose: "1 Length", weight: "For Length" },
            ],
          },
        ],
      },
      {
        title: "Main set",
        subtitle: "Day 1",
        blocks: [
          {
            title: "Intervals (2 sets)",
            rest: "Rest 3 min · Between Rounds",
            columns: ["Exercise", "Work : Active Jog", "Rounds"],
            rows: [
              { name: "Moderate - High Intensity pace", dose: "3 min : 1 min", weight: "3" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "week-4",
    tab: "Week 4",
    tabShort: "Wk4",
    focus: "Week 4",
    columns: [
      {
        title: "Warm up",
        blocks: [
          {
            title: "Prep",
            columns: ["Exercise", "Sets x Time", "%/WT"],
            rows: [
              { name: "1 Lap Jog", weight: "—" },
              { name: "Split Stance Heel Hover Iso", dose: "30 sec", weight: "Each Side" },
              { name: "Hamstring Bridge", dose: "30 sec", weight: "—" },
            ],
          },
          {
            title: "Dynamic Stretches",
            columns: ["Exercise", "Sets x Reps", "%/WT"],
            rows: [
              { name: "Knee hugs", weight: "—" },
              { name: "Ankle Sweeps", weight: "—" },
              { name: "Lunge & Twist", weight: "—" },
              { name: "Lunge & Reach", weight: "—" },
            ],
          },
          {
            title: "Plyos (2 sets each)",
            columns: ["Exercise", "Sets x Reps", "%/WT"],
            rows: [
              { name: "Pogo Hops", dose: "20", weight: "—" },
              { name: "Pogo Jumps", dose: "10", weight: "—" },
              { name: "High Knees", dose: "1 Length", weight: "—" },
              { name: "Butt Kicks (Knees up)", dose: "1 Length", weight: "—" },
              { name: "Straight Leg Bounds", dose: "1 Length", weight: "For Frequency" },
              { name: "Straight Leg Bounds", dose: "1 Length", weight: "For Length" },
            ],
          },
        ],
      },
      {
        title: "Main set",
        subtitle: "Day 1",
        blocks: [
          {
            title: "Partner Intervals",
            rest: "Rest 3 min · Between Rounds",
            columns: ["Exercise", "Work : Rest", "Rounds"],
            rows: [
              { name: "In Teams of 2 (You go I go)", dose: "400m", weight: "5" },
            ],
          },
        ],
      },
    ],
  },
];

export const block2: Block = {
  slug: "block-2",
  number: 2,
  name: "3 min intervals w/ active rest",
  sessions: [...weeks, gymAccessories],
};
