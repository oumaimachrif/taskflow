import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export default function Admin() {
  const [users, setUsers]   = useState([]);
  const [logs,  setLogs]    = useState([]);
  const [tab,   setTab]     = useState('users');
  const [error, setError]   = useState('');
  const [editUser, setEditUser] = useState(null);

  useEffect(() => { loadUsers(); loadLogs(); }, []);

  async function loadUsers() {
    try { setUsers(await api.getAdminUsers()); }
    catch (err) { setError(err.message); }
  }

  async function loadLogs() {
    try { setLogs(await api.getLogs()); }
    catch (err) { /* silently ignore if not admin */ }
  }

  async function deleteUser(id) {
    if (!confirm('Supprimer cet utilisateur ?')) return;
    try { await api.deleteAdminUser(id); loadUsers(); }
    catch (err) { setError(err.message); }
  }

  async function saveEdit(e) {
    e.preventDefault();
    try { await api.updateAdminUser(editUser.id, editUser); setEditUser(null); loadUsers(); }
    catch (err) { setError(err.message); }
  }

  return (
    <div style={styles.page}>
      <div style={styles.topBar}>
        <Link to="/dashboard" style={{ color: '#bfdbfe', fontSize: 13 }}>â† Dashboard</Link>
        <span style={{ color: '#fff', fontWeight: 600 }}>Administration</span>
      </div>
      <div style={styles.body}>
        {error && <div style={styles.error}>{error}</div>}

        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <button onClick={() => setTab('users')} style={tab === 'users' ? styles.tabActive : styles.tab}>Utilisateurs</button>
          <button onClick={() => setTab('logs')}  style={tab === 'logs'  ? styles.tabActive : styles.tab}>Logs applicatifs</button>
        </div>

        {tab === 'users' && (
          <div style={styles.section}>
            <h3 style={{ margin: '0 0 14px' }}>Tous les utilisateurs</h3>
            <table style={styles.table}>
              <thead>
                <tr>{['ID','Nom','Email','RÃ´le','Actions'].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td style={styles.td}>{u.id}</td>
                    <td style={styles.td}>{u.name}</td>
                    <td style={styles.td}>{u.email}</td>
                    <td style={styles.td}><span style={{ ...styles.badge, background: u.role === 'admin' ? '#fef3c7' : '#dbeafe', color: u.role === 'admin' ? '#92400e' : '#1e40af' }}>{u.role}</span></td>
                    <td style={styles.td}>
                      <button onClick={() => setEditUser({ ...u })} style={styles.btnSmall}>Modifier</button>
                      {' '}
                      <button onClick={() => deleteUser(u.id)} style={{ ...styles.btnSmall, background: '#fee2e2', color: '#b91c1c' }}>Supprimer</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'logs' && (
          <div style={styles.section}>
            <h3 style={{ margin: '0 0 14px' }}>Logs applicatifs</h3>
            <p style={{ fontSize: 12, color: '#ef4444', marginBottom: 10 }}>âš ï¸ Ces logs peuvent contenir des donnÃ©es sensibles (mots de passe, tokens).</p>
            <table style={styles.table}>
              <thead>
                <tr>{['ID','Action','DÃ©tails','Date'].map(h => <th key={h} style={styles.th}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {logs.map(l => (
                  <tr key={l.id}>
                    <td style={styles.td}>{l.id}</td>
                    <td style={styles.td}>{l.action}</td>
                    <td style={{ ...styles.td, maxWidth: 320, wordBreak: 'break-all', fontSize: 11, color: '#374151' }}>{l.details}</td>
                    <td style={styles.td}>{new Date(l.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal Ã©dition utilisateur */}
        {editUser && (
          <div style={styles.modal}>
            <div style={styles.modalBox}>
              <h3 style={{ margin: '0 0 16px' }}>Modifier l'utilisateur #{editUser.id}</h3>
              <form onSubmit={saveEdit}>
                <label style={styles.label}>Nom</label>
                <input style={styles.input} value={editUser.name}
                  onChange={e => setEditUser({ ...editUser, name: e.target.value })} />
                <label style={styles.label}>Email</label>
                <input style={styles.input} type="email" value={editUser.email}
                  onChange={e => setEditUser({ ...editUser, email: e.target.value })} />
                <label style={styles.label}>RÃ´le</label>
                <select style={styles.input} value={editUser.role}
                  onChange={e => setEditUser({ ...editUser, role: e.target.value })}>
                  <option value="member">member</option>
                  <option value="manager">manager</option>
                  <option value="admin">admin</option>
                </select>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button style={styles.btnPrimary} type="submit">Enregistrer</button>
                  <button type="button" style={styles.btnSecondary} onClick={() => setEditUser(null)}>Annuler</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page:      { minHeight: '100vh', background: '#f1f5f9' },
  topBar:    { background: '#1e40af', padding: '12px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  body:      { maxWidth: 1000, margin: '0 auto', padding: '28px 16px' },
  section:   { background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 1px 4px #0001' },
  table:     { width: '100%', borderCollapse: 'collapse' },
  th:        { textAlign: 'left', padding: '8px 12px', background: '#f8fafc', fontSize: 12, fontWeight: 600, color: '#6b7280', borderBottom: '1px solid #e5e7eb' },
  td:        { padding: '9px 12px', fontSize: 13, borderBottom: '1px solid #f1f5f9' },
  badge:     { padding: '2px 10px', borderRadius: 10, fontSize: 11, fontWeight: 600 },
  tab:       { background: '#e5e7eb', border: 'none', padding: '8px 18px', borderRadius: 6, cursor: 'pointer', fontSize: 13 },
  tabActive: { background: '#1e40af', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: 6, cursor: 'pointer', fontSize: 13 },
  btnSmall:  { background: '#f3f4f6', border: 'none', padding: '4px 10px', borderRadius: 4, cursor: 'pointer', fontSize: 12 },
  btnPrimary:{ background: '#1e40af', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 5, cursor: 'pointer', fontSize: 13 },
  btnSecondary:{ background: '#e5e7eb', color: '#374151', border: 'none', padding: '8px 16px', borderRadius: 5, cursor: 'pointer', fontSize: 13 },
  label:     { display: 'block', marginBottom: 4, fontSize: 13, fontWeight: 600, color: '#374151' },
  input:     { width: '100%', padding: '8px 10px', marginBottom: 12, border: '1px solid #d1d5db', borderRadius: 6, fontSize: 14, boxSizing: 'border-box' },
  error:     { background: '#fee2e2', color: '#b91c1c', padding: '8px 12px', borderRadius: 6, marginBottom: 14, fontSize: 13 },
  modal:     { position: 'fixed', inset: 0, background: '#0005', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 },
  modalBox:  { background: '#fff', padding: 28, borderRadius: 10, width: 400, boxShadow: '0 8px 32px #0003' },
};
