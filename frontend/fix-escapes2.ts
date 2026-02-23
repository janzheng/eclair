// Smart fix for escaping in scripts.html
// Inside EXAMPLE_CODE:
// - ${} at top level (not inside \`...\`) should be escaped as \${}
// - ${} inside nested template literals (\`...\`) should NOT be escaped

const scriptsPath = "./src/html/partials/scripts.html";
let content = await Deno.readTextFile(scriptsPath);

// First, normalize - undo any existing escaping
content = content.replace(/\\\${/g, '${');

// Find EXAMPLE_CODE boundaries
const exampleStart = content.indexOf('const EXAMPLE_CODE');
const exampleEnd = content.indexOf('\n};', exampleStart) + 3;

// Process only the EXAMPLE_CODE section
const before = content.substring(0, exampleStart);
const exampleSection = content.substring(exampleStart, exampleEnd);
const after = content.substring(exampleEnd);

// Process the EXAMPLE_CODE section character by character
let result = '';
let i = 0;
let inNestedTemplate = false;  // Inside \`...\`

// Skip the "const EXAMPLE_CODE = {" line - start after first property
let inPropertyValue = false;

while (i < exampleSection.length) {
  const ch = exampleSection[i];
  const next = exampleSection[i + 1];

  // Check for escaped backtick \`
  if (ch === '\\' && next === '`') {
    result += '\\`';
    inNestedTemplate = !inNestedTemplate;
    i += 2;
    continue;
  }

  // Check for property boundary (unescaped backtick at start of line or after : )
  // These are the OUTER template literal boundaries for EXAMPLE_CODE properties
  if (ch === '`' && !inNestedTemplate) {
    // This is a property value boundary, not a nested template
    inPropertyValue = !inPropertyValue;
    result += ch;
    i++;
    continue;
  }

  // Check for ${
  if (ch === '$' && next === '{') {
    if (inPropertyValue && !inNestedTemplate) {
      // Top level inside property value, not in nested template - escape
      result += '\\${';
    } else {
      // Either outside property value or inside nested template - don't escape
      result += '${';
    }
    i += 2;
    continue;
  }

  result += ch;
  i++;
}

const fixedContent = before + result + after;
await Deno.writeTextFile(scriptsPath, fixedContent);
console.log('Fixed ${} escaping with proper nesting awareness');
