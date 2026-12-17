import type { Session } from "./types";

/** Tendon TLC + Strength. Shared by every training block, so edit it once here. */
export const gymAccessories: Session = {
  id: "gym",
  tab: "Gym Accessories",
  focus: "Gym",
  alignRight: true,
  columns: [
    {
      title: "Tendon TLC",
      blocks: [
        {
          title: "Ankle",
          columns: ["Exercise", "Sets x Time", "%/WT"],
          rows: [
            {
              name: "Power Position Iso",
              dose: "3 x 3 secs",
              weight: "3 reps per set",
              video: "y4QWg5-lqBo",
            },
            { name: "SL Standing Iso", dose: "30 sec", weight: "Each Side", video: "fUy6nQYl_oE" },
          ],
        },
        {
          title: "Knee",
          columns: ["Exercise", "Sets x Reps", "%/WT"],
          rows: [
            { name: "Spanish Squat", dose: "30 secs", weight: "—", video: "mik90mAS6fU" },
            { name: "SL Leg Extension", dose: "30 secs", weight: "—", video: "bi7mmkPuboc" },
          ],
        },
        {
          title: "Hips",
          columns: ["Exercise", "Sets x Reps", "%/WT"],
          rows: [
            {
              name: "Side Plank with Abduction",
              dose: "20 secs",
              weight: "—",
              video: "GtnSaENGhBw",
            },
            { name: "Copenhagen Tuck", dose: "20 - 30 secs", weight: "—", video: "eDLtJ1w7yL0" },
            {
              name: "Glute Bridge with Knee Drive",
              dose: "30 secs",
              weight: "—",
              video: "GqVK-IKtZaU",
            },
            { name: "Hamstring Bridge", dose: "30 secs", weight: "—", video: "b8gAQOtLV3Q" },
          ],
        },
      ],
    },
    {
      title: "Strength",
      subtitle: "Day 1",
      blocks: [
        {
          title: "Ankle",
          columns: ["Exercise", "Sets x Time", "%/WT"],
          rows: [
            {
              name: "SL Smith Machine Standing Calf Raise",
              dose: "10,8,6",
              weight: "—",
              video: "hh5516HCu4k",
            },
            { name: "Seated BB Calf Raise", dose: "10,8,6", weight: "—", video: "E3xyZWHKNrc" },
          ],
        },
        {
          title: "Knee / Hip flexor",
          columns: ["Exercise", "Sets x Reps", "%/WT"],
          rows: [
            { name: "Leg Extension", dose: "10,8,6", weight: "—", video: "m0FOpMEgero" },
            {
              name: "Decline Garhammer Raise",
              dose: "12-15 reps",
              weight: "—",
              video: "hXpxnHwGnsY",
            },
          ],
        },
        {
          title: "Hips",
          columns: ["Exercise", "Sets x Reps", "%/WT"],
          rows: [
            { name: "Glute Med Kickback", dose: "12-15", weight: "—", video: "JZ7ArhMEcHQ" },
            { name: "Landmine B-Stance RDL", dose: "10,8,6", weight: "—", video: "4CGmJpt_a14" },
            {
              name: "Bench Restricted Goblet Split Squat",
              dose: "10,8,6",
              weight: "—",
              video: "JkLsqQ1TcAY",
            },
          ],
        },
        {
          title: "Core : stronger core, stronger run",
          columns: ["Exercise", "Sets x Reps", "%/WT"],
          rows: [
            { name: "Hip Taps", dose: "8-12", weight: "—", video: "BExrsmo8msw" },
            { name: "High to Low Cable Chops", dose: "8-12", weight: "—", video: "k8SYg1K8WBc" },
            {
              name: "Cable Pall off Press",
              dose: "12 reps",
              weight: "Per Side",
              video: "-0N2xTi69t8",
            },
            {
              name: "KB Suitcase March",
              dose: "20-30 secs",
              weight: "Each Side",
              video: "fYgi9mk8t40",
            },
          ],
        },
      ],
    },
  ],
};
