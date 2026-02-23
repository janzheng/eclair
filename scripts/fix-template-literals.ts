// Script to fix escaped template literals in .example.json files
// Run with: deno run -A scripts/fix-template-literals.ts

const examplesDir = './examples';

async function fixFile(filePath: string) {
  const content = await Deno.readTextFile(filePath);

  // Parse JSON
  const example = JSON.parse(content);

  if (!example.code) {
    console.log(`⚠️  Skipping ${filePath}: no code field`);
    return false;
  }

  // Fix double-escaped characters in the code:
  // \\n → \n (double-escaped newline to single-escaped)
  // \\t → \t (double-escaped tab to single-escaped)
  // \\` → ` (escaped backtick to actual backtick)
  // \\${ → ${ (escaped template expression to actual)
  let code = example.code;
  const originalCode = code;

  // Replace \\n with \n (double-escaped newline)
  code = code.replace(/\\\\n/g, '\n');

  // Replace \\t with \t (double-escaped tab)
  code = code.replace(/\\\\t/g, '\t');

  // Replace \\` with ` (escaped backticks in template literals)
  code = code.replace(/\\`/g, '`');

  // Replace \\${ with ${ (escaped template expressions)
  code = code.replace(/\\\$\{/g, '${');

  if (code !== originalCode) {
    example.code = code;
    await Deno.writeTextFile(filePath, JSON.stringify(example, null, 2));
    console.log(`✓ Fixed ${filePath}`);
    return true;
  } else {
    console.log(`- No changes needed: ${filePath}`);
    return false;
  }
}

async function main() {
  console.log('Fixing escaped template literals in example files...\n');

  let fixed = 0;
  let unchanged = 0;

  for await (const entry of Deno.readDir(examplesDir)) {
    if (entry.isFile && entry.name.endsWith('.example.json')) {
      const filePath = `${examplesDir}/${entry.name}`;
      const wasFixed = await fixFile(filePath);
      if (wasFixed) {
        fixed++;
      } else {
        unchanged++;
      }
    }
  }

  console.log(`\nDone! Fixed ${fixed} files, ${unchanged} unchanged.`);
}

main().catch(console.error);
