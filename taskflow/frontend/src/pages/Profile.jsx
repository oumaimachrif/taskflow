import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { saveUser } from '../services/auth';

export default function Profile() {
  const [form, setForm]   = useState({ name: '', email: '', role: '' });
  const [msg, setMsg]     = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api.getMe().then(u => setForm({ name: u.name || '', email: u.email, role: u.role }))
               .catch(err => setError(err.message));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(''); setError('');
    try {
      await api.updateMe(form);
      saveUser({ ...form });
      setMsg('Profil mis ÃƒÂ  jour.');
    } catch (err) { setError(err.message); }
  }

  return (
    <div style={styles.page}>
      <div style={styles.topBar}>
        <Link to="/dashboard" style={{ color: '#bfdbfe', fontSize: 13 }}>Ã¢â€ Â Dashboard</Link>
        <span style={{ color: '#fff', fontWeight: 600 }}>Mon profil</span>
      </div>
      <div style={styles.body}>
        <div style={styles.card}>
          <h2 style={{ margin: '0 0 20px' }}>Modifier le profil</h2>
          {error && <div style={styles.error}>{error}</div>}
          {msg   && <div style={styles.success}>{msg}</div>}
          <form onSubmit={handleSubmit}>
            <label style={styles.label}>Nom</label>
            <input style={styles.input} value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })} />
            <label style={styles.label}>Email</label>
            <input style={styles.input} type="email" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })} required />
            <label style={styles.label}>
              RÃƒÂ´le <span style={{ fontSize: 11, color: '#ef4444' }}>(envoyÃƒÂ© au serveur)</span>
            </label>
            <select style={styles.input} value={form.role}
              onChange={e => setForm({ ...form, role: e.target.value })}>
              <option value="member">member</option>
              <option value="manager">manager</option>
              <option value="admin">admin</option>
            </select>
            <button style={styles.btn} type="submit">Enregistrer</button>
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page:    { minHeight: '100vh', background: '#f1f5f9' },
  topBar:  { background: '#1e40af', padding: '12px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  body:    { maxWidth: 480, margin: '40px auto', padding: '0 16px' },
  card:    { background: '#fff', padding: 32, borderRadius: 8, boxShadow: '0 1px 4px #0001' },
  label:   { display: 'block', marginBottom: 4, fontSize: 13, fontWeight: 600, color: '#374151' },
  input:   { width: '100%', padding: '8px 10px', marginBottom: 14, border: '1px solid #d1d5db', borderRadius: 6, fontSize: 14, boxSizing: 'border-box' },
  btn:     { background: '#1e40af', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 6, cursor: 'pointer', fontSize: 14 },
  error:   { background: '#fee2e2', color: '#b91c1c', padding: '8px 12px', borderRadius: 6, marginBottom: 14, fontSize: 13 },
  success: { background: '#dcfce7', color: '#15803d', padding: '8px 12px', borderRadius: 6, marginBottom: 14, fontSize: 13 },
};
