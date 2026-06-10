import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function ProfileEdit(){
  const [profile, setProfile] = useState({ name:'', careerGoal:'', branch:'', gradYear:'', cgpa:'', tenth:'', twelfth:'', backlogs:'', skills:[], certifications:[], projects:[], codingProfiles:{} , summary:'', avatarUrl:'' });
  const [avatarFileLocal, setAvatarFileLocal] = useState(null);
  const [newProject, setNewProject] = useState({ title:'', domain:'', stack:'', desc:'' });
  const [newCert, setNewCert] = useState({ title:'', issuer:'' });
  const navigate = useNavigate();

  useEffect(()=>{
    const load = async ()=>{
      try{
        const res = await API.get('/profile');
        setProfile(res.data || profile);
      }catch(err){}
    };
    load();
    // eslint-disable-next-line
  },[]);

  const handleSave = async ()=>{
    try{
      // upload avatar first if selected
      if (avatarFileLocal) {
        const form = new FormData(); form.append('avatar', avatarFileLocal);
        const token = localStorage.getItem('token');
        const resp = await fetch('/api/profile/avatar', { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: form });
        const resJson = await resp.json();
        if (resp.ok) profile.avatarUrl = resJson.avatarUrl;
      }

      await API.post('/profile', profile);
      alert('Profile saved');
      navigate('/profile');
    }catch(err){
      alert('Save failed: '+(err.response?.data?.error || err.message));
    }
  };

  const parseList = (val) => typeof val === 'string' ? val.split(',').map(s=>s.trim()).filter(Boolean) : val;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#632355] to-[#7A2B68] p-8 text-white">
      <div className="container mx-auto">
        <div className="bg-white/10 p-6 rounded-2xl">
          <h2 className="text-2xl font-bold text-white/90 mb-4">Edit Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input value={profile.name} onChange={(e)=>setProfile({...profile, name:e.target.value})} className="p-2 rounded text-black" placeholder="Name" />
            <input value={profile.branch} onChange={(e)=>setProfile({...profile, branch:e.target.value})} className="p-2 rounded text-black" placeholder="Branch" />
            <input value={profile.gradYear} onChange={(e)=>setProfile({...profile, gradYear:e.target.value})} className="p-2 rounded text-black" placeholder="Grad Year" />
            <input value={profile.careerGoal} onChange={(e)=>setProfile({...profile, careerGoal:e.target.value})} className="p-2 rounded text-black" placeholder="Career Goal" />
            <input value={profile.cgpa} onChange={(e)=>setProfile({...profile, cgpa:e.target.value})} className="p-2 rounded text-black" placeholder="CGPA" />
            <input value={profile.backlogs} onChange={(e)=>setProfile({...profile, backlogs:e.target.value})} className="p-2 rounded text-black" placeholder="Backlogs" />
            <textarea value={profile.summary} onChange={(e)=>setProfile({...profile, summary:e.target.value})} className="p-2 rounded text-black md:col-span-2" placeholder="Short summary" />
            <input value={(profile.skills||[]).join(', ')} onChange={(e)=>setProfile({...profile, skills: parseList(e.target.value)})} className="p-2 rounded text-black md:col-span-2" placeholder="Skills (comma separated)" />

            <div className="md:col-span-2">
              <label className="block mb-2 text-white/80">Avatar</label>
              <div className="flex items-center gap-3">
                <input type="file" accept="image/*" onChange={(e)=>setAvatarFileLocal(e.target.files[0])} />
                <div className="w-16 h-16 rounded-full overflow-hidden bg-white/10">
                  {avatarFileLocal ? <img src={URL.createObjectURL(avatarFileLocal)} alt="preview" className="w-full h-full object-cover" /> : (profile.avatarUrl ? <img src={profile.avatarUrl} alt="avatar" className="w-full h-full object-cover" /> : <div className="text-white p-3">N/A</div>)}
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-semibold mb-2">Projects</h4>
              <div className="space-y-2">
                {(profile.projects||[]).map((p, idx)=> (
                  <div key={idx} className="bg-white/5 p-3 rounded flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-black">{p.title}</div>
                      <div className="text-sm text-black/70">{p.domain} • {p.stack}</div>
                      <div className="text-sm text-black/60 mt-1">{p.desc}</div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button onClick={()=> setProfile(prev=> ({...prev, projects: prev.projects.filter((_,i)=>i!==idx)}))} className="px-2 py-1 rounded border text-black">Remove</button>
                    </div>
                  </div>
                ))}

                <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                  <input placeholder="Title" value={newProject.title} onChange={(e)=>setNewProject({...newProject, title:e.target.value})} className="p-2 rounded text-black" />
                  <input placeholder="Domain" value={newProject.domain} onChange={(e)=>setNewProject({...newProject, domain:e.target.value})} className="p-2 rounded text-black" />
                  <input placeholder="Stack" value={newProject.stack} onChange={(e)=>setNewProject({...newProject, stack:e.target.value})} className="p-2 rounded text-black" />
                  <input placeholder="Short desc" value={newProject.desc} onChange={(e)=>setNewProject({...newProject, desc:e.target.value})} className="p-2 rounded text-black" />
                </div>
                <div className="flex justify-end mt-2">
                  <button onClick={()=>{
                    if (!newProject.title) return alert('Project title required');
                    setProfile(prev=>({...prev, projects: [...(prev.projects||[]), newProject]}));
                    setNewProject({ title:'', domain:'', stack:'', desc:'' });
                  }} className="px-3 py-1 bg-[#632355] rounded text-white">Add Project</button>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-semibold mb-2">Certifications</h4>
              <div className="space-y-2">
                {(profile.certifications||[]).map((c, idx)=> (
                  <div key={idx} className="bg-white/5 p-3 rounded flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-black">{c.title}</div>
                      <div className="text-sm text-black/70">{c.issuer}</div>
                    </div>
                    <button onClick={()=> setProfile(prev=> ({...prev, certifications: prev.certifications.filter((_,i)=>i!==idx)}))} className="px-2 py-1 rounded border text-black">Remove</button>
                  </div>
                ))}

                <div className="grid grid-cols-2 gap-2">
                  <input placeholder="Cert title" value={newCert.title} onChange={(e)=>setNewCert({...newCert, title:e.target.value})} className="p-2 rounded text-black" />
                  <input placeholder="Issuer" value={newCert.issuer} onChange={(e)=>setNewCert({...newCert, issuer:e.target.value})} className="p-2 rounded text-black" />
                </div>
                <div className="flex justify-end mt-2">
                  <button onClick={()=>{
                    if (!newCert.title) return alert('Certification title required');
                    setProfile(prev=>({...prev, certifications: [...(prev.certifications||[]), newCert]}));
                    setNewCert({ title:'', issuer:'' });
                  }} className="px-3 py-1 bg-[#632355] rounded text-white">Add Certification</button>
                </div>
              </div>
            </div>

          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button onClick={()=>navigate('/profile')} className="px-4 py-2 rounded border">Cancel</button>
            <button onClick={handleSave} className="px-4 py-2 bg-[#632355] text-white rounded">Save</button>
          </div>
        </div>
      </div>
    </div>
  );
}
