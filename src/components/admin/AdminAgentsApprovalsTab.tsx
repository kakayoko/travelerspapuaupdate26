import React, { useState } from 'react';
import {
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  Download,
  FileCheck2,
  History,
  Lock,
  Pencil,
  ShieldAlert,
  Trash2,
  Users,
  Wallet,
  XCircle,
} from 'lucide-react';
import type {
  AgentProfile,
  AgentVerificationStatus,
  ApprovalStatus,
  CommissionPayout,
  CommissionRecord,
  CommissionStatus,
  ExpenseRecord,
  GuestProfile,
  TripReport,
} from '../../types';
import { formatIdr } from '../../utils/validation';
import { FileUploadButton } from './FileUploadButton';
import { ConfirmDeleteModal, ResponsiveModal } from '../common/ResponsiveModal';

export function AdminAgentsTab({
  agents,
  guests,
  commissions,
  payouts,
  authToken,
  isSuperAdmin,
  canExport,
  onRefresh,
}: {
  agents: AgentProfile[];
  guests: GuestProfile[];
  commissions: CommissionRecord[];
  payouts: CommissionPayout[];
  authToken: string;
  isSuperAdmin: boolean;
  canExport: boolean;
  onRefresh: () => Promise<void>;
}) {
  const [subTab, setSubTab] = useState<'agents' | 'commissions' | 'guests'>('agents');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [rateEdit, setRateEdit] = useState<AgentProfile | null>(null);
  const [rateForm, setRateForm] = useState<{ commission_type: 'percentage' | 'fixed_per_guest'; commission_rate: number }>({
    commission_type: 'percentage',
    commission_rate: 10,
  });
  const [agentReasonModal, setAgentReasonModal] = useState<{
    agent: AgentProfile;
    status: 'rejected' | 'suspended';
  } | null>(null);
  const [agentReasonText, setAgentReasonText] = useState('');

  const [payoutAgentId, setPayoutAgentId] = useState('');
  const [payoutForm, setPayoutForm] = useState({ transfer_date: new Date().toISOString().slice(0, 10), proof_url: '', notes: '' });

  // Super Admin Edit & Delete Commission / Payout
  const [editCommission, setEditCommission] = useState<CommissionRecord | null>(null);
  const [editCommForm, setEditCommForm] = useState({
    service_name: '',
    guests_count: 1,
    booking_total: 0,
    commission_type: 'percentage' as CommissionRecord['commission_type'],
    rate_applied: 0,
    commission_amount: 0,
    status: 'pending' as CommissionStatus,
  });
  const [editPayout, setEditPayout] = useState<CommissionPayout | null>(null);
  const [editPayoutForm, setEditPayoutForm] = useState({
    total_amount: 0,
    bank_name: '',
    bank_account_number: '',
    bank_account_holder: '',
    transfer_date: '',
    proof_url: '',
    notes: '',
  });
  const [deleteTarget, setDeleteTarget] = useState<
    | { kind: 'commission'; item: CommissionRecord }
    | { kind: 'payout'; item: CommissionPayout }
    | null
  >(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const handleVerifyAgent = async (agent: AgentProfile, status: AgentVerificationStatus, reason = '') => {
    setFeedback(null);
    const res = await fetch(`/api/admin/agents/${agent.id}/verify`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status, reason }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal memperbarui status agent.' });
      return;
    }
    setFeedback({ type: 'success', text: `Status agent ${agent.agency_name} diubah menjadi ${status}.` });
    setAgentReasonModal(null);
    setAgentReasonText('');
    await onRefresh();
  };

  const handleUpdateCommissionRate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rateEdit) return;
    const res = await fetch(`/api/admin/agents/${rateEdit.id}/commission`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(rateForm),
    });
    if (res.ok) {
      setRateEdit(null);
      setFeedback({ type: 'success', text: `Tarif komisi ${rateEdit.agency_name} diperbarui.` });
      await onRefresh();
    }
  };

  const handlePayoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payoutAgentId) return;
    setFeedback(null);
    const res = await fetch('/api/admin/commissions/payout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        agent_id: Number(payoutAgentId),
        transfer_date: payoutForm.transfer_date,
        proof_url: payoutForm.proof_url,
        notes: payoutForm.notes,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal membayar komisi agent.' });
      return;
    }
    setFeedback({ type: 'success', text: `Pembayaran komisi ${json.payout?.payout_code} selesai dicatat.` });
    setPayoutAgentId('');
    setPayoutForm({ transfer_date: new Date().toISOString().slice(0, 10), proof_url: '', notes: '' });
    await onRefresh();
  };

  const openEditCommission = (c: CommissionRecord) => {
    setEditCommission(c);
    setEditCommForm({
      service_name: c.service_name,
      guests_count: c.guests_count,
      booking_total: c.booking_total,
      commission_type: c.commission_type,
      rate_applied: c.rate_applied,
      commission_amount: c.commission_amount,
      status: c.status,
    });
  };

  const handleSaveCommissionEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editCommission) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/commissions/${editCommission.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...editCommForm,
        guests_count: Number(editCommForm.guests_count),
        booking_total: Number(editCommForm.booking_total),
        rate_applied: Number(editCommForm.rate_applied),
        commission_amount: Number(editCommForm.commission_amount),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal memperbarui komisi.' });
      return;
    }
    setFeedback({ type: 'success', text: `Komisi ${editCommission.commission_code} berhasil diperbarui.` });
    setEditCommission(null);
    await onRefresh();
  };

  const openEditPayout = (p: CommissionPayout) => {
    setEditPayout(p);
    setEditPayoutForm({
      total_amount: p.total_amount,
      bank_name: p.bank_name,
      bank_account_number: p.bank_account_number,
      bank_account_holder: p.bank_account_holder,
      transfer_date: p.transfer_date,
      proof_url: p.proof_url,
      notes: p.notes,
    });
  };

  const handleSavePayoutEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editPayout) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/commission-payouts/${editPayout.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...editPayoutForm,
        total_amount: Number(editPayoutForm.total_amount),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal memperbarui pencairan komisi.' });
      return;
    }
    setFeedback({ type: 'success', text: `Pencairan ${editPayout.payout_code} berhasil diperbarui.` });
    setEditPayout(null);
    await onRefresh();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleteBusy(true);
    setFeedback(null);
    try {
      const url =
        deleteTarget.kind === 'commission'
          ? `/api/admin/commissions/${deleteTarget.item.id}`
          : `/api/admin/commission-payouts/${deleteTarget.item.id}`;
      const res = await fetch(url, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal menghapus data.' });
        return;
      }
      setFeedback({
        type: 'success',
        text:
          deleteTarget.kind === 'commission'
            ? `Komisi ${deleteTarget.item.commission_code} berhasil dihapus.`
            : `Pencairan ${deleteTarget.item.payout_code} dihapus dan komisi terkait dikembalikan ke status eligible.`,
      });
      setDeleteTarget(null);
      await onRefresh();
    } finally {
      setDeleteBusy(false);
    }
  };

  const handleExportCommissions = async () => {
    const res = await fetch('/api/admin/commissions/export/csv', {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'travelerspapua-commissions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const eligibleAgents = agents.filter((a) => commissions.some((c) => c.agent_id === a.id && c.status === 'eligible'));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Mitra Agent Travel, Komisi & Tamu Terdaftar</h2>
          <p className="text-xs text-slate-500">
            Verifikasi pendaftaran partner agent, atur skema komisi, kelola pencairan komisi, serta pantau data tamu portal.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab('agents')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'agents' ? 'bg-[#123B67] text-white' : 'bg-white border border-slate-200 text-[#123B67]'
            }`}
          >
            Daftar Agent ({agents.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('commissions')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'commissions' ? 'bg-[#123B67] text-white' : 'bg-white border border-slate-200 text-[#123B67]'
            }`}
          >
            Komisi & Pencairan ({commissions.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('guests')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'guests' ? 'bg-[#123B67] text-white' : 'bg-white border border-slate-200 text-[#123B67]'
            }`}
          >
            Data Tamu ({guests.length})
          </button>
        </div>
      </div>

      {feedback && (
        <p
          role="status"
          className={`p-3 rounded-xl border text-xs font-medium ${
            feedback.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {feedback.text}
        </p>
      )}

      {subTab === 'agents' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {agents.map((a) => (
            <div key={a.id} className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-bold text-[#1687C9]">{a.agent_code}</p>
                  <h3 className="text-base font-bold text-[#123B67] flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-[#1687C9] shrink-0" aria-hidden="true" />
                    <span className="truncate">{a.agency_name}</span>
                  </h3>
                  <p className="text-slate-600 mt-0.5 break-words">
                    PIC: <strong>{a.pic_name}</strong> · {a.email} · {a.phone}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold shrink-0 ${
                    a.verification_status === 'approved'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : a.verification_status === 'pending'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200'
                  }`}
                >
                  {a.verification_status === 'approved'
                    ? 'Terverifikasi'
                    : a.verification_status === 'pending'
                      ? 'Menunggu Verifikasi'
                      : a.verification_status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-slate-400 block">Domisili</span>
                  <span className="text-[#123B67] font-medium">
                    {a.city}, {a.province}
                  </span>
                  <p className="text-[11px] text-slate-500 mt-0.5">{a.address}</p>
                </div>
                <div>
                  <span className="text-slate-400 block">Rekening Pencairan</span>
                  <span className="font-mono font-semibold text-[#123B67]">
                    {a.bank_name} · {a.bank_account_number}
                  </span>
                  <p className="text-[11px] text-slate-500">a.n. {a.bank_account_holder}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <div className="text-slate-600">
                  Tarif Komisi:{' '}
                  <strong className="font-mono text-[#123B67]">
                    {a.commission_type === 'percentage'
                      ? `${a.commission_rate}% dari nilai booking`
                      : `${formatIdr(a.commission_rate)} / peserta`}
                  </strong>
                </div>

                {isSuperAdmin && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {a.verification_status !== 'approved' && (
                      <button
                        type="button"
                        onClick={() => handleVerifyAgent(a, 'approved')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold cursor-pointer"
                      >
                        <BadgeCheck className="w-3.5 h-3.5" />
                        <span>Setujui Agent</span>
                      </button>
                    )}
                    {a.verification_status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => {
                          setAgentReasonModal({ agent: a, status: 'rejected' });
                          setAgentReasonText('');
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 font-semibold cursor-pointer"
                      >
                        Tolak
                      </button>
                    )}
                    {a.verification_status === 'approved' && (
                      <button
                        type="button"
                        onClick={() => {
                          setAgentReasonModal({ agent: a, status: 'suspended' });
                          setAgentReasonText('');
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-semibold cursor-pointer"
                      >
                        Nonaktifkan
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setRateEdit(a);
                        setRateForm({
                          commission_type: a.commission_type,
                          commission_rate: a.commission_rate,
                        });
                      }}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[#123B67] hover:bg-slate-50 font-semibold cursor-pointer"
                    >
                      Atur Komisi
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'commissions' && (
        <div className="space-y-5">
          {isSuperAdmin && (
            <form onSubmit={handlePayoutSubmit} className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-[#123B67] flex items-center gap-1.5">
                  <Wallet className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
                  <span>Pencairan Komisi Agent (Eligible)</span>
                </h3>
                {canExport && (
                  <button
                    type="button"
                    onClick={handleExportCommissions}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-[#123B67] font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV Komisi</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  required
                  value={payoutAgentId}
                  onChange={(e) => setPayoutAgentId(e.target.value)}
                  className="px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="">-- Pilih Agent Siap Cair ({eligibleAgents.length}) --</option>
                  {eligibleAgents.map((a) => {
                    const sum = commissions
                      .filter((c) => c.agent_id === a.id && c.status === 'eligible')
                      .reduce((s, c) => s + c.commission_amount, 0);
                    return (
                      <option key={a.id} value={String(a.id)}>
                        {a.agency_name} · {formatIdr(sum)} ({a.bank_name})
                      </option>
                    );
                  })}
                </select>
                <input
                  type="date"
                  value={payoutForm.transfer_date}
                  onChange={(e) => setPayoutForm({ ...payoutForm, transfer_date: e.target.value })}
                  className="px-3 py-2 border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Catatan transfer pencairan..."
                  value={payoutForm.notes}
                  onChange={(e) => setPayoutForm({ ...payoutForm, notes: e.target.value })}
                  className="px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <FileUploadButton
                  authToken={authToken}
                  accept="image/*,.pdf"
                  label={payoutForm.proof_url ? 'Bukti Transfer Terunggah' : 'Upload Bukti Pencairan (opsional)'}
                  onUploaded={(url) => setPayoutForm({ ...payoutForm, proof_url: url })}
                />
                <button
                  type="submit"
                  disabled={!payoutAgentId}
                  className="px-4 py-2 rounded-lg bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer disabled:opacity-50"
                >
                  Proses Pembayaran Komisi
                </button>
              </div>
            </form>
          )}

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="py-3 px-4 font-semibold">Kode Komisi</th>
                  <th className="py-3 px-4 font-semibold">Agent & Booking</th>
                  <th className="py-3 px-4 font-semibold text-right">Nilai Booking</th>
                  <th className="py-3 px-4 font-semibold text-right">Komisi</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  {isSuperAdmin && <th className="py-3 px-4 font-semibold text-right">Aksi</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {commissions.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3 px-4 font-mono font-bold text-[#123B67] whitespace-nowrap">{c.commission_code}</td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#123B67]">{c.agent_name}</p>
                      <p className="text-[11px] text-slate-500">
                        {c.booking_code} · {c.service_name} ({c.guests_count} org)
                      </p>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap">{formatIdr(c.booking_total)}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-[#1687C9] tabular-nums whitespace-nowrap">
                      {formatIdr(c.commission_amount)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${
                          c.status === 'paid'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : c.status === 'eligible'
                              ? 'bg-sky-50 text-[#123B67] border-sky-200'
                              : c.status === 'cancelled'
                                ? 'bg-rose-50 text-rose-700 border-rose-200'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {c.status === 'paid'
                          ? 'Sudah Dibayar'
                          : c.status === 'eligible'
                            ? 'Siap Cair'
                            : c.status === 'cancelled'
                              ? 'Dibatalkan'
                              : 'Menunggu Pelunasan/DP'}
                      </span>
                    </td>
                    {isSuperAdmin && (
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditCommission(c)}
                            data-testid={`edit-commission-${c.id}`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-sky-200 bg-sky-50 text-[#123B67] hover:bg-[#1687C9] hover:text-white text-[11px] font-semibold cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget({ kind: 'commission', item: c })}
                            data-testid={`delete-commission-${c.id}`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white text-[11px] font-semibold cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {payouts.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-2 text-xs">
              <h4 className="font-bold text-[#123B67]">Riwayat Pencairan Komisi ({payouts.length})</h4>
              <div className="divide-y divide-slate-100">
                {payouts.map((p) => (
                  <div key={p.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-[#123B67]">{p.payout_code}</span> ·{' '}
                      <span className="font-semibold">{p.agent_name}</span> ({p.bank_name} {p.bank_account_number})
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-emerald-700">
                        {formatIdr(p.total_amount)} · {p.transfer_date}
                      </span>
                      {isSuperAdmin && (
                        <>
                          <button
                            type="button"
                            onClick={() => openEditPayout(p)}
                            data-testid={`edit-payout-${p.id}`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-sky-200 bg-sky-50 text-[#123B67] hover:bg-[#1687C9] hover:text-white text-[11px] font-semibold cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget({ kind: 'payout', item: p })}
                            data-testid={`delete-payout-${p.id}`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white text-[11px] font-semibold cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Hapus</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {subTab === 'guests' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                <th className="py-3 px-4 font-semibold">Nama Tamu</th>
                <th className="py-3 px-4 font-semibold">Email & WhatsApp</th>
                <th className="py-3 px-4 font-semibold">Negara</th>
                <th className="py-3 px-4 font-semibold">Terdaftar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {guests.map((g) => (
                <tr key={g.id}>
                  <td className="py-3 px-4 font-semibold text-[#123B67] flex items-center gap-2 whitespace-nowrap">
                    <Users className="w-3.5 h-3.5 text-[#1687C9]" />
                    <span>{g.full_name}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-600 font-mono">
                    {g.email} · {g.whatsapp}
                  </td>
                  <td className="py-3 px-4 text-slate-600">{g.country}</td>
                  <td className="py-3 px-4 font-mono text-slate-400 whitespace-nowrap">
                    {new Date(g.created_at).toLocaleDateString('id-ID')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Commission Rate Modal */}
      <ResponsiveModal
        open={Boolean(rateEdit)}
        onClose={() => setRateEdit(null)}
        title={rateEdit ? `Atur Komisi: ${rateEdit.agency_name}` : ''}
        maxWidthClass="max-w-sm"
      >
        {rateEdit && (
          <form onSubmit={handleUpdateCommissionRate} className="space-y-4">
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Tipe Komisi</label>
              <select
                value={rateForm.commission_type}
                onChange={(e) => setRateForm({ ...rateForm, commission_type: e.target.value as 'percentage' | 'fixed_per_guest' })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
              >
                <option value="percentage">Persentase (%) dari Nilai Booking</option>
                <option value="fixed_per_guest">Nominal Tetap (IDR) per Peserta</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">
                Nilai Tarif ({rateForm.commission_type === 'percentage' ? '%' : 'IDR'})
              </label>
              <input
                type="number"
                required
                min={0}
                value={rateForm.commission_rate}
                onChange={(e) => setRateForm({ ...rateForm, commission_rate: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
              />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-lg bg-[#123B67] text-white font-semibold cursor-pointer">
              Simpan Tarif Komisi
            </button>
          </form>
        )}
      </ResponsiveModal>

      {/* Agent Reject / Suspend Reason Modal */}
      <ResponsiveModal
        open={Boolean(agentReasonModal)}
        onClose={() => setAgentReasonModal(null)}
        title={
          agentReasonModal
            ? `${agentReasonModal.status === 'rejected' ? 'Tolak' : 'Nonaktifkan'} ${agentReasonModal.agent.agency_name}`
            : ''
        }
        maxWidthClass="max-w-md"
      >
        {agentReasonModal && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleVerifyAgent(agentReasonModal.agent, agentReasonModal.status, agentReasonText);
            }}
            className="space-y-4"
          >
            <textarea
              rows={3}
              required
              value={agentReasonText}
              onChange={(e) => setAgentReasonText(e.target.value)}
              placeholder="Tuliskan alasan perubahan status agent..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setAgentReasonModal(null)}
                className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer"
              >
                Batal
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-rose-600 text-white font-semibold cursor-pointer">
                Konfirmasi
              </button>
            </div>
          </form>
        )}
      </ResponsiveModal>

      {/* Super Admin Edit Commission Modal */}
      <ResponsiveModal
        open={Boolean(editCommission)}
        onClose={() => setEditCommission(null)}
        title={editCommission ? `Edit Komisi ${editCommission.commission_code}` : ''}
        subtitle={editCommission ? `${editCommission.agent_name} · ${editCommission.booking_code}` : undefined}
        maxWidthClass="max-w-lg"
      >
        {editCommission && (
          <form onSubmit={handleSaveCommissionEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#123B67] mb-1">Nama Trip / Layanan</label>
                <input
                  type="text"
                  required
                  value={editCommForm.service_name}
                  onChange={(e) => setEditCommForm({ ...editCommForm, service_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Jumlah Peserta</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={editCommForm.guests_count}
                  onChange={(e) => setEditCommForm({ ...editCommForm, guests_count: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Nilai Booking (IDR)</label>
                <input
                  type="number"
                  min={0}
                  required
                  value={editCommForm.booking_total}
                  onChange={(e) => setEditCommForm({ ...editCommForm, booking_total: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Skema Komisi</label>
                <select
                  value={editCommForm.commission_type}
                  onChange={(e) =>
                    setEditCommForm({
                      ...editCommForm,
                      commission_type: e.target.value as CommissionRecord['commission_type'],
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="percentage">Persentase (%)</option>
                  <option value="fixed_per_guest">Nominal per Peserta (IDR)</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Tarif Diterapkan</label>
                <input
                  type="number"
                  min={0}
                  required
                  value={editCommForm.rate_applied}
                  onChange={(e) => setEditCommForm({ ...editCommForm, rate_applied: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Nominal Komisi (IDR)</label>
                <input
                  type="number"
                  min={0}
                  required
                  value={editCommForm.commission_amount}
                  onChange={(e) => setEditCommForm({ ...editCommForm, commission_amount: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Status Komisi</label>
                <select
                  value={editCommForm.status}
                  onChange={(e) => setEditCommForm({ ...editCommForm, status: e.target.value as CommissionStatus })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="pending">Menunggu Pelunasan/DP</option>
                  <option value="eligible">Siap Cair</option>
                  <option value="paid">Sudah Dibayar</option>
                  <option value="cancelled">Dibatalkan</option>
                </select>
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-slate-100">
              <button type="button" onClick={() => setEditCommission(null)} className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer">
                Batal
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer">
                Simpan Perubahan
              </button>
            </div>
          </form>
        )}
      </ResponsiveModal>

      {/* Super Admin Edit Commission Payout Modal */}
      <ResponsiveModal
        open={Boolean(editPayout)}
        onClose={() => setEditPayout(null)}
        title={editPayout ? `Edit Pencairan ${editPayout.payout_code}` : ''}
        subtitle={editPayout?.agent_name}
        maxWidthClass="max-w-lg"
      >
        {editPayout && (
          <form onSubmit={handleSavePayoutEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Total Transfer (IDR)</label>
                <input
                  type="number"
                  min={1000}
                  required
                  value={editPayoutForm.total_amount}
                  onChange={(e) => setEditPayoutForm({ ...editPayoutForm, total_amount: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Tanggal Transfer</label>
                <input
                  type="date"
                  required
                  value={editPayoutForm.transfer_date}
                  onChange={(e) => setEditPayoutForm({ ...editPayoutForm, transfer_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Nama Bank</label>
                <input
                  type="text"
                  required
                  value={editPayoutForm.bank_name}
                  onChange={(e) => setEditPayoutForm({ ...editPayoutForm, bank_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Nomor Rekening</label>
                <input
                  type="text"
                  required
                  value={editPayoutForm.bank_account_number}
                  onChange={(e) => setEditPayoutForm({ ...editPayoutForm, bank_account_number: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#123B67] mb-1">Pemilik Rekening</label>
                <input
                  type="text"
                  required
                  value={editPayoutForm.bank_account_holder}
                  onChange={(e) => setEditPayoutForm({ ...editPayoutForm, bank_account_holder: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#123B67] mb-1">Catatan</label>
                <input
                  type="text"
                  value={editPayoutForm.notes}
                  onChange={(e) => setEditPayoutForm({ ...editPayoutForm, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-slate-100">
              <button type="button" onClick={() => setEditPayout(null)} className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer">
                Batal
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer">
                Simpan Perubahan
              </button>
            </div>
          </form>
        )}
      </ResponsiveModal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        busy={deleteBusy}
        title={deleteTarget?.kind === 'commission' ? 'Hapus Data Komisi' : 'Hapus Riwayat Pencairan Komisi'}
        itemLabel={
          deleteTarget?.kind === 'commission'
            ? `${deleteTarget.item.commission_code} · ${formatIdr(deleteTarget.item.commission_amount)}`
            : deleteTarget?.kind === 'payout'
              ? `${deleteTarget.item.payout_code} · ${formatIdr(deleteTarget.item.total_amount)}`
              : undefined
        }
        description="Data akan dihapus permanen dari sistem dan dicatat dalam audit log Super Admin."
      />
    </div>
  );
}

export function AdminApprovalsTab({
  reports,
  expenses,
  agents,
  authToken,
  onRefresh,
}: {
  reports: TripReport[];
  expenses: ExpenseRecord[];
  agents: AgentProfile[];
  authToken: string;
  onRefresh: () => Promise<void>;
}) {
  const [reviewModal, setReviewModal] = useState<{ report: TripReport; decision: ApprovalStatus } | null>(null);
  const [reviewNote, setReviewNote] = useState('');
  const [historyReport, setHistoryReport] = useState<TripReport | null>(null);
  const [expenseRejectModal, setExpenseRejectModal] = useState<ExpenseRecord | null>(null);
  const [expenseRejectNote, setExpenseRejectNote] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Super Admin Edit & Delete Report / Expense inside Approvals Tab
  const [editReport, setEditReport] = useState<TripReport | null>(null);
  const [editRepForm, setEditRepForm] = useState({
    title: '',
    period_label: '',
    total_participants: 0,
    total_bookings: 0,
    total_revenue: 0,
    total_expense: 0,
    summary_notes: '',
    field_issues: '',
    approval_status: 'pending' as ApprovalStatus,
    is_locked: false,
  });
  const [editExpense, setEditExpense] = useState<ExpenseRecord | null>(null);
  const [editExpForm, setEditExpForm] = useState({
    category: 'other' as ExpenseRecord['category'],
    title: '',
    expense_date: '',
    amount: 0,
    notes: '',
    approval_status: 'pending' as ApprovalStatus,
  });
  const [deleteTarget, setDeleteTarget] = useState<
    | { kind: 'report'; item: TripReport }
    | { kind: 'expense'; item: ExpenseRecord }
    | null
  >(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const handleReviewReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewModal) return;
    const res = await fetch(`/api/admin/reports/${reviewModal.report.id}/review`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ decision: reviewModal.decision, note: reviewNote }),
    });
    if (res.ok) {
      setFeedback({ type: 'success', text: `Laporan ${reviewModal.report.report_code} ditandai sebagai ${reviewModal.decision}.` });
      setReviewModal(null);
      setReviewNote('');
      await onRefresh();
    }
  };

  const handleApproveExpense = async (exp: ExpenseRecord, status: ApprovalStatus, note = '') => {
    const res = await fetch(`/api/admin/expenses/${exp.id}/approve`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status, note: status === 'approved' ? 'Disetujui Super Admin' : note }),
    });
    if (res.ok) {
      setFeedback({ type: 'success', text: `Pengeluaran ${exp.expense_code} di-${status}.` });
      setExpenseRejectModal(null);
      setExpenseRejectNote('');
      await onRefresh();
    }
  };

  const handleQuickAgentVerify = async (a: AgentProfile, status: AgentVerificationStatus) => {
    await fetch(`/api/admin/agents/${a.id}/verify`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status }),
    });
    setFeedback({ type: 'success', text: `Agent ${a.agency_name} ${status === 'approved' ? 'disetujui' : 'ditolak'}.` });
    await onRefresh();
  };

  const openEditReport = (r: TripReport) => {
    setEditReport(r);
    setEditRepForm({
      title: r.title,
      period_label: r.period_label,
      total_participants: r.total_participants,
      total_bookings: r.total_bookings,
      total_revenue: r.total_revenue,
      total_expense: r.total_expense,
      summary_notes: r.summary_notes,
      field_issues: r.field_issues,
      approval_status: r.approval_status,
      is_locked: r.is_locked,
    });
  };

  const handleSaveReportEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editReport) return;
    const res = await fetch(`/api/admin/reports/${editReport.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...editRepForm,
        total_participants: Number(editRepForm.total_participants),
        total_bookings: Number(editRepForm.total_bookings),
        total_revenue: Number(editRepForm.total_revenue),
        total_expense: Number(editRepForm.total_expense),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal memperbarui laporan.' });
      return;
    }
    setFeedback({ type: 'success', text: `Laporan ${editReport.report_code} berhasil diperbarui.` });
    setEditReport(null);
    await onRefresh();
  };

  const openEditExpense = (exp: ExpenseRecord) => {
    setEditExpense(exp);
    setEditExpForm({
      category: exp.category,
      title: exp.title,
      expense_date: exp.expense_date,
      amount: exp.amount,
      notes: exp.notes,
      approval_status: exp.approval_status,
    });
  };

  const handleSaveExpenseEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editExpense) return;
    const res = await fetch(`/api/admin/expenses/${editExpense.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...editExpForm,
        amount: Number(editExpForm.amount),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal memperbarui pengeluaran.' });
      return;
    }
    setFeedback({ type: 'success', text: `Pengeluaran ${editExpense.expense_code} berhasil diperbarui.` });
    setEditExpense(null);
    await onRefresh();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleteBusy(true);
    try {
      const url =
        deleteTarget.kind === 'report'
          ? `/api/admin/reports/${deleteTarget.item.id}`
          : `/api/admin/expenses/${deleteTarget.item.id}`;
      const res = await fetch(url, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal menghapus data.' });
        return;
      }
      setFeedback({
        type: 'success',
        text:
          deleteTarget.kind === 'report'
            ? `Laporan ${deleteTarget.item.report_code} dihapus.`
            : `Pengeluaran ${deleteTarget.item.expense_code} dihapus.`,
      });
      setDeleteTarget(null);
      await onRefresh();
    } finally {
      setDeleteBusy(false);
    }
  };

  const pendingAgents = agents.filter((a) => a.verification_status === 'pending');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#123B67]">Pusat Persetujuan & Review Super Admin</h2>
        <p className="text-xs text-slate-500">
          Setujui, tolak, edit, atau hapus laporan operasional Admin, pengajuan biaya lapangan, dan pendaftar Agent baru.
        </p>
      </div>

      {feedback && (
        <p
          role="status"
          className={`p-3 rounded-xl border text-xs font-medium ${
            feedback.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {feedback.text}
        </p>
      )}

      {/* Pending Agents Quick Queue */}
      {pendingAgents.length > 0 && (
        <div className="p-4 sm:p-5 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-3 text-xs">
          <h3 className="font-bold text-amber-900 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" />
            <span>Pendaftar Agent Menunggu Verifikasi ({pendingAgents.length})</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pendingAgents.map((a) => (
              <div key={a.id} className="p-3.5 bg-white rounded-xl border border-amber-200 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-[#123B67]">{a.agency_name}</p>
                  <p className="text-slate-500">
                    {a.pic_name} · {a.city}, {a.province} · {a.bank_name}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleQuickAgentVerify(a, 'approved')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold cursor-pointer"
                  >
                    Setujui
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickAgentVerify(a, 'rejected')}
                    className="px-2.5 py-1.5 rounded-lg border border-rose-200 text-rose-700 font-semibold cursor-pointer"
                  >
                    Tolak
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Admin Reports Review */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 text-xs">
        <h3 className="text-sm font-bold text-[#123B67] flex items-center gap-1.5">
          <FileCheck2 className="w-4 h-4 text-[#1687C9]" />
          <span>Antrean Laporan Admin & Trip ({reports.length})</span>
        </h3>
        <div className="space-y-3">
          {reports.map((r) => (
            <div key={r.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-bold text-[#1687C9]">{r.report_code}</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px] uppercase text-slate-600">
                      {r.report_type}
                    </span>
                    {r.is_locked && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                        <Lock className="w-3 h-3" /> Terkunci
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-[#123B67] mt-1">{r.title}</h4>
                  <p className="text-slate-500">
                    Dibuat oleh <strong>{r.created_by_name}</strong> · Periode {r.period_label} ·{' '}
                    {new Date(r.created_at).toLocaleDateString('id-ID')}
                  </p>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold shrink-0 ${
                    r.approval_status === 'approved'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : r.approval_status === 'rejected'
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : r.approval_status === 'revision_requested'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-sky-50 text-[#123B67] border-sky-200'
                  }`}
                >
                  {r.approval_status === 'approved'
                    ? 'Disetujui'
                    : r.approval_status === 'revision_requested'
                      ? 'Perlu Revisi'
                      : r.approval_status === 'rejected'
                        ? 'Ditolak'
                        : 'Menunggu Review'}
                </span>
              </div>

              <p className="text-slate-700 leading-relaxed">{r.summary_notes}</p>
              <div className="flex flex-wrap gap-3 sm:gap-4 font-mono text-[11px] text-slate-600">
                <span>Peserta: {r.total_participants}</span>
                <span>Booking: {r.total_bookings}</span>
                <span>Pendapatan: {formatIdr(r.total_revenue)}</span>
                <span>Pengeluaran: {formatIdr(r.total_expense)}</span>
              </div>

              {r.review_note && (
                <p className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-700">
                  Catatan Super Admin ({r.reviewed_by_name}): <strong>{r.review_note}</strong>
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80">
                <button
                  type="button"
                  onClick={() => setHistoryReport(r)}
                  className="inline-flex items-center gap-1 text-[#1687C9] hover:text-[#123B67] font-semibold cursor-pointer"
                >
                  <History className="w-3.5 h-3.5" />
                  <span>Riwayat Revisi ({r.revision_history.length})</span>
                </button>

                <div className="flex flex-wrap items-center gap-1.5">
                  {r.attachment_url && (
                    <a
                      href={r.attachment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-[#123B67] font-semibold"
                    >
                      Lihat Lampiran
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => openEditReport(r)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 text-[#123B67] hover:bg-[#1687C9] hover:text-white font-semibold cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget({ kind: 'report', item: r })}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Hapus</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewModal({ report: r, decision: 'approved' })}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Setujui</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewModal({ report: r, decision: 'revision_requested' })}
                    className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 font-semibold cursor-pointer"
                  >
                    Minta Revisi
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewModal({ report: r, decision: 'rejected' })}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 font-semibold cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Tolak</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expenses Approval Queue */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3 text-xs">
        <h3 className="text-sm font-bold text-[#123B67]">Persetujuan Pengeluaran Operasional ({expenses.length})</h3>
        <div className="divide-y divide-slate-100">
          {expenses.map((e) => (
            <div key={e.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-bold text-[#123B67]">
                  <span className="font-mono text-[#1687C9] mr-1.5">{e.expense_code}</span>
                  {e.title}
                </p>
                <p className="text-slate-500">
                  {e.expense_date} · Input oleh {e.created_by_name} · Kategori: {e.category}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-[#123B67]">{formatIdr(e.amount)}</span>
                {e.approval_status === 'pending' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleApproveExpense(e, 'approved')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold cursor-pointer"
                    >
                      Setujui
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExpenseRejectModal(e);
                        setExpenseRejectNote('');
                      }}
                      className="px-2.5 py-1 rounded-lg border border-rose-200 text-rose-700 font-semibold cursor-pointer"
                    >
                      Tolak
                    </button>
                  </>
                ) : (
                  <span
                    className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${
                      e.approval_status === 'approved'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}
                  >
                    {e.approval_status === 'approved' ? 'Disetujui' : 'Ditolak'}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => openEditExpense(e)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-sky-200 bg-sky-50 text-[#123B67] hover:bg-[#1687C9] hover:text-white text-[11px] font-semibold cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ kind: 'expense', item: e })}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white text-[11px] font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Decision Modal */}
      <ResponsiveModal
        open={Boolean(reviewModal)}
        onClose={() => setReviewModal(null)}
        title={reviewModal ? `Review Laporan: ${reviewModal.report.report_code}` : ''}
        maxWidthClass="max-w-md"
      >
        {reviewModal && (
          <form onSubmit={handleReviewReport} className="space-y-4">
            <p className="text-slate-600">
              Keputusan:{' '}
              <strong className="text-[#123B67] uppercase">{reviewModal.decision.replace('_', ' ')}</strong>
            </p>
            <textarea
              rows={3}
              required={reviewModal.decision !== 'approved'}
              value={reviewNote}
              onChange={(e) => setReviewNote(e.target.value)}
              placeholder="Berikan catatan review / instruksi revisi untuk Admin..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => setReviewModal(null)} className="px-3 py-2 rounded-lg border border-slate-200 cursor-pointer">
                Batal
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#123B67] text-white font-semibold cursor-pointer">
                Simpan Keputusan Review
              </button>
            </div>
          </form>
        )}
      </ResponsiveModal>

      {/* Expense Rejection Note Modal */}
      <ResponsiveModal
        open={Boolean(expenseRejectModal)}
        onClose={() => setExpenseRejectModal(null)}
        title={expenseRejectModal ? `Tolak Pengeluaran ${expenseRejectModal.expense_code}` : ''}
        maxWidthClass="max-w-md"
      >
        {expenseRejectModal && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleApproveExpense(expenseRejectModal, 'rejected', expenseRejectNote);
            }}
            className="space-y-4"
          >
            <textarea
              rows={3}
              required
              value={expenseRejectNote}
              onChange={(e) => setExpenseRejectNote(e.target.value)}
              placeholder="Catatan penolakan / revisi..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => setExpenseRejectModal(null)} className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer">
                Batal
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-rose-600 text-white font-semibold cursor-pointer">
                Konfirmasi Tolak
              </button>
            </div>
          </form>
        )}
      </ResponsiveModal>

      {/* Revision History Modal */}
      <ResponsiveModal
        open={Boolean(historyReport)}
        onClose={() => setHistoryReport(null)}
        title={historyReport ? `Riwayat Revisi ${historyReport.report_code}` : ''}
        maxWidthClass="max-w-md"
      >
        {historyReport && (
          <div className="space-y-2.5">
            {historyReport.revision_history.map((rev, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex flex-wrap justify-between gap-1 font-mono text-[10px] text-slate-500">
                  <span>v{rev.version} · {rev.action}</span>
                  <span>{new Date(rev.timestamp).toLocaleString('id-ID')}</span>
                </div>
                <p className="font-semibold text-[#123B67] mt-1">{rev.actor_name}</p>
                <p className="text-slate-600 mt-0.5">{rev.note}</p>
              </div>
            ))}
          </div>
        )}
      </ResponsiveModal>

      {/* Edit Report Modal */}
      <ResponsiveModal
        open={Boolean(editReport)}
        onClose={() => setEditReport(null)}
        title={editReport ? `Edit Laporan ${editReport.report_code}` : ''}
        maxWidthClass="max-w-xl"
      >
        {editReport && (
          <form onSubmit={handleSaveReportEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#123B67] mb-1">Judul Laporan</label>
                <input
                  type="text"
                  required
                  value={editRepForm.title}
                  onChange={(e) => setEditRepForm({ ...editRepForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Periode</label>
                <input
                  type="text"
                  required
                  value={editRepForm.period_label}
                  onChange={(e) => setEditRepForm({ ...editRepForm, period_label: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Status Persetujuan</label>
                <select
                  value={editRepForm.approval_status}
                  onChange={(e) => {
                    const st = e.target.value as ApprovalStatus;
                    setEditRepForm({ ...editRepForm, approval_status: st, is_locked: st === 'approved' });
                  }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="pending">Menunggu Review</option>
                  <option value="approved">Disetujui</option>
                  <option value="revision_requested">Perlu Revisi</option>
                  <option value="rejected">Ditolak</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Total Pendapatan (IDR)</label>
                <input
                  type="number"
                  min={0}
                  value={editRepForm.total_revenue}
                  onChange={(e) => setEditRepForm({ ...editRepForm, total_revenue: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Total Pengeluaran (IDR)</label>
                <input
                  type="number"
                  min={0}
                  value={editRepForm.total_expense}
                  onChange={(e) => setEditRepForm({ ...editRepForm, total_expense: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Ringkasan Laporan</label>
              <textarea
                rows={3}
                required
                value={editRepForm.summary_notes}
                onChange={(e) => setEditRepForm({ ...editRepForm, summary_notes: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-slate-100">
              <button type="button" onClick={() => setEditReport(null)} className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer">
                Batal
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#123B67] text-white font-semibold cursor-pointer">
                Simpan Perubahan
              </button>
            </div>
          </form>
        )}
      </ResponsiveModal>

      {/* Edit Expense Modal */}
      <ResponsiveModal
        open={Boolean(editExpense)}
        onClose={() => setEditExpense(null)}
        title={editExpense ? `Edit Pengeluaran ${editExpense.expense_code}` : ''}
        maxWidthClass="max-w-lg"
      >
        {editExpense && (
          <form onSubmit={handleSaveExpenseEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#123B67] mb-1">Keterangan Pengeluaran</label>
                <input
                  type="text"
                  required
                  value={editExpForm.title}
                  onChange={(e) => setEditExpForm({ ...editExpForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Nominal (IDR)</label>
                <input
                  type="number"
                  min={1000}
                  required
                  value={editExpForm.amount}
                  onChange={(e) => setEditExpForm({ ...editExpForm, amount: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Status</label>
                <select
                  value={editExpForm.approval_status}
                  onChange={(e) => setEditExpForm({ ...editExpForm, approval_status: e.target.value as ApprovalStatus })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Disetujui</option>
                  <option value="revision_requested">Perlu Revisi</option>
                  <option value="rejected">Ditolak</option>
                </select>
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-slate-100">
              <button type="button" onClick={() => setEditExpense(null)} className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer">
                Batal
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#123B67] text-white font-semibold cursor-pointer">
                Simpan Perubahan
              </button>
            </div>
          </form>
        )}
      </ResponsiveModal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        busy={deleteBusy}
        title={deleteTarget?.kind === 'report' ? 'Hapus Laporan' : 'Hapus Pengeluaran'}
        itemLabel={
          deleteTarget?.kind === 'report'
            ? `${deleteTarget.item.report_code} · ${deleteTarget.item.title}`
            : deleteTarget?.kind === 'expense'
              ? `${deleteTarget.item.expense_code} · ${formatIdr(deleteTarget.item.amount)}`
              : undefined
        }
        description="Data akan dihapus permanen dari sistem."
      />
    </div>
  );
}
