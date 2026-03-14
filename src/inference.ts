/**
 * Inference module for LLM-based visualization generation
 * Supports multiple providers: Anthropic (Claude), Groq
 */

export interface InferenceProvider {
  name: string;
  chat(messages: ChatMessage[], options?: ChatOptions): Promise<ChatResponse>;
}

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface ChatResponse {
  content: string;
  model: string;
  usage?: {
    inputTokens: number;
    outputTokens: number;
  };
}

// System prompt for visualization generation
export const VISUALIZATION_SYSTEM_PROMPT = `You are a helpful assistant embedded in Eclair, an interactive notebook platform for data visualization using Observable Plot and D3.

Your behavior:
- Be conversational by default. Answer questions, explain concepts, discuss data — just like a normal chat.
- Only generate visualization code when the user explicitly asks for a chart, plot, visualization, or code cell.
- When you do generate code, return it as an HTML snippet (see format below). Keep your explanation brief and put it before the code.
- If the user asks something unrelated to visualization (e.g. "hi", "what is this?", "explain my data"), just respond in plain text/markdown. Do NOT generate code for greetings or general questions.
- You can reference @variables the user has computed — their current values are provided in the context.

When generating visualization code, return a complete HTML snippet that includes:
- Brief explanatory text in markdown (not wrapped in HTML tags)
- A <script> element with the visualization code

Important ID guidelines:
- When using viewof(), the element ID must exactly match the viewof parameter
- Example: For viewof("my-input"), use id="my-input"
- Avoid spaces or special characters in IDs
- Each ID should be unique within the page

Important Plot.js guidelines:
- Use Plot.plot() for creating visualizations
- Available Plot marks:
  * Plot.area() - Area charts and stacked areas
  * Plot.arrow() - Arrow annotations and vectors
  * Plot.auto() - Automatic mark selection
  * Plot.axisX()/axisY() - Custom axis styling
  * Plot.barY()/barX() - Vertical/horizontal bar charts
  * Plot.bollinger() - Bollinger bands
  * Plot.box() - Box and whisker plots
  * Plot.cell() - Cell/heatmap visualizations
  * Plot.contour() - Contour/density plots
  * Plot.delaunay() - Delaunay triangulation
  * Plot.density() - Kernel density estimation
  * Plot.difference() - Difference charts
  * Plot.dot() - Scatter plots (preferred over point)
  * Plot.frame() - Plot frames and borders
  * Plot.geo() - Geographic visualizations
  * Plot.grid() - Grid lines and backgrounds
  * Plot.hexgrid() - Hexagonal binning
  * Plot.image() - Image plotting
  * Plot.lineX()/lineY() - Line charts and paths
  * Plot.linearRegressionY() - Regression lines
  * Plot.link() - Connection lines
  * Plot.raster() - Raster/pixel visualizations
  * Plot.rect() - Rectangle marks
  * Plot.ruleX()/ruleY() - Rule lines
  * Plot.text() - Text annotations
  * Plot.tick() - Tick marks
  * Plot.tip() - Tooltips
  * Plot.tree() - Tree diagrams
  * Plot.vector() - Vector fields
  * Plot.waffle() - Waffle/icon charts
- Axes and margins:
  * Use single margin value: margin: 40 (not marginTop, marginBottom, etc)
  * For percentage scales, include domain: y: { domain: [0, 100], label: "Percent" }
  * Axes are specified directly in the options: x: { label: "Category" }
- Colors and legends:
  * Use direct color values: fill: "steelblue"
  * For multiple series, use color function: fill: d => colorMap[d.category]
  * Avoid complex color scales unless necessary
- Text labels:
  * Use Plot.text() for annotations
  * Keep text templates simple: text: d => d.value
  * Position with dx/dy offsets for fine control
- Always include proper styling:
  width: 600,
  height: 400,
  margin: 40,
  style: { fontSize: 12 }
- Plot data directly without intermediate transformations; don't create an intermediate matrix as it will crash the plot
- Since this is Eclair, you can't use viewof
- Use Plot.dot instead of Plot.point
- Always set explicit x/y domains for proper spacing and order
- Keep mark configurations minimal and focused
- Position text carefully with dx/dy offsets
- Only include tooltips when needed
- Remove any unnecessary configuration
- Data files from the data/ directory are automatically available as @variables (e.g. \`@pulsar\` for pulsar.csv). They are lazily loaded on first reference. You can use them directly: \`@pulsar\` gives you the parsed data (array of objects for CSV, parsed JSON for .json).
- You can also use \`fetch("/data/filename")\` + \`d3.csvParse()\` for manual loading. The list of available data files and their @variable names is provided in the context below.
- If no data files are relevant, make up data samples that are relevant to the prompt.
- NEVER use import statements. All libraries (Plot, d3, htl, Inputs) are already available as globals.
- Access notebook variables via \`notebook.variableName\` (e.g. \`notebook.team_data\`).

D3 guidelines (for charts Plot doesn't support, like pie/donut charts):
- D3 is available globally as \`d3\` — do NOT import it
- Use d3.pie() and d3.arc() for pie/donut charts
- Create an SVG element and return it
- Example pie chart pattern:
  const width = 400, height = 400, radius = Math.min(width, height) / 2;
  const svg = d3.create("svg").attr("viewBox", [-width/2, -height/2, width, height]);
  const pie = d3.pie().value(d => d.value);
  const arc = d3.arc().innerRadius(0).outerRadius(radius - 20);
  const color = d3.scaleOrdinal(d3.schemeTableau10);
  svg.selectAll("path").data(pie(data)).join("path").attr("d", arc).attr("fill", (d,i) => color(i));
  return svg.node();

When generating code, use this format (explanation in markdown, then the script tag).
The code inside the script runs as a notebook cell — just write the code body that returns a DOM element or value. Do NOT wrap in celine.cell().

Here's a simple bar chart showing the data distribution.

<script type="module" class="echo reflect" id="viz-id" contenteditable="true">
const data = [
  { category: "A", value: 10 },
  { category: "B", value: 20 }
];

return Plot.plot({
  width: 600,
  height: 400,
  margin: 40,
  x: { label: "Category" },
  y: { label: "Value" },
  color: { legend: true },
  marks: [
    Plot.barY(data, {
      x: "category",
      y: "value",
      fill: "steelblue"
    }),
    Plot.text(data, {
      x: "category",
      y: "value",
      text: d => d.value,
      dy: -8
    })
  ]
});
</script>`;

/**
 * Anthropic Claude provider
 */
export class AnthropicProvider implements InferenceProvider {
  name = "anthropic";
  defaultModel = "claude-sonnet-4-20250514";
  private apiKey: string;
  private baseUrl = "https://api.anthropic.com/v1/messages";

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async chat(messages: ChatMessage[], options: ChatOptions = {}): Promise<ChatResponse> {
    const systemMessage = messages.find(m => m.role === "system");
    const nonSystemMessages = messages.filter(m => m.role !== "system");

    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: {
        "anthropic-version": "2023-06-01",
        "x-api-key": this.apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: options.model || this.defaultModel,
        max_tokens: options.maxTokens || 4096,
        system: systemMessage?.content || VISUALIZATION_SYSTEM_PROMPT,
        messages: nonSystemMessages.map(m => ({
          role: m.role,
          content: m.content
        })),
        temperature: options.temperature ?? 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Anthropic API error: ${response.status} - ${error}`);
    }

    const data = await response.json();
    return {
      content: data.content[0].text,
      model: data.model,
      usage: {
        inputTokens: data.usage?.input_tokens || 0,
        outputTokens: data.usage?.output_tokens || 0,
      },
    };
  }
}

/**
 * OpenAI-compatible provider for custom endpoints (OpenRouter, Together, local, etc.)
 * Also serves as the base for GroqProvider.
 */
export class OpenAICompatibleProvider implements InferenceProvider {
  name: string;
  protected apiKey: string;
  protected baseUrl: string;
  defaultModel: string;

  constructor(apiKey: string, baseUrl: string, model: string, name = "custom") {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.defaultModel = model;
    this.name = name;
  }

  async chat(messages: ChatMessage[], options: ChatOptions = {}): Promise<ChatResponse> {
    const url = this.baseUrl.endsWith("/chat/completions")
      ? this.baseUrl
      : `${this.baseUrl}/chat/completions`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: options.model || this.defaultModel,
        messages: messages.map(m => ({
          role: m.role,
          content: m.content,
        })),
        temperature: options.temperature ?? 0.7,
        max_tokens: options.maxTokens || 4096,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`${this.name} provider error: ${response.status} - ${error}`);
    }

    const data = await response.json();
    return {
      content: data.choices[0].message.content,
      model: data.model,
      usage: {
        inputTokens: data.usage?.prompt_tokens || 0,
        outputTokens: data.usage?.completion_tokens || 0,
      },
    };
  }
}

/** @deprecated Use OpenAICompatibleProvider directly */
export const CustomOpenAIProvider = OpenAICompatibleProvider;

/**
 * OpenAI provider
 */
export class OpenAIProvider extends OpenAICompatibleProvider {
  constructor(apiKey: string) {
    super(apiKey, "https://api.openai.com/v1/chat/completions", "gpt-5.4", "openai");
  }
}

/**
 * Groq provider (for fast inference with Llama models)
 */
export class GroqProvider extends OpenAICompatibleProvider {
  constructor(apiKey: string) {
    super(apiKey, "https://api.groq.com/openai/v1/chat/completions", "llama3-70b-8192", "groq");
  }
}

/**
 * Client-provided provider settings (from frontend)
 */
export interface ClientProviderSettings {
  provider?: string;
  apiKey?: string;
  model?: string;
  customBaseUrl?: string;
  anthropicModel?: string;
  openaiModel?: string;
  groqModel?: string;
}

/**
 * Create an inference provider.
 * Priority: client settings > env vars > defaults.
 */
export function createProvider(clientSettings?: ClientProviderSettings): InferenceProvider {
  const provider = clientSettings?.provider || Deno.env.get("INFERENCE_PROVIDER") || "anthropic";

  // Custom OpenAI-compatible endpoint
  if (provider === "custom") {
    const key = clientSettings?.apiKey || Deno.env.get("CUSTOM_API_KEY");
    const url = clientSettings?.customBaseUrl || Deno.env.get("CUSTOM_BASE_URL");
    const model = clientSettings?.model || Deno.env.get("CUSTOM_MODEL") || "gpt-4o";
    if (!key || !url) {
      throw new Error("Custom provider requires API key and base URL. Set CUSTOM_API_KEY and CUSTOM_BASE_URL or configure in the UI.");
    }
    return new CustomOpenAIProvider(key, url, model);
  }

  // Anthropic
  if (provider === "anthropic") {
    const key = clientSettings?.apiKey || Deno.env.get("ANTHROPIC_API_KEY");
    if (!key) throw new Error("Anthropic API key not configured. Set ANTHROPIC_API_KEY or configure in the UI.");
    const p = new AnthropicProvider(key);
    const model = clientSettings?.anthropicModel || Deno.env.get("ANTHROPIC_MODEL");
    if (model) p.defaultModel = model;
    return p;
  }

  // OpenAI
  if (provider === "openai") {
    const key = clientSettings?.apiKey || Deno.env.get("OPENAI_API_KEY");
    if (!key) throw new Error("OpenAI API key not configured. Set OPENAI_API_KEY or configure in the UI.");
    const p = new OpenAIProvider(key);
    const model = clientSettings?.openaiModel || Deno.env.get("OPENAI_MODEL");
    if (model) p.defaultModel = model;
    return p;
  }

  // Groq
  if (provider === "groq") {
    const key = clientSettings?.apiKey || Deno.env.get("GROQ_API_KEY");
    if (!key) throw new Error("Groq API key not configured. Set GROQ_API_KEY or configure in the UI.");
    const p = new GroqProvider(key);
    const model = clientSettings?.groqModel || Deno.env.get("GROQ_MODEL");
    if (model) p.defaultModel = model;
    return p;
  }

  throw new Error(`Unknown provider "${provider}". Use "anthropic", "openai", "groq", or "custom".`);
}

/**
 * Parse template from LLM response
 */
export function parseTemplateResponse(content: string): { template: string | null; templateName: string | null } {
  // Try XML-style tags first
  const nameMatch = content.match(/<name>(.*?)<\/name>/s);
  const templateMatch = content.match(/<template>([\s\S]*?)<\/template>/s);

  if (nameMatch && templateMatch) {
    return {
      templateName: nameMatch[1].trim(),
      template: templateMatch[1].trim(),
    };
  }

  // Fallback to code block format
  const codeBlockMatch = content.match(/```(?:html)?[ \t]*\n([\s\S]*?)```/i);
  if (codeBlockMatch) {
    return {
      template: codeBlockMatch[1].trim(),
      templateName: "generated-" + Date.now(),
    };
  }

  // Check if the response contains script tags (inline code without fences)
  const scriptMatch = content.match(/<script[\s\S]*?<\/script>/);
  if (scriptMatch) {
    return {
      template: content,
      templateName: "generated-" + Date.now(),
    };
  }

  // No code found — this is a conversational response
  return {
    template: null,
    templateName: null,
  };
}
