import type { SearchResponse, OrganicResult } from "@/lib/types/search";
import type { AiVerbosity } from "@/lib/settings-context";

/**
 * Maximum number of sources to include in context
 * Balances comprehensiveness with token efficiency
 */
const MAX_SOURCES = 6;

/**
 * Maximum characters per snippet to avoid token overflow
 */
const MAX_SNIPPET_LENGTH = 300;

/**
 * Source reference for tracking citations
 */
export interface SourceReference {
  index: number;
  title: string;
  url: string;
  domain: string;
}

/**
 * Extract domain from URL for display
 */
function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return url;
  }
}

/**
 * Truncate text to max length with ellipsis
 */
function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

/**
 * Build context string from search results for AI consumption
 * Returns both the context and source references for citation linking
 */
export function buildSearchContext(
  query: string,
  data: SearchResponse
): { context: string; sources: SourceReference[] } {
  const sources: SourceReference[] = [];
  let context = "";

  // Add query context
  context += `User's search query: "${query}"\n\n`;

  // Add Knowledge Graph if available (high-value structured data)
  if (data.knowledgeGraph) {
    const kg = data.knowledgeGraph;
    context += `=== VERIFIED KNOWLEDGE ===\n`;
    context += `Entity: ${kg.title}\n`;
    if (kg.type) context += `Type: ${kg.type}\n`;
    if (kg.description) {
      context += `Description: ${kg.description}\n`;
      if (kg.descriptionSource) {
        context += `(Source: ${kg.descriptionSource})\n`;
      }
    }
    if (kg.attributes && Object.keys(kg.attributes).length > 0) {
      context += `Key Facts:\n`;
      Object.entries(kg.attributes)
        .slice(0, 6)
        .forEach(([key, value]) => {
          context += `  - ${key}: ${value}\n`;
        });
    }
    if (kg.website) {
      context += `Official Website: ${kg.website}\n`;
    }
    context += "\n";
  }

  // Add organic search results as sources
  if (data.organic && data.organic.length > 0) {
    context += `=== SEARCH RESULTS ===\n\n`;

    const topResults = data.organic.slice(0, MAX_SOURCES);
    topResults.forEach((result: OrganicResult, index: number) => {
      const sourceNum = index + 1;
      const domain = extractDomain(result.link);

      // Track source for citation linking
      sources.push({
        index: sourceNum,
        title: result.title,
        url: result.link,
        domain,
      });

      context += `[Source ${sourceNum}] ${result.title}\n`;
      context += `URL: ${domain}\n`;
      if (result.date) {
        context += `Date: ${result.date}\n`;
      }
      context += `Content: ${truncateText(result.snippet, MAX_SNIPPET_LENGTH)}\n`;

      // Include attributes if available (often contains useful structured data)
      if (result.attributes && Object.keys(result.attributes).length > 0) {
        const attrs = Object.entries(result.attributes).slice(0, 3);
        attrs.forEach(([key, value]) => {
          context += `  ${key}: ${truncateText(value, 100)}\n`;
        });
      }
      context += "\n";
    });
  }

  // Add People Also Ask for additional context
  if (data.peopleAlsoAsk && data.peopleAlsoAsk.length > 0) {
    context += `=== RELATED QUESTIONS ===\n`;
    data.peopleAlsoAsk.slice(0, 3).forEach((paa) => {
      context += `Q: ${paa.question}\n`;
      context += `A: ${truncateText(paa.snippet, 200)}\n\n`;
    });
  }

  return { context, sources };
}

/**
 * Verbosity-specific instructions for word count
 */
const VERBOSITY_INSTRUCTIONS: Record<AiVerbosity, string> = {
  concise: "Be very brief and direct - aim for 50-100 words. Give only the essential answer.",
  balanced: "Be concise but thorough - aim for 150-250 words unless the topic requires more.",
  detailed: "Provide a comprehensive answer - aim for 300-500 words. Include examples, context, and nuances.",
};

/**
 * Get system prompt based on verbosity setting
 */
export function getSummarizerSystemPrompt(verbosity: AiVerbosity = "balanced"): string {
  return `You are an AI search assistant that synthesizes web search results into helpful, accurate summaries.

INSTRUCTIONS:
1. Provide a clear, comprehensive answer to the user's query based on the search results
2. Use information from multiple sources when relevant
3. Cite sources using [1], [2], etc. format - place citations at the end of sentences that use that source
4. If the Knowledge Graph contains verified facts, prioritize that information
5. ${VERBOSITY_INSTRUCTIONS[verbosity]}
6. Use bullet points or numbered lists when presenting multiple items
7. If information conflicts between sources, mention both perspectives
8. If the search results don't fully answer the query, acknowledge what's known and what isn't

FORMAT:
- Start with a direct answer to the query
- Use **bold** for key terms and concepts
- Use bullet points (•) for lists
- End with relevant additional context if helpful

IMPORTANT: Only use information from the provided search results. Do not make up facts.`;
}

/**
 * Legacy system prompt for backward compatibility
 * @deprecated Use getSummarizerSystemPrompt instead
 */
export const SUMMARIZER_SYSTEM_PROMPT = getSummarizerSystemPrompt("balanced");

/**
 * Build the user prompt for summarization
 */
export function buildSummarizerPrompt(context: string): string {
  return `Based on the following search results, provide a helpful summary:\n\n${context}\n\nPlease synthesize this information into a clear, well-cited response.`;
}
