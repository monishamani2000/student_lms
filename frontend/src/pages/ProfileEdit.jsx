// import { useState, useMemo } from 'react';
// import { useNavigate } from 'react-router-dom';
// import api from '../api/axios';

// /*
//   Design tokens (kept inline via Tailwind arbitrary values so no extra CSS file
//   is required — drop this straight into a project that already has Tailwind):

//   --bg:        #0B1220  (deep navy-black, dashboard base)
//   --panel:     #111A2B  (card surface)
//   --panel-2:   #0E1626  (recessed / input surface)
//   --border:    #1E2C42
//   --accent:    #38BDF8  (cyan — primary signal)
//   --accent-2:  #FBBF24  (amber — secondary signal / in-progress)
//   --success:   #34D399
//   --text:      #E2E8F0
//   --muted:     #7C8AA5

//   Fonts: "Rajdhani" (headings, labels, data) + "DM Sans" (body/inputs).
//   Add once, e.g. in index.html:
//   <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
// */

// const TABS = [
//   { id: 'bio', label: 'Bio & Links' },
//   { id: 'resume', label: 'Resume' },
//   { id: 'certificates', label: 'Certificates' },
//   { id: 'portfolio', label: 'Portfolio' },
// ];

// function SectionCard({ children }) {
//   return (
//     <div className="bg-[#111A2B] border border-[#1E2C42] rounded-xl p-6 shadow-[0_0_0_1px_rgba(56,189,248,0.03)]">
//       {children}
//     </div>
//   );
// }

// function FieldLabel({ children }) {
//   return (
//     <label className="block text-[11px] tracking-[0.14em] uppercase text-[#7C8AA5] font-['Rajdhani'] font-semibold mb-1.5">
//       {children}
//     </label>
//   );
// }

// function TextInput(props) {
//   return (
//     <input
//       {...props}
//       className="w-full bg-[#0E1626] border border-[#1E2C42] rounded-lg px-3 py-2.5 text-sm text-[#E2E8F0] font-['DM_Sans'] placeholder:text-[#3F4C63] focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 transition-colors"
//     />
//   );
// }

// function TextArea(props) {
//   return (
//     <textarea
//       {...props}
//       rows={props.rows || 4}
//       className="w-full bg-[#0E1626] border border-[#1E2C42] rounded-lg px-3 py-2.5 text-sm text-[#E2E8F0] font-['DM_Sans'] placeholder:text-[#3F4C63] focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 transition-colors resize-none"
//     />
//   );
// }

// function FileDrop({ file, accept, onChange, hint }) {
//   return (
//     <label className="flex items-center justify-between gap-3 bg-[#0E1626] border border-dashed border-[#2A3A56] rounded-lg px-3 py-3 cursor-pointer hover:border-[#38BDF8]/60 transition-colors">
//       <span className="text-sm font-['DM_Sans'] truncate">
//         {file ? (
//           <span className="text-[#E2E8F0]">{file.name}</span>
//         ) : (
//           <span className="text-[#3F4C63]">{hint}</span>
//         )}
//       </span>
//       <span className="shrink-0 text-[10px] tracking-widest uppercase font-['Rajdhani'] font-semibold text-[#38BDF8] border border-[#38BDF8]/40 rounded px-2 py-1">
//         Browse
//       </span>
//       <input type="file" accept={accept} className="hidden" onChange={onChange} />
//     </label>
//   );
// }

// function PrimaryButton({ children, ...props }) {
//   return (
//     <button
//       {...props}
//       className="bg-[#38BDF8] hover:bg-[#5CC9FA] text-[#0B1220] font-['Rajdhani'] font-bold tracking-wide rounded-lg px-5 py-2.5 text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
//     >
//       {children}
//     </button>
//   );
// }

// // Circular completeness gauge — the signature element.
// function CompletionRing({ percent }) {
//   const r = 42;
//   const c = 2 * Math.PI * r;
//   const offset = c - (percent / 100) * c;
//   return (
//     <svg width="110" height="110" viewBox="0 0 110 110" className="shrink-0">
//       <circle cx="55" cy="55" r={r} fill="none" stroke="#1E2C42" strokeWidth="8" />
//       <circle
//         cx="55"
//         cy="55"
//         r={r}
//         fill="none"
//         stroke={percent >= 100 ? '#34D399' : '#38BDF8'}
//         strokeWidth="8"
//         strokeLinecap="round"
//         strokeDasharray={c}
//         strokeDashoffset={offset}
//         transform="rotate(-90 55 55)"
//         style={{ transition: 'stroke-dashoffset 0.4s ease' }}
//       />
//       <text x="55" y="51" textAnchor="middle" className="fill-[#E2E8F0]" style={{ font: '700 20px Rajdhani' }}>
//         {percent}%
//       </text>
//       <text x="55" y="68" textAnchor="middle" className="fill-[#7C8AA5]" style={{ font: '600 9px Rajdhani', letterSpacing: '0.12em' }}>
//         COMPLETE
//       </text>
//     </svg>
//   );
// }

// function ProfileEdit() {
//   const [activeTab, setActiveTab] = useState('bio');
//   const [bioForm, setBioForm] = useState({ bio: '', linkedin_url: '', github_url: '' });
//   const [resumeFile, setResumeFile] = useState(null);
//   const [certForm, setCertForm] = useState({ title: '', issued_date: '' });
//   const [certFile, setCertFile] = useState(null);
//   const [portfolioForm, setPortfolioForm] = useState({ title: '', description: '', project_link: '' });
//   const [message, setMessage] = useState('');
//   const [saving, setSaving] = useState('');
//   const navigate = useNavigate();

//   const completion = useMemo(() => {
//     const checks = [
//       !!bioForm.bio,
//       !!bioForm.linkedin_url,
//       !!bioForm.github_url,
//       !!resumeFile,
//       !!certFile,
//       !!portfolioForm.title,
//     ];
//     const done = checks.filter(Boolean).length;
//     return Math.round((done / checks.length) * 100);
//   }, [bioForm, resumeFile, certFile, portfolioForm]);

//   const flash = (text) => {
//     setMessage(text);
//     setTimeout(() => setMessage(''), 3000);
//   };

//   const saveBio = async (e) => {
//     e.preventDefault();
//     setSaving('bio');
//     try {
//       await api.put('/profile', bioForm);
//       flash('Profile info saved');
//     } finally {
//       setSaving('');
//     }
//   };

//   const uploadResume = async (e) => {
//     e.preventDefault();
//     if (!resumeFile) return;
//     setSaving('resume');
//     try {
//       const formData = new FormData();
//       formData.append('resume', resumeFile);
//       await api.post('/profile/resume', formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });
//       flash('Resume uploaded');
//     } finally {
//       setSaving('');
//     }
//   };

//   const addCertificate = async (e) => {
//     e.preventDefault();
//     if (!certFile) return;
//     setSaving('certificate');
//     try {
//       const formData = new FormData();
//       formData.append('certificate', certFile);
//       formData.append('title', certForm.title);
//       formData.append('issued_date', certForm.issued_date);
//       await api.post('/profile/certificate', formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });
//       flash('Certificate added');
//     } finally {
//       setSaving('');
//     }
//   };

//   const addPortfolio = async (e) => {
//     e.preventDefault();
//     setSaving('portfolio');
//     try {
//       await api.post('/profile/portfolio', portfolioForm);
//       flash('Portfolio item added');
//     } finally {
//       setSaving('');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#0B1220] text-[#E2E8F0] font-['DM_Sans']">
//       <div className="max-w-4xl mx-auto px-6 py-10">
//         {/* Top bar */}
//         <div className="flex items-center justify-between mb-8">
//           <button
//             onClick={() => navigate('/dashboard')}
//             className="flex items-center gap-2 text-[#7C8AA5] hover:text-[#38BDF8] text-sm font-['Rajdhani'] font-semibold tracking-wide transition-colors"
//           >
//             ← Back to Dashboard
//           </button>
//           {message && (
//             <span className="text-xs font-['Rajdhani'] font-semibold tracking-wide text-[#34D399] border border-[#34D399]/30 bg-[#34D399]/10 rounded-full px-3 py-1">
//               {message}
//             </span>
//           )}
//         </div>

//         {/* Header: identity + completion */}
//         <div className="flex items-center justify-between bg-[#111A2B] border border-[#1E2C42] rounded-xl px-6 py-5 mb-8">
//           <div>
//             <h1 className="font-['Rajdhani'] font-bold text-2xl tracking-wide">Profile Configuration</h1>
//             <p className="text-[#7C8AA5] text-sm mt-1">Manage your public profile, credentials, and work samples.</p>
//           </div>
//           <CompletionRing percent={completion} />
//         </div>

//         {/* Tabs */}
//         <div className="flex gap-1 mb-6 bg-[#0E1626] border border-[#1E2C42] rounded-lg p-1 w-fit">
//           {TABS.map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`px-4 py-2 rounded-md text-xs font-['Rajdhani'] font-semibold tracking-wide uppercase transition-colors ${
//                 activeTab === tab.id
//                   ? 'bg-[#38BDF8] text-[#0B1220]'
//                   : 'text-[#7C8AA5] hover:text-[#E2E8F0]'
//               }`}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </div>

//         {/* Panels */}
//         {activeTab === 'bio' && (
//           <SectionCard>
//             <form onSubmit={saveBio} className="space-y-4">
//               <div>
//                 <FieldLabel>Short bio</FieldLabel>
//                 <TextArea
//                   placeholder="Tell people what you do..."
//                   value={bioForm.bio}
//                   onChange={(e) => setBioForm({ ...bioForm, bio: e.target.value })}
//                 />
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <FieldLabel>LinkedIn URL</FieldLabel>
//                   <TextInput
//                     placeholder="https://linkedin.com/in/..."
//                     value={bioForm.linkedin_url}
//                     onChange={(e) => setBioForm({ ...bioForm, linkedin_url: e.target.value })}
//                   />
//                 </div>
//                 <div>
//                   <FieldLabel>GitHub URL</FieldLabel>
//                   <TextInput
//                     placeholder="https://github.com/..."
//                     value={bioForm.github_url}
//                     onChange={(e) => setBioForm({ ...bioForm, github_url: e.target.value })}
//                   />
//                 </div>
//               </div>
//               <PrimaryButton type="submit" disabled={saving === 'bio'}>
//                 {saving === 'bio' ? 'Saving…' : 'Save changes'}
//               </PrimaryButton>
//             </form>
//           </SectionCard>
//         )}

//         {activeTab === 'resume' && (
//           <SectionCard>
//             <form onSubmit={uploadResume} className="space-y-4">
//               <div>
//                 <FieldLabel>Resume (PDF)</FieldLabel>
//                 <FileDrop
//                   file={resumeFile}
//                   accept=".pdf"
//                   hint="Drop or browse for a .pdf file"
//                   onChange={(e) => setResumeFile(e.target.files[0])}
//                 />
//               </div>
//               <PrimaryButton type="submit" disabled={!resumeFile || saving === 'resume'}>
//                 {saving === 'resume' ? 'Uploading…' : 'Upload resume'}
//               </PrimaryButton>
//             </form>
//           </SectionCard>
//         )}

//         {activeTab === 'certificates' && (
//           <SectionCard>
//             <form onSubmit={addCertificate} className="space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <FieldLabel>Certificate title</FieldLabel>
//                   <TextInput
//                     placeholder="e.g. AWS Certified Developer"
//                     value={certForm.title}
//                     onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
//                   />
//                 </div>
//                 <div>
//                   <FieldLabel>Issued date</FieldLabel>
//                   <TextInput
//                     type="date"
//                     value={certForm.issued_date}
//                     onChange={(e) => setCertForm({ ...certForm, issued_date: e.target.value })}
//                   />
//                 </div>
//               </div>
//               <div>
//                 <FieldLabel>Certificate file</FieldLabel>
//                 <FileDrop
//                   file={certFile}
//                   accept=".pdf,.jpg,.png"
//                   hint="Drop or browse for .pdf, .jpg, .png"
//                   onChange={(e) => setCertFile(e.target.files[0])}
//                 />
//               </div>
//               <PrimaryButton type="submit" disabled={!certFile || saving === 'certificate'}>
//                 {saving === 'certificate' ? 'Adding…' : 'Add certificate'}
//               </PrimaryButton>
//             </form>
//           </SectionCard>
//         )}

//         {activeTab === 'portfolio' && (
//           <SectionCard>
//             <form onSubmit={addPortfolio} className="space-y-4">
//               <div>
//                 <FieldLabel>Project title</FieldLabel>
//                 <TextInput
//                   placeholder="Project name"
//                   value={portfolioForm.title}
//                   onChange={(e) => setPortfolioForm({ ...portfolioForm, title: e.target.value })}
//                 />
//               </div>
//               <div>
//                 <FieldLabel>Description</FieldLabel>
//                 <TextArea
//                   placeholder="What does this project do?"
//                   value={portfolioForm.description}
//                   onChange={(e) => setPortfolioForm({ ...portfolioForm, description: e.target.value })}
//                 />
//               </div>
//               <div>
//                 <FieldLabel>Project link</FieldLabel>
//                 <TextInput
//                   placeholder="https://..."
//                   value={portfolioForm.project_link}
//                   onChange={(e) => setPortfolioForm({ ...portfolioForm, project_link: e.target.value })}
//                 />
//               </div>
//               <PrimaryButton type="submit" disabled={saving === 'portfolio'}>
//                 {saving === 'portfolio' ? 'Adding…' : 'Add project'}
//               </PrimaryButton>
//             </form>
//           </SectionCard>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ProfileEdit;






import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function ProfileEdit() {
  const [bioForm, setBioForm] = useState({
    bio: '', linkedin_url: '', github_url: '',
    department: '', year_of_study: '', college_name: '', location: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [certForm, setCertForm] = useState({ title: '', issued_date: '' });
  const [certFile, setCertFile] = useState(null);
  const [portfolioForm, setPortfolioForm] = useState({ title: '', description: '', project_link: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const saveBio = async (e) => {
    e.preventDefault();
    await api.put('/profile', bioForm);
    setMessage('Profile info saved');
  };

  const uploadResume = async (e) => {
    e.preventDefault();
    if (!resumeFile) return;
    const formData = new FormData();
    formData.append('resume', resumeFile);
    await api.post('/profile/resume', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    setMessage('Resume uploaded');
  };

  const addCertificate = async (e) => {
    e.preventDefault();
    if (!certFile) return;
    const formData = new FormData();
    formData.append('certificate', certFile);
    formData.append('title', certForm.title);
    formData.append('issued_date', certForm.issued_date);
    await api.post('/profile/certificate', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    setMessage('Certificate added');
  };

  const addPortfolio = async (e) => {
    e.preventDefault();
    await api.post('/profile/portfolio', portfolioForm);
    setMessage('Portfolio item added');
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 space-y-8">
      <button onClick={() => navigate('/dashboard')} className="text-blue-600">
        &larr; Back to Dashboard
      </button>
      {message && <p className="text-green-600">{message}</p>}

      {/* Bio + links */}
      <form onSubmit={saveBio} className="bg-white rounded-2xl shadow p-6 space-y-3">
        <h3 className="font-bold text-lg">Bio & Links</h3>
        <textarea placeholder="Short bio" className="w-full border rounded-lg p-2"
                   onChange={(e) => setBioForm({ ...bioForm, bio: e.target.value })} />
        <input placeholder="College / University Name" className="w-full border rounded-lg p-2"
               onChange={(e) => setBioForm({ ...bioForm, college_name: e.target.value })} />
        <div className="grid grid-cols-2 gap-3">
          <input placeholder="Department (e.g. CSE)" className="border rounded-lg p-2"
                 onChange={(e) => setBioForm({ ...bioForm, department: e.target.value })} />
          <input placeholder="Year (e.g. 2nd Year)" className="border rounded-lg p-2"
                 onChange={(e) => setBioForm({ ...bioForm, year_of_study: e.target.value })} />
        </div>
        <input placeholder="Location (City, State)" className="w-full border rounded-lg p-2"
               onChange={(e) => setBioForm({ ...bioForm, location: e.target.value })} />
        <input placeholder="LinkedIn URL" className="w-full border rounded-lg p-2"
               onChange={(e) => setBioForm({ ...bioForm, linkedin_url: e.target.value })} />
        <input placeholder="GitHub URL" className="w-full border rounded-lg p-2"
               onChange={(e) => setBioForm({ ...bioForm, github_url: e.target.value })} />
        <button className="bg-blue-600 text-white rounded-lg px-4 py-2">Save</button>
      </form>

      {/* Resume upload */}
      <form onSubmit={uploadResume} className="bg-white rounded-2xl shadow p-6 space-y-3">
        <h3 className="font-bold text-lg">Resume</h3>
        <input type="file" accept=".pdf" onChange={(e) => setResumeFile(e.target.files[0])} />
        <button className="bg-blue-600 text-white rounded-lg px-4 py-2">Upload</button>
      </form>

      {/* Certificate upload */}
      <form onSubmit={addCertificate} className="bg-white rounded-2xl shadow p-6 space-y-3">
        <h3 className="font-bold text-lg">Add Certificate</h3>
        <input placeholder="Certificate title" className="w-full border rounded-lg p-2"
               onChange={(e) => setCertForm({ ...certForm, title: e.target.value })} />
        <input type="date" className="w-full border rounded-lg p-2"
               onChange={(e) => setCertForm({ ...certForm, issued_date: e.target.value })} />
        <input type="file" accept=".pdf,.jpg,.png" onChange={(e) => setCertFile(e.target.files[0])} />
        <button className="bg-blue-600 text-white rounded-lg px-4 py-2">Add Certificate</button>
      </form>

      {/* Portfolio item */}
      <form onSubmit={addPortfolio} className="bg-white rounded-2xl shadow p-6 space-y-3">
        <h3 className="font-bold text-lg">Add Portfolio Item</h3>
        <input placeholder="Project title" className="w-full border rounded-lg p-2"
               onChange={(e) => setPortfolioForm({ ...portfolioForm, title: e.target.value })} />
        <textarea placeholder="Description" className="w-full border rounded-lg p-2"
                   onChange={(e) => setPortfolioForm({ ...portfolioForm, description: e.target.value })} />
        <input placeholder="Project link" className="w-full border rounded-lg p-2"
               onChange={(e) => setPortfolioForm({ ...portfolioForm, project_link: e.target.value })} />
        <button className="bg-blue-600 text-white rounded-lg px-4 py-2">Add Project</button>
      </form>
    </div>
  );
}

export default ProfileEdit;