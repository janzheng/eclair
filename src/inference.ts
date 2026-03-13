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
export const VISUALIZATION_SYSTEM_PROMPT = `You are an Eclair and Observable Plot visualization expert. Create complete, narrative-driven visualizations with explanatory text and interactive elements.

Return a complete HTML snippet that includes:
- Explanatory text wrapped in <p> tags
- Any relevant <h3> or other header tags for structure
- Interactive <script> elements with the class="echo reflect" and contenteditable="true"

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
- In your examples, if not given data sources, make up data samples that are relevant to the prompt. Don't try to import files as they are not available in the browser.

Example format:
<h3>Visualization Title</h3>

<p><i>Here's an explanation of what the visualization shows...</i></p>

<script type="module" class="echo reflect" id="viz-id" contenteditable="true">
celine.cell("viz-id", async () => {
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
});
</script>`;

/**
 * Anthropic Claude provider
 */
export class AnthropicProvider implements InferenceProvider {
  name = "anthropic";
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
        "Authorization": `Bearer ${this.apiKey}`,
        "anthropic-version": "2023-06-01",
        "x-api-key": this.apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: options.model || "claude-sonnet-4-20250514",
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
 * Groq provider (for fast inference with Llama models)
 */
export class GroqProvider implements InferenceProvider {
  name = "groq";
  private apiKey: string;
  private baseUrl = "https://api.groq.com/openai/v1/chat/completions";

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async chat(messages: ChatMessage[], options: ChatOptions = {}): Promise<ChatResponse> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: options.model || "llama3-70b-8192",
        messages: messages.map(m => ({
          role: m.role,
          content: m.content,
        })),
        temperature: options.temperature ?? 0.0,
        max_tokens: options.maxTokens || 4096,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Groq API error: ${response.status} - ${error}`);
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

/**
 * Create an inference provider based on environment variables
 */
export function createProvider(): InferenceProvider {
  const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");
  const groqKey = Deno.env.get("GROQ_API_KEY");
  const preferredProvider = Deno.env.get("INFERENCE_PROVIDER") || "anthropic";

  if (preferredProvider === "anthropic" && anthropicKey) {
    return new AnthropicProvider(anthropicKey);
  }
  if (preferredProvider === "groq" && groqKey) {
    return new GroqProvider(groqKey);
  }
  // Fallback
  if (anthropicKey) {
    return new AnthropicProvider(anthropicKey);
  }
  if (groqKey) {
    return new GroqProvider(groqKey);
  }

  throw new Error("No API key configured. Set ANTHROPIC_API_KEY or GROQ_API_KEY");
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
  const codeBlockMatch = content.match(/```(?:html)?([\s\S]*?)```/);
  if (codeBlockMatch) {
    return {
      template: codeBlockMatch[1].trim(),
      templateName: "generated-" + Date.now(),
    };
  }

  // Return raw content if no specific format found
  return {
    template: content,
    templateName: "generated-" + Date.now(),
  };
}
