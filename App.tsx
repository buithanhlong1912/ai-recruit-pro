import React, { useState } from 'react';
import Layout from './components/Layout';
import CVBuilder from './components/CVBuilder';
import AIInterview from './components/AIInterview';
import { Role, Job } from './types';
import { generateJobDescription, analyzeCandidateMatch } from './services/geminiService';
import { PlusCircle, Search, MapPin, DollarSign, UserCheck, Video, FileText, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Mock Data
const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'TechCorp Vietnam',
    location: 'Hồ Chí Minh (Hybrid)',
    salaryRange: '2000$ - 3000$',
    type: 'Toàn thời gian' as any,
    postedDate: '2023-10-25',
    description: 'We are looking for a Senior React dev...',
    requirements: ['React', 'TypeScript', 'NodeJS']
  },
  {
    id: '2',
    title: 'AI Engineer',
    company: 'VinAI Research',
    location: 'Hà Nội',
    salaryRange: '3000$ - 5000$',
    type: 'Toàn thời gian' as any,
    postedDate: '2023-10-26',
    description: 'Build state of the art LLMs...',
    requirements: ['Python', 'PyTorch', 'NLP']
  }
];

const MOCK_STATS = [
  { name: 'T2', jobs: 4, applicants: 24, interviews: 2 },
  { name: 'T3', jobs: 3, applicants: 13, interviews: 5 },
  { name: 'T4', jobs: 2, applicants: 38, interviews: 8 },
  { name: 'T5', jobs: 6, applicants: 40, interviews: 12 },
  { name: 'T6', jobs: 8, applicants: 65, interviews: 20 },
  { name: 'T7', jobs: 5, applicants: 20, interviews: 6 },
  { name: 'CN', jobs: 1, applicants: 5, interviews: 0 },
];

const App: React.FC = () => {
  const [role, setRole] = useState<Role>(Role.CANDIDATE);
  const [currentView, setView] = useState('dashboard');
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  
  // States for specific features
  const [activeInterviewJob, setActiveInterviewJob] = useState<string | null>(null);
  
  // Employer: Job Post State
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newJobKeywords, setNewJobKeywords] = useState('');
  const [generatedJD, setGeneratedJD] = useState('');
  const [isGeneratingJD, setIsGeneratingJD] = useState(false);

  // Candidate: Matching State
  const [matchResults, setMatchResults] = useState<Record<string, number>>({});
  const [isMatching, setIsMatching] = useState(false);

  // --- Handlers ---

  const handleGenerateJD = async () => {
    if (!newJobTitle) return;
    setIsGeneratingJD(true);
    const desc = await generateJobDescription(newJobTitle, newJobKeywords);
    setGeneratedJD(desc);
    setIsGeneratingJD(false);
  };

  const handleMatchJob = async (jobId: string, desc: string) => {
    setIsMatching(true);
    // Mock user CV for demo match
    const mockCV = "Tôi là lập trình viên ReactJS, 5 năm kinh nghiệm. Biết TypeScript, Tailwind.";
    const result = await analyzeCandidateMatch(mockCV, desc);
    setMatchResults(prev => ({ ...prev, [jobId]: result.matchScore }));
    setIsMatching(false);
  };

  // --- Render Views ---

  const renderCandidateDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <h3 className="text-lg font-medium opacity-90">Việc làm phù hợp</h3>
          <p className="text-4xl font-bold mt-2">12</p>
          <p className="text-sm opacity-75 mt-1">Được AI gợi ý hôm nay</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-medium text-slate-600">Hồ sơ đã nộp</h3>
          <p className="text-4xl font-bold text-slate-800 mt-2">5</p>
          <p className="text-sm text-slate-400 mt-1">2 đang chờ phỏng vấn</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-medium text-slate-600">Điểm hồ sơ</h3>
          <p className="text-4xl font-bold text-green-600 mt-2">85/100</p>
          <p className="text-sm text-slate-400 mt-1">Chuẩn ATS quốc tế</p>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-lg text-slate-800">Việc làm mới nhất</h3>
          <button className="text-blue-600 text-sm font-medium hover:underline">Xem tất cả</button>
        </div>
        <div className="divide-y divide-slate-100">
          {jobs.map(job => (
            <div key={job.id} className="p-6 hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-lg text-slate-800">{job.title}</h4>
                  <p className="text-slate-600 font-medium">{job.company}</p>
                  <div className="flex gap-4 mt-2 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                    <span className="flex items-center gap-1"><DollarSign size={14} /> {job.salaryRange}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2">
                     {matchResults[job.id] ? (
                       <span className={`px-3 py-1 rounded-full text-xs font-bold ${matchResults[job.id] > 70 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                         {matchResults[job.id]}% Match
                       </span>
                     ) : (
                       <button 
                         onClick={() => handleMatchJob(job.id, job.description + job.requirements.join(' '))}
                         disabled={isMatching}
                         className="text-xs text-blue-600 hover:bg-blue-50 px-2 py-1 rounded"
                       >
                         {isMatching ? '...' : 'AI Check Match'}
                       </button>
                     )}
                  </div>
                  <div className="flex gap-2">
                    <button 
                       onClick={() => setActiveInterviewJob(job.title)}
                       className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 flex items-center gap-2"
                    >
                      <Video size={16} /> Phỏng vấn thử
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                      Ứng tuyển ngay
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEmployerDashboard = () => (
    <div className="space-y-6">
       {currentView === 'post-job' ? (
         <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">Đăng tin tuyển dụng mới</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tiêu đề vị trí</label>
                <input 
                  type="text" 
                  value={newJobTitle}
                  onChange={(e) => setNewJobTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Ví dụ: Senior Marketing Manager"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Yêu cầu chính (Từ khóa)</label>
                <input 
                  type="text" 
                  value={newJobKeywords}
                  onChange={(e) => setNewJobKeywords(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Ví dụ: 5 năm kinh nghiệm, Tiếng Anh, Leadership"
                />
              </div>
              
              <button 
                onClick={handleGenerateJD}
                disabled={isGeneratingJD || !newJobTitle}
                className="w-full py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 flex items-center justify-center gap-2"
              >
                {isGeneratingJD ? 'AI đang viết...' : <><FileText size={18} /> Dùng AI tạo Mô tả công việc</>}
              </button>

              {generatedJD && (
                <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <h3 className="font-bold text-slate-700 mb-2">Kết quả từ AI:</h3>
                  <textarea 
                    className="w-full h-64 bg-transparent border-none focus:ring-0 text-sm leading-relaxed text-slate-600 resize-none"
                    value={generatedJD}
                    readOnly
                  />
                  <div className="flex justify-end mt-2">
                    <button 
                      onClick={() => {
                        setJobs([...jobs, {
                          id: Date.now().toString(),
                          title: newJobTitle,
                          company: 'Your Company',
                          location: 'Hà Nội',
                          salaryRange: 'Thỏa thuận',
                          type: 'Toàn thời gian' as any,
                          description: generatedJD,
                          requirements: [],
                          postedDate: new Date().toISOString().split('T')[0]
                        }]);
                        setView('emp-dashboard');
                        setNewJobTitle('');
                        setGeneratedJD('');
                      }}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                    >
                      Đăng tin
                    </button>
                  </div>
                </div>
              )}
            </div>
         </div>
       ) : (
         // Employer Overview
         <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
               <p className="text-slate-500 text-sm font-medium">Tin đang tuyển</p>
               <p className="text-3xl font-bold text-slate-800 mt-1">4</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
               <p className="text-slate-500 text-sm font-medium">Ứng viên mới</p>
               <p className="text-3xl font-bold text-blue-600 mt-1">18</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
               <p className="text-slate-500 text-sm font-medium">Đã phỏng vấn AI</p>
               <p className="text-3xl font-bold text-purple-600 mt-1">12</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
               <p className="text-slate-500 text-sm font-medium">Tỷ lệ Match</p>
               <p className="text-3xl font-bold text-green-600 mt-1">78%</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
             <div className="p-6 border-b border-slate-100">
               <h3 className="font-bold text-lg text-slate-800">Ứng viên tiềm năng (AI Filtered)</h3>
             </div>
             <table className="w-full text-sm text-left">
               <thead className="bg-slate-50 text-slate-500 uppercase font-medium">
                 <tr>
                   <th className="px-6 py-4">Ứng viên</th>
                   <th className="px-6 py-4">Vị trí</th>
                   <th className="px-6 py-4">AI Score</th>
                   <th className="px-6 py-4">Trạng thái</th>
                   <th className="px-6 py-4 text-right">Hành động</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {[1, 2, 3].map(i => (
                   <tr key={i} className="hover:bg-slate-50">
                     <td className="px-6 py-4">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-slate-200" />
                         <span className="font-medium text-slate-800">Nguyễn Văn {i}</span>
                       </div>
                     </td>
                     <td className="px-6 py-4">Senior Developer</td>
                     <td className="px-6 py-4">
                       <span className="text-green-600 font-bold">{85 + i}%</span>
                     </td>
                     <td className="px-6 py-4">
                       <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">Chờ phỏng vấn</span>
                     </td>
                     <td className="px-6 py-4 text-right">
                       <button className="text-blue-600 hover:underline">Xem chi tiết</button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
         </>
       )}
    </div>
  );

  const renderAdminDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-80">
          <h3 className="font-bold text-slate-700 mb-4">Thống kê tuyển dụng (Tuần qua)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_STATS}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{fontSize: 12}} />
              <YAxis tick={{fontSize: 12}} />
              <Tooltip />
              <Legend />
              <Bar dataKey="jobs" fill="#3b82f6" name="Tin mới" radius={[4, 4, 0, 0]} />
              <Bar dataKey="applicants" fill="#10b981" name="Ứng tuyển" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-80">
          <h3 className="font-bold text-slate-700 mb-4">Doanh thu & Gói dịch vụ</h3>
          <div className="flex flex-col justify-center items-center h-full pb-8">
             <div className="text-4xl font-bold text-slate-800">125,000,000 VNĐ</div>
             <p className="text-slate-500 mb-6">Doanh thu tháng này</p>
             <div className="flex gap-4 w-full px-8">
                <div className="flex-1 bg-amber-50 p-4 rounded-lg border border-amber-100 text-center">
                  <div className="text-amber-600 font-bold text-xl">15</div>
                  <div className="text-xs text-amber-800 uppercase">Gói VIP</div>
                </div>
                <div className="flex-1 bg-purple-50 p-4 rounded-lg border border-purple-100 text-center">
                  <div className="text-purple-600 font-bold text-xl">42</div>
                  <div className="text-xs text-purple-800 uppercase">Gói Đăng Tin</div>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="font-bold text-slate-700 mb-4">Kiểm duyệt doanh nghiệp (KYC)</h3>
        <div className="space-y-3">
          {[1,2].map(i => (
             <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded flex items-center justify-center">
                     <UserCheck size={20} className="text-slate-500" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-800">Công ty TNHH ABC {i}</p>
                    <p className="text-xs text-slate-500">Giấy phép KD: 010203040{i}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                   <button className="px-3 py-1.5 bg-green-600 text-white text-xs font-bold rounded hover:bg-green-700">Duyệt</button>
                   <button className="px-3 py-1.5 bg-red-100 text-red-700 text-xs font-bold rounded hover:bg-red-200">Từ chối</button>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <Layout 
      currentRole={role} 
      setRole={setRole}
      currentView={currentView}
      setView={setView}
    >
      {role === Role.CANDIDATE && (
        <>
          {currentView === 'dashboard' || currentView === 'jobs' ? renderCandidateDashboard() : null}
          {currentView === 'cv-builder' && <CVBuilder />}
        </>
      )}

      {role === Role.EMPLOYER && (
        renderEmployerDashboard()
      )}
      
      {role === Role.ADMIN && (
        renderAdminDashboard()
      )}

      {/* Global Modals */}
      {activeInterviewJob && (
        <AIInterview 
          jobTitle={activeInterviewJob}
          onClose={() => setActiveInterviewJob(null)}
        />
      )}
    </Layout>
  );
};

export default App;
