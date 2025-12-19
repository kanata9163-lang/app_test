
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ModelName } from "./types";

export const generatePostPlan = async (
  theme: string, 
  count: number, 
  referenceImages: string[]
): Promise<{ prompt: string; caption: string; hashtags: string[]; imageText: string }[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const imageParts = referenceImages.map(img => ({
    inlineData: {
      data: img.split(',')[1],
      mimeType: 'image/png'
    }
  }));

  const systemInstruction = `
    あなたはInstagramで絶大な支持を得る「ミニマリスト系情報メディア」の編集長です。
    ユーザーのテーマに基づき、${count}枚の連続したカルーセル投稿を企画してください。

    【デザインコンセプト】
    - 余白の美学: 画面の60%以上を何も置かない「余白」として活用してください。
    - タイポグラフィ: 非常に太いゴシック体（Bold Gothic）の日本語を主役にします。
    - 構成: 「短いインパクトのある見出し（1行）」＋「補足説明（2〜3行）」のシンプルな構成を厳守してください。
    - 配色: 白・ライトグレー・ベージュなどの淡い色を背景にし、文字は黒または濃いグレーで視認性を高めます。

    【画像生成プロンプト(prompt)の書き方】
    Gemini 3 Pro Image向けに、以下の要素を英語で詳細に記述してください。
    - テキスト指示: "Large, extremely bold Japanese Gothic font. Headline: '見出し', Body: '補足説明2〜3行'"
    - レイアウト: "Minimalist layout with excessive whitespace", "Center-aligned or bottom-left aligned text", "No cluttered elements"
    - 背景: "Clean, flat, high-key solid color background (off-white or light beige)"
    - 装飾: 必要な場合のみ、非常にシンプルなフラットアイコンを1つだけ配置してください。

    返答は日本語のキャプションも含め、必ず指定されたJSONフォーマットで出力してください。
  `;

  const prompt = `テーマ: ${theme}. ${count}枚の投稿を作成してください。1枚からでも完結する質の高い構成にしてください。`;

  const response = await ai.models.generateContent({
    model: ModelName.TEXT,
    contents: { parts: [...imageParts, { text: prompt }] },
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            prompt: { type: Type.STRING, description: "Detailed English prompt for image generation focusing on bold gothic text and whitespace." },
            imageText: { type: Type.STRING, description: "The Japanese text content (Headline + Body) for this slide." },
            caption: { type: Type.STRING, description: "Japanese Instagram caption." },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["prompt", "imageText", "caption", "hashtags"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return [];
  }
};

export const generateImage = async (prompt: string, referenceImage?: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const parts: any[] = [{ text: prompt }];
  if (referenceImage) {
    parts.unshift({
      inlineData: {
        data: referenceImage.split(',')[1],
        mimeType: 'image/png'
      }
    });
  }

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: ModelName.IMAGE,
    contents: { parts },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: "1K"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image data returned from model");
};
