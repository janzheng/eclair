/**
 * Given the body of an async IIFE, prepend `return` to the last expression
 * statement so the cell produces a visible result.
 *
 * Does NOT add return if the last statement is a declaration, control-flow,
 * or already starts with return.
 */
export function autoReturnLastExpression(code: string): string {
  const trimmed = code.trimEnd();
  if (!trimmed) return code;

  const NON_RETURNABLE =
    /^(const |let |var |if\s*[\({]|else\s|else\{|for\s*[\({]|while\s*[\({]|do\s*[\{]|do\s|switch\s*\(|try\s*\{|try\s|catch\s*\(|finally\s*\{|throw |class |function[\s*(]|function\*|async\s+function|import |export |return\b|break\b|continue\b|\/\/|\/\*|\{)/;

  // Scan forward to find the last statement start at bracket depth 0
  let depth = 0;
  let inString: string | null = null;
  let inLineComment = false;
  let inBlockComment = false;
  let templateDepth = 0;
  let lastStmtStart = 0;

  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    const next = trimmed[i + 1];

    if (inLineComment) {
      if (ch === "\n") inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === "*" && next === "/") {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inString) {
      if (ch === "\\") { i++; continue; }
      if (inString === "`") {
        if (ch === "`") { inString = null; continue; }
        if (ch === "$" && next === "{") {
          templateDepth++;
          inString = null;
          depth++;
          i++;
          continue;
        }
      } else if (ch === inString) {
        inString = null;
      }
      continue;
    }

    if (templateDepth > 0 && ch === "}" && depth > 0) {
      depth--;
      templateDepth--;
      inString = "`";
      continue;
    }

    if (ch === '"' || ch === "'" || ch === "`") { inString = ch; continue; }
    if (ch === "/" && next === "/") { inLineComment = true; i++; continue; }
    if (ch === "/" && next === "*") { inBlockComment = true; i++; continue; }
    if (ch === "{" || ch === "(" || ch === "[") { depth++; continue; }
    if (ch === "}" || ch === ")" || ch === "]") { depth--; continue; }

    if (depth === 0 && (ch === ";" || ch === "\n")) {
      let j = i + 1;
      while (
        j < trimmed.length &&
        (trimmed[j] === " " || trimmed[j] === "\t" ||
          trimmed[j] === "\n" || trimmed[j] === "\r" || trimmed[j] === ";")
      ) {
        j++;
      }
      if (j < trimmed.length) {
        lastStmtStart = j;
      }
    }
  }

  const lastStmt = trimmed.substring(lastStmtStart).trim();
  if (!lastStmt || lastStmt.startsWith("//") || lastStmt.startsWith("/*")) {
    return code;
  }
  if (NON_RETURNABLE.test(lastStmt)) {
    return code;
  }

  const trailing = code.slice(trimmed.length);
  return trimmed.substring(0, lastStmtStart) + "return " + trimmed.substring(lastStmtStart) + trailing;
}
