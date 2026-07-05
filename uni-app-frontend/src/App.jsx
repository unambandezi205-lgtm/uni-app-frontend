import React, { useState, useMemo } from 'react';
import { 
  Calculator, GraduationCap, Info, BookOpen, AlertCircle, Database, 
  UploadCloud, FileCheck, Loader2, CheckCircle, CreditCard, Building2, 
  ChevronRight, LayoutDashboard, Users, FileText, Settings, Search, 
  Filter, Clock, XCircle, ExternalLink, Play, ArrowLeft, User, ShieldCheck, AlertTriangle
} from 'lucide-react';
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

// ==========================================
// 1. ADMIN DASHBOARD COMPONENT & DATA
// ==========================================
const MOCK_APPLICATIONS = [
  {
    id: 'APP-2026-001',
    studentName: 'Thabo Ndlovu',
    email: 'thabo.n@example.com',
    idNumber: '0501015000080',
    university: 'University of the Witwatersrand',
    program: 'BCom Accounting',
    status: 'pending_submission',
    standardAPS: 38,
    uctFPS: null,
    dateSubmitted: '2026-06-28T10:30:00Z',
    documents: { id: true, matric: true }
  },
  {
    id: 'APP-2026-002',
    studentName: 'Sarah Van Der Merwe',
    email: 'sarah.vdm@example.com',
    idNumber: '0605120000080',
    university: 'University of Cape Town',
    program: 'BSc Computer Science',
    status: 'submitted_to_uni',
    standardAPS: null,
    uctFPS: 480,
    dateSubmitted: '2026-06-27T14:15:00Z',
    documents: { id: true, matric: true }
  },
  {
    id: 'APP-2026-003',
    studentName: 'Sipho Khumalo',
    email: 'sipho.k@example.com',
    idNumber: '0408225000080',
    university: 'University of Pretoria',
    program: 'BEng Mechanical',
    status: 'action_required',
    standardAPS: 33,
    uctFPS: null,
    dateSubmitted: '2026-06-29T08:45:00Z',
    documents: { id: true, matric: false }
  }
];

const getStatusBadge = (status) => {
  switch (status) {
    case 'pending_submission':
      return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200"><Clock className="w-3.5 h-3.5" /> Ready for RPA</span>;
    case 'submitted_to_uni':
      return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 border border-emerald-200"><CheckCircle className="w-3.5 h-3.5" /> At University</span>;
    case 'action_required':
      return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-100 text-rose-700 border border-rose-200"><AlertTriangle className="w-3.5 h-3.5" /> Missing Docs</span>;
    default:
      return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">{status}</span>;
  }
};

function AdminPortal() {
  const [activeTab, setActiveTab] = useState('applications');
  const [applications, setApplications] = useState(MOCK_APPLICATIONS);
  const [selectedApp, setSelectedApp] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const totalPending = applications.filter(a => a.status === 'pending_submission').length;
  const totalSubmitted = applications.filter(a => a.status === 'submitted_to_uni').length;
  const totalIssues = applications.filter(a => a.status === 'action_required').length;

  const handleSelectApp = (app) => setSelectedApp(app);
  const closeSidebar = () => setSelectedApp(null);
  const updateAppStatus = (id, newStatus) => {
    setApplications(apps => apps.map(app => app.id === id ? { ...app, status: newStatus } : app));
    if (selectedApp && selectedApp.id === id) setSelectedApp({ ...selectedApp, status: newStatus });
  };

  const Sidebar = () => (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800 shrink-0">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="text-indigo-400" /> UniOps Admin
        </h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <button onClick={() => setActiveTab('applications')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'applications' ? 'bg-indigo-600/20 text-indigo-400 font-medium' : 'hover:bg-slate-800 hover:text-white'}`}>
          <LayoutDashboard className="w-5 h-5" /> Applications
        </button>
        <button onClick={() => setActiveTab('students')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'students' ? 'bg-indigo-600/20 text-indigo-400 font-medium' : 'hover:bg-slate-800 hover:text-white'}`}>
          <Users className="w-5 h-5" /> Students
        </button>
        <button onClick={() => setActiveTab('documents')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'documents' ? 'bg-indigo-600/20 text-indigo-400 font-medium' : 'hover:bg-slate-800 hover:text-white'}`}>
          <FileText className="w-5 h-5" /> Documents
        </button>
      </nav>
      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors hover:bg-slate-800 hover:text-white">
          <Settings className="w-5 h-5" /> Settings
        </button>
      </div>
    </div>
  );

  return (
    <div className="h-screen bg-slate-50 flex font-sans overflow-hidden">
      <Sidebar />
      <div className={`flex-1 transition-all duration-300 overflow-y-auto relative ${selectedApp ? 'mr-96' : ''}`}>
        <div className="p-8 max-w-7xl mx-auto">
          {/* Top Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="text-sm font-medium text-slate-500 mb-1">Total Applications</div>
              <div className="text-3xl font-bold text-slate-900">{applications.length}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="text-sm font-medium text-blue-600 mb-1 flex items-center gap-2"><Clock className="w-4 h-4"/> Ready for RPA</div>
              <div className="text-3xl font-bold text-slate-900">{totalPending}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="text-sm font-medium text-emerald-600 mb-1 flex items-center gap-2"><CheckCircle className="w-4 h-4"/> Sent to Unis</div>
              <div className="text-3xl font-bold text-slate-900">{totalSubmitted}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="text-sm font-medium text-rose-600 mb-1 flex items-center gap-2"><AlertCircle className="w-4 h-4"/> Action Required</div>
              <div className="text-3xl font-bold text-slate-900">{totalIssues}</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
            <h2 className="text-xl font-bold text-slate-800">Application Queue</h2>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Search students or IDs..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <button className="p-2 bg-white border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 shadow-sm"><Filter className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    <th className="p-4">Applicant</th>
                    <th className="p-4">Target University</th>
                    <th className="p-4 text-center">Score</th>
                    <th className="p-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {applications.filter(app => app.studentName.toLowerCase().includes(searchTerm.toLowerCase())).map((app) => (
                    <tr key={app.id} onClick={() => handleSelectApp(app)} className={`hover:bg-indigo-50/50 cursor-pointer transition-colors ${selectedApp?.id === app.id ? 'bg-indigo-50' : ''}`}>
                      <td className="p-4"><div className="font-medium text-slate-900">{app.studentName}</div><div className="text-xs text-slate-500">{app.idNumber}</div></td>
                      <td className="p-4"><div className="text-sm font-medium text-slate-800">{app.university}</div><div className="text-xs text-slate-600">{app.program}</div></td>
                      <td className="p-4 text-center">{app.standardAPS ? <span className="font-semibold text-indigo-700 bg-indigo-50 px-2 py-1 rounded">APS: {app.standardAPS}</span> : <span className="font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded">FPS: {app.uctFPS}</span>}</td>
                      <td className="p-4 flex justify-center">{getStatusBadge(app.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </div>
        </div>
      </div>

      {selectedApp && (
        <div className="w-96 bg-white border-l border-slate-200 h-screen fixed right-0 top-0 shadow-2xl overflow-y-auto z-50 flex flex-col">
          <div className="p-6 border-b border-slate-200 bg-slate-50 flex justify-between items-start sticky top-0 z-10">
            <div><h3 className="text-lg font-bold text-slate-900">{selectedApp.studentName}</h3><p className="text-sm text-slate-500">{selectedApp.id}</p></div>
            <button onClick={closeSidebar} className="p-2 text-slate-400 hover:bg-slate-200 rounded-full transition-colors"><XCircle className="w-5 h-5" /></button>
          </div>
          <div className="p-6 space-y-8 flex-1">
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Current Status</h4>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                {getStatusBadge(selectedApp.status)}
                {selectedApp.status === 'pending_submission' && (
                  <button className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2">
                    <Play className="w-4 h-4" /> Trigger RPA Bot
                  </button>
                )}
                <div className="flex gap-2 mt-4">
                   <button onClick={() => updateAppStatus(selectedApp.id, 'submitted_to_uni')} className="flex-1 text-xs font-medium bg-white border border-slate-300 hover:bg-slate-50 py-1.5 rounded text-slate-700">Mark Submitted</button>
                   <button onClick={() => updateAppStatus(selectedApp.id, 'action_required')} className="flex-1 text-xs font-medium bg-white border border-slate-300 hover:bg-slate-50 py-1.5 rounded text-rose-600">Flag Issue</button>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Application Target</h4>
              <div className="bg-white p-4 rounded-xl border border-slate-200">
                <div className="font-medium text-slate-900 mb-1">{selectedApp.university}</div>
                <div className="text-sm text-indigo-600">{selectedApp.program}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 2. STUDENT PORTAL COMPONENT & DATA
// ==========================================
const getStandardApsScore = (percentage) => {
  const p = Number(percentage) || 0;
  if (p >= 80) return 7;
  if (p >= 70) return 6;
  if (p >= 60) return 5;
  if (p >= 50) return 4;
  if (p >= 40) return 3;
  if (p >= 30) return 2;
  if (p > 0) return 1;
  return 0;
};

const UNIVERSITIES = [
  { id: 'uct', name: 'University of Cape Town', type: 'UCT_FPS', minScore: 450, fee: 100 },
  { id: 'wits', name: 'University of the Witwatersrand', type: 'STANDARD', minScore: 36, fee: 100 },
  { id: 'up', name: 'University of Pretoria', type: 'STANDARD', minScore: 30, fee: 300 },
  { id: 'uj', name: 'University of Johannesburg', type: 'STANDARD', minScore: 28, fee: 0 },
  { id: 'su', name: 'Stellenbosch University', type: 'STANDARD', minScore: 32, fee: 100 },
];

const PLATFORM_FEE = 150;

function StudentPortal() {
  const [supabaseUrl, setSupabaseUrl] = useState('');
  const [supabaseKey, setSupabaseKey] = useState('');
  const [saveStatus, setSaveStatus] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [selectedUnis, setSelectedUnis] = useState([]);
  const [checkoutStatus, setCheckoutStatus] = useState('idle');

  const [student, setStudent] = useState({ firstName: 'Thabo', lastName: 'Ndlovu', idNumber: '0501015000080', email: 'thabo.ndlovu@example.com', phone: '0825551234' });
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'English Home Language', percentage: 78.5, isLO: false },
    { id: 2, name: 'Afrikaans First Additional', percentage: 65.0, isLO: false },
    { id: 3, name: 'Mathematics', percentage: 82.0, isLO: false },
    { id: 4, name: 'Physical Sciences', percentage: 74.0, isLO: false },
    { id: 5, name: 'Life Sciences', percentage: 88.0, isLO: false },
    { id: 6, name: 'Geography', percentage: 71.0, isLO: false },
    { id: 7, name: 'Life Orientation', percentage: 92.0, isLO: true },
  ]);

  const [uploadStatus, setUploadStatus] = useState({ id_copy: { status: 'idle', url: null }, matric_cert: { status: 'idle', url: null } });

  const handleSubjectChange = (id, field, value) => setSubjects(subjects.map(sub => sub.id === id ? { ...sub, [field]: value } : sub));
  const addSubject = () => setSubjects([...subjects, { id: Math.max(...subjects.map(s => s.id), 0) + 1, name: '', percentage: 0, isLO: false }]);
  const removeSubject = (id) => setSubjects(subjects.filter(sub => sub.id !== id));
  const toggleUniversity = (uniId) => setSelectedUnis(prev => prev.includes(uniId) ? prev.filter(id => id !== uniId) : [...prev, uniId]);

  const results = useMemo(() => {
    const creditSubjects = subjects.filter(sub => !sub.isLO);
    const sortedSubjects = [...creditSubjects].sort((a, b) => (Number(b.percentage) || 0) - (Number(a.percentage) || 0));
    const top6 = sortedSubjects.slice(0, 6);
    const standardAPS = top6.reduce((total, sub) => total + getStandardApsScore(sub.percentage), 0);
    const uctScore = top6.reduce((total, sub) => total + (Number(sub.percentage) || 0), 0);
    return { top6, standardAPS, uctScore };
  }, [subjects]);

  const financialSummary = useMemo(() => {
    const selectedUniData = UNIVERSITIES.filter(u => selectedUnis.includes(u.id));
    const uniFeesTotal = selectedUniData.reduce((sum, uni) => sum + uni.fee, 0);
    const totalDue = selectedUnis.length > 0 ? uniFeesTotal + PLATFORM_FEE : 0;
    return { uniFeesTotal, totalDue, selectedUniData };
  }, [selectedUnis]);

  const saveToDatabase = async () => {
    if (!supabaseUrl || !supabaseKey) return setSaveStatus({ type: 'error', message: 'Provide URL and Key!' });
    setSaveStatus({ type: 'loading', message: 'Saving...' });
    const supabase = createClient(supabaseUrl, supabaseKey);
    try {
      let { data: users } = await supabase.from('users').select('id').eq('email', student.email);
      let userId = users?.length ? users[0].id : (await supabase.from('users').insert([{ first_name: student.firstName, last_name: student.lastName, rsa_id_number: student.idNumber, email: student.email, phone_number: student.phone }]).select())?.data[0]?.id;
      await supabase.from('academic_records').delete().eq('user_id', userId);
      await supabase.from('academic_records').insert(subjects.map(sub => ({ user_id: userId, subject_name: sub.name, mark_percentage: sub.percentage, is_life_orientation: sub.isLO })));
      setSaveStatus({ type: 'success', message: 'Saved successfully!' });
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) { setSaveStatus({ type: 'error', message: error.message }); }
  };

  const handleFileUpload = async (event, docType) => {
    const file = event.target.files[0];
    if (!file || !supabaseUrl || !supabaseKey) return alert("Credentials needed!");
    setUploadStatus(prev => ({ ...prev, [docType]: { status: 'uploading', url: null } }));
    const supabase = createClient(supabaseUrl, supabaseKey);
    const filePath = `${student.email}/${docType}-${Date.now()}.${file.name.split('.').pop()}`;
    try {
      await supabase.storage.from('student-documents').upload(filePath, file);
      setUploadStatus(prev => ({ ...prev, [docType]: { status: 'success', url: supabase.storage.from('student-documents').getPublicUrl(filePath).data.publicUrl } }));
    } catch (error) { setUploadStatus(prev => ({ ...prev, [docType]: { status: 'error', url: null } })); }
  };

  const handleCheckout = () => {
    setCheckoutStatus('processing');
    setTimeout(() => setCheckoutStatus('success'), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col lg:flex-row justify-between gap-4">
          <div><h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2"><GraduationCap className="text-indigo-600 h-8 w-8" /> Student App Aggregator</h1><p className="text-slate-500 mt-1 text-sm">Full Flow: Profile ➔ Vault ➔ Application Cart</p></div>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-500" />
            <input type="text" placeholder="Supabase URL" value={supabaseUrl} onChange={e => setSupabaseUrl(e.target.value)} className="w-32 px-2 py-1 text-xs border rounded" />
            <input type="password" placeholder="Anon Key" value={supabaseKey} onChange={e => setSupabaseKey(e.target.value)} className="w-32 px-2 py-1 text-xs border rounded" />
          </div>
        </header>

        <div className="flex gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
          <button onClick={() => setActiveTab('profile')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'profile' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}>1. Profile</button>
          <button onClick={() => setActiveTab('documents')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'documents' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}>2. Vault</button>
          <button onClick={() => setActiveTab('applications')} className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${activeTab === 'applications' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>3. Apply <ChevronRight className="w-4 h-4" /></button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-semibold mb-4">Academic Record</h2>
                <div className="space-y-4">
                  {subjects.map((sub) => (
                    <div key={sub.id} className="grid grid-cols-12 gap-4 items-center bg-slate-50 p-2 rounded-xl">
                      <div className="col-span-6"><input type="text" value={sub.name} onChange={e => handleSubjectChange(sub.id, 'name', e.target.value)} className="w-full px-3 py-1.5 border rounded" /></div>
                      <div className="col-span-3"><input type="number" value={sub.percentage} onChange={e => handleSubjectChange(sub.id, 'percentage', parseFloat(e.target.value))} className="w-full px-3 py-1.5 border rounded text-right" /></div>
                      <div className="col-span-2 flex items-center"><input type="checkbox" checked={sub.isLO} onChange={e => handleSubjectChange(sub.id, 'isLO', e.target.checked)} className="mr-2" /> LO</div>
                      <div className="col-span-1"><button onClick={() => removeSubject(sub.id)} className="text-red-500">✕</button></div>
                    </div>
                  ))}
                  <button onClick={addSubject} className="text-sm text-indigo-600">+ Add Subject</button>
                  <button onClick={saveToDatabase} className="mt-4 bg-slate-900 text-white px-4 py-2 rounded ml-auto block">Save Profile</button>
                  {saveStatus && <p className="text-xs text-right mt-2">{saveStatus.message}</p>}
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-semibold mb-6 flex items-center gap-2"><UploadCloud /> Secure Vault</h2>
                <div className="grid grid-cols-2 gap-6">
                  {['id_copy', 'matric_cert'].map(doc => (
                    <div key={doc} className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center relative group">
                      {uploadStatus[doc].status === 'success' ? (
                        <><FileCheck className="w-12 h-12 text-emerald-500 mx-auto mb-2" /> <span className="block font-medium">Uploaded</span> <a href={uploadStatus[doc].url} target="_blank" rel="noreferrer" className="text-indigo-600 text-sm z-10 relative">View</a></>
                      ) : (
                        <><UploadCloud className="w-12 h-12 text-slate-400 mx-auto mb-2" /> <span className="block font-medium">Upload {doc.replace('_', ' ')}</span>
                          <input type="file" onChange={e => handleFileUpload(e, doc)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'applications' && checkoutStatus !== 'success' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-semibold mb-4">Eligible Universities</h2>
                <div className="space-y-4">
                  {UNIVERSITIES.map(uni => {
                    const isEligible = uni.type === 'UCT_FPS' ? results.uctScore >= uni.minScore : results.standardAPS >= uni.minScore;
                    const isSelected = selectedUnis.includes(uni.id);
                    return (
                      <div key={uni.id} onClick={() => isEligible && toggleUniversity(uni.id)} className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${!isEligible ? 'bg-slate-50 opacity-60 cursor-not-allowed' : isSelected ? 'bg-indigo-50 border-indigo-500 cursor-pointer' : 'cursor-pointer hover:border-indigo-300'}`}>
                        <div className="flex items-center gap-4">
                          <div className={`w-5 h-5 rounded border flex items-center justify-center ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'bg-white'}`}>{isSelected && <CheckCircle className="w-3.5 h-3.5 text-white" />}</div>
                          <div>
                            <h4 className="font-semibold">{uni.name}</h4>
                            <span className={`text-xs px-2 py-0.5 rounded font-medium ${isEligible ? 'text-emerald-600 bg-emerald-50' : 'text-red-500 bg-red-50'}`}>Min {uni.type === 'UCT_FPS' ? 'FPS' : 'APS'}: {uni.minScore}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-slate-800">R {uni.fee}</div>
                          {!isEligible && <span className="text-xs text-red-500">Score too low</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'applications' && checkoutStatus === 'success' && (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-emerald-200">
                <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-2">Applications Submitted!</h2>
                <p className="text-slate-600">Your documents are now in the Admin Processing Queue.</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl p-6 text-center">
              <span className="text-sm uppercase tracking-wider text-slate-300 block mb-2">Live APS Engine</span>
              <div className="grid grid-cols-2 divide-x divide-slate-700">
                <div><div className="text-4xl font-bold text-indigo-400">{results.standardAPS}</div><div className="text-xs mt-1">Standard APS</div></div>
                <div><div className="text-4xl font-bold">{Math.round(results.uctScore)}</div><div className="text-xs mt-1">UCT FPS</div></div>
              </div>
            </div>

            {activeTab === 'applications' && checkoutStatus !== 'success' && (
              <div className="bg-white rounded-2xl border border-indigo-100 overflow-hidden">
                <div className="p-4 bg-indigo-50 font-semibold text-indigo-900">Application Cart</div>
                <div className="p-4 space-y-4">
                  {selectedUnis.length === 0 ? <p className="text-sm text-slate-500">Select universities to begin.</p> : (
                    <>
                      {financialSummary.selectedUniData.map(u => <div key={u.id} className="flex justify-between text-sm"><span>{u.name}</span><span>R {u.fee}</span></div>)}
                      <div className="border-t pt-2 flex justify-between font-bold"><span>Total Due</span><span className="text-indigo-600">R {financialSummary.totalDue}</span></div>
                      <button onClick={handleCheckout} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2">
                        {checkoutStatus === 'processing' ? <Loader2 className="animate-spin" /> : 'Pay & Submit'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. MAIN APP ROUTER (Landing Page)
// ==========================================
export default function App() {
  const [currentView, setCurrentView] = useState('landing');

  if (currentView === 'student') {
    return (
      <div className="relative">
        <button onClick={() => setCurrentView('landing')} className="absolute top-8 left-8 z-50 flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md text-sm font-medium text-slate-600 hover:text-indigo-600 border border-slate-200 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Exit to Main Menu
        </button>
        <div className="pt-16"><StudentPortal /></div>
      </div>
    );
  }

  if (currentView === 'admin') {
    return (
      <div className="relative h-screen overflow-hidden">
        <button onClick={() => setCurrentView('landing')} className="absolute bottom-8 left-6 z-50 flex items-center justify-center bg-slate-800 hover:bg-slate-700 px-4 py-3 rounded-xl shadow-xl text-sm font-medium text-white transition-colors w-52">
          <ArrowLeft className="w-4 h-4 mr-2" /> Return to Main Menu
        </button>
        <AdminPortal />
      </div>
    );
  }

  // Landing Page
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans">
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-indigo-600 text-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-200 transform -rotate-3">
          <GraduationCap className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">UniOps Platform</h1>
        <p className="text-lg text-slate-500 max-w-lg mx-auto">Select a portal below to preview the two sides of the South African University Aggregator application.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {/* Student Portal Card */}
        <div 
          onClick={() => setCurrentView('student')}
          className="group cursor-pointer bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110">
            <User className="w-48 h-48" />
          </div>
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 z-10">
            <User className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3 z-10">Student App</h2>
          <p className="text-slate-500 mb-6 z-10">Enter marks, calculate APS, upload certified documents, and securely checkout.</p>
          <div className="mt-auto flex items-center font-semibold text-blue-600 group-hover:gap-2 transition-all z-10">
            Open Student Portal <ChevronRight className="w-5 h-5" />
          </div>
        </div>

        {/* Admin Portal Card */}
        <div 
          onClick={() => setCurrentView('admin')}
          className="group cursor-pointer bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:indigo-300 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110">
            <ShieldCheck className="w-48 h-48" />
          </div>
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 z-10">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3 z-10">Operations Admin</h2>
          <p className="text-slate-500 mb-6 z-10">Manage the queue, verify documents, and trigger the RPA bots to submit to universities.</p>
          <div className="mt-auto flex items-center font-semibold text-emerald-600 group-hover:gap-2 transition-all z-10">
            Open Admin Portal <ChevronRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
}