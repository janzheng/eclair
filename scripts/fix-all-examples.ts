// Fix all example files - restore proper newlines and fix regex patterns
// Run with: deno run -A scripts/fix-all-examples.ts

const examplesDir = './examples';

async function fixFile(filePath: string) {
  const raw = await Deno.readTextFile(filePath);

  // Parse JSON
  let example;
  try {
    example = JSON.parse(raw);
  } catch (e) {
    console.log(`⚠️  Invalid JSON in ${filePath}: ${e.message}`);
    return false;
  }

  if (!example.code) {
    return false;
  }

  let code = example.code;
  const original = code;

  // Step 1: If code has \\n everywhere (over-escaped), convert back to \n
  // This handles the case where all newlines got converted to \\n
  if (code.includes('\\n') && !code.includes('\n')) {
    // All newlines are escaped - need to unescape them
    code = code.replace(/\\n/g, '\n');
  }

  // Step 2: Fix regex patterns - inside /.../g, newlines should be \\n
  // Find patterns like .split(/\n/g) where \n is actual newline and fix them
  // The regex literal is between / and / with optional flags
  code = code.replace(/\.split\(\/\n\/([gimsy]*)\)/g, '.split(/\\n/$1)');

  // Also fix patterns like .match(/\n/) or .replace(/\n/, ...)
  code = code.replace(/\/((?:[^/]|\n)*)\n((?:[^/]|\n)*)\/([gimsy]*)/g, (match, before, after, flags) => {
    // Only fix if this looks like a simple regex with just \n
    if (before === '' && after === '' ) {
      return '/\\n/' + flags;
    }
    return match;
  });

  // Step 3: Fix .split('\n') patterns - the \n inside string should stay as-is
  // After JSON parse, '\n' should be backslash-n which JS interprets as newline
  // So in the JSON we need '\\n' to get '\n' in the parsed string
  // Check if we have split(' followed by actual newline followed by ')
  code = code.replace(/\.split\('\n'\)/g, ".split('\\n')");
  code = code.replace(/\.split\("\n"\)/g, '.split("\\n")');

  // Also fix .trim().split('\n')
  code = code.replace(/\.trim\(\)\.split\('\n'\)/g, ".trim().split('\\n')");

  if (code !== original) {
    example.code = code;
    await Deno.writeTextFile(filePath, JSON.stringify(example, null, 2));
    console.log(`✓ Fixed ${filePath}`);
    return true;
  }

  return false;
}

async function main() {
  console.log('Fixing all example files...\n');

  let fixed = 0;

  for await (const entry of Deno.readDir(examplesDir)) {
    if (entry.isFile && entry.name.endsWith('.example.json')) {
      const filePath = `${examplesDir}/${entry.name}`;
      if (await fixFile(filePath)) {
        fixed++;
      }
    }
  }

  console.log(`\nDone! Fixed ${fixed} files.`);
}

main().catch(console.error);
