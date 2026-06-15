// ============================================================
// LLM API Service Layer
// Supports DeepSeek and OpenAI-compatible APIs
// API keys are stored in localStorage (demo only)
// ============================================================

export type LLMProvider = "deepseek" | "openai" | "mock";

export interface LLMConfig {
  provider: LLMProvider;
  apiKey: string;
  model: string;
}

const STORAGE_KEY = "ai_claw_llm_config";

const DEFAULT_MODELS: Record<LLMProvider, string> = {
  deepseek: "deepseek-chat",
  openai: "gpt-4o-mini",
  mock: "mock",
};

const API_ENDPOINTS: Record<LLMProvider, string> = {
  deepseek: "https://api.deepseek.com/v1/chat/completions",
  openai: "https://api.openai.com/v1/chat/completions",
  mock: "",
};

export function getLLMConfig(): LLMConfig {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return { provider: "mock", apiKey: "", model: "mock" };
}

export function saveLLMConfig(config: LLMConfig): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
}

export function isLLMConfigured(): boolean {
  const config = getLLMConfig();
  return config.provider !== "mock" && config.apiKey.trim().length > 0;
}

// Core chat completion function
export async function chatCompletion(
  messages: { role: "system" | "user" | "assistant"; content: string }[],
  onChunk?: (text: string) => void
): Promise<string> {
  const config = getLLMConfig();

  // If no API key, fall back to mock
  if (config.provider === "mock" || !config.apiKey.trim()) {
    return "";
  }

  const endpoint = API_ENDPOINTS[config.provider];
  const model = config.model || DEFAULT_MODELS[config.provider];

  try {
    const useStream = !!onChunk;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        stream: useStream,
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`API Error ${response.status}: ${err}`);
    }

    if (useStream && response.body) {
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));
        for (const line of lines) {
          const data = line.slice(6);
          if (data === "[DONE]") continue;
          try {
            const parsed = JSON.parse(data);
            const delta = parsed.choices?.[0]?.delta?.content || "";
            if (delta) {
              fullText += delta;
              onChunk(delta);
            }
          } catch {}
        }
      }
      return fullText;
    } else {
      const data = await response.json();
      return data.choices?.[0]?.message?.content || "";
    }
  } catch (error) {
    console.error("LLM API error:", error);
    throw error;
  }
}

// ── Specialized prompts for each module ──────────────────────

export async function askKnowledgeBase(
  question: string,
  knowledgeContext: string,
  onChunk?: (text: string) => void
): Promise<string> {
  const messages = [
    {
      role: "system" as const,
      content: `你是一个专业的外贸AI助手，基于企业知识库回答问题。知识库内容如下：

${knowledgeContext}

回答要求：
1. 只基于知识库内容回答，不要编造信息
2. 如果问题是英文，用英文回答；如果是中文，用中文回答；如果是西班牙文，用西班牙文回答
3. 答案要简洁专业，附带来源引用（格式：📎 来源：文件名）
4. 如果知识库中没有相关信息，诚实告知并建议联系销售团队`,
    },
    { role: "user" as const, content: question },
  ];
  return chatCompletion(messages, onChunk);
}

export async function generateSocialPost(
  productInfo: string,
  platform: string,
  language: string,
  contentType: string,
  onChunk?: (text: string) => void
): Promise<string> {
  const langMap: Record<string, string> = {
    en: "English",
    es: "Spanish",
    de: "German",
    ar: "Arabic",
  };
  const messages = [
    {
      role: "system" as const,
      content: `你是一个专业的外贸社媒内容创作专家。请根据产品信息生成适合${platform}平台的${langMap[language] || language}语言${contentType}内容。

要求：
1. 语言：${langMap[language] || language}
2. 平台：${platform}（遵循该平台的内容风格和字数限制）
3. 内容类型：${contentType}
4. 包含适当的emoji、hashtag
5. 突出产品核心卖点（认证、MOQ、OEM能力）
6. 结尾有明确的CTA（行动号召）
7. 专业、吸引眼球、适合B2B外贸场景`,
    },
    {
      role: "user" as const,
      content: `产品信息：${productInfo}\n\n请生成${platform}平台的${langMap[language] || language}帖子内容。`,
    },
  ];
  return chatCompletion(messages, onChunk);
}

export async function generatePersonalizedEmail(
  customerInfo: {
    company: string;
    contact: string;
    country: string;
    title: string;
    tags: string[];
  },
  productInfo: string,
  onChunk?: (text: string) => void
): Promise<string> {
  const messages = [
    {
      role: "system" as const,
      content: `你是一个专业的外贸开发信撰写专家。请根据客户信息和产品信息，生成一封高度个性化的英文开发信。

要求：
1. 语言：英文
2. 格式：包含Subject行和正文
3. 个性化：提及客户公司名、所在国家市场特点
4. 突出产品与客户需求的匹配点
5. 专业、简洁、有说服力
6. 结尾有明确的下一步行动建议
7. 控制在300字以内`,
    },
    {
      role: "user" as const,
      content: `客户信息：
- 公司：${customerInfo.company}
- 联系人：${customerInfo.contact}（${customerInfo.title}）
- 国家：${customerInfo.country}
- 客户标签：${customerInfo.tags.join(", ")}

产品信息：${productInfo}

请生成个性化开发信。`,
    },
  ];
  return chatCompletion(messages, onChunk);
}
