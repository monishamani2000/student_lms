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