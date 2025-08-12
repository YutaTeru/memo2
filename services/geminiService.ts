
import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "メモの内容を日本語で30文字以内で簡潔に要約してください。",
    },
    tags: {
      type: Type.ARRAY,
      description: "メモの内容に最も関連する日本語のキーワードを3つから5つ、タグとして抽出してください。",
      items: {
        type: Type.STRING,
      },
    },
  },
  required: ["summary", "tags"],
};

export const analyzeMemo = async (content: string): Promise<{ summary: string, tags: string[] }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `以下のメモの内容を解析し、要約とタグを生成してください。\n\n---\n${content}\n---`,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.2,
      },
    });

    const jsonString = response.text;
    const result = JSON.parse(jsonString);

    if (result && typeof result.summary === 'string' && Array.isArray(result.tags)) {
      return {
        summary: result.summary,
        tags: result.tags.filter((tag: unknown) => typeof tag === 'string' && tag.length > 0),
      };
    } else {
      throw new Error("Invalid JSON structure from AI response.");
    }
  } catch (error) {
    console.error("Error analyzing memo with Gemini:", error);
    // フォールバックとして空の値を返すか、エラーを再スローするか選択
    return {
        summary: '要約の生成に失敗しました。',
        tags: ['エラー']
    };
  }
};
