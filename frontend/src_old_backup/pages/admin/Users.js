import React, { useState, useEffect } from 'react';
import { usersAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { FiTrash2, FiLock, FiUnlock } from 'react-icons/fi';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await usersAPI.getAll();
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      await usersAPI.delete(id);
      toast.success('User deleted successfully');
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      toast.error('Failed to delete user');
    }
  };

  const handleBlock = async (id) => {
    try {
      await usersAPI.block(id);
      toast.success('User status updated');
      fetchUsers();
    } catch (error) {
      console.error('Error blocking user:', error);
      toast.error('Failed to update user status');
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Users</h1>

      <div style={styles.tableContainer}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="6" style={styles.noData}>
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone || '-'}</td>
                  <td>
                    <span
                      style={{
                        ...styles.badge,
                        backgroundColor:
                          user.role === 'admin' ? '#e74c3c' : '#3498db',
                      }}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span
                      style={{
                        ...styles.badge,
                        backgroundColor: user.isBlocked ? '#e74c3c' : '#2ecc71',
                      }}
                    >
                      {user.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td>
                    <div style={styles.actions}>
                      <button
                        onClick={() => handleBlock(user._id)}
                        style={{
                          ...styles.blockBtn,
                          backgroundColor: user.isBlocked ? '#2ecc71' : '#f39c12',
                        }}
                      >
                        {user.isBlocked ? <FiUnlock /> : <FiLock />}
                      </button>
                      <button
                        onClick={() => handleDelete(user._id)}
                        style={styles.deleteBtn}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
  },
  title: {
    fontSize: '32px',
    marginBottom: '30px',
    color: '#2c3e50',
  },
  tableContainer: {
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  badge: {
    padding: '5px 10px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  actions: {
    display: 'flex',
    gap: '10px',
  },
  blockBtn: {
    padding: '8px 12px',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },
  deleteBtn: {
    padding: '8px 12px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },
  noData: {
    textAlign: 'center',
    padding: '40px',
    color: '#999',
  },
  loading: {
    textAlign: 'center',
    padding: '100px 0',
    fontSize: '24px',
  },
};

export default Users;

