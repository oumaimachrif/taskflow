import { getToken, logout } from './auth';

const BASE = '/api';

async function request(method, path, body = null, isFormData = false) {
  const token = getToken();
  const headers = { Authorization: `Bearer ${token}` };
  if (!isFormData) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });

  if (res.status === 401) { logout(); window.location.href = '/login'; }
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

// Auth
export const api = {
  register: (data)          => request('POST', '/auth/register', data),
  login:    (data)          => request('POST', '/auth/login', data),

  // Projects
  getProjects:              () => request('GET', '/projects'),
  getProject:     (id)      => request('GET', `/projects/${id}`),
  createProject:  (data)    => request('POST', '/projects', data),
  updateProject:  (id, data)=> request('PUT', `/projects/${id}`, data),
  deleteProject:  (id)      => request('DELETE', `/projects/${id}`),

  // Tasks
  getTasks:       (pid)     => request('GET', `/tasks?project_id=${pid}`),
  getTask:        (id)      => request('GET', `/tasks/${id}`),
  searchTasks:    (q)       => request('GET', `/tasks/search?q=${encodeURIComponent(q)}`),
  createTask:     (data)    => request('POST', '/tasks', data),
  updateTask:     (id, data)=> request('PUT', `/tasks/${id}`, data),
  deleteTask:     (id)      => request('DELETE', `/tasks/${id}`),

  // Comments
  getComments:    (tid)     => request('GET', `/comments?task_id=${tid}`),
  addComment:     (data)    => request('POST', '/comments', data),

  // Files
  getFiles:       (tid)     => request('GET', `/files?task_id=${tid}`),
  downloadUrl:    (fname)   => `/api/files/${fname}`,
  uploadFile:     (fd)      => request('POST', '/files/upload', fd, true),

  // Users
  getMe:                    () => request('GET', '/users/me'),
  updateMe:       (data)    => request('PUT', '/users/me', data),

  // Admin
  getAdminUsers:            () => request('GET', '/admin/users'),
  updateAdminUser:(id, data)=> request('PUT', `/admin/users/${id}`, data),
  deleteAdminUser:(id)      => request('DELETE', `/admin/users/${id}`),
  getLogs:                  () => request('GET', '/admin/logs'),
};
