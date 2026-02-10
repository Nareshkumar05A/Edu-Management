import React, { useState } from 'react';
import '../student/Dashboard.css';

const UserManagement = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@student.edu',
      role: 'student',
      status: 'active',
      joinDate: '2024-01-15',
      lastLogin: '2 hours ago'
    },
    {
      id: 2,
      name: 'Dr. Sarah Johnson',
      email: 'sarah@instructor.edu',
      role: 'instructor',
      status: 'active',
      joinDate: '2024-01-10',
      lastLogin: '1 day ago'
    },
    {
      id: 3,
      name: 'Admin User',
      email: 'admin@edumanage.com',
      role: 'admin',
      status: 'active',
      joinDate: '2023-12-01',
      lastLogin: '30 minutes ago'
    },
    {
      id: 4,
      name: 'Jane Smith',
      email: 'jane@student.edu',
      role: 'student',
      status: 'inactive',
      joinDate: '2024-01-20',
      lastLogin: '1 week ago'
    },
    {
      id: 5,
      name: 'Prof. Michael Chen',
      email: 'michael@instructor.edu',
      role: 'instructor',
      status: 'pending',
      joinDate: '2024-01-25',
      lastLogin: 'Never'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredUsers = users.filter(user => {
    const matchesFilter = filter === 'all' || user.role === filter || user.status === filter;
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                         user.email.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleStatusChange = (userId, newStatus) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  const getRoleColor = (role) => {
    switch(role) {
      case 'admin': return '#8b5cf6';
      case 'instructor': return '#3b82f6';
      case 'student': return '#10b981';
      default: return '#64748b';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return '#10b981';
      case 'inactive': return '#64748b';
      case 'pending': return '#f59e0b';
      case 'suspended': return '#ef4444';
      default: return '#64748b';
    }
  };

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <div>
          <h1>User Management</h1>
          <p className="dashboard-subtitle">Manage all users in the system</p>
        </div>
        <button className="btn btn-primary">+ Add New User</button>
      </div>

      <div className="management-controls">
        <div className="controls-left">
          <div className="search-box">
            <input
              type="text"
              className="form-control"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
          <select 
            className="form-control"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Users</option>
            <option value="student">Students</option>
            <option value="instructor">Instructors</option>
            <option value="admin">Admins</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>
        <div className="controls-right">
          <button className="btn btn-outline">Export CSV</button>
          <button className="btn btn-outline">Bulk Actions</button>
        </div>
      </div>

      <div className="users-table-container">
        <div className="table-responsive">
          <table className="users-table">
            <thead>
              <tr>
                <th>
                  <input type="checkbox" />
                </th>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Join Date</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id}>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>
                    <div className="user-info-cell">
                      <div className="user-avatar">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="user-name">{user.name}</div>
                        <div className="user-email">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span 
                      className="role-badge"
                      style={{ 
                        backgroundColor: `${getRoleColor(user.role)}20`,
                        color: getRoleColor(user.role)
                      }}
                    >
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span>
                  </td>
                  <td>
                    <select
                      className={`status-select ${user.status}`}
                      value={user.status}
                      onChange={(e) => handleStatusChange(user.id, e.target.value)}
                      style={{ 
                        backgroundColor: `${getStatusColor(user.status)}20`,
                        color: getStatusColor(user.status),
                        borderColor: getStatusColor(user.status)
                      }}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="pending">Pending</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </td>
                  <td>
                    <span className="date-cell">
                      {new Date(user.joinDate).toLocaleDateString()}
                    </span>
                  </td>
                  <td>
                    <span className="last-login">{user.lastLogin}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="Edit">✏️</button>
                      <button className="btn-icon" title="Send Message">💬</button>
                      <button 
                        className="btn-icon delete" 
                        onClick={() => handleDeleteUser(user.id)}
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="user-stats">
        <div className="stat-card">
          <h3>{users.length}</h3>
          <p>Total Users</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.role === 'student').length}</h3>
          <p>Students</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.role === 'instructor').length}</h3>
          <p>Instructors</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.status === 'active').length}</h3>
          <p>Active Users</p>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;