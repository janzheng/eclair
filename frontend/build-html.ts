// Build script for celine-notebook HTML
// Processes @include directives to combine partials into index.html

const CONFIG = {
  SRC_DIR: "./src/html",
  OUTPUT_FILE: "./index.html",
};

async function processIncludes(content: string, basePath: string): Promise<string> {
  const includeRegex = /<!-- @include (.+?) -->/g;
  let result = content;

  // Reset regex lastIndex to ensure we process all matches
  includeRegex.lastIndex = 0;

  // Process all matches
  const matches: Array<{ match: string; path: string }> = [];
  let match;
  while ((match = includeRegex.exec(content)) !== null) {
    matches.push({ match: match[0], path: match[1].trim() });
  }

  // Process matches in reverse order to avoid index shifting issues
  for (let i = matches.length - 1; i >= 0; i--) {
    const { match: matchStr, path: includePath } = matches[i];
    const fullPath = `${basePath}/${includePath}`;

    try {
      let includeContent = await Deno.readTextFile(fullPath);
      // Recursively process nested includes
      const includeDir = fullPath.substring(0, fullPath.lastIndexOf('/'));
      includeContent = await processIncludes(includeContent, includeDir);
      // Use callback to avoid special replacement patterns ($', $&, etc.)
      result = result.replace(matchStr, () => includeContent);
    } catch (error) {
      console.error(`Error including ${fullPath}:`, error);
      throw error;
    }
  }

  return result;
}

async function buildHtml() {
  console.log("Building celine-notebook HTML...\n");

  const templatePath = `${CONFIG.SRC_DIR}/index.template.html`;
  const template = await Deno.readTextFile(templatePath);
  const result = await processIncludes(template, CONFIG.SRC_DIR);

  await Deno.writeTextFile(CONFIG.OUTPUT_FILE, result);

  const lines = result.split('\n').length;
  console.log(`Created ${CONFIG.OUTPUT_FILE} (${lines} lines)`);
}

if (import.meta.main) {
  await buildHtml();
}
