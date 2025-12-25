import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Job, CandidateProfile } from '../types';

// NOTE: In a real app, do not expose API Key on client.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

// Model constants
const MODEL_FLASH = 'gemini-2.5-flash';

/**
 * Generates a Job Description based on a title and basic keywords.
 */
export const generateJobDescription = async (title: string, rawKeywords: string): Promise<string> => {
  try {
    const prompt = `Bạn là một chuyên gia nhân sự. Hãy viết một mô tả công việc (Job Description) chi tiết, chuyên nghiệp bằng tiếng Việt cho vị trí: "${title}".
    Các yêu cầu chính: ${rawKeywords}.
    Định dạng đầu ra là Markdown, bao gồm các mục: Mô tả công việc, Yêu cầu ứng viên, Quyền lợi.`;

    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: prompt,
    });

    return response.text || "Không thể tạo mô tả công việc lúc này.";
  } catch (error) {
    console.error("Error generating JD:", error);
    return "Lỗi khi kết nối với AI.";
  }
};

/**
 * Analyzes a CV text against a Job Description to provide a match score.
 */
export const analyzeCandidateMatch = async (cvText: string, jobDescription: string): Promise<{ matchScore: number; reasoning: string; missingSkills: string[] }> => {
  try {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        matchScore: { type: Type.INTEGER, description: "Score from 0 to 100 indicating fit." },
        reasoning: { type: Type.STRING, description: "Short explanation of the score in Vietnamese." },
        missingSkills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of missing critical skills." }
      },
      required: ["matchScore", "reasoning", "missingSkills"]
    };

    const prompt = `So sánh hồ sơ ứng viên sau với mô tả công việc.
    
    JOB DESCRIPTION:
    ${jobDescription}

    CANDIDATE CV:
    ${cvText}
    
    Hãy đánh giá mức độ phù hợp.`;

    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text);

  } catch (error) {
    console.error("Error matching candidate:", error);
    return { matchScore: 0, reasoning: "Lỗi phân tích.", missingSkills: [] };
  }
};

/**
 * Analyzes a CV specifically for the CV Builder feature (Strengths/Weaknesses).
 */
export const analyzeCVQuality = async (cvText: string): Promise<{ score: number; strengths: string[]; weaknesses: string[]; suggestions: string[] }> => {
  try {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        score: { type: Type.INTEGER, description: "Quality score 0-100." },
        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["score", "strengths", "weaknesses", "suggestions"]
    };

    const prompt = `Đóng vai một chuyên gia tuyển dụng (HR Manager). Hãy phân tích nội dung CV dưới đây và đưa ra đánh giá chi tiết để ứng viên cải thiện hồ sơ. Ngôn ngữ: Tiếng Việt.
    
    CV CONTENT:
    ${cvText}`;

    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response");
    return JSON.parse(text);
  } catch (error) {
    console.error("Error analyzing CV:", error);
    return { score: 0, strengths: [], weaknesses: [], suggestions: ["Lỗi kết nối AI"] };
  }
};

/**
 * Starts an AI Interview session context.
 */
export const startInterviewSession = (jobTitle: string) => {
  const chat = ai.chats.create({
    model: MODEL_FLASH,
    config: {
      systemInstruction: `Bạn là một người phỏng vấn AI chuyên nghiệp cho vị trí ${jobTitle}. 
      Nhiệm vụ của bạn là phỏng vấn ứng viên qua chat.
      Quy tắc:
      1. Chỉ hỏi TỪNG câu hỏi một. Đừng hỏi dồn.
      2. Câu hỏi đầu tiên nên là yêu cầu ứng viên giới thiệu bản thân.
      3. Sau khi ứng viên trả lời, hãy nhận xét ngắn gọn (tích cực/góp ý) rồi hỏi câu tiếp theo liên quan đến câu trả lời hoặc chuyển sang chuyên môn.
      4. Giữ thái độ lịch sự, chuyên nghiệp nhưng thân thiện. Ngôn ngữ: Tiếng Việt.
      5. Kết thúc phỏng vấn sau khoảng 5 câu hỏi bằng lời cảm ơn.`,
    }
  });
  return chat;
};
