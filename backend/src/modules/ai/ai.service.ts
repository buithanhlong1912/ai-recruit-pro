import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { AnalyzeCVDto } from './dto/analyze-cv.dto';
import { GenerateJobDescriptionDto } from './dto/generate-job-description.dto';
import { MatchCandidateDto } from './dto/match-candidate.dto';
import { InterviewMessageDto } from './dto/interview-message.dto';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
  }

  async generateJobDescription(dto: GenerateJobDescriptionDto): Promise<string> {
    try {
      const prompt = `Bạn là một chuyên gia tuyển dụng chuyên nghiệp. Hãy tạo một mô tả công việc hấp dẫn và chuyên nghiệp dựa trên các thông tin sau:

Vị trí: ${dto.jobTitle}
Công ty: ${dto.companyName}
Kỹ năng yêu cầu: ${dto.skills.join(', ')}
Yêu cầu: ${dto.requirements}

Yêu cầu:
1. Viết bằng tiếng Việt
2. Tạo mô tả công việc hấp dẫn, chuyên nghiệp
3. Bao gồm các phần: Giới thiệu, Yêu cầu, Quyền lợi, Cách thức ứng tuyển
4. Độ dài khoảng 300-500 từ
5. Sử dụng ngôn ngữ chuyên nghiệp nhưng hấp dẫn
6. Tối ưu cho hệ thống ATS (Applicant Tracking System)`;

      const result = await this.model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      this.logger.error('Error generating job description:', error);
      throw new Error('Failed to generate job description');
    }
  }

  async analyzeCV(dto: AnalyzeCVDto): Promise<any> {
    try {
      const jobContext = dto.jobDescription
        ? `Yêu cầu công việc mục tiêu:\n${dto.jobDescription}\n\n`
        : '';

      const prompt = `${jobContext}Bạn là một chuyên gia tuyển dụng và HR. Hãy phân tích CV sau và đưa ra đánh giá chi tiết:

Nội dung CV:
${dto.cvContent}

Hãy phân tích và trả về kết quả dạng JSON với cấu trúc sau:
{
  "overallScore": 0-100,
  "strengths": ["điểm mạnh 1", "điểm mạnh 2"],
  "weaknesses": ["điểm cần cải thiện 1", "điểm cần cải thiện 2"],
  "improvements": ["gợi ý cải thiện 1", "gợi ý cải thiện 2"],
  "atsComplianceScore": 0-100,
  "keywordMatches": ["từ khóa phù hợp 1", "từ khóa phù hợp 2"],
  "missingKeywords": ["từ khóa còn thiếu 1", "từ khóa còn thiếu 2"],
  "summary": "tổng quan ngắn gọn"
}

Yêu cầu:
1. Đánh giá công bằng và khách quan
2. Đưa ra các gợi ý cụ thể và có thể thực hiện được
3. Xác định các từ khóa quan trọng cho ATS
4. Viết bằng tiếng Việt`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      // Extract JSON from response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      throw new Error('Failed to parse AI response');
    } catch (error) {
      this.logger.error('Error analyzing CV:', error);
      throw new Error('Failed to analyze CV');
    }
  }

  async matchCandidate(dto: MatchCandidateDto): Promise<any> {
    try {
      const prompt = `Bạn là một chuyên gia tuyển dụng AI. Hãy phân tích mức độ phù hợp giữa ứng viên và yêu cầu công việc:

Yêu cầu công việc:
${dto.jobDescription}

Yêu cầu kỹ năng:
${dto.jobRequirements}

CV của ứng viên:
${dto.cvContent}

Hãy đánh giá và trả về kết quả dạng JSON với cấu trúc sau:
{
  "score": 0-100,
  "matchedSkills": ["kỹ năng phù hợp 1", "kỹ năng phù hợp 2"],
  "missingSkills": ["kỹ năng còn thiếu 1", "kỹ năng còn thiếu 2"],
  "summary": "đánh giá tổng quan",
  "recommendations": ["khuyến nghị 1", "khuyến nghị 2"]
}

Yêu cầu:
1. Đánh giá kỹ lưỡng và công bằng
2. Tập trung vào kỹ năng và kinh nghiệm thực tế
3. Xác định các kỹ năng còn thiếu và cần bổ sung
4. Đưa ra khuyến nghị cụ thể
5. Viết bằng tiếng Việt`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      // Extract JSON from response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      throw new Error('Failed to parse AI response');
    } catch (error) {
      this.logger.error('Error matching candidate:', error);
      throw new Error('Failed to match candidate');
    }
  }

  async startInterviewSession(jobTitle: string, jobDescription: string): Promise<string> {
    try {
      const prompt = `Bạn là một nhà phỏng vấn chuyên nghiệp cho vị trí ${jobTitle}. Hãy bắt đầu buổi phỏng vấn bằng cách giới thiệu bản thân và đặt câu hỏi đầu tiên.

Thông tin công việc:
${jobDescription}

Yêu cầu:
1. Giới thiệu ngắn gọn về vai trò của bạn
2. Đặt câu hỏi đầu tiên về kinh nghiệm hoặc động lực của ứng viên
3. Thân thiện và chuyên nghiệp
4. Viết bằng tiếng Việt
5. Chỉ gửi nội dung câu hỏi, không thêm bất kỳ giải thích nào khác`;

      const result = await this.model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      this.logger.error('Error starting interview session:', error);
      throw new Error('Failed to start interview session');
    }
  }

  async continueInterview(dto: InterviewMessageDto): Promise<string> {
    try {
      const conversationHistory = dto.conversationHistory
        ? `\nLịch sử hội thoại trước đó:\n${dto.conversationHistory}\n`
        : '';

      const prompt = `Bạn là một nhà phỏng vấn chuyên nghiệp cho vị trí ${dto.jobTitle}.${conversationHistory}

Câu trả lời của ứng viên:
${dto.message}

Hãy tiếp tục buổi phỏng vấn bằng cách:
1. Phản hồi ngắn gọn về câu trả lời (nếu cần)
2. Đặt câu hỏi tiếp theo về kỹ năng, kinh nghiệm, hoặc tình huống liên quan đến vị trí ${dto.jobTitle}
3. Thân thiện và chuyên nghiệp
4. Viết bằng tiếng Việt
5. Chỉ gửi nội dung câu hỏi tiếp theo, không thêm bất kỳ giải thích nào khác
6. Đặt khoảng 5-8 câu hỏi tổng thể trong buổi phỏng vấn, bắt đầu từ cơ bản đến nâng cao`;

      const result = await this.model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      this.logger.error('Error continuing interview:', error);
      throw new Error('Failed to continue interview');
    }
  }

  async generateInterviewQuestions(
    jobTitle: string,
    jobDescription: string,
    questionCount: number = 10,
  ): Promise<string[]> {
    try {
      const prompt = `Bạn là một chuyên gia tuyển dụng. Hãy tạo ${questionCount} câu hỏi phỏng vấn cho vị trí ${jobTitle}.

Thông tin công việc:
${jobDescription}

Yêu cầu:
1. Tạo ${questionCount} câu hỏi phỏng vấn chuyên nghiệp
2. Bao gồm cả câu hỏi về kinh nghiệm, kỹ năng chuyên môn, và tình huống
3. Mỗi câu hỏi trên một dòng, bắt đầu bằng số thứ tự
4. Viết bằng tiếng Việt
5. Chỉ trả về danh sách câu hỏi, không thêm nội dung khác`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();

      // Parse questions from response
      const questions = responseText
        .split('\n')
        .filter((line) => line.trim().length > 0)
        .map((line) => line.replace(/^\d+\.\s*/, '').trim())
        .filter((line) => line.length > 0);

      return questions.slice(0, questionCount);
    } catch (error) {
      this.logger.error('Error generating interview questions:', error);
      throw new Error('Failed to generate interview questions');
    }
  }
}
