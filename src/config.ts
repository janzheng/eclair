/**
 * Optional project configuration for Eclair.
 *
 * Consumer repos can create an `eclair.config.ts` at their project root
 * to declare project metadata, data paths, and notebook policies.
 * Config is always optional — Eclair works without it.
 *
 * @example
 * ```ts
 * // eclair.config.ts
 * import type { EclairConfig } from "@yawnxyz/eclair/config";
 * export default { project: "My Project" } satisfies EclairConfig;
 * ```
 *
 * @module
 */

import { join } from "@std/path";

/** Project-level configuration consumed by the Eclair server and agent skills. */
export interface EclairConfig {
  /** Project display name */
  project: string;

  /** Data configuration */
  data?: {
    /** Path to primary live data bundle (relative to project root) */
    liveBundle?: string;
    /** Directory containing processed outputs (relative to project root) */
    outputsDir?: string;
    /** Additional data directories to scan beyond data/ */
    extraDataDirs?: string[];
  };

  /** Notebook editing policy (informational — consumed by agent skills, not enforced by server) */
  notebookPolicy?: {
    /** Default mode: "edit-existing" prefers modifying existing notebooks */
    defaultMode?: "edit-existing" | "create-new";
    /** Require charts to reference real data fields */
    requireDataBackedCharts?: boolean;
    /** Run export smoke test after changes */
    exportSmokeTest?: boolean;
  };

  /** Server configuration overrides */
  server?: {
    port?: number;
  };
}

/**
 * Load eclair.config.ts from the given directory, if it exists.
 * Returns undefined if no config file is found.
 */
export async function loadConfig(rootDir: string): Promise<EclairConfig | undefined> {
  const configPath = join(rootDir, "eclair.config.ts");
  try {
    await Deno.stat(configPath);
    const mod = await import(`file://${configPath}`);
    return mod.default as EclairConfig;
  } catch {
    return undefined;
  }
}
