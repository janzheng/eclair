// Script to convert EXAMPLE_CODE entries to individual .example.json files
// Run with: deno run -A scripts/convert-examples.ts

// Example metadata from scripts.html
const exampleMeta = [
  // Basic Charts
  { id: 'linechart', name: 'Line Chart', icon: 'lucide:trending-up', description: 'Simple line chart with data points', category: 'Basic Charts', order: 0 },
  { id: 'heatmap', name: 'Heatmap', icon: 'lucide:grid-3x3', description: 'Seattle weather heatmap', category: 'Basic Charts', order: 1 },
  { id: 'timeseries', name: 'Time Series', icon: 'lucide:calendar', description: 'Multi-line time series', category: 'Basic Charts', order: 2 },
  { id: 'vaccines', name: 'Dot Plot', icon: 'lucide:circle-dot', description: 'Vaccine efficacy comparison', category: 'Basic Charts', order: 3 },
  // Real Data Examples
  { id: 'penguins', name: 'Penguins', icon: 'lucide:bird', description: 'Penguins scatterplot (real data)', category: 'Real Data', order: 10 },
  { id: 'seattleWeather', name: 'Seattle', icon: 'lucide:cloud-sun', description: 'Seattle weather (real data)', category: 'Real Data', order: 11 },
  { id: 'simpsonsReal', name: 'Simpsons', icon: 'lucide:tv', description: 'IMDB ratings (real data)', category: 'Real Data', order: 12 },
  { id: 'trafficHeatmap', name: 'Traffic', icon: 'lucide:car', description: 'Highway traffic sorted', category: 'Real Data', order: 13 },
  // Science
  { id: 'volcano', name: 'Volcano', icon: 'lucide:scatter-chart', description: 'Protein expression volcano plot', category: 'Science', order: 20 },
  { id: 'phage', name: 'Phage', icon: 'lucide:flask-conical', description: 'Phage-bacteria interaction', category: 'Science', order: 21 },
  { id: 'phageKillCurve', name: 'Phage Kill', icon: 'lucide:activity', description: 'Heatmap + linked kill curve', category: 'Science', order: 22 },
  // Advanced
  { id: 'network', name: 'Network', icon: 'lucide:share-2', description: 'Hierarchical edge bundling', category: 'Advanced', order: 30 },
  { id: 'arcDiagram', name: 'Arc Diagram', icon: 'lucide:git-commit-horizontal', description: 'Les Misérables relationships', category: 'Advanced', order: 31 },
  { id: 'chordDiagram', name: 'Chord', icon: 'lucide:circle-dot-dashed', description: 'Directed chord diagram', category: 'Advanced', order: 32 },
  { id: 'hierarchicalEdgeBundle', name: 'Edge Bundle', icon: 'lucide:git-merge', description: 'Interactive edge bundling', category: 'Advanced', order: 33 },
  { id: 'scatterDiverging', name: 'GISTEMP', icon: 'lucide:thermometer', description: 'Temperature anomaly scatter', category: 'Advanced', order: 34 },
  { id: 'gistempAnomaly', name: 'GISTEMP MA', icon: 'lucide:thermometer-sun', description: 'Temperature anomaly with moving avg', category: 'Advanced', order: 35 },
  { id: 'windowReducers', name: 'Window Reducers', icon: 'lucide:layers', description: 'Rolling min/max/median analysis', category: 'Advanced', order: 36 },
  { id: 'facetWrap', name: 'Facet Wrap', icon: 'lucide:layout-grid', description: 'Small multiples grid layout', category: 'Advanced', order: 37 },
  { id: 'pulsarChart', name: 'Pulsar', icon: 'lucide:radio', description: 'CP 1919 pulsar signal ridgeline', category: 'Advanced', order: 38 },
  { id: 'treemapFlare', name: 'Treemap', icon: 'lucide:square', description: 'Flare package hierarchy treemap', category: 'Advanced', order: 39 },
  { id: 'treemapMarketCap', name: 'Market Cap', icon: 'lucide:bar-chart-3', description: 'Zoom vs Airlines market cap', category: 'Advanced', order: 40 },
  { id: 'finiteState', name: 'State Machine', icon: 'lucide:git-branch', description: 'Finite state machine graph', category: 'Advanced', order: 41 },
  // Stocks
  { id: 'stockComparison', name: 'Stocks', icon: 'lucide:line-chart', description: 'Stock price comparison', category: 'Stocks', order: 50 },
  { id: 'tslaCandlestick', name: 'TSLA Candles', icon: 'lucide:candlestick-chart', description: 'Real TSLA candlestick chart', category: 'Stocks', order: 51 },
  { id: 'stockMulti', name: 'Multi-Stock', icon: 'lucide:trending-up', description: 'Compare AAPL, AMZN, GOOG, IBM', category: 'Stocks', order: 52 },
  { id: 'bollingerBands', name: 'Bollinger', icon: 'lucide:activity', description: 'Technical analysis bands', category: 'Stocks', order: 53 },
  { id: 'stockGrid', name: 'Stock Grid', icon: 'lucide:layout-grid', description: 'Bloomberg-style dashboard', category: 'Stocks', order: 54 },
  { id: 'technicalAnalysis', name: 'Tech Analysis', icon: 'lucide:chart-candlestick', description: 'Full worksheet: MACD, RSI, Bollinger', category: 'Stocks', order: 55 },
  { id: 'barChartRace', name: 'Bar Race', icon: 'lucide:bar-chart-horizontal', description: 'Animated racing bar chart', category: 'Stocks', order: 56 },
  // Data
  { id: 'waffleChart', name: 'Waffle', icon: 'lucide:grid-3x3', description: 'Territory profit distribution', category: 'Data', order: 60 },
  { id: 'employmentChart', name: 'Employment', icon: 'lucide:users', description: 'US employment by sector (BLS)', category: 'Data', order: 61 },
  { id: 'fetchapi', name: 'Fetch API', icon: 'lucide:cloud-download', description: 'API fetch example', category: 'Data', order: 62 },
  // Library Integrations
  { id: 'uvHeatmap', name: 'UV Heatmap', icon: 'lucide:grid-3x3', description: 'Unipept Visualizations library', category: 'Libraries', order: 70 },
  { id: 'sqliteDemo', name: 'SQLite', icon: 'lucide:database', description: 'Query SQLite in browser', category: 'Libraries', order: 71 },
  { id: 'gaiaDuckDB', name: 'DuckDB Gaia', icon: 'lucide:star', description: 'Star catalog via DuckDB', category: 'Libraries', order: 72 },
  { id: 'pyodideDemo', name: 'Python', icon: 'lucide:code-2', description: 'Run Python via Pyodide', category: 'Libraries', order: 73 },
  { id: 'webRDemo', name: 'R Stats', icon: 'lucide:bar-chart-3', description: 'Run R via WebR', category: 'Libraries', order: 74 },
  { id: 'leafletMap', name: 'Leaflet Map', icon: 'lucide:map', description: 'Interactive maps', category: 'Libraries', order: 75 },
  { id: 'mermaidDiagram', name: 'Mermaid', icon: 'lucide:git-branch', description: 'Flowchart diagrams', category: 'Libraries', order: 76 },
  { id: 'graphvizDot', name: 'Graphviz', icon: 'lucide:share-2', description: 'DOT graph visualization', category: 'Libraries', order: 77 },
  { id: 'texEquation', name: 'TeX Math', icon: 'lucide:superscript', description: 'LaTeX equations', category: 'Libraries', order: 78 },
  { id: 'markdownDemo', name: 'Markdown', icon: 'lucide:file-text', description: 'Rich markdown rendering', category: 'Libraries', order: 79 },
  { id: 'penroseSets', name: 'Penrose', icon: 'lucide:circle', description: 'Set diagram visualization', category: 'Libraries', order: 80 },
  { id: 'bloomInteractive', name: 'Bloom', icon: 'lucide:move', description: 'Interactive drag diagrams', category: 'Libraries', order: 81 },
  // Smart Output
  { id: 'dataTableDemo', name: 'Data Table', icon: 'lucide:table', description: 'Interactive table with search/sort', category: 'Smart Output', order: 90 },
  { id: 'dataTableInline', name: 'Inline Table', icon: 'lucide:table-2', description: 'Table from inline data', category: 'Smart Output', order: 91 },
  { id: 'jsonViewerDemo', name: 'JSON Viewer', icon: 'lucide:braces', description: 'Formatted JSON display', category: 'Smart Output', order: 92 },
  { id: 'jsonViewerInline', name: 'Inline JSON', icon: 'lucide:file-json', description: 'JSON from inline object', category: 'Smart Output', order: 93 },
  { id: 'countriesApiTable', name: 'Countries API', icon: 'lucide:globe', description: '250 countries from REST API', category: 'Smart Output', order: 94 },
  { id: 'publicApiTable', name: 'Posts API', icon: 'lucide:file-text', description: 'JSONPlaceholder posts', category: 'Smart Output', order: 95 },
  { id: 'publicApiUsers', name: 'Users API', icon: 'lucide:users', description: 'JSONPlaceholder users', category: 'Smart Output', order: 96 },
];

// Read example-code.html and extract EXAMPLE_CODE entries
async function extractExampleCode(): Promise<Record<string, string>> {
  const content = await Deno.readTextFile('./frontend/src/html/partials/examples/example-code.html');

  // Parse the JavaScript object manually
  const codes: Record<string, string> = {};

  // Find each key: `code` pattern
  const regex = /^\s*(\w+):\s*`([\s\S]*?)`,?\s*$/gm;
  let match;

  // More robust parsing - look for key: ` patterns
  const lines = content.split('\n');
  let currentKey = '';
  let currentCode = '';
  let inCode = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (!inCode) {
      // Look for start of code block: key: `
      const startMatch = line.match(/^\s*(\w+):\s*`(.*)$/);
      if (startMatch) {
        currentKey = startMatch[1];
        currentCode = startMatch[2];
        if (currentCode.endsWith('`,') || currentCode.endsWith('`')) {
          // Single line code
          currentCode = currentCode.replace(/`,?$/, '');
          codes[currentKey] = currentCode;
        } else {
          inCode = true;
          currentCode += '\n';
        }
      }
    } else {
      // Look for end of code block
      if (line.includes('`,') || (line.includes('`') && !line.includes('`$') && !line.includes('`\\') && !line.includes('`{') && !line.includes('\\`'))) {
        // Check if this is actually the end (not a template literal inside)
        const endMatch = line.match(/^(.*?)`,?\s*$/);
        if (endMatch && !line.includes('${') && (line.endsWith('`,') || line.endsWith('`'))) {
          currentCode += endMatch[1];
          codes[currentKey] = currentCode;
          inCode = false;
          currentKey = '';
          currentCode = '';
        } else {
          currentCode += line + '\n';
        }
      } else {
        currentCode += line + '\n';
      }
    }
  }

  return codes;
}

async function main() {
  console.log('Converting examples to individual JSON files...\n');

  const codes = await extractExampleCode();
  console.log(`Found ${Object.keys(codes).length} code entries in example-code.html\n`);

  const examplesDir = './examples';

  // Ensure examples directory exists
  try {
    await Deno.mkdir(examplesDir, { recursive: true });
  } catch {
    // Directory exists
  }

  let converted = 0;
  let skipped = 0;

  for (const meta of exampleMeta) {
    const code = codes[meta.id];

    if (!code) {
      console.log(`⚠️  Skipping ${meta.id}: no code found`);
      skipped++;
      continue;
    }

    const example = {
      id: meta.id,
      name: meta.name,
      icon: meta.icon,
      description: meta.description,
      type: 'code',
      category: meta.category,
      order: meta.order,
      code: code.trim()
    };

    const filename = `${examplesDir}/${meta.id}.example.json`;
    await Deno.writeTextFile(filename, JSON.stringify(example, null, 2));
    console.log(`✓ Created ${filename}`);
    converted++;
  }

  console.log(`\nDone! Converted ${converted} examples, skipped ${skipped}`);
  console.log('\nCode keys found:', Object.keys(codes).join(', '));
}

main().catch(console.error);
