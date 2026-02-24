import React, { useState } from "react";
import { createProjectDocument } from "../../../SetData/setProjectData";
import { uploadImageToCloudinary } from "../../../SetData/uploadImageToCloudinary";
import { Save, RotateCcw, AlertCircle, CheckCircle2, CloudUpload } from "lucide-react";

export default function AddProjects() {
  const initialState = {
    projectId: "",
    title: "",
    description: "",
    imageUrl: "",
    technologies: "",
    githubLink: "",
    liveLink: "",
    members: "",
    status: "ongoing",
  };

  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageUploadError, setImageUploadError] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!form.projectId || !form.title) {
      setError("Project ID and Title are required");
      return;
    }

    setLoading(true);
    try {
      const technologies = form.technologies.split(",").map((t) => t.trim()).filter(Boolean);
      const members = form.members.split(",").map((m) => m.trim()).filter(Boolean);

      await createProjectDocument({ ...form, technologies, members });

      setMessage("Project saved successfully!");
      setForm(initialState);
    } catch (err) {
      setError(err.message || "Failed to save project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page-container">
      <style>{`
        .admin-page-container {
          min-height: 100vh;
          background-color: #050505;
          padding: 50px 20px;
          display: flex;
          justify-content: center;
          color: white;
          font-family: 'Inter', sans-serif;
        }

        .form-card {
          width: 100%;
          max-width: 850px;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }

        .card-header {
          padding: 40px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          background: linear-gradient(to right, rgba(99, 102, 241, 0.1), transparent);
        }

        .form-body {
          padding: 40px;
        }

        .input-group {
          margin-bottom: 25px;
        }

        .grid-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          margin-bottom: 25px;
        }

        label {
          display: block;
          font-size: 11px;
          font-weight: 800;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 10px;
        }

        input, textarea, select {
          width: 100%;
          padding: 12px 16px;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          color: white;
          font-size: 15px;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }

        input:focus, textarea:focus {
          outline: none;
          border-color: #6366f1;
          background: rgba(15, 23, 42, 0.9);
          box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.2);
        }

        .status-msg {
          padding: 15px;
          border-radius: 12px;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
        }

        .msg-success { background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2); color: #34d399; }
        .msg-error { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); color: #f87171; }

        .btn-row {
          display: flex;
          justify-content: flex-end;
          gap: 15px;
          margin-top: 30px;
          padding-top: 30px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .btn-reset {
          background: rgba(255, 255, 255, 0.05);
          color: #cbd5e1;
          padding: 10px 25px;
          border-radius: 50px;
          border: none;
          cursor: pointer;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: 0.2s;
        }

        .btn-save {
          background: #6366f1;
          color: white;
          padding: 10px 35px;
          border-radius: 50px;
          border: none;
          cursor: pointer;
          font-weight: 900;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: 0.3s;
        }

        .btn-save:hover { background: #4f46e5; transform: translateY(-2px); }
        .btn-save:disabled { opacity: 0.5; cursor: not-allowed; }

        @media (max-width: 768px) {
          .grid-row { grid-template-columns: 1fr; gap: 0; }
        }
      `}</style>

      <div className="form-card">
        <div className="card-header">
          <h3 style={{ fontSize: '28px', fontWeight: '900', fontStyle: 'italic', margin: 0, textTransform: 'uppercase' }}>
            Manage <span style={{ color: '#6366f1' }}>Project</span>
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '8px' }}>Provision new development projects into the ecosystem.</p>
        </div>

        <div className="form-body">
          {message && <div className="status-msg msg-success"><CheckCircle2 size={18} /> {message}</div>}
          {error && <div className="status-msg msg-error"><AlertCircle size={18} /> {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="grid-row">
              <div className="input-group">
                <label>Project ID *</label>
                <input name="projectId" value={form.projectId} onChange={handleChange} placeholder="e.g. neuro-grid-01" required />
              </div>
              <div className="input-group">
                <label>Current Status</label>
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                  <option value="planned">Planned</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label>Project Title *</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="The name of the project" required />
            </div>

            <div className="input-group">
              <label>Detailed Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={4} placeholder="Describe the mission and features..." />
            </div>

            <div className="grid-row">
              <div className="input-group">
                <label>Cover Image (Upload or URL)</label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <label style={{ margin: 0, cursor: 'pointer', background: '#1e293b', padding: '8px', borderRadius: '8px' }}>
                    <CloudUpload size={20} />
                    <input 
                      type="file" 
                      style={{ display: 'none' }} 
                      onChange={async (e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        setUploadingImage(true);
                        try {
                          const url = await uploadImageToCloudinary(file);
                          setForm(s => ({ ...s, imageUrl: url }));
                        } catch (err) { setError("Upload failed"); }
                        finally { setUploadingImage(false); }
                      }}
                    />
                  </label>
                  <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://..." />
                </div>
                {uploadingImage && <p style={{ fontSize: '10px', color: '#94a3b8' }}>Uploading...</p>}
              </div>

              <div className="input-group">
                <label>Tech Stack</label>
                <input name="technologies" value={form.technologies} onChange={handleChange} placeholder="React, Three.js, Firebase" />
              </div>
            </div>

            <div className="grid-row">
              <div className="input-group">
                <label>Live Demo Link</label>
                <input name="liveLink" value={form.liveLink} onChange={handleChange} placeholder="https://demo..." />
              </div>
              <div className="input-group">
                <label>GitHub Repo</label>
                <input name="githubLink" value={form.githubLink} onChange={handleChange} placeholder="https://github..." />
              </div>
            </div>

            <div className="input-group">
              <label>Contributors</label>
              <input name="members" value={form.members} onChange={handleChange} placeholder="User One, User Two" />
            </div>

            <div className="btn-row">
              <button type="button" className="btn-reset" onClick={() => setForm(initialState)}>
                <RotateCcw size={16} /> RESET
              </button>
              <button type="submit" className="btn-save" disabled={loading}>
                <Save size={16} /> {loading ? "SAVING..." : "SAVE PROJECT"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}