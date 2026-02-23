// Final fix for escaping in scripts.html EXAMPLE_CODE section

const scriptsPath = "./src/html/partials/scripts.html";
let content = await Deno.readTextFile(scriptsPath);

// Find EXAMPLE_CODE boundaries more accurately
const exampleStart = content.indexOf('const EXAMPLE_CODE');
// The end marker is }; on its own line (not followed by `, which indicates property end)
// Look for \n};\n which is the standalone closing brace
const exampleEndMarker = '\n};\n';
const exampleEnd = content.indexOf(exampleEndMarker, exampleStart) + exampleEndMarker.length;

console.log('EXAMPLE_CODE boundaries:', exampleStart, '-', exampleEnd);
console.log('Section length:', exampleEnd - exampleStart);

const before = content.substring(0, exampleStart);
let exampleSection = content.substring(exampleStart, exampleEnd);
const after = content.substring(exampleEnd);

// Count original backticks
const origBT = exampleSection.split('\`').length - 1;
console.log('Original backticks in section:', origBT);

// Step 1: Normalize - remove existing escapes
exampleSection = exampleSection.replace(/\\`/g, '\`');
exampleSection = exampleSection.replace(/\\\$/g, '$');

// Step 2: Escape ALL backticks
exampleSection = exampleSection.split('\`').join('\\' + '\`');

// Count after escaping
const escapedBT = (exampleSection.match(/\\`/g) || []).length;
console.log('Escaped backticks after step 2:', escapedBT);

// Step 3: Un-escape property boundary backticks
// Property starts: "  propertyName: \`"
exampleSection = exampleSection.replace(/^(\s*)([a-zA-Z_][a-zA-Z0-9_]*):\s*\\`/gm, '$1$2: \`');

// Property ends: "\`," at end of line
exampleSection = exampleSection.replace(/\\`(,\s*)$/gm, '\`$1');

// Handle ";\`," pattern: escaped-backtick, semicolon, escaped-backtick, comma
// The first \` is nested template end (keep escaped)
// The second \` is property value end (un-escape it)
// Pattern: \`;\`, -> \`;`,
exampleSection = exampleSection.replace(/\\`;\\`,/g, '\\' + '\`;\`,' );

// Write the result
const fixedContent = before + exampleSection + after;
await Deno.writeTextFile(scriptsPath, fixedContent);

console.log('\nFixed escaping');

// Verify
const verify = await Deno.readTextFile(scriptsPath);

// Count final backticks
const finalBT = verify.split('\`').length - 1;
const finalEscapedBT = (verify.match(/\\`/g) || []).length;
console.log('Final: total backticks =', finalBT, ', escaped =', finalEscapedBT);

// Check key patterns
console.log('\nKey pattern checks:');
console.log('- Property start (volcano: `):', verify.includes('volcano: \`') ? 'OK' : 'MISSING');
console.log('- Nested template (d => \\`):', verify.includes('d => \\' + '\`') ? 'OK' : 'MISSING');
console.log('- Property end (;\`,):', verify.includes('\`;\`,') ? 'OK' : 'MISSING');

// Show sample of nested template area
const rotateIdx = verify.indexOf('rotate(${d.angle');
if (rotateIdx >= 0) {
  console.log('\nContext around rotate pattern:');
  console.log(verify.substring(rotateIdx - 20, rotateIdx + 50));
}
