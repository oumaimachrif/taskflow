import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { getUser, logout } from '../services/auth';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [form, setForm]         = useState({ name: '', description: '' });
  const [error, setError]       = useState('');
  const user = getUser();
  const nav  = useNavigate();

  useEffect(() => { loadProjects(); }, []);

  async function loadProjects() {
    try { setProjects(await api.getProjects()); }
    catch (err) { setError(err.message); }
  }

  async function createProject(e) {
    e.preventDefault();
    try {
      await api.createProject(form);
      setForm({ name: '', description: '' });
      loadProjects();
    } catch (err) { setError(err.message); }
  }

  async function deleteProject(id) {
    if (!confirm('Supprimer ce projet ?')) return;
    try { await api.deleteProject(id); loadProjects(); }
    catch (err) { setError(err.message); }
  }

  function handleLogout() { logout(); nav('/login'); }

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        <span style={styles.navTitle}>TaskFlow</span>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: '#94a3b8' }}>{user?.email} ({user?.role})</span>
          <Link to="/profile" style={styles.navLink}>Profil</Link>
          {(user?.role === 'admin') && <Link to="/admin" style={styles.navLink}>Admin</Link>}
          <button onClick={handleLogout} style={styles.navBtn}>Déconnexion</button>
        </div>
      </nav>

      <div style={styles.body}>
        <h2 style={styles.heading}>Mes projets</h2>
        {error && <div style={styles.error}>{error}</div>}

        <div style={styles.grid}>
          {projects.map(p => (
            <div key={p.id} style={styles.card}>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 12 }}>{p.description}</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Link to={`/tasks/${p.id}`} style={styles.btnPrimary}>Voir les tâches</Link>
                <button onClick={() => deleteProject(p.id)} style={styles.btnDanger}>Supprimer</button>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.formCard}>
          <h3 style={{ margin: '0 0 14px' }}>Nouveau projet</h3>
          <form onSubmit={createProject}>
            <input style={styles.input} placeholder="Nom du projet" value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })} required />
            <input style={styles.input} placeholder="Description" value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })} />
            <button style={styles.btnPrimary} type="submit">Créer</button>
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page:      { minHeight: '100vh', background: '#f1f5f9' },
  nav:       { background: '#1e40af', padding: '12px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  navTitle:  { color: '#fff', fontWeight: 700, fontSize: 20 },
  navLink:   { color: '#bfdbfe', textDecoration: 'none', fontSize: 14 },
  navBtn:    { background: 'transparent', border: '1px solid #bfdbfe', color: '#bfdbfe', padding: '4px 10px', borderRadius: 4, cursor: 'pointer', fontSize: 13 },
  body:      { maxWidth: 900, margin: '0 auto', padding: '32px 16px' },
  heading:   { margin: '0 0 20px', color: '#1e3a5f' },
  grid:      { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px,1fr))', gap: 16, marginBottom: 32 },
  card:      { background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 1px 4px #0001' },
  formCard:  { background: '#fff', padding: 24, borderRadius: 8, boxShadow: '0 1px 4px #0001', maxWidth: 400 },
  input:     { display: 'block', width: '100%', padding: '8px 10px', marginBottom: 10, border: '1px solid #d1d5db', borderRadius: 6, fontSize: 14, boxSizing: 'border-box' },
  btnPrimary:{ background: '#1e40af', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: 5, cursor: 'pointer', fontSize: 13, textDecoration: 'none' },
  btnDanger: { background: '#ef4444', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: 5, cursor: 'pointer', fontSize: 13 },
  error:     { background: '#fee2e2', color: '#b91c1c', padding: '8px 12px', borderRadius: 6, marginBottom: 14, fontSize: 13 },
};
