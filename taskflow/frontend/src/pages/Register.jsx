import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';

export default function Register() {
  const [form, setForm]   = useState({ email: '', password: '', name: '' });
  const [error, setError] = useState('');
  const [ok, setOk]       = useState(false);
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await api.register(form);
      setOk(true);
      setTimeout(() => nav('/login'), 1500);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>TaskFlow</h1>
        <h2 style={styles.subtitle}>Créer un compte</h2>
        {error && <div style={styles.error}>{error}</div>}
        {ok    && <div style={styles.success}>Compte créé ! Redirection…</div>}
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Nom</label>
          <input style={styles.input} value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })} />
          <label style={styles.label}>Email</label>
          <input style={styles.input} type="email" value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })} required />
          <label style={styles.label}>Mot de passe</label>
          <input style={styles.input} type="password" value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })} required />
          <button style={styles.btn} type="submit">S'inscrire</button>
        </form>
        <p style={{ marginTop: 16, textAlign: 'center', fontSize: 14 }}>
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9' },
  card:      { background: '#fff', padding: 40, borderRadius: 10, boxShadow: '0 2px 16px #0001', width: 360 },
  title:     { margin: 0, marginBottom: 4, color: '#1e40af', fontSize: 28 },
  subtitle:  { margin: '0 0 20px', color: '#374151', fontWeight: 400 },
  label:     { display: 'block', marginBottom: 4, fontSize: 13, fontWeight: 600, color: '#374151' },
  input:     { width: '100%', padding: '8px 10px', marginBottom: 14, border: '1px solid #d1d5db', borderRadius: 6, fontSize: 14, boxSizing: 'border-box' },
  btn:       { width: '100%', padding: '10px', background: '#1e40af', color: '#fff', border: 'none', borderRadius: 6, fontSize: 15, cursor: 'pointer' },
  error:     { background: '#fee2e2', color: '#b91c1c', padding: '8px 12px', borderRadius: 6, marginBottom: 14, fontSize: 13 },
  success:   { background: '#dcfce7', color: '#15803d', padding: '8px 12px', borderRadius: 6, marginBottom: 14, fontSize: 13 },
};
