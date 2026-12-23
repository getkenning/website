// Where the project stands. Keep this true: it is the first thing a careful
// reader (or a grant reviewer) will check against the repository.

export type Item = {
  text: string;
  /** A link to the issue that tracks it. */
  href?: string;
  /** Who pays for it, once someone does, e.g. "NLnet". */
  funded?: string;
};

export const STATUS = [
  "First released in November 2026",
  "Windows 10 and 11",
  "Installers on GitHub, not code-signed yet, so SmartScreen asks once",
  "One maintainer",
];

export const ROADMAP: { title: string; items: Item[] }[] = [
  {
    title: "Done",
    items: [
      { text: "EVM, Solana, Bitcoin and Tron, with checksums" },
      { text: "Lookalike detection with public rules and 17 test cases" },
      { text: "Badge, lookalike window and details window" },
      { text: "Command line with JSON output, JSON-RPC and an MCP server" },
      { text: "Team books, a local journal, Safe{Wallet} import" },
      { text: "On-chain lookups, off by default" },
      { text: "A clipboard guard against clipper malware, with a test" },
      { text: "First release, with installers on GitHub" },
      { text: "The engine as a library for Rust, JavaScript, Python, Kotlin and Swift" },
    ],
  },
  {
    title: "Now",
    items: [
      { text: "Engine packages on npm, PyPI, Maven Central, crates.io and SwiftPM" },
      { text: "The command line from Homebrew and Scoop" },
      { text: "Signed installers" },
    ],
  },
  {
    title: "Next",
    items: [
      { text: "Linux" },
      { text: "macOS" },
      { text: "Detection rules as a versioned specification" },
    ],
  },
];
