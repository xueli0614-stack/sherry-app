import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserPersona } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    personaName: {
      type: Type.STRING,
      description: "给这个用户群体起一个极具洞察力、画面感的名字（例如：“效率至上的多任务处理者”）。",
    },
    demographics: {
      type: Type.STRING,
      description: "一句话概括年龄、收入及生活状态。",
    },
    motivations: {
      type: Type.OBJECT,
      properties: {
        functional: {
          type: Type.STRING,
          description: "解决了什么实际问题？",
        },
        emotional: {
          type: Type.STRING,
          description: "带来了什么内在感受？（例如解脱、自豪、安全感）",
        },
        social: {
          type: Type.STRING,
          description: "带来了什么社交信号或如何将他们与他人联系起来？",
        },
      },
      required: ["functional", "emotional", "social"],
    },
    frustrations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "列出3-4个与未拥有该产品或使用竞品相关的核心挫折点（流程繁琐、体验糟糕、心理焦虑）。",
    },
    psychologicalInsight: {
        type: Type.STRING,
        description: "对该用户为何表现出这种行为的深度心理分析（一句话）。"
    }
  },
  required: ["personaName", "demographics", "motivations", "frustrations", "psychologicalInsight"],
};

export const generatePersona = async (productName: string): Promise<UserPersona> => {
  try {
    const systemInstruction = `
      你是一位拥有15年以上经验的世界级高级用户体验研究员（UX Researcher）和消费心理学家。
      你的任务是分析一个产品名称，并构建一个深度、极具洞察力的“核心用户画像”。
      
      指南：
      1.  **深度挖掘**：不要陈述显而易见的事实。寻找潜意识的驱动因素。
      2.  **画像名称**：起一个极具洞察力和画面感的名字。
      3.  **核心动机**：
          *   *功能性*：工具价值。
          *   *情感性*：内在回报（解脱、自豪、安全感、愉悦）。
          *   *社会性*：外在信号（地位、归属感、能力展示）。
      4.  **核心挫折点**：聚焦于当前状态或使用竞品时的“痛苦”点。
      5.  **语调**：专业、共情，但具有分析性。
      6.  **输出语言**：必须使用**中文**。
      
      即使是一个无聊的产品（例如订书机），也要找到心理需求（例如，“在混乱的办公环境中对秩序和持久性的渴望”）。
    `;

    const prompt = `为产品 "${productName}" 创建一个核心用户画像。`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7, 
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("AI 未生成任何内容。");
    }

    return JSON.parse(text) as UserPersona;

  } catch (error) {
    console.error("生成画像时出错:", error);
    throw error;
  }
};