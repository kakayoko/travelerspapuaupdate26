import React, { useMemo, useState } from 'react';
import { Copy, Download, Plus, Search, Trash2, UserPlus, Users } from 'lucide-react';
import type {
  ActivityLog,
  LocaleCode,
  PaymentBankAccount,
  PermissionKey,
  Role,
  RoleSlug,
  TranslationOverrides,
  User,
  WebsiteSettings,
} from '../../types';
import { BASE_TRANSLATIONS, SUPPORTED_LANGUAGES } from '../../utils/i18n';
import { canDeleteUser, summarizeRegisteredUsers } from '../../utils/validation';
import { FileUploadButton } from './FileUploadButton';

const ALL_PERM_LIST: { key: PermissionKey; label: string }[] = [
  { key: 'manage_bookings', label: 'Kelola Booking' },
  { key: 'manage_payments', label: 'Verifikasi Pembayaran & Refund' },
  { key: 'manage_tickets', label: 'E-Ticket & QR Check-In' },
  { key: 'manage_schedules', label: 'Jadwal & Kapasitas Trip' },
  { key: 'manage_agents', label: 'Lihat Mitra Agent' },
  { key: 'manage_commissions', label: 'Kelola Komisi Agent' },
  { key: 'manage_expenses', label: 'Catat Pengeluaran Operasional' },
  { key: 'manage_services', label: 'Kelola Layanan & Kategori' },
  { key: 'manage_ebooks', label: 'Kelola E-book' },
  { key: 'manage_articles', label: 'Kelola Berita & Artikel' },
  { key: 'manage_galleries', label: 'Kelola Galeri Foto' },
  { key: 'manage_team', label: 'Kelola Tim' },
  { key: 'manage_testimonials', label: 'Kelola Testimoni' },
  { key: 'manage_messages', label: 'Kelola Pesan Kontak' },
  { key: 'manage_guides', label: 'Kelola Panduan Perjalanan' },
  { key: 'manage_languages', label: 'Kelola Multi Bahasa' },
  { key: 'manage_settings', label: 'Kelola Pengaturan & SEO' },
  { key: 'view_reports', label: 'Buat & Lihat Laporan' },
  { key: 'approve_reports', label: 'Review Laporan (Super Admin)' },
  { key: 'export_data', label: 'Export Data CSV' },
];

const ROLE_BADGE_LABEL: Record<RoleSlug, string> = {
  super_admin: 'Super Admin',
  admin: 'Admin Operasional',
  agent: 'Agent Travel',
  guest: 'Tamu / Guest',
};

export function AdminUsersTab({
  users,
  roles,
  currentUserId,
  authToken,
  onRefresh,
}: {
  users: User[];
  roles: Role[];
  currentUserId: number;
  authToken: string;
  onRefresh: () => Promise<void>;
}) {
  const [form, setForm] = useState({ name: '', email: '', password: '', role_id: 2 });
  const [pwForm, setPwForm] = useState({ current_password: '', new_password: '' });
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | RoleSlug>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [busyUserId, setBusyUserId] = useState<number | null>(null);
  const [exporting, setExporting] = useState(false);

  const adminRole = roles.find((r) => r.slug === 'admin');
  const summary = useMemo(() => summarizeRegisteredUsers(users), [users]);
  const agentUsersCount = useMemo(() => users.filter((u) => u.role_slug === 'agent').length, [users]);
  const guestUsersCount = useMemo(() => users.filter((u) => u.role_slug === 'guest').length, [users]);
  const staffAdminCount = useMemo(() => users.filter((u) => u.role_slug === 'admin').length, [users]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== 'all' && u.role_slug !== roleFilter) return false;
      if (statusFilter === 'active' && !u.is_active) return false;
      if (statusFilter === 'inactive' && u.is_active) return false;
      if (q && !u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [users, searchQuery, roleFilter, statusFilter]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal membuat akun user baru.' });
      return;
    }
    setForm({ name: '', email: '', password: '', role_id: 2 });
    setFeedback({ type: 'success', text: `User ${json.user?.name || ''} berhasil ditambahkan.` });
    await onRefresh();
  };

  const handleDeleteUser = async (target: User) => {
    setFeedback(null);
    setBusyUserId(target.id);
    try {
      const res = await fetch(`/api/admin/users/${target.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal menghapus user.' });
        return;
      }
      setConfirmDeleteId(null);
      setFeedback({ type: 'success', text: `Akun user ${target.name} (${target.email}) telah dihapus.` });
      await onRefresh();
    } finally {
      setBusyUserId(null);
    }
  };

  const handleToggleUserStatus = async (target: User) => {
    setFeedback(null);
    setBusyUserId(target.id);
    try {
      const res = await fetch(`/api/admin/users/${target.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({ is_active: !target.is_active }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal mengubah status user.' });
        return;
      }
      setFeedback({
        type: 'success',
        text: `Status akun ${target.name} diubah menjadi ${!target.is_active ? 'Aktif' : 'Nonaktif'}.`,
      });
      await onRefresh();
    } finally {
      setBusyUserId(null);
    }
  };

  const handleExportUsersCsv = async () => {
    setExporting(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/users/export/csv', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) {
        setFeedback({ type: 'error', text: 'Gagal mengunduh laporan user CSV.' });
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'travelerspapua-users-report.csv';
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  };

  const handleTogglePerm = async (perm: PermissionKey) => {
    if (!adminRole) return;
    const exists = adminRole.permissions.includes(perm);
    const next = exists ? adminRole.permissions.filter((p) => p !== perm) : [...adminRole.permissions, perm];
    await fetch(`/api/admin/roles/${adminRole.id}/permissions`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({ permissions: next }),
    });
    await onRefresh();
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/auth/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
      body: JSON.stringify(pwForm),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal mengubah password.' });
      return;
    }
    setPwForm({ current_password: '', new_password: '' });
    setFeedback({ type: 'success', text: 'Password akun Anda berhasil diperbarui.' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Manajemen 4 Role Pengguna & Hak Akses</h2>
          <p className="text-xs text-slate-500">
            Super Admin mengelola akun Admin Operasional, Agent Travel, dan Tamu serta mengekspor laporan user terdaftar.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportUsersCsv}
          disabled={exporting}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#123B67] hover:bg-[#1687C9] rounded-lg cursor-pointer disabled:opacity-60"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{exporting ? 'Menyiapkan CSV...' : 'Unduh Laporan User (CSV)'}</span>
        </button>
      </div>

      {feedback && (
        <p
          role="status"
          className={`p-3 rounded-lg border text-xs font-medium ${
            feedback.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {feedback.text}
        </p>
      )}

      {/* Ringkasan Laporan User Terdaftar (4 Roles) */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Total User</p>
          <p className="text-2xl font-extrabold font-mono text-[#123B67] mt-1 tabular-nums">{summary.total}</p>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Akun Aktif</p>
          <p className="text-2xl font-extrabold font-mono text-emerald-600 mt-1 tabular-nums">{summary.active}</p>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Super Admin</p>
          <p className="text-2xl font-extrabold font-mono text-[#123B67] mt-1 tabular-nums">{summary.superAdmins}</p>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Admin</p>
          <p className="text-2xl font-extrabold font-mono text-[#1687C9] mt-1 tabular-nums">{staffAdminCount}</p>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Agent Travel</p>
          <p className="text-2xl font-extrabold font-mono text-[#123B67] mt-1 tabular-nums">{agentUsersCount}</p>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Tamu / Guest</p>
          <p className="text-2xl font-extrabold font-mono text-[#1687C9] mt-1 tabular-nums">{guestUsersCount}</p>
        </div>
      </div>

      {/* Form Tambah User & Ubah Password */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleCreateUser} className="p-5 bg-white border border-slate-200 rounded-xl space-y-3 text-xs">
          <h3 className="font-bold text-[#123B67] inline-flex items-center gap-1.5">
            <UserPlus className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
            <span>Tambah Akun Staf / Admin Baru</span>
          </h3>
          <input type="text" required placeholder="Nama Lengkap" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="email" required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="password" required minLength={8} placeholder="Password (min. 8 karakter)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <select
            aria-label="Role User Baru"
            value={form.role_id}
            onChange={(e) => setForm({ ...form, role_id: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
          >
            {roles.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
          <button type="submit" className="px-4 py-2 font-semibold text-white bg-[#123B67] hover:bg-[#1687C9] rounded-lg cursor-pointer transition-colors">
            Tambah User
          </button>
        </form>

        <form onSubmit={handleChangePassword} className="p-5 bg-white border border-slate-200 rounded-xl space-y-3 text-xs">
          <h3 className="font-bold text-[#123B67]">Ubah Password Akun Saya</h3>
          <input type="password" required placeholder="Password Saat Ini" value={pwForm.current_password} onChange={(e) => setPwForm({ ...pwForm, current_password: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="password" required minLength={8} placeholder="Password Baru (min. 8 karakter)" value={pwForm.new_password} onChange={(e) => setPwForm({ ...pwForm, new_password: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <button type="submit" className="px-4 py-2 font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg cursor-pointer transition-colors">
            Perbarui Password
          </button>
        </form>
      </div>

      {/* Tabel Laporan User Terdaftar */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
            <h3 className="text-sm font-bold text-[#123B67]">
              Daftar & Laporan User Terdaftar ({filteredUsers.length})
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama / email..."
                aria-label="Cari user terdaftar"
                className="pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg w-48"
              />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as 'all' | RoleSlug)}
              aria-label="Filter role user"
              className="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white"
            >
              <option value="all">Semua Role</option>
              <option value="super_admin">Super Admin</option>
              <option value="admin">Admin Operasional</option>
              <option value="agent">Agent Travel</option>
              <option value="guest">Tamu / Guest</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
              aria-label="Filter status user"
              className="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white"
            >
              <option value="all">Semua Status</option>
              <option value="active">Aktif</option>
              <option value="inactive">Nonaktif</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <th className="py-3 px-4 font-semibold">Nama</th>
                <th className="py-3 px-4 font-semibold">Email</th>
                <th className="py-3 px-4 font-semibold">Role</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold">Tanggal Terdaftar</th>
                <th className="py-3 px-4 font-semibold">Login Terakhir</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 px-4 text-center text-slate-500">
                    Tidak ada user terdaftar yang sesuai filter pencarian.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const delCheck = canDeleteUser(users, u.id, currentUserId);
                  const isSelf = u.id === currentUserId;
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/60">
                      <td className="py-3 px-4 font-semibold text-[#123B67]">
                        <span>{u.name}</span>
                        {isSelf && (
                          <span className="ml-2 text-[10px] font-semibold text-[#1687C9]">(Akun Anda)</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-slate-700">{u.email}</td>
                      <td className="py-3 px-4 font-mono text-[11px] uppercase text-slate-600">
                        {ROLE_BADGE_LABEL[u.role_slug] || u.role_slug}
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          disabled={isSelf || busyUserId === u.id}
                          onClick={() => handleToggleUserStatus(u)}
                          title={isSelf ? 'Akun yang sedang login tidak bisa dinonaktifkan' : 'Klik untuk ubah status'}
                          className={`font-semibold cursor-pointer disabled:cursor-default ${
                            u.is_active ? 'text-emerald-700' : 'text-slate-400'
                          }`}
                        >
                          {u.is_active ? 'Aktif' : 'Nonaktif'}
                        </button>
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                        {new Date(u.created_at).toLocaleDateString('id-ID')}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                        {u.last_login_at ? new Date(u.last_login_at).toLocaleString('id-ID') : 'Belum pernah login'}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        {!delCheck.allowed ? (
                          <span className="text-[11px] text-slate-400">
                            {isSelf ? 'Sedang Aktif' : 'Terlindungi'}
                          </span>
                        ) : confirmDeleteId === u.id ? (
                          <span className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={busyUserId === u.id}
                              onClick={() => handleDeleteUser(u)}
                              className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white font-semibold cursor-pointer"
                            >
                              {busyUserId === u.id ? 'Menghapus...' : 'Yakin Hapus'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 rounded bg-slate-100 text-slate-600 font-semibold cursor-pointer"
                            >
                              Batal
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(u.id)}
                            aria-label={`Hapus user ${u.name}`}
                            className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Hapus</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {adminRole && (
        <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3 text-xs">
          <h3 className="font-bold text-[#123B67]">Matriks Izin Role: {adminRole.name}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {ALL_PERM_LIST.map((p) => (
              <label key={p.key} className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={adminRole.permissions.includes(p.key)}
                  onChange={() => handleTogglePerm(p.key)}
                />
                <span>{p.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminLanguagesTab({
  translations,
  authToken,
  onRefresh,
}: {
  translations: TranslationOverrides;
  authToken: string;
  onRefresh: () => Promise<void>;
}) {
  const [selectedLocale, setSelectedLocale] = useState<LocaleCode>('en');
  const baseKeys = Object.keys(BASE_TRANSLATIONS.id);
  const [draft, setDraft] = useState<Record<string, string>>(() => ({
    ...BASE_TRANSLATIONS[selectedLocale],
    ...(translations[selectedLocale] || {}),
  }));
  const [saved, setSaved] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState('');

  const switchLocale = (loc: LocaleCode) => {
    setSelectedLocale(loc);
    setDraft({
      ...BASE_TRANSLATIONS[loc],
      ...(translations[loc] || {}),
    });
  };

  const handleSave = async () => {
    await fetch('/api/admin/translations', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
      body: JSON.stringify({ locale: selectedLocale, entries: draft }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    await onRefresh();
  };

  const handleSyncAutoTranslate = async () => {
    setSyncing(true);
    setSyncMsg('');
    try {
      const res = await fetch('/api/admin/auto-translate-all', {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        await onRefresh();
        setSyncMsg('Seluruh konten Bahasa Indonesia berhasil disinkronkan ke 5 bahasa lain.');
      } else {
        setSyncMsg('Gagal menyinkronkan terjemahan otomatis.');
      }
    } catch {
      setSyncMsg('Terjadi kendala koneksi saat menyinkronkan terjemahan.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Bahasa Otomatis Website (6 Bahasa)</h2>
          <p className="text-xs text-slate-500">
            Super Admin & Admin selalu menggunakan Bahasa Indonesia. Semua konten yang diinput otomatis diterjemahkan untuk pengunjung web ke Bahasa Indonesia, Inggris, Italia, China, Prancis, dan Rusia.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedLocale}
            onChange={(e) => switchLocale(e.target.value as LocaleCode)}
            className="px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white text-[#123B67]"
          >
            {SUPPORTED_LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>{l.label} — {l.nativeName} ({l.short})</option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleSyncAutoTranslate}
            disabled={syncing}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg cursor-pointer disabled:opacity-60"
          >
            {syncing ? 'Menyinkronkan...' : 'Sinkronkan Semua Terjemahan'}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#123B67] rounded-lg cursor-pointer"
          >
            {saved ? 'Tersimpan!' : 'Simpan Terjemahan'}
          </button>
        </div>
      </div>

      {syncMsg && (
        <p className="p-3 rounded-lg bg-sky-50 border border-sky-200 text-xs text-[#123B67]">
          {syncMsg}
        </p>
      )}

      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 max-h-[60vh] overflow-y-auto">
        {baseKeys.map((key) => (
          <div key={key} className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3 items-center text-xs">
            <span className="md:col-span-3 font-mono text-[11px] text-slate-500">{key}</span>
            <span className="md:col-span-4 text-slate-600">{BASE_TRANSLATIONS.id[key]}</span>
            <input
              type="text"
              value={draft[key] || ''}
              onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
              className="md:col-span-5 px-3 py-1.5 border border-slate-300 rounded-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminSettingsTab({
  settings,
  authToken,
  onRefresh,
}: {
  settings: WebsiteSettings;
  authToken: string;
  onRefresh: () => Promise<void>;
}) {
  const [form, setForm] = useState<WebsiteSettings>({
    ...settings,
    payment_banks: settings.payment_banks || [],
    min_dp_percentage: settings.min_dp_percentage ?? 30,
    settlement_deadline_days: settings.settlement_deadline_days ?? 7,
    booking_code_prefix: settings.booking_code_prefix || 'TP',
    default_agent_commission_type: settings.default_agent_commission_type || 'percentage',
    default_agent_commission_rate: settings.default_agent_commission_rate ?? 10,
    ticket_terms: settings.ticket_terms || '',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
      body: JSON.stringify(form),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    await onRefresh();
  };

  const addBankAccount = () => {
    const banks = [...(form.payment_banks || [])];
    banks.push({
      id: `bank-${Date.now()}`,
      bank_name: 'Bank Baru',
      account_number: '',
      account_holder: form.site_name || 'Travelerspapua',
      is_active: true,
    });
    setForm({ ...form, payment_banks: banks });
  };

  const updateBank = (idx: number, patch: Partial<PaymentBankAccount>) => {
    const banks = [...(form.payment_banks || [])];
    banks[idx] = { ...banks[idx], ...patch };
    setForm({ ...form, payment_banks: banks });
  };

  const removeBank = (idx: number) => {
    const banks = (form.payment_banks || []).filter((_, i) => i !== idx);
    setForm({ ...form, payment_banks: banks });
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Pengaturan Website, Pembayaran Manual, Komisi & SEO</h2>
          <p className="text-xs text-slate-500">Kelola identitas perusahaan, rekening bank resmi, aturan DP, komisi default agent, dan syarat E-Ticket.</p>
        </div>
        <button type="submit" className="px-5 py-2.5 text-xs font-semibold text-white bg-[#123B67] hover:bg-[#1687C9] rounded-lg cursor-pointer">
          {saved ? 'Pengaturan Disimpan!' : 'Simpan Pengaturan'}
        </button>
      </div>

      {/* General & Contact */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 bg-white border border-slate-200 rounded-xl">
        <div>
          <label className="block font-semibold text-[#123B67] mb-1">Nama Website</label>
          <input type="text" value={form.site_name} onChange={(e) => setForm({ ...form, site_name: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div>
          <label className="block font-semibold text-[#123B67] mb-1">Nomor WhatsApp Resmi</label>
          <input type="text" value={form.whatsapp_number} onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div>
          <label className="block font-semibold text-[#123B67] mb-1">Link WhatsApp (wa.me)</label>
          <input type="url" value={form.whatsapp_link} onChange={(e) => setForm({ ...form, whatsapp_link: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div>
          <label className="block font-semibold text-[#123B67] mb-1">Email Resmi</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div>
          <label className="block font-semibold text-[#123B67] mb-1">Logo Website</label>
          <div className="flex items-center gap-2">
            <input type="text" value={form.logo_url} onChange={(e) => setForm({ ...form, logo_url: e.target.value })} className="flex-1 px-3 py-2 border border-slate-300 rounded-lg" />
            <FileUploadButton authToken={authToken} accept="image/*" label="Upload Logo" onUploaded={(url) => setForm({ ...form, logo_url: url })} />
          </div>
        </div>
        <div>
          <label className="block font-semibold text-[#123B67] mb-1">Hero Background Image</label>
          <div className="flex items-center gap-2">
            <input type="text" value={form.hero_image} onChange={(e) => setForm({ ...form, hero_image: e.target.value })} className="flex-1 px-3 py-2 border border-slate-300 rounded-lg" />
            <FileUploadButton authToken={authToken} accept="image/*" label="Upload Hero" onUploaded={(url) => setForm({ ...form, hero_image: url })} />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block font-semibold text-[#123B67] mb-1">Jam Operasional</label>
          <input type="text" value={form.operating_hours} onChange={(e) => setForm({ ...form, operating_hours: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div className="md:col-span-2">
          <label className="block font-semibold text-[#123B67] mb-1">SEO Default Title</label>
          <input type="text" value={form.seo_default_title} onChange={(e) => setForm({ ...form, seo_default_title: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div className="md:col-span-2">
          <label className="block font-semibold text-[#123B67] mb-1">SEO Meta Description</label>
          <textarea rows={2} value={form.seo_default_description} onChange={(e) => setForm({ ...form, seo_default_description: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
      </div>

      {/* Operational, DP, Commission & Ticket Terms */}
      <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-4">
        <h3 className="text-sm font-bold text-[#123B67]">Aturan Booking, Pembayaran DP, Komisi & E-Ticket</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Minimal DP (%)</label>
            <input type="number" min={10} max={100} value={form.min_dp_percentage ?? 30} onChange={(e) => setForm({ ...form, min_dp_percentage: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono" />
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Batas Pelunasan (H-Hari)</label>
            <input type="number" min={1} max={60} value={form.settlement_deadline_days ?? 7} onChange={(e) => setForm({ ...form, settlement_deadline_days: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono" />
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Prefix Kode Booking</label>
            <input type="text" maxLength={6} value={form.booking_code_prefix || 'TP'} onChange={(e) => setForm({ ...form, booking_code_prefix: e.target.value.toUpperCase() })} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono" />
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Tipe Komisi Default Agent</label>
            <select value={form.default_agent_commission_type || 'percentage'} onChange={(e) => setForm({ ...form, default_agent_commission_type: e.target.value as 'percentage' | 'fixed_per_guest' })} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white">
              <option value="percentage">Persentase (%)</option>
              <option value="fixed_per_guest">Nominal per Peserta</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Nilai Komisi Default</label>
            <input type="number" min={0} value={form.default_agent_commission_rate ?? 10} onChange={(e) => setForm({ ...form, default_agent_commission_rate: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono" />
          </div>
        </div>
        <div>
          <label className="block font-semibold text-[#123B67] mb-1">Syarat & Ketentuan pada E-Ticket</label>
          <textarea rows={2} value={form.ticket_terms || ''} onChange={(e) => setForm({ ...form, ticket_terms: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
      </div>

      {/* Rekening Bank Pembayaran Manual */}
      <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#123B67]">Rekening Bank Pembayaran Manual</h3>
          <button type="button" onClick={addBankAccount} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EFF7FC] text-[#123B67] font-semibold cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Rekening</span>
          </button>
        </div>
        <div className="space-y-2.5">
          {(form.payment_banks || []).map((b, idx) => (
            <div key={b.id} className="grid grid-cols-1 sm:grid-cols-4 gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200 items-center">
              <input type="text" placeholder="Nama Bank" value={b.bank_name} onChange={(e) => updateBank(idx, { bank_name: e.target.value })} className="px-2.5 py-1.5 border border-slate-300 rounded bg-white" />
              <input type="text" placeholder="No. Rekening" value={b.account_number} onChange={(e) => updateBank(idx, { account_number: e.target.value })} className="px-2.5 py-1.5 border border-slate-300 rounded bg-white font-mono" />
              <input type="text" placeholder="Atas Nama" value={b.account_holder} onChange={(e) => updateBank(idx, { account_holder: e.target.value })} className="px-2.5 py-1.5 border border-slate-300 rounded bg-white" />
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={b.is_active} onChange={(e) => updateBank(idx, { is_active: e.target.checked })} />
                  <span>Aktif</span>
                </label>
                <button type="button" onClick={() => removeBank(idx)} className="p-1 text-rose-600 cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}

export function AdminBlueprintAndLogsTab({
  mode,
  logs,
  authToken,
}: {
  mode: 'logs' | 'cpanel';
  logs: ActivityLog[];
  authToken: string;
}) {
  const [blueprint, setBlueprint] = useState<{
    mysql_schema_sql: string;
    laravel_mvc_blueprint?: string;
    cpanel_guide: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    if (mode === 'cpanel' && !blueprint) {
      fetch('/api/admin/cpanel-blueprint', {
        headers: { Authorization: `Bearer ${authToken}` },
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          if (j) setBlueprint(j);
        });
    }
  }, [mode, blueprint, authToken]);

  const handleDownloadBackup = async () => {
    const res = await fetch('/api/admin/backup', {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'travelerspapua-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (mode === 'logs') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#123B67]">Audit Log Aktivitas & Backup Database</h2>
            <p className="text-xs text-slate-500">Mencatat riwayat perubahan data sebelum & sesudah beserta aktor dan IP address.</p>
          </div>
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#123B67] rounded-lg cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh Backup JSON</span>
          </button>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <th className="py-2.5 px-4">Waktu</th>
                <th className="py-2.5 px-4">Pengguna</th>
                <th className="py-2.5 px-4">Aksi & Entitas</th>
                <th className="py-2.5 px-4">Detail & Audit Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((l) => (
                <tr key={l.id}>
                  <td className="py-2.5 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                    {new Date(l.created_at).toLocaleString('id-ID')}
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-[#123B67]">
                    {l.user_name}
                    {l.user_role && <span className="block text-[10px] font-mono text-slate-400">{l.user_role}</span>}
                  </td>
                  <td className="py-2.5 px-4 font-mono text-[11px]">
                    <span className="font-bold text-[#1687C9]">{l.action}</span>
                    <span className="block text-slate-400">{l.entity_type} #{l.entity_id}</span>
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 space-y-1">
                    <p>{l.details}</p>
                    {(l.before_data || l.after_data) && (
                      <p className="font-mono text-[10px] text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                        {l.before_data ? `Sebelum: ${l.before_data} ` : ''}
                        {l.after_data ? `→ Sesudah: ${l.after_data}` : ''}
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Arsitektur Laravel MVC, Skema MySQL (29 Tabel) & Panduan cPanel</h2>
          <p className="text-xs text-slate-500">Siap diimpor ke phpMyAdmin cPanel saat deployment hosting Laravel PHP + MySQL produksi.</p>
        </div>
        {blueprint && (
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(blueprint.mysql_schema_sql);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1687C9] rounded-lg cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copied ? 'SQL Disalin!' : 'Salin Skema MySQL (29 Tabel)'}</span>
          </button>
        )}
      </div>

      {blueprint && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-3">
            <h3 className="text-xs font-bold text-[#123B67]">Panduan Deployment Shared Hosting cPanel</h3>
            <pre className="text-[11px] text-slate-700 whitespace-pre-wrap font-sans leading-relaxed max-h-[30vh] overflow-y-auto">
              {blueprint.cpanel_guide}
            </pre>
            {blueprint.laravel_mvc_blueprint && (
              <>
                <h3 className="text-xs font-bold text-[#123B67] pt-2 border-t border-slate-100">Struktur Laravel MVC Blueprint</h3>
                <pre className="text-[11px] text-slate-700 whitespace-pre-wrap font-mono leading-relaxed max-h-[30vh] overflow-y-auto bg-slate-50 p-3 rounded-lg border border-slate-200">
                  {blueprint.laravel_mvc_blueprint}
                </pre>
              </>
            )}
          </div>
          <div className="p-4 bg-[#0F172A] text-sky-100 border border-slate-800 rounded-xl space-y-2">
            <h3 className="text-xs font-bold text-white">SQL Migration (29 Tabel MySQL 8 InnoDB)</h3>
            <pre className="text-[11px] font-mono whitespace-pre-wrap leading-relaxed max-h-[64vh] overflow-y-auto">
              {blueprint.mysql_schema_sql}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
