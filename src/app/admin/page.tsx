import { supabaseAdmin } from "@/lib/supabase-admin";
import { Shield, Users, ArrowLeft, Mail, Calendar, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  // 1. Fetch all users using the Admin API
  console.log("AdminDashboard: Fetching users...");
  const { data, error } = await supabaseAdmin.auth.admin.listUsers();
  const users = data?.users || [];

  if (error) {
    console.error("AdminDashboard: Error fetching users", error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-red-100">
          <div className="text-red-500 mb-4 flex justify-center">
            <Shield size={48} />
          </div>
          <h1 className="text-2xl font-bold text-center text-slate-900 mb-2">Access Denied</h1>
          <p className="text-slate-500 text-center mb-6">
            Failed to fetch users. Please ensure your Service Role Key is correctly configured.
          </p>
          <Link 
            href="/"
            className="block w-full text-center py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Sidebar/Nav placeholder */}
      <nav className="bg-[#0B1C3D] text-white py-4 px-8 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C9A84C] to-[#E2C179] flex items-center justify-center">
            <ShieldCheck size={20} className="text-[#0B1C3D]" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none">Admin Console</h1>
            <p className="text-[10px] text-white/50 uppercase tracking-widest mt-0.5">Raj & Associates</p>
          </div>
        </div>
        <Link 
          href="/" 
          className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          View Site
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-[#0B1C3D]">User Management</h2>
            <p className="text-slate-500 mt-1">Review and manage all registered clients and staff members.</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <Users size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{users.length}</div>
              <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Users</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Joined</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Last Login</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                          {user.user_metadata?.full_name?.split(' ').map((n: string) => n[0]).join('') || '?'}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {user.user_metadata?.full_name || "Anonymous User"}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">{user.id.slice(0, 8)}...</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Mail size={14} className="text-slate-400" />
                        {user.email}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        user.user_metadata?.role === 'staff' 
                          ? 'bg-blue-50 text-blue-600' 
                          : user.user_metadata?.role === 'admin'
                          ? 'bg-purple-50 text-purple-600'
                          : 'bg-slate-50 text-slate-600'
                      }`}>
                        {user.user_metadata?.role || 'Client'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Calendar size={14} className="text-slate-400" />
                        {new Date(user.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {user.last_sign_in_at 
                        ? new Date(user.last_sign_in_at).toLocaleDateString()
                        : "Never"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="text-[10px] font-mono text-slate-300">{user.id}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {users.length === 0 && (
            <div className="py-20 text-center">
              <Users size={40} className="mx-auto text-slate-200 mb-4" />
              <p className="text-slate-400 font-medium">No users found in the system.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
