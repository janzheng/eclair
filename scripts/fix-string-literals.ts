// Script to fix actual newlines inside JS string literals in .example.json files
// These should be \\n in JSON so they become \n in JS code
// Run with: deno run -A scripts/fix-string-literals.ts

const examplesDir = './examples';

async function fixFile(filePath: string) {
  const content = await Deno.readTextFile(filePath);

  // Parse JSON
  let example;
  try {
    example = JSON.parse(content);
  } catch (e) {
    console.log(`⚠️  Invalid JSON in ${filePath}: ${e.message}`);
    return false;
  }

  if (!example.code) {
    console.log(`⚠️  Skipping ${filePath}: no code field`);
    return false;
  }

  let code = example.code;
  const originalCode = code;

  // Fix actual newlines inside single-quoted strings like split('\n')
  // Pattern: ' followed by actual newline followed by '
  // Should be: '\\n' (which in JSON becomes '\n' in JS)
  code = code.replace(/'(\n)'/g, "'\\n'");

  // Also fix inside double-quoted strings
  code = code.replace(/"(\n)"/g, '"\\n"');

  // Fix patterns like split('\n') where there's a newline inside parens with quotes
  code = code.replace(/\('(\n)'\)/g, "('\\n')");
  code = code.replace(/\("(\n)"\)/g, '("\\n")');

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
  console.log('Fixing actual newlines inside JS string literals...\n');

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
