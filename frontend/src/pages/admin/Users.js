import React, { useState, useEffect } from 'react';
import { usersAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { FiTrash2, FiLock, FiUnlock, FiSearch } from 'react-icons/fi';

const AdminUsers = () => {
  const [users, setUsers]     = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch]   = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchUsers(); }, []);
  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(users.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)));
  }, [search, users]);

  const fetchUsers = async () => {
    try { const r = await usersAPI.getAll(); setUsers(r.data); setFiltered(r.data); }
    catch { toast.error('Failed to load users'); }
    finally { setLoading(false); }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete this user?')) return;
    try { await usersAPI.delete(id); toast.success('User deleted'); fetchUsers(); }
    catch { toast.error('Failed to delete user'); }
  };

  const handleBlock = async id => {
    try { await usersAPI.block(id); toast.success('User status updated'); fetchUsers(); }
    catch { toast.error('Failed to update user'); }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '120px 0' }}><div className="spinner" /></div>;

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ marginBottom: '32px' }}>
        <p style={eyebrow}>Management</p>
        <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '36px', fontWeight: 300, color: '#111010' }}>Users</h1>
        <p style={{ color: '#7a7670', fontSize: '13px', marginTop: '4px' }}>{users.length} registered users</p>
      </div>

      <div style={{ position: 'relative', marginBottom: '24px', maxWidth: '400px' }}>
        <FiSearch size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email…"
          style={{ width: '100%', padding: '11px 14px 11px 40px', border: '1px solid #d4cfc8', borderRadius: '4px', fontSize: '14px', outline: 'none', background: '#fff', fontFamily: 'DM Sans, sans-serif' }}
          onFocus={e => e.target.style.borderColor = '#8b6f47'}
          onBlur={e  => e.target.style.borderColor = '#d4cfc8'}
        />
      </div>

      <div style={{ background: '#fff', border: '1px solid #ede9e2', borderRadius: '6px', overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign: 'center', padding: '48px', color: '#7a7670' }}>No users found</td></tr>
            ) : filtered.map(u => (
              <tr key={u._id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: u.role === 'admin' ? '#8b6f47' : '#111010', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '13px', fontWeight: 700, flexShrink: 0 }}>
                      {u.name[0].toUpperCase()}
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: 500, color: '#111010' }}>{u.name}</span>
                  </div>
                </td>
                <td style={{ color: '#555', fontSize: '13px' }}>{u.email}</td>
                <td style={{ color: '#7a7670', fontSize: '13px' }}>{u.phone || '—'}</td>
                <td>
                  <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', background: u.role === 'admin' ? '#faf6f0' : '#f5f2ed', color: u.role === 'admin' ? '#8b6f47' : '#555' }}>
                    {u.role}
                  </span>
                </td>
                <td>
                  <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', background: u.isBlocked ? '#fef2f2' : '#f0fdf4', color: u.isBlocked ? '#b03030' : '#2d6a4f' }}>
                    {u.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </td>
                <td style={{ color: '#7a7670', fontSize: '13px' }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                <td>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    <button onClick={() => handleBlock(u._id)} title={u.isBlocked ? 'Unblock' : 'Block'}
                      style={{ width: '34px', height: '34px', background: u.isBlocked ? '#f0fdf4' : '#fef3e2', color: u.isBlocked ? '#2d6a4f' : '#b06020', border: 'none', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {u.isBlocked ? <FiUnlock size={14} /> : <FiLock size={14} />}
                    </button>
                    <button onClick={() => handleDelete(u._id)}
                      style={{ width: '34px', height: '34px', background: '#fef2f2', color: '#b03030', border: 'none', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const eyebrow = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b6f47', marginBottom: '6px', display: 'block' };

export default AdminUsers;