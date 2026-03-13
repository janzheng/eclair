// Optional project configuration for Celine Notebook.
// Rename placeholders below for your project.
// See docs/guides/tier-1-full-server.md for details.

export default {
  project: "my-project-name",

  data: {
    // Path to primary data bundle (relative to project root)
    liveBundle: "./data/project-data.json",
    // Directory for processed outputs
    outputsDir: "./outputs",
  },

  // Notebook editing policy (informational — guides agent behavior, not enforced by server)
  notebookPolicy: {
    defaultMode: "edit-existing" as const,
    requireDataBackedCharts: true,
    exportSmokeTest: true,
  },
};
