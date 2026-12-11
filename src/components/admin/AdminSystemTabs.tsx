import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Download,
  Edit3,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  MessageCircle,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  ShieldOff,
  Trash2,
  UserPlus,
  Users,
  XCircle,
} from 'lucide-react';
import type {
  ActivityLog,
  LocaleCode,
  PasswordResetRequest,
  PaymentBankAccount,
  PermissionKey,
  Role,
  RoleSlug,
  TranslationOverrides,
  User,
  WebsiteSettings,
} from '../../types';
import { BASE_TRANSLATIONS, SUPPORTED_LANGUAGES } from '../../utils/i18n';
import {
  buildPasswordResetWhatsAppMessage,
  buildWhatsAppLink,
  canDeleteUser,
  canDeleteUserPassword,
  summarizeRegisteredUsers,
} from '../../utils/validation';
import { ConfirmDeleteModal, ResponsiveModal } from '../common/ResponsiveModal';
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

const ROLE_BADGE_CLASS: Record<RoleSlug, string> = {
  super_admin: 'bg-[#0B1526] text-sky-300 border-slate-700',
  admin: 'bg-sky-50 text-[#123B67] border-sky-200',
  agent: 'bg-teal-50 text-teal-800 border-teal-200',
  guest: 'bg-slate-100 text-slate-700 border-slate-200',
};

const RESET_STATUS_META: Record<
  PasswordResetRequest['status'],
  { label: string; badgeClass: string }
> = {
  pending: {
    label: 'Menunggu Super Admin',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  approved: {
    label: 'Kode Reset Aktif',
    badgeClass: 'bg-sky-50 text-[#123B67] border-sky-200',
  },
  completed: {
    label: 'Password Sudah Diubah',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  rejected: {
    label: 'Ditolak',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
};

type RoleFilterValue = 'all' | 'admin_agent' | RoleSlug;

function generateReadablePassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let out = 'TP-';
  for (let i = 0; i < 8; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function AdminUsersTab({
  users,
  roles,
  passwordResets = [],
  currentUserId,
  authToken,
  onRefresh,
}: {
  users: User[];
  roles: Role[];
  passwordResets?: PasswordResetRequest[];
  currentUserId: number;
  authToken: string;
  onRefresh: () => Promise<void>;
}) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role_id: 2 });
  const [pwForm, setPwForm] = useState({ current_password: '', new_password: '' });
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<RoleFilterValue>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [busyUserId, setBusyUserId] = useState<number | null>(null);
  const [busyResetId, setBusyResetId] = useState<number | null>(null);
  const [exporting, setExporting] = useState(false);

  // Super Admin Modals
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editUserForm, setEditUserForm] = useState({
    name: '',
    email: '',
    phone: '',
    role_id: 2,
    is_active: true,
  });

  const [pwModalUser, setPwModalUser] = useState<{ user: User; resolveRequestId?: number } | null>(null);
  const [pwModalInput, setPwModalInput] = useState('');
  const [showModalPw, setShowModalPw] = useState(false);
  const [pwSavedDone, setPwSavedDone] = useState<{ user: User; passwordPlain: string } | null>(null);

  const [deletePwTarget, setDeletePwTarget] = useState<User | null>(null);
  const [deleteUserTarget, setDeleteUserTarget] = useState<User | null>(null);

  const [waResetModal, setWaResetModal] = useState<PasswordResetRequest | null>(null);
  const [waTargetInput, setWaTargetInput] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  const adminRole = roles.find((r) => r.slug === 'admin');
  const summary = useMemo(() => summarizeRegisteredUsers(users), [users]);
  const agentUsersCount = useMemo(() => users.filter((u) => u.role_slug === 'agent').length, [users]);
  const guestUsersCount = useMemo(() => users.filter((u) => u.role_slug === 'guest').length, [users]);
  const staffAdminCount = useMemo(() => users.filter((u) => u.role_slug === 'admin').length, [users]);
  const adminAndAgentCount = staffAdminCount + agentUsersCount;
  const pendingResetsCount = useMemo(
    () => passwordResets.filter((r) => r.status === 'pending').length,
    [passwordResets]
  );

  const activeResetByEmail = useMemo(() => {
    const map = new Map<string, PasswordResetRequest>();
    const now = Date.now();
    for (const r of passwordResets) {
      if (r.status === 'approved' && r.reset_code && (!r.expires_at || new Date(r.expires_at).getTime() > now)) {
        const key = r.email.toLowerCase();
        if (!map.has(key)) map.set(key, r);
      }
    }
    return map;
  }, [passwordResets]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter === 'admin_agent') {
        if (u.role_slug !== 'admin' && u.role_slug !== 'agent') return false;
      } else if (roleFilter !== 'all' && u.role_slug !== roleFilter) {
        return false;
      }
      if (statusFilter === 'active' && !u.is_active) return false;
      if (statusFilter === 'inactive' && u.is_active) return false;
      if (
        q &&
        !u.name.toLowerCase().includes(q) &&
        !u.email.toLowerCase().includes(q) &&
        !(u.phone || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [users, searchQuery, roleFilter, statusFilter]);

  const getConfirmPortalUrl = (req: PasswordResetRequest) => {
    if (typeof window === 'undefined') return undefined;
    const portalFrom = req.user_role_slug === 'guest' || req.account_type_hint === 'guest' ? 'portal' : 'admin';
    return `${window.location.origin}/lupa-password?from=${portalFrom}&step=confirm&email=${encodeURIComponent(req.email)}&code=${encodeURIComponent(req.reset_code || '')}`;
  };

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
    setForm({ name: '', email: '', phone: '', password: '', role_id: 2 });
    setFeedback({ type: 'success', text: `User ${json.user?.name || ''} berhasil ditambahkan.` });
    await onRefresh();
  };

  const openEditUserModal = (target: User) => {
    setEditingUser(target);
    setEditUserForm({
      name: target.name,
      email: target.email,
      phone: target.phone || '',
      role_id: target.role_id,
      is_active: target.is_active,
    });
  };

  const handleSaveUserEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    setFeedback(null);
    setBusyUserId(editingUser.id);
    try {
      const res = await fetch(`/api/admin/users/${editingUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify(editUserForm),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal memperbarui data user.' });
        return;
      }
      setEditingUser(null);
      setFeedback({ type: 'success', text: `Data akun ${json.user?.name || editingUser.name} berhasil diperbarui.` });
      await onRefresh();
    } finally {
      setBusyUserId(null);
    }
  };

  const openPasswordModal = (target: User, resolveRequestId?: number) => {
    setPwModalUser({ user: target, resolveRequestId });
    setPwModalInput('');
    setShowModalPw(false);
    setPwSavedDone(null);
  };

  const handleSaveUserPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pwModalUser) return;
    setFeedback(null);
    setBusyUserId(pwModalUser.user.id);
    try {
      const res = await fetch(`/api/admin/users/${pwModalUser.user.id}/password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({
          new_password: pwModalInput,
          resolve_request_id: pwModalUser.resolveRequestId,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal mengubah password user.' });
        return;
      }
      setPwSavedDone({ user: json.user || pwModalUser.user, passwordPlain: pwModalInput });
      setFeedback({
        type: 'success',
        text: json.message || `Password akun ${pwModalUser.user.name} berhasil diubah.`,
      });
      await onRefresh();
    } finally {
      setBusyUserId(null);
    }
  };

  const handleConfirmDeletePassword = async () => {
    if (!deletePwTarget) return;
    setFeedback(null);
    setBusyUserId(deletePwTarget.id);
    try {
      const res = await fetch(`/api/admin/users/${deletePwTarget.id}/password`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal menghapus password user.' });
        return;
      }
      const deletedName = deletePwTarget.name;
      setDeletePwTarget(null);
      setFeedback({
        type: 'success',
        text:
          json.message ||
          `Password akun ${deletedName} telah dihapus. Akun terkunci sampai password baru ditetapkan.`,
      });
      await onRefresh();
    } finally {
      setBusyUserId(null);
    }
  };

  const handleConfirmDeleteUser = async () => {
    if (!deleteUserTarget) return;
    setFeedback(null);
    setBusyUserId(deleteUserTarget.id);
    try {
      const res = await fetch(`/api/admin/users/${deleteUserTarget.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal menghapus user.' });
        return;
      }
      const deletedName = deleteUserTarget.name;
      const deletedEmail = deleteUserTarget.email;
      setDeleteUserTarget(null);
      setFeedback({ type: 'success', text: `Akun user ${deletedName} (${deletedEmail}) telah dihapus.` });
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

  const handleIssueUserResetCode = async (target: User) => {
    setFeedback(null);
    setBusyUserId(target.id);
    try {
      const res = await fetch(`/api/admin/users/${target.id}/issue-reset-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({ whatsapp: target.phone || '' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal menerbitkan kode reset WhatsApp.' });
        return;
      }
      setWaResetModal(json.reset_request);
      setWaTargetInput(json.reset_request?.whatsapp || target.phone || '');
      setCopiedCode(false);
      setFeedback({
        type: 'success',
        text: `Kode reset ${json.reset_request?.reset_code || ''} diterbitkan untuk ${target.email}.`,
      });
      await onRefresh();
    } finally {
      setBusyUserId(null);
    }
  };

  const handleApproveResetRequest = async (req: PasswordResetRequest) => {
    setFeedback(null);
    setBusyResetId(req.id);
    try {
      const res = await fetch(`/api/admin/password-resets/${req.id}/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({}),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal menyetujui permintaan reset password.' });
        return;
      }
      setWaResetModal(json.reset_request);
      setWaTargetInput(json.reset_request?.whatsapp || req.whatsapp);
      setCopiedCode(false);
      setFeedback({
        type: 'success',
        text: `Kode izin buat password baru (${json.reset_request?.reset_code}) siap dikirim ke WhatsApp ${req.whatsapp}.`,
      });
      await onRefresh();
    } finally {
      setBusyResetId(null);
    }
  };

  const handleRejectResetRequest = async (req: PasswordResetRequest) => {
    setFeedback(null);
    setBusyResetId(req.id);
    try {
      const res = await fetch(`/api/admin/password-resets/${req.id}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({ reason: 'Verifikasi tidak sesuai data akun.' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal menolak permintaan reset password.' });
        return;
      }
      setFeedback({ type: 'success', text: `Permintaan ${req.request_code} ditandai ditolak.` });
      await onRefresh();
    } finally {
      setBusyResetId(null);
    }
  };

  const handleDeleteResetRequest = async (req: PasswordResetRequest) => {
    setFeedback(null);
    setBusyResetId(req.id);
    try {
      const res = await fetch(`/api/admin/password-resets/${req.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) {
        setFeedback({ type: 'error', text: 'Gagal menghapus riwayat permintaan reset.' });
        return;
      }
      setFeedback({ type: 'success', text: `Riwayat permintaan ${req.request_code} dihapus.` });
      await onRefresh();
    } finally {
      setBusyResetId(null);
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
    await onRefresh();
  };

  const waModalPreviewMsg =
    waResetModal && waResetModal.reset_code
      ? buildPasswordResetWhatsAppMessage({
          requesterName: waResetModal.requester_name,
          email: waResetModal.email,
          resetCode: waResetModal.reset_code,
          portalUrl: getConfirmPortalUrl(waResetModal),
        })
      : '';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">
            Manajemen User, Password & Permintaan Reset WhatsApp
          </h2>
          <p className="text-xs text-slate-500">
            Hanya Super Admin yang dapat melihat daftar akun Admin &amp; Agent, mengubah data user, mengubah atau menghapus password, serta mengirim kode izin reset password ke WhatsApp pengguna.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportUsersCsv}
          disabled={exporting}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#123B67] hover:bg-[#1687C9] rounded-xl cursor-pointer disabled:opacity-60"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{exporting ? 'Menyiapkan CSV...' : 'Unduh Laporan User (CSV)'}</span>
        </button>
      </div>

      {feedback && (
        <p
          role="status"
          className={`p-3.5 rounded-xl border text-xs font-medium ${
            feedback.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {feedback.text}
        </p>
      )}

      {/* Ringkasan Laporan User Terdaftar (4 Roles + Admin & Agent + Permintaan Reset) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
        <div className="p-3.5 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Total User</p>
          <p className="text-xl sm:text-2xl font-extrabold font-mono text-[#123B67] mt-1 tabular-nums">{summary.total}</p>
        </div>
        <div className="p-3.5 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Akun Aktif</p>
          <p className="text-xl sm:text-2xl font-extrabold font-mono text-emerald-600 mt-1 tabular-nums">{summary.active}</p>
        </div>
        <div className="p-3.5 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Super Admin</p>
          <p className="text-xl sm:text-2xl font-extrabold font-mono text-[#123B67] mt-1 tabular-nums">{summary.superAdmins}</p>
        </div>
        <div className="p-3.5 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Admin</p>
          <p className="text-xl sm:text-2xl font-extrabold font-mono text-[#1687C9] mt-1 tabular-nums">{staffAdminCount}</p>
        </div>
        <div className="p-3.5 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Agent Travel</p>
          <p className="text-xl sm:text-2xl font-extrabold font-mono text-teal-700 mt-1 tabular-nums">{agentUsersCount}</p>
        </div>
        <div className="p-3.5 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Tamu / Guest</p>
          <p className="text-xl sm:text-2xl font-extrabold font-mono text-[#1687C9] mt-1 tabular-nums">{guestUsersCount}</p>
        </div>
        <div className="col-span-2 sm:col-span-1 p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl">
          <p className="text-[11px] font-semibold text-amber-800">Reset WA Pending</p>
          <p className="text-xl sm:text-2xl font-extrabold font-mono text-amber-700 mt-1 tabular-nums">
            {pendingResetsCount}
          </p>
        </div>
      </div>

      {/* Antrian Permintaan Lupa Password via WhatsApp */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#123B67]">
                Permintaan Lupa Password &amp; Kirim Kode via WhatsApp ({passwordResets.length})
              </h3>
              <p className="text-[11px] text-slate-500">
                Terbitkan kode izin reset lalu kirim langsung ke nomor WhatsApp pemohon, atau tetapkan password baru untuk akun terkait.
              </p>
            </div>
          </div>
          {pendingResetsCount > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 font-mono text-[11px] font-bold">
              {pendingResetsCount} Menunggu Persetujuan
            </span>
          )}
        </div>

        {passwordResets.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">
            Belum ada permintaan lupa password yang masuk dari portal login. Anda juga dapat menerbitkan kode reset WhatsApp langsung dari daftar user di bawah.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {passwordResets.map((req) => {
              const statusMeta = RESET_STATUS_META[req.status];
              const matchedUser =
                users.find((u) => u.id === req.user_id) ||
                users.find((u) => u.email.toLowerCase() === req.email.toLowerCase());
              const waMessage = req.reset_code
                ? buildPasswordResetWhatsAppMessage({
                    requesterName: req.requester_name,
                    email: req.email,
                    resetCode: req.reset_code,
                    portalUrl: getConfirmPortalUrl(req),
                  })
                : '';

              return (
                <div key={req.id} className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-[#123B67]">{req.request_code}</span>
                      <span className={`px-2 py-0.5 rounded-full border text-[11px] font-semibold ${statusMeta.badgeClass}`}>
                        {statusMeta.label}
                      </span>
                      {matchedUser ? (
                        <span className={`px-2 py-0.5 rounded-full border text-[11px] font-semibold ${ROLE_BADGE_CLASS[matchedUser.role_slug]}`}>
                          Akun: {matchedUser.name} ({ROLE_BADGE_LABEL[matchedUser.role_slug]})
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full border border-rose-200 bg-rose-50 text-rose-700 text-[11px] font-semibold">
                          Email belum terdaftar di sistem
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-700">
                      <span>
                        Pemohon: <strong className="text-[#123B67]">{req.requester_name}</strong>
                      </span>
                      <span className="break-all">
                        Email: <strong className="text-[#123B67]">{req.email}</strong>
                      </span>
                      <span>
                        WhatsApp: <strong className="font-mono text-emerald-700">{req.whatsapp}</strong>
                      </span>
                    </div>

                    {req.note && (
                      <p className="text-[11px] text-slate-500 italic">Catatan: {req.note}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                      <span>Masuk: {new Date(req.created_at).toLocaleString('id-ID')}</span>
                      {req.reset_code && req.status === 'approved' && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200 font-mono font-bold text-[#123B67]">
                          Kode: {req.reset_code}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {req.status === 'pending' && (
                      <>
                        {matchedUser && (
                          <button
                            type="button"
                            disabled={busyResetId === req.id}
                            onClick={() => handleApproveResetRequest(req)}
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer disabled:opacity-60"
                          >
                            <KeyRound className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Terbitkan Kode &amp; Kirim WA</span>
                          </button>
                        )}
                        {matchedUser && (
                          <button
                            type="button"
                            onClick={() => openPasswordModal(matchedUser, req.id)}
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#123B67] font-semibold cursor-pointer"
                          >
                            <LockKeyhole className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Ubah Password Langsung</span>
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={busyResetId === req.id}
                          onClick={() => handleRejectResetRequest(req)}
                          className="min-h-[38px] inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 font-semibold cursor-pointer disabled:opacity-60"
                        >
                          <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Tolak</span>
                        </button>
                      </>
                    )}

                    {req.status === 'approved' && req.reset_code && (
                      <>
                        {req.whatsapp ? (
                          <a
                            href={buildWhatsAppLink(req.whatsapp, waMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Kirim ke WhatsApp</span>
                          </a>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => {
                            setWaResetModal(req);
                            setWaTargetInput(req.whatsapp || '');
                            setCopiedCode(false);
                          }}
                          className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-sky-200 bg-sky-50 text-[#123B67] hover:bg-sky-100 font-semibold cursor-pointer"
                        >
                          <KeyRound className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Detail Kode</span>
                        </button>
                        {matchedUser && (
                          <button
                            type="button"
                            onClick={() => openPasswordModal(matchedUser, req.id)}
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#123B67] font-semibold cursor-pointer"
                          >
                            <LockKeyhole className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Ubah Langsung</span>
                          </button>
                        )}
                      </>
                    )}

                    {(req.status === 'completed' || req.status === 'rejected') && (
                      <button
                        type="button"
                        disabled={busyResetId === req.id}
                        onClick={() => handleDeleteResetRequest(req)}
                        className="min-h-[38px] inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold cursor-pointer disabled:opacity-60"
                      >
                        <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Hapus Riwayat</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Form Tambah User & Ubah Password Super Admin */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleCreateUser} className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
          <h3 className="font-bold text-[#123B67] inline-flex items-center gap-1.5">
            <UserPlus className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
            <span>Tambah Akun Staf / Admin / Agent Baru</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              required
              placeholder="Nama Lengkap"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
            />
            <input
              type="email"
              required
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
            />
            <input
              type="tel"
              placeholder="No. WhatsApp (opsional, contoh +628...)"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg font-mono"
            />
            <input
              type="password"
              required
              minLength={8}
              placeholder="Password (min. 8 karakter)"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
            />
          </div>
          <select
            aria-label="Role User Baru"
            value={form.role_id}
            onChange={(e) => setForm({ ...form, role_id: Number(e.target.value) })}
            className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white"
          >
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="min-h-[40px] px-4 py-2 font-semibold text-white bg-[#123B67] hover:bg-[#1687C9] rounded-xl cursor-pointer transition-colors"
          >
            Tambah User
          </button>
        </form>

        <form onSubmit={handleChangePassword} className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
          <h3 className="font-bold text-[#123B67] inline-flex items-center gap-1.5">
            <LockKeyhole className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
            <span>Ubah Password Akun Saya (Super Admin)</span>
          </h3>
          <input
            type="password"
            required
            placeholder="Password Saat Ini"
            value={pwForm.current_password}
            onChange={(e) => setPwForm({ ...pwForm, current_password: e.target.value })}
            className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
          />
          <input
            type="password"
            required
            minLength={8}
            placeholder="Password Baru (min. 8 karakter)"
            value={pwForm.new_password}
            onChange={(e) => setPwForm({ ...pwForm, new_password: e.target.value })}
            className="w-full px-3 py-2.5 border border-slate-300 rounded-lg"
          />
          <button
            type="submit"
            className="min-h-[40px] px-4 py-2 font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-xl cursor-pointer transition-colors"
          >
            Perbarui Password Saya
          </button>
        </form>
      </div>

      {/* Daftar & Kontrol User / Password (Responsif Mobile Cards + Desktop Table) */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
              <h3 className="text-sm font-bold text-[#123B67]">
                Data User &amp; Password ({filteredUsers.length})
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Search
                  className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama, email, atau WA..."
                  aria-label="Cari user terdaftar"
                  className="w-full sm:w-52 pl-8 pr-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
                aria-label="Filter status user"
                className="px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
              >
                <option value="all">Semua Status</option>
                <option value="active">Aktif</option>
                <option value="inactive">Nonaktif</option>
              </select>
            </div>
          </div>

          {/* Filter Cepat Role (termasuk Admin & Agent) */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            {(
              [
                { value: 'all', label: `Semua (${users.length})` },
                { value: 'admin_agent', label: `Admin & Agent (${adminAndAgentCount})` },
                { value: 'admin', label: `Admin (${staffAdminCount})` },
                { value: 'agent', label: `Agent (${agentUsersCount})` },
                { value: 'guest', label: `Tamu (${guestUsersCount})` },
                { value: 'super_admin', label: `Super Admin (${summary.superAdmins})` },
              ] as { value: RoleFilterValue; label: string }[]
            ).map((chip) => (
              <button
                key={chip.value}
                type="button"
                onClick={() => setRoleFilter(chip.value)}
                className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer transition-colors ${
                  roleFilter === chip.value
                    ? 'bg-[#123B67] text-white border-[#123B67]'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* MOBILE CARD LIST (< md) */}
        <div className="md:hidden divide-y divide-slate-100">
          {filteredUsers.length === 0 ? (
            <div className="py-8 px-4 text-center text-xs text-slate-500">
              Tidak ada user terdaftar yang sesuai filter pencarian.
            </div>
          ) : (
            filteredUsers.map((u) => {
              const delCheck = canDeleteUser(users, u.id, currentUserId);
              const delPwCheck = canDeleteUserPassword(users, u.id, currentUserId);
              const isSelf = u.id === currentUserId;
              const activeReset = activeResetByEmail.get(u.email.toLowerCase());
              const hasPassword = u.has_password !== false;

              return (
                <div key={u.id} className="p-4 space-y-3 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-bold text-[#123B67] text-sm break-words">
                        {u.name}
                        {isSelf && <span className="ml-1.5 text-[11px] font-semibold text-[#1687C9]">(Anda)</span>}
                      </p>
                      <p className="text-slate-600 break-all">{u.email}</p>
                      <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                        WA: {u.phone || 'Belum diisi'}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold shrink-0 ${ROLE_BADGE_CLASS[u.role_slug]}`}
                    >
                      {ROLE_BADGE_LABEL[u.role_slug] || u.role_slug}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={isSelf || busyUserId === u.id}
                      onClick={() => handleToggleUserStatus(u)}
                      className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold cursor-pointer disabled:cursor-default ${
                        u.is_active
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      {u.is_active ? 'Akun Aktif' : 'Nonaktif'}
                    </button>

                    {hasPassword ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">
                        <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>Password Terpasang</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-semibold">
                        <ShieldOff className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>Password Dihapus</span>
                      </span>
                    )}

                    {activeReset?.reset_code && (
                      <span className="px-2 py-1 rounded-md bg-sky-50 border border-sky-200 font-mono text-[11px] font-bold text-[#123B67]">
                        Kode WA: {activeReset.reset_code}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => openEditUserModal(u)}
                      className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[#123B67] font-semibold cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit User</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openPasswordModal(u)}
                      className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-[#123B67] font-semibold cursor-pointer"
                    >
                      <LockKeyhole className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ubah Password</span>
                    </button>
                    <button
                      type="button"
                      disabled={busyUserId === u.id}
                      onClick={() => handleIssueUserResetCode(u)}
                      className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold cursor-pointer disabled:opacity-60"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Kode Reset WA</span>
                    </button>
                    <button
                      type="button"
                      disabled={!delPwCheck.allowed || !hasPassword || busyUserId === u.id}
                      onClick={() => setDeletePwTarget(u)}
                      title={!delPwCheck.allowed ? delPwCheck.reason : 'Hapus password akun ini'}
                      className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 font-semibold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                      <ShieldOff className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Hapus Password</span>
                    </button>
                    {delCheck.allowed && (
                      <button
                        type="button"
                        onClick={() => setDeleteUserTarget(u)}
                        className="col-span-2 min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Hapus Akun User</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* DESKTOP TABLE (>= md) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <th className="py-3 px-4 font-semibold">User &amp; Kontak WA</th>
                <th className="py-3 px-4 font-semibold">Role</th>
                <th className="py-3 px-4 font-semibold">Status Akun</th>
                <th className="py-3 px-4 font-semibold">Status Password</th>
                <th className="py-3 px-4 font-semibold">Login Terakhir</th>
                <th className="py-3 px-4 font-semibold text-right">Kontrol Super Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 px-4 text-center text-slate-500">
                    Tidak ada user terdaftar yang sesuai filter pencarian.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const delCheck = canDeleteUser(users, u.id, currentUserId);
                  const delPwCheck = canDeleteUserPassword(users, u.id, currentUserId);
                  const isSelf = u.id === currentUserId;
                  const activeReset = activeResetByEmail.get(u.email.toLowerCase());
                  const hasPassword = u.has_password !== false;

                  return (
                    <tr key={u.id} className="hover:bg-slate-50/60 align-top">
                      <td className="py-3 px-4">
                        <p className="font-semibold text-[#123B67]">
                          <span>{u.name}</span>
                          {isSelf && (
                            <span className="ml-2 text-[10px] font-semibold text-[#1687C9]">(Akun Anda)</span>
                          )}
                        </p>
                        <p className="text-slate-600">{u.email}</p>
                        <p className="font-mono text-[11px] text-slate-500 mt-0.5">
                          WA: {u.phone || 'Belum diisi'}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full border text-[11px] font-semibold whitespace-nowrap ${ROLE_BADGE_CLASS[u.role_slug]}`}
                        >
                          {ROLE_BADGE_LABEL[u.role_slug] || u.role_slug}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          disabled={isSelf || busyUserId === u.id}
                          onClick={() => handleToggleUserStatus(u)}
                          title={isSelf ? 'Akun yang sedang login tidak bisa dinonaktifkan' : 'Klik untuk ubah status'}
                          className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold cursor-pointer disabled:cursor-default ${
                            u.is_active
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-slate-100 text-slate-400 border-slate-200'
                          }`}
                        >
                          {u.is_active ? 'Aktif' : 'Nonaktif'}
                        </button>
                      </td>
                      <td className="py-3 px-4 space-y-1">
                        {hasPassword ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold whitespace-nowrap">
                            <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>Terpasang</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-semibold whitespace-nowrap">
                            <ShieldOff className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>Password Dihapus</span>
                          </span>
                        )}
                        {u.password_updated_at && (
                          <p className="font-mono text-[10px] text-slate-400 whitespace-nowrap">
                            Diubah: {new Date(u.password_updated_at).toLocaleDateString('id-ID')}
                          </p>
                        )}
                        {activeReset?.reset_code && (
                          <p className="inline-block px-2 py-0.5 rounded bg-sky-50 border border-sky-200 font-mono text-[10px] font-bold text-[#123B67]">
                            Kode WA: {activeReset.reset_code}
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                        <span className="block">
                          {u.last_login_at ? new Date(u.last_login_at).toLocaleString('id-ID') : 'Belum pernah login'}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          Daftar: {new Date(u.created_at).toLocaleDateString('id-ID')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditUserModal(u)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[#123B67] font-semibold cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openPasswordModal(u)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-[#123B67] font-semibold cursor-pointer"
                          >
                            <LockKeyhole className="w-3 h-3" aria-hidden="true" />
                            <span>Ubah PW</span>
                          </button>
                          <button
                            type="button"
                            disabled={busyUserId === u.id}
                            onClick={() => handleIssueUserResetCode(u)}
                            title="Terbitkan kode izin reset password untuk dikirim ke WhatsApp"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold cursor-pointer disabled:opacity-60"
                          >
                            <MessageCircle className="w-3 h-3" aria-hidden="true" />
                            <span>Kode WA</span>
                          </button>
                          {delPwCheck.allowed && hasPassword && (
                            <button
                              type="button"
                              onClick={() => setDeletePwTarget(u)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 font-semibold cursor-pointer"
                            >
                              <ShieldOff className="w-3 h-3" aria-hidden="true" />
                              <span>Hapus PW</span>
                            </button>
                          )}
                          {delCheck.allowed && (
                            <button
                              type="button"
                              onClick={() => setDeleteUserTarget(u)}
                              aria-label={`Hapus user ${u.name}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" aria-hidden="true" />
                              <span>Hapus</span>
                            </button>
                          )}
                        </div>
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
        <div className="p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
          <h3 className="font-bold text-[#123B67]">Matriks Izin Role: {adminRole.name}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {ALL_PERM_LIST.map((p) => (
              <label key={p.key} className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 cursor-pointer">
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

      {/* MODAL EDIT DATA USER */}
      <ResponsiveModal
        open={Boolean(editingUser)}
        onClose={() => setEditingUser(null)}
        title={`Edit Akun: ${editingUser?.name || ''}`}
        subtitle={editingUser ? ROLE_BADGE_LABEL[editingUser.role_slug] : undefined}
        maxWidthClass="max-w-lg"
      >
        {editingUser && (
          <form onSubmit={handleSaveUserEdit} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Nama Lengkap</label>
              <input
                type="text"
                required
                value={editUserForm.name}
                onChange={(e) => setEditUserForm({ ...editUserForm, name: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Email Login</label>
              <input
                type="email"
                required
                value={editUserForm.email}
                onChange={(e) => setEditUserForm({ ...editUserForm, email: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Nomor HP / WhatsApp</label>
              <input
                type="tel"
                placeholder="+6281234567890"
                value={editUserForm.phone}
                onChange={(e) => setEditUserForm({ ...editUserForm, phone: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-xl font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Role Pengguna</label>
              <select
                value={editUserForm.role_id}
                onChange={(e) => setEditUserForm({ ...editUserForm, role_id: Number(e.target.value) })}
                disabled={editingUser.id === currentUserId}
                className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-xl bg-white disabled:bg-slate-100"
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
            <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <input
                type="checkbox"
                disabled={editingUser.id === currentUserId}
                checked={editUserForm.is_active}
                onChange={(e) => setEditUserForm({ ...editUserForm, is_active: e.target.checked })}
              />
              <span className="font-semibold text-[#123B67]">Akun Aktif (dapat login)</span>
            </label>
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={busyUserId === editingUser.id}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer disabled:opacity-60"
              >
                {busyUserId === editingUser.id ? 'Menyimpan...' : 'Simpan Perubahan'}
              </button>
            </div>
          </form>
        )}
      </ResponsiveModal>

      {/* MODAL UBAH PASSWORD USER OLEH SUPER ADMIN */}
      <ResponsiveModal
        open={Boolean(pwModalUser)}
        onClose={() => {
          setPwModalUser(null);
          setPwSavedDone(null);
        }}
        title={`Ubah Password: ${pwModalUser?.user.name || ''}`}
        subtitle={pwModalUser?.user.email}
        maxWidthClass="max-w-md"
        headerVariant="navy"
      >
        {pwModalUser &&
          (pwSavedDone ? (
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-bold">Password Baru Berhasil Ditetapkan</p>
                  <p>
                    Akun <strong>{pwSavedDone.user.email}</strong> sekarang menggunakan password baru tersebut dan sesi lama telah dicabut.
                  </p>
                </div>
              </div>

              {pwSavedDone.user.phone && (
                <a
                  href={buildWhatsAppLink(
                    pwSavedDone.user.phone,
                    `Halo ${pwSavedDone.user.name}, Super Admin Travelerspapua telah memperbarui password akun (${pwSavedDone.user.email}). Password baru sementara Anda: ${pwSavedDone.passwordPlain}. Segera login lalu ubah password jika diperlukan.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Kirim Info Password ke WhatsApp ({pwSavedDone.user.phone})</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => {
                  setPwModalUser(null);
                  setPwSavedDone(null);
                }}
                className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#123B67] text-white font-semibold cursor-pointer"
              >
                Selesai
              </button>
            </div>
          ) : (
            <form onSubmit={handleSaveUserPassword} className="space-y-4 text-xs">
              <p className="text-slate-600 leading-relaxed">
                Super Admin dapat mengganti password akun Admin, Agent, atau Tamu secara langsung. Sesi login lama pengguna akan otomatis keluar.
              </p>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-[#123B67]">Password Baru (min. 8 karakter)</label>
                  <button
                    type="button"
                    onClick={() => {
                      setPwModalInput(generateReadablePassword());
                      setShowModalPw(true);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" aria-hidden="true" />
                    <span>Buat Otomatis</span>
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showModalPw ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={pwModalInput}
                    onChange={(e) => setPwModalInput(e.target.value)}
                    placeholder="Minimal 8 karakter"
                    className="w-full min-h-[44px] pl-3.5 pr-11 py-2.5 border border-slate-300 rounded-xl font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowModalPw((v) => !v)}
                    aria-label={showModalPw ? 'Sembunyikan password' : 'Lihat password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-[#123B67] cursor-pointer"
                  >
                    {showModalPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPwModalUser(null)}
                  className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={busyUserId === pwModalUser.user.id}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer disabled:opacity-60"
                >
                  {busyUserId === pwModalUser.user.id ? 'Menyimpan...' : 'Simpan Password Baru'}
                </button>
              </div>
            </form>
          ))}
      </ResponsiveModal>

      {/* MODAL DETAIL & KIRIM KODE RESET WHATSAPP */}
      <ResponsiveModal
        open={Boolean(waResetModal)}
        onClose={() => setWaResetModal(null)}
        title="Kirim Kode Izin Reset Password via WhatsApp"
        subtitle={waResetModal?.request_code}
        maxWidthClass="max-w-lg"
        headerVariant="navy"
      >
        {waResetModal && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-slate-500">Kode Izin Reset Password (24 Jam)</p>
                <p className="text-xl font-extrabold font-mono text-[#123B67] tracking-wider mt-0.5">
                  {waResetModal.reset_code}
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (waResetModal.reset_code) {
                    await navigator.clipboard.writeText(waResetModal.reset_code);
                    setCopiedCode(true);
                    setTimeout(() => setCopiedCode(false), 2000);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-sky-200 text-[#123B67] font-semibold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copiedCode ? 'Kode Disalin!' : 'Salin Kode'}</span>
              </button>
            </div>

            <div>
              <label className="block font-semibold text-[#123B67] mb-1">
                Nomor WhatsApp Penerima ({waResetModal.requester_name})
              </label>
              <input
                type="tel"
                value={waTargetInput}
                onChange={(e) => setWaTargetInput(e.target.value)}
                placeholder="+6281234567890"
                className="w-full min-h-[42px] px-3 py-2 border border-slate-300 rounded-xl font-mono"
              />
            </div>

            <div className="space-y-1">
              <p className="font-semibold text-[#123B67]">Pratinjau Pesan WhatsApp:</p>
              <pre className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] font-sans whitespace-pre-wrap text-slate-700 leading-relaxed">
                {waModalPreviewMsg}
              </pre>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              {waTargetInput.replace(/[^\d]/g, '').length >= 8 ? (
                <a
                  href={buildWhatsAppLink(waTargetInput, waModalPreviewMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Kirim ke WhatsApp Sekarang</span>
                </a>
              ) : (
                <p className="flex-1 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800">
                  Isi nomor WhatsApp penerima di atas untuk membuka tombol Kirim WhatsApp.
                </p>
              )}
              <button
                type="button"
                onClick={() => setWaResetModal(null)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </ResponsiveModal>

      {/* MODAL KONFIRMASI HAPUS PASSWORD */}
      <ConfirmDeleteModal
        open={Boolean(deletePwTarget)}
        onClose={() => setDeletePwTarget(null)}
        onConfirm={handleConfirmDeletePassword}
        busy={busyUserId === deletePwTarget?.id}
        title="Hapus Password Akun Pengguna?"
        itemLabel={deletePwTarget ? `${deletePwTarget.name} (${deletePwTarget.email})` : undefined}
        description="Password akun ini akan dihapus dan seluruh sesi login aktifnya dicabut. Pengguna tidak dapat login sampai Super Admin menetapkan password baru atau mengirim kode reset via WhatsApp."
      />

      {/* MODAL KONFIRMASI HAPUS USER */}
      <ConfirmDeleteModal
        open={Boolean(deleteUserTarget)}
        onClose={() => setDeleteUserTarget(null)}
        onConfirm={handleConfirmDeleteUser}
        busy={busyUserId === deleteUserTarget?.id}
        title="Hapus Akun User Permanen?"
        itemLabel={deleteUserTarget ? `${deleteUserTarget.name} (${deleteUserTarget.email})` : undefined}
        description="Akun pengguna beserta akses loginnya akan dihapus permanen dari sistem."
      />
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
