// Simple fix:
// 1. Inside EXAMPLE_CODE, escape ALL backticks as \`
// 2. Then un-escape property boundary backticks

const scriptsPath = "./src/html/partials/scripts.html";
let content = await Deno.readTextFile(scriptsPath);

// Find EXAMPLE_CODE boundaries
const exampleStart = content.indexOf('const EXAMPLE_CODE');
const exampleEndMarker = '\n};';
const exampleEnd = content.indexOf(exampleEndMarker, exampleStart) + exampleEndMarker.length;

const before = content.substring(0, exampleStart);
let exampleSection = content.substring(exampleStart, exampleEnd);
const after = content.substring(exampleEnd);

// Step 1: Normalize - remove existing escapes (replace \` with `)
// In regex, \\ matches literal backslash, ` matches backtick
// Replacement is just backtick
exampleSection = exampleSection.replace(/\\`/g, '`');
exampleSection = exampleSection.replace(/\\\$/g, '$');

// Step 2: Escape ALL backticks using split/join (more reliable)
// Replace ` with \`
exampleSection = exampleSection.split('`').join('\\`');

// Step 3: Un-escape property boundary backticks
// Pattern: "  propertyName: \`" -> "  propertyName: `"
// The \` in regex is \\ followed by ` (escaped backtick)
exampleSection = exampleSection.replace(/^(\s*)([a-zA-Z_][a-zA-Z0-9_]*):\s*\\`/gm, '$1$2: `');

// Pattern: "\`," at end of line (property end) -> "`,"
exampleSection = exampleSection.replace(/\\`(,\s*)$/gm, '`$1');

// Pattern: ";\`," (code ends with ; then template ends)
// \`;`, should become `;`,
exampleSection = exampleSection.replace(/\\`;`,/g, '`;`,');

const fixedContent = before + exampleSection + after;
await Deno.writeTextFile(scriptsPath, fixedContent);

console.log('Fixed escaping with simple approach');

// Verify
const verify = await Deno.readTextFile(scriptsPath);
console.log('\nChecking key patterns:');

// Check property start
const propStart = verify.match(/volcano:\s*`/);
console.log('Property start (volcano: `):', propStart ? 'OK' : 'MISSING');

// Check nested template - should be \` (backslash backtick)
const nested = verify.includes('d => \\`rotate');
console.log('Nested template (d => \\`rotate):', nested ? 'OK' : 'MISSING');

// Check property end
const propEnd = verify.includes('`;`,');
console.log('Property end (`;`,):', propEnd ? 'OK' : 'MISSING');

// Count backticks
const backticks = (verify.match(/`/g) || []).length;
const escapedBackticks = (verify.match(/\\`/g) || []).length;
console.log(`\nBacktick counts: ${backticks} total, ${escapedBackticks} escaped`);
