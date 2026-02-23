// Fix escaping in scripts.html
// Inside EXAMPLE_CODE template literals, ${} needs to be escaped as \${}

const scriptsPath = "./src/html/partials/scripts.html";
let content = await Deno.readTextFile(scriptsPath);

const lines = content.split('\n');
let inExampleCode = false;
const fixedLines: string[] = [];

for (let i = 0; i < lines.length; i++) {
  let line = lines[i];

  // Check if we're entering EXAMPLE_CODE
  if (line.includes('const EXAMPLE_CODE')) {
    inExampleCode = true;
  }

  // Check if we're exiting EXAMPLE_CODE (line is just "};")
  if (inExampleCode && /^\};$/.test(line.trim())) {
    inExampleCode = false;
  }

  // If inside EXAMPLE_CODE, fix ${} escaping
  if (inExampleCode) {
    // First normalize: replace any \\${ or \\\${ with just ${
    line = line.replace(/\\+\$\{/g, '${');
    // Then escape all ${} properly
    line = line.replace(/\$\{/g, '\\${');
  }

  fixedLines.push(line);
}

await Deno.writeTextFile(scriptsPath, fixedLines.join('\n'));
console.log('Fixed ${} escaping in EXAMPLE_CODE');
