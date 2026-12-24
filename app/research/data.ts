// Everything on /research comes from this file. To add something, add a line.

export type Entry = {
  title: string;
  href?: string;
  meta: string;
  note?: string;
};

export const papers: Entry[] = [
  {
    title:
      "MobyGlobal: Real-Time Right Whale Detection Network Powered by a Two-Branch Ensemble Learning Model on 3D-Printed Buoys",
    href: "https://sciforum.net/paper/27172",
    meta: "2025",
    note: "Taha Rawjani, Matthew Li. Conference submission, MDPI Sciforum.",
  },
];

export const patents: Entry[] = [
  {
    title: "Real-Time Marine Mammal Identification and Localization",
    meta: "Patent pending",
    note: "US application 19/720,276, filed Jun 22, 2026.",
  },
];

export const projects: Entry[] = [
  {
    title: "Keiko",
    href: "https://github.com/2900xt/keiko-hackMIT",
    meta: "HackMIT 2026",
    note: "Hydrophone nodes, a whale call classifier and a live map of detections.",
  },
  {
    title: "Project DELPHI",
    href: "https://github.com/Mallhw/Project-DELPHI",
    meta: "GitHub",
    note: "Tests whether the order of bottlenose dolphin whistles has structure.",
  },
  {
    title: "Sperm Whale Codas",
    href: "https://github.com/Mallhw/Sperm-Whale-Codas",
    meta: "GitHub",
    note: "Reworking a published analysis of rhythm and tempo in sperm whale codas.",
  },
];

export const conferences: Entry[] = [
  {
    title: "Ocean Sciences Meeting",
    href: "https://ui.adsabs.harvard.edu/abs/2026AGUOSMOT24A.09L/abstract",
    meta: "2026",
    note: "Abstract in session OT24A.",
  },
  {
    title: "1st International Online Conference on Marine Science and Engineering",
    href: "https://sciforum.net/paper/27172",
    meta: "Nov 2025",
    note: "MobyGlobal, in the Ocean Engineering session.",
  },
];

export const recognition: Entry[] = [
  {
    title: "Davidson Fellows",
    href: "https://www.davidsongifted.org/gifted-programs/fellows-scholarship/fellows/current-and-past-fellows/2026-fellows/fellow-matthew-li-taha-rawjani/",
    meta: "2026",
    note: "$25,000 scholarship for MobyGlobal: A Real-Time Whale Detection Network.",
  },
  {
    title: "Regeneron International Science and Engineering Fair",
    href: "https://www.societyforscience.org/press-release/regeneron-isef-2025-full-awards/",
    meta: "2025",
    note: "Fourth Award in Robotics and Intelligent Machines, for MobyGlobal.",
  },
  {
    title: "US Congress",
    href: "https://www.govinfo.gov/content/pkg/CREC-2025-03-25/html/CREC-2025-03-25-pt1-PgH1227.htm",
    meta: "Mar 2025",
    note: "Named on the House floor by Rep. Subramanyam as ISEF qualifiers.",
  },
];
