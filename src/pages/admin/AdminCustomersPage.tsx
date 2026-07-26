import React, { useEffect, useState } from 'react';
import { authAPI } from '../../services/api';
import { User as UserType } from '../../types';
import { Users, Shield } from 'lucide-react';

export const AdminCustomersPage: React.FC = () => {
  const [users, setUsers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await authAPI.getAllUsers();
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Customer Management
        </h1>
        <p className="text-xs text-slate-500 mt-1">View registered customers and permissions</p>
      </div>

      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
              <th className="pb-3">Customer</th>
              <th className="pb-3">Email</th>
              <th className="pb-3">Role</th>
              <th className="pb-3">Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {users.map((u) => (
              <tr key={u._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td className="py-3 flex items-center gap-3">
                  <img
                    src={u.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80'}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="font-bold text-slate-900 dark:text-white">{u.name}</span>
                </td>
                <td className="py-3 text-slate-500">{u.email}</td>
                <td className="py-3">
                  <span
                    className={`px-2.5 py-1 rounded-full font-extrabold text-[10px] uppercase ${
                      u.role === 'admin'
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'bg-brand-100 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300'
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="py-3 text-slate-500 max-w-xs truncate">{u.address || 'Not specified'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
