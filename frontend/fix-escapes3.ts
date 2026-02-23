// Fix both backtick and ${} escaping in scripts.html EXAMPLE_CODE section
// Rules:
// - Property boundary backticks (e.g., "volcano: `" or "`," or "`;`,") remain as `
// - Nested template literal backticks (e.g., "d => `...`") should be \`
// - ${} inside nested \`...\` should NOT be escaped
// - ${} NOT inside nested template should be escaped as \${}

const scriptsPath = "./src/html/partials/scripts.html";
let content = await Deno.readTextFile(scriptsPath);

// Find EXAMPLE_CODE boundaries
const exampleStart = content.indexOf('const EXAMPLE_CODE');
const exampleEndMarker = '\n};';
const exampleEnd = content.indexOf(exampleEndMarker, exampleStart) + exampleEndMarker.length;

// Process only the EXAMPLE_CODE section
const before = content.substring(0, exampleStart);
const exampleSection = content.substring(exampleStart, exampleEnd);
const after = content.substring(exampleEnd);

// Split into lines for processing
const lines = exampleSection.split('\n');
const fixedLines: string[] = [];

let inPropertyValue = false;  // Inside a property's template literal value
let nestedDepth = 0;  // Depth of nested \` template literals

for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
  const line = lines[lineIdx];
  let result = '';
  let i = 0;

  while (i < line.length) {
    const ch = line[i];
    const prev = i > 0 ? line[i-1] : '';
    const next = i < line.length - 1 ? line[i+1] : '';

    // Check for backtick
    if (ch === '`') {
      // Is this a property boundary backtick?
      // Property start: "  propertyName: `" at end of trimmed line
      // Property end: "`;`," or just "`,"
      const beforeBacktick = line.substring(0, i).trim();
      const afterBacktick = line.substring(i + 1).trim();

      const isPropertyStart = beforeBacktick.match(/^\s*[a-zA-Z_][a-zA-Z0-9_]*:\s*$/) ||
                              beforeBacktick.endsWith(':');
      const isPropertyEnd = afterBacktick === ',' || afterBacktick === ';`,' || afterBacktick.startsWith(';`,') ||
                           (beforeBacktick.endsWith(';') && (afterBacktick.startsWith(',') || afterBacktick === ''));

      if (!inPropertyValue && isPropertyStart) {
        // Starting a property value
        inPropertyValue = true;
        nestedDepth = 0;
        result += '`';
      } else if (inPropertyValue && nestedDepth === 0 && (isPropertyEnd || afterBacktick === '' || afterBacktick.startsWith(','))) {
        // Ending a property value (and not inside nested template)
        // But check if the previous char is ; (end of code statement)
        const trimmedBefore = line.substring(0, i).trimEnd();
        if (trimmedBefore.endsWith(';') || beforeBacktick.endsWith('\\`')) {
          // This is ending the property
          inPropertyValue = false;
          result += '`';
        } else if (prev === '\\') {
          // Already escaped, keep it
          result += '`';
        } else {
          // Nested template literal - escape it
          nestedDepth++;
          result += '\\`';
        }
      } else if (inPropertyValue) {
        // Inside property value
        if (prev === '\\') {
          // Already escaped backtick - this toggles nested depth
          if (nestedDepth > 0) {
            nestedDepth--;
          } else {
            nestedDepth++;
          }
          result += '`';
        } else {
          // Unescaped backtick inside property value - needs escaping
          // Check if it's the closing of the property by looking ahead
          if (afterBacktick === ',' || afterBacktick.startsWith(',')) {
            // This might be property end
            const restOfLine = line.substring(i);
            if (restOfLine === '`,' || restOfLine.match(/^`,\s*$/)) {
              inPropertyValue = false;
              result += '`';
            } else {
              nestedDepth = nestedDepth > 0 ? nestedDepth - 1 : nestedDepth + 1;
              result += '\\`';
            }
          } else {
            // Nested template literal
            nestedDepth = nestedDepth > 0 ? nestedDepth - 1 : nestedDepth + 1;
            result += '\\`';
          }
        }
      } else {
        result += '`';
      }
      i++;
      continue;
    }

    // Check for ${
    if (ch === '$' && next === '{' && prev !== '\\') {
      if (inPropertyValue && nestedDepth === 0) {
        // Top level inside property - escape
        result += '\\${';
      } else {
        // Inside nested template or outside property - don't escape
        result += '${';
      }
      i += 2;
      continue;
    }

    result += ch;
    i++;
  }

  fixedLines.push(result);
}

const fixedContent = before + fixedLines.join('\n') + after;
await Deno.writeTextFile(scriptsPath, fixedContent);
console.log('Fixed backtick and ${} escaping in EXAMPLE_CODE');

// Verify by checking specific patterns
const verify = await Deno.readTextFile(scriptsPath);
const rotateMatch = verify.match(/d => .rotate/);
console.log('Rotate pattern:', rotateMatch ? rotateMatch[0] : 'not found');
