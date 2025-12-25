import React, { useState } from 'react';
import { FileText, Wand2, Upload, CheckCircle, AlertTriangle, Download } from 'lucide-react';
import { analyzeCVQuality } from '../services/geminiService';
import { CVAnalysisResult } from '../types';

const CVBuilder: React.FC = () => {
  const [cvText, setCvText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<CVAnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!cvText.trim()) return;
    setIsAnalyzing(true);
    const data = await analyzeCVQuality(cvText);
    setResult(data);
    setIsAnalyzing(false);
  };

  const mockFill = () => {
    setCvText(`NGUYEN VAN A
Developer 3 năm kinh nghiệm.
Kỹ năng: React, Node, HTML.
Học vấn: Đại học Bách Khoa.
Kinh nghiệm: Làm freelance web.`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      {/* Input Section */}
      <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
            <FileText className="text-blue-600" />
            Nội dung CV của bạn
          </h3>
          <button onClick={mockFill} className="text-xs text-blue-500 hover:underline">
            Điền mẫu
          </button>
        </div>
        
        <textarea
          className="flex-1 w-full p-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none text-sm font-mono leading-relaxed"
          placeholder="Dán nội dung CV hiện tại của bạn vào đây hoặc nhập kinh nghiệm làm việc..."
          value={cvText}
          onChange={(e) => setCvText(e.target.value)}
        />
        
        <div className="mt-4 flex gap-3">
          <button className="flex-1 py-2.5 px-4 border border-slate-300 rounded-lg text-slate-600 font-medium hover:bg-slate-50 flex items-center justify-center gap-2">
             <Upload size={18} />
             Tải file PDF (OCR)
          </button>
          <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing || !cvText}
            className="flex-[2] py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:opacity-90 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 transition-all"
          >
             {isAnalyzing ? (
               <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
             ) : (
               <Wand2 size={18} />
             )}
             AI Phân tích & Tối ưu
          </button>
        </div>
      </div>

      {/* Result Section */}
      <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-y-auto">
        {!result ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
             <Wand2 size={48} className="mb-4 opacity-20" />
             <p>Nhập nội dung và nhấn Phân tích để AI đánh giá hồ sơ của bạn.</p>
          </div>
        ) : (
          <div className="space-y-6 animate-fadeIn">
             {/* Score */}
             <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100">
               <div>
                 <h4 className="text-sm text-slate-500 font-medium uppercase">Điểm CV AI</h4>
                 <div className="text-4xl font-bold text-slate-800 mt-1">{result.score}/100</div>
               </div>
               <div className="w-16 h-16 rounded-full border-4 border-blue-500 flex items-center justify-center text-blue-600 font-bold text-lg bg-white">
                 {result.score}
               </div>
             </div>

             {/* Analysis Lists */}
             <div>
                <h4 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
                  <CheckCircle size={18} /> Điểm mạnh
                </h4>
                <ul className="space-y-2">
                  {result.strengths.map((s, i) => (
                    <li key={i} className="text-sm text-slate-700 bg-green-50 px-3 py-2 rounded-lg border border-green-100">
                      {s}
                    </li>
                  ))}
                </ul>
             </div>

             <div>
                <h4 className="font-semibold text-amber-600 mb-3 flex items-center gap-2">
                  <AlertTriangle size={18} /> Cần cải thiện
                </h4>
                <ul className="space-y-2">
                  {result.weaknesses.map((w, i) => (
                    <li key={i} className="text-sm text-slate-700 bg-amber-50 px-3 py-2 rounded-lg border border-amber-100">
                      {w}
                    </li>
                  ))}
                </ul>
             </div>

             <div className="pt-4 border-t border-slate-100">
               <h4 className="font-semibold text-blue-600 mb-2">Gợi ý từ AI:</h4>
               <p className="text-sm text-slate-600 italic leading-relaxed">
                 "{result.suggestions.join('. ')}"
               </p>
             </div>

             <button className="w-full py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 flex items-center justify-center gap-2">
               <Download size={18} />
               Xuất CV chuẩn ATS (PDF)
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CVBuilder;
