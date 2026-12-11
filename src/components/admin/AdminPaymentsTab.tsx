import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  Pencil,
  Receipt,
  RefreshCw,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import type {
  Booking,
  PaymentBankAccount,
  PaymentKind,
  PaymentTransaction,
  RefundRecord,
} from '../../types';
import { formatIdr } from '../../utils/validation';
import { PAYMENT_STATUS_LABEL_ID } from '../../utils/travelSystem';
import { FileUploadButton } from './FileUploadButton';
import { InvoiceReceiptModal } from '../common/InvoiceReceiptModal';
import { ConfirmDeleteModal, ResponsiveModal } from '../common/ResponsiveModal';

interface Props {
  payments: PaymentTransaction[];
  refunds: RefundRecord[];
  bookings: Booking[];
  banks: PaymentBankAccount[];
  authToken: string;
  isSuperAdmin?: boolean;
  canExport: boolean;
  onRefresh: () => Promise<void>;
}

export function AdminPaymentsTab({
  payments,
  refunds,
  bookings,
  banks,
  authToken,
  isSuperAdmin = false,
  canExport,
  onRefresh,
}: Props) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'awaiting_verification' | 'verified' | 'rejected'>('all');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [rejectModal, setRejectModal] = useState<PaymentTransaction | null>(null);
  const [rejectNote, setRejectNote] = useState('');
  const [correctModal, setCorrectModal] = useState<PaymentTransaction | null>(null);
  const [correctForm, setCorrectForm] = useState({ amount: 0, correction_note: '' });
  const [proofModal, setProofModal] = useState<PaymentTransaction | null>(null);
  const [invoiceBooking, setInvoiceBooking] = useState<Booking | null>(null);
  const [refundOpen, setRefundOpen] = useState(false);
  const [refundForm, setRefundForm] = useState({
    booking_id: '',
    amount: '',
    reason: '',
    bank_destination: '',
    proof_url: '',
  });
  const [busyId, setBusyId] = useState<number | null>(null);

  // Super Admin Edit & Delete states
  const [editPayment, setEditPayment] = useState<PaymentTransaction | null>(null);
  const [editPaymentForm, setEditPaymentForm] = useState({
    payment_kind: 'dp' as PaymentKind,
    amount: 0,
    transfer_date: '',
    sender_name: '',
    bank_method: '',
    status: 'awaiting_verification' as PaymentTransaction['status'],
    proof_url: '',
    rejection_note: '',
    correction_note: '',
  });
  const [editRefund, setEditRefund] = useState<RefundRecord | null>(null);
  const [editRefundForm, setEditRefundForm] = useState({
    amount: 0,
    reason: '',
    bank_destination: '',
    status: 'processing' as RefundRecord['status'],
    proof_url: '',
  });
  const [deleteTarget, setDeleteTarget] = useState<
    | { kind: 'payment'; item: PaymentTransaction }
    | { kind: 'refund'; item: RefundRecord }
    | null
  >(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return payments.filter((p) => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (q) {
        const hay = `${p.payment_code} ${p.booking_code} ${p.customer_name} ${p.sender_name} ${p.bank_method}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [payments, search, statusFilter]);

  const handleVerify = async (p: PaymentTransaction, decision: 'verified' | 'rejected', note = '') => {
    setBusyId(p.id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/payments/${p.id}/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ decision, note }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal memproses verifikasi.' });
        return;
      }
      setFeedback({
        type: 'success',
        text: `Transaksi ${p.payment_code} berhasil ${decision === 'verified' ? 'diverifikasi' : 'ditolak'}.`,
      });
      setRejectModal(null);
      setRejectNote('');
      await onRefresh();
    } finally {
      setBusyId(null);
    }
  };

  const handleCorrectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!correctModal) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/payments/${correctModal.id}/correct`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        amount: Number(correctForm.amount),
        correction_note: correctForm.correction_note,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal menyimpan koreksi transaksi.' });
      return;
    }
    setFeedback({
      type: 'success',
      text: `Koreksi nominal transaksi ${correctModal.payment_code} dicatat dalam audit log.`,
    });
    setCorrectModal(null);
    await onRefresh();
  };

  const openEditPayment = (p: PaymentTransaction) => {
    setEditPayment(p);
    setEditPaymentForm({
      payment_kind: p.payment_kind,
      amount: p.amount,
      transfer_date: p.transfer_date,
      sender_name: p.sender_name,
      bank_method: p.bank_method,
      status: p.status,
      proof_url: p.proof_url,
      rejection_note: p.rejection_note || '',
      correction_note: p.correction_note || '',
    });
  };

  const handleSavePaymentEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editPayment) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/payments/${editPayment.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...editPaymentForm,
        amount: Number(editPaymentForm.amount),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal memperbarui transaksi.' });
      return;
    }
    setFeedback({ type: 'success', text: `Transaksi ${editPayment.payment_code} berhasil diperbarui.` });
    setEditPayment(null);
    await onRefresh();
  };

  const openEditRefund = (r: RefundRecord) => {
    setEditRefund(r);
    setEditRefundForm({
      amount: r.amount,
      reason: r.reason,
      bank_destination: r.bank_destination,
      status: r.status,
      proof_url: r.proof_url,
    });
  };

  const handleSaveRefundEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editRefund) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/refunds/${editRefund.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...editRefundForm,
        amount: Number(editRefundForm.amount),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal memperbarui refund.' });
      return;
    }
    setFeedback({ type: 'success', text: `Refund ${editRefund.refund_code} berhasil diperbarui.` });
    setEditRefund(null);
    await onRefresh();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleteBusy(true);
    setFeedback(null);
    try {
      const url =
        deleteTarget.kind === 'payment'
          ? `/api/admin/payments/${deleteTarget.item.id}`
          : `/api/admin/refunds/${deleteTarget.item.id}`;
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
          deleteTarget.kind === 'payment'
            ? `Transaksi ${deleteTarget.item.payment_code} telah dihapus dan ledger booking disinkronkan.`
            : `Data refund ${deleteTarget.item.refund_code} telah dihapus.`,
      });
      setDeleteTarget(null);
      await onRefresh();
    } finally {
      setDeleteBusy(false);
    }
  };

  const handleCreateRefund = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/admin/refunds', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        booking_id: Number(refundForm.booking_id),
        amount: Number(refundForm.amount),
        reason: refundForm.reason,
        bank_destination: refundForm.bank_destination,
        proof_url: refundForm.proof_url,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal mengajukan refund.' });
      return;
    }
    setFeedback({ type: 'success', text: `Refund ${json.refund?.refund_code} dicatat.` });
    setRefundOpen(false);
    setRefundForm({ booking_id: '', amount: '', reason: '', bank_destination: '', proof_url: '' });
    await onRefresh();
  };

  const handleRefundComplete = async (r: RefundRecord) => {
    await fetch(`/api/admin/refunds/${r.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status: 'completed' }),
    });
    await onRefresh();
  };

  const handleExportCsv = async () => {
    const res = await fetch('/api/admin/payments/export/csv', {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'travelerspapua-payments.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const pendingCount = payments.filter((p) => p.status === 'awaiting_verification').length;
  const verifiedTotal = payments.filter((p) => p.status === 'verified').reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Verifikasi Pembayaran Manual & Riwayat Transaksi</h2>
          <p className="text-xs text-slate-500">
            Periksa bukti transfer DP, pelunasan, atau pembayaran penuh. Transaksi terverifikasi terkunci dan koreksi wajib tercatat di audit log.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRefundOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#123B67] bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
            <span>Catat Refund</span>
          </button>
          {canExport && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#123B67] hover:bg-[#1687C9] rounded-lg cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
          )}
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

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Menunggu Verifikasi</p>
          <p className="text-2xl font-extrabold font-mono text-amber-600 mt-1 tabular-nums">{pendingCount}</p>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Total Pembayaran Terverifikasi</p>
          <p className="text-2xl font-extrabold font-mono text-emerald-700 mt-1 tabular-nums">{formatIdr(verifiedTotal)}</p>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl">
          <p className="text-[11px] text-slate-500">Total Transaksi Tercatat</p>
          <p className="text-2xl font-extrabold font-mono text-[#123B67] mt-1 tabular-nums">{payments.length}</p>
        </div>
      </div>

      {refundOpen && (
        <form onSubmit={handleCreateRefund} className="p-4 sm:p-5 bg-white border border-slate-200 rounded-xl space-y-3 text-xs">
          <h3 className="font-bold text-[#123B67]">Pengajuan / Pencatatan Refund Tamu</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <select
              required
              value={refundForm.booking_id}
              onChange={(e) => setRefundForm({ ...refundForm, booking_id: e.target.value })}
              className="px-3 py-2 border border-slate-300 rounded-lg bg-white"
            >
              <option value="">-- Pilih Booking --</option>
              {bookings.map((b) => (
                <option key={b.id} value={String(b.id)}>
                  {b.booking_code} · {b.full_name} (Bayar: {formatIdr(b.paid_amount)})
                </option>
              ))}
            </select>
            <input
              type="number"
              required
              min={1000}
              placeholder="Nominal Refund (IDR)"
              value={refundForm.amount}
              onChange={(e) => setRefundForm({ ...refundForm, amount: e.target.value })}
              className="px-3 py-2 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              required
              placeholder="Rekening Tujuan Tamu"
              value={refundForm.bank_destination}
              onChange={(e) => setRefundForm({ ...refundForm, bank_destination: e.target.value })}
              className="px-3 py-2 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              required
              placeholder="Alasan Refund"
              value={refundForm.reason}
              onChange={(e) => setRefundForm({ ...refundForm, reason: e.target.value })}
              className="px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <FileUploadButton
              authToken={authToken}
              accept="image/*,.pdf"
              uploadedUrl={refundForm.proof_url}
              previewAlt="Preview Bukti Refund"
              label={refundForm.proof_url ? 'Bukti Terunggah' : 'Upload Bukti Refund (opsional)'}
              onUploaded={(url) => setRefundForm({ ...refundForm, proof_url: url })}
              onRemove={() => setRefundForm({ ...refundForm, proof_url: '' })}
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#123B67] text-white font-semibold cursor-pointer"
            >
              Simpan Data Refund
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode pembayaran, kode booking, nama pengirim, bank..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
          className="px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white text-[#123B67]"
        >
          <option value="all">Semua Status ({payments.length})</option>
          <option value="awaiting_verification">Menunggu Verifikasi</option>
          <option value="verified">Terverifikasi</option>
          <option value="rejected">Ditolak</option>
        </select>
      </div>

      {/* Transactions Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="py-3 px-4 font-semibold">Kode / Tanggal</th>
              <th className="py-3 px-4 font-semibold">Booking & Tamu</th>
              <th className="py-3 px-4 font-semibold">Jenis & Pengirim</th>
              <th className="py-3 px-4 font-semibold text-right">Nominal</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-500">
                  Belum ada transaksi pembayaran yang cocok.
                </td>
              </tr>
            ) : (
              filtered.map((p) => {
                const bookingObj = bookings.find((b) => b.id === p.booking_id) || null;
                return (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 whitespace-nowrap">
                      <p className="font-mono font-bold text-[#123B67]">{p.payment_code}</p>
                      <p className="font-mono text-[11px] text-slate-500">{p.transfer_date}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#123B67]">{p.customer_name}</p>
                      <p className="font-mono text-[11px] text-[#1687C9]">{p.booking_code}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-700">
                        {p.payment_kind === 'dp' ? 'Uang Muka (DP)' : p.payment_kind === 'settlement' ? 'Pelunasan' : 'Bayar Penuh'}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {p.sender_name} · {p.bank_method}
                      </p>
                      {p.correction_note && (
                        <p className="text-[10px] text-amber-700 mt-0.5">Koreksi: {p.correction_note}</p>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-[#123B67] tabular-nums whitespace-nowrap">
                      {formatIdr(p.amount)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-md border text-[11px] font-semibold ${
                          p.status === 'verified'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : p.status === 'rejected'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {p.status === 'verified'
                          ? 'Terverifikasi'
                          : p.status === 'rejected'
                            ? 'Ditolak'
                            : 'Menunggu Verifikasi'}
                      </span>
                      {p.verified_by_name && (
                        <p className="text-[10px] text-slate-400 mt-0.5">oleh {p.verified_by_name}</p>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        {p.proof_url && (
                          <button
                            type="button"
                            onClick={() => setProofModal(p)}
                            title="Lihat Bukti Transfer"
                            aria-label={`Lihat bukti ${p.payment_code}`}
                            className="p-1.5 rounded-md text-[#123B67] hover:bg-slate-100 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {bookingObj && (
                          <button
                            type="button"
                            onClick={() => setInvoiceBooking(bookingObj)}
                            title="Invoice & Kuitansi"
                            aria-label={`Invoice ${p.booking_code}`}
                            className="p-1.5 rounded-md text-[#1687C9] hover:bg-sky-50 cursor-pointer"
                          >
                            <Receipt className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {p.status === 'awaiting_verification' && (
                          <>
                            <button
                              type="button"
                              disabled={busyId === p.id}
                              onClick={() => handleVerify(p, 'verified')}
                              title="Setujui Pembayaran"
                              className="px-2 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1"
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Verifikasi</span>
                            </button>
                            <button
                              type="button"
                              disabled={busyId === p.id}
                              onClick={() => {
                                setRejectModal(p);
                                setRejectNote('');
                              }}
                              title="Tolak Pembayaran"
                              aria-label={`Tolak ${p.payment_code}`}
                              className="p-1.5 rounded-md text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        {p.status === 'verified' && !isSuperAdmin && (
                          <button
                            type="button"
                            onClick={() => {
                              setCorrectModal(p);
                              setCorrectForm({ amount: p.amount, correction_note: '' });
                            }}
                            title="Koreksi Nominal Tercatat"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 text-[11px] cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>Koreksi</span>
                          </button>
                        )}
                        {isSuperAdmin && (
                          <>
                            <button
                              type="button"
                              onClick={() => openEditPayment(p)}
                              data-testid={`edit-payment-${p.id}`}
                              title="Edit Transaksi (Super Admin)"
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-sky-200 bg-sky-50 text-[#123B67] hover:bg-[#1687C9] hover:text-white text-[11px] font-semibold cursor-pointer transition-colors"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget({ kind: 'payment', item: p })}
                              data-testid={`delete-payment-${p.id}`}
                              title="Hapus Transaksi (Super Admin)"
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white text-[11px] font-semibold cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Hapus</span>
                            </button>
                          </>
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

      {/* Refund Records */}
      {refunds.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
          <h3 className="text-sm font-bold text-[#123B67]">Riwayat Refund ({refunds.length})</h3>
          <div className="divide-y divide-slate-100 text-xs">
            {refunds.map((r) => (
              <div key={r.id} className="py-2.5 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono font-bold text-[#123B67]">
                    {r.refund_code} · {r.booking_code} ({r.customer_name})
                  </p>
                  <p className="text-slate-500">
                    {r.bank_destination} · Alasan: {r.reason}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="font-mono font-bold text-rose-700">{formatIdr(r.amount)}</span>
                  <span className="text-[11px] font-semibold text-slate-600">
                    {PAYMENT_STATUS_LABEL_ID[r.status === 'completed' ? 'refunded' : 'refund_processing']}
                  </span>
                  {r.status === 'processing' && (
                    <button
                      type="button"
                      onClick={() => handleRefundComplete(r)}
                      className="px-2.5 py-1 rounded-lg bg-[#1687C9] text-white text-[11px] font-semibold cursor-pointer"
                    >
                      Tandai Selesai
                    </button>
                  )}
                  {isSuperAdmin && (
                    <>
                      <button
                        type="button"
                        onClick={() => openEditRefund(r)}
                        data-testid={`edit-refund-${r.id}`}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-sky-200 bg-sky-50 text-[#123B67] hover:bg-[#1687C9] hover:text-white text-[11px] font-semibold cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget({ kind: 'refund', item: r })}
                        data-testid={`delete-refund-${r.id}`}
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

      {/* Proof Viewer Modal */}
      <ResponsiveModal
        open={Boolean(proofModal)}
        onClose={() => setProofModal(null)}
        title={proofModal ? `${proofModal.sender_name} · ${formatIdr(proofModal.amount)}` : ''}
        subtitle={proofModal?.payment_code}
        maxWidthClass="max-w-lg"
      >
        {proofModal && (
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-3 flex items-center justify-center">
            {proofModal.proof_url.endsWith('.pdf') ? (
              <a
                href={proofModal.proof_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#1687C9] text-white text-xs font-semibold"
              >
                Buka Dokumen PDF Bukti Transfer
              </a>
            ) : (
              <img
                src={proofModal.proof_url}
                alt={`Bukti ${proofModal.payment_code}`}
                className="max-h-[55dvh] w-auto object-contain rounded-lg"
              />
            )}
          </div>
        )}
      </ResponsiveModal>

      {/* Reject Reason Modal */}
      <ResponsiveModal
        open={Boolean(rejectModal)}
        onClose={() => setRejectModal(null)}
        title={rejectModal ? `Tolak Pembayaran ${rejectModal.payment_code}` : ''}
        maxWidthClass="max-w-md"
      >
        {rejectModal && (
          <div className="space-y-4">
            <textarea
              rows={3}
              required
              value={rejectNote}
              onChange={(e) => setRejectNote(e.target.value)}
              placeholder="Tuliskan alasan penolakan (contoh: nominal tidak sesuai, bukti buram)..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setRejectModal(null)}
                className="px-3 py-2 rounded-lg border border-slate-200 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => handleVerify(rejectModal, 'rejected', rejectNote)}
                className="px-4 py-2 rounded-lg bg-rose-600 text-white font-semibold cursor-pointer"
              >
                Konfirmasi Tolak
              </button>
            </div>
          </div>
        )}
      </ResponsiveModal>

      {/* Recorded Correction Modal */}
      <ResponsiveModal
        open={Boolean(correctModal)}
        onClose={() => setCorrectModal(null)}
        title={correctModal ? `Koreksi Tercatat: ${correctModal.payment_code}` : ''}
        maxWidthClass="max-w-md"
      >
        {correctModal && (
          <form onSubmit={handleCorrectSubmit} className="space-y-4">
            <p className="text-slate-500">
              Transaksi terverifikasi dikunci demi integritas keuangan. Setiap koreksi nominal wajib menyertakan alasan yang tercatat dalam audit log.
            </p>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Nominal Baru (IDR)</label>
              <input
                type="number"
                required
                min={1000}
                value={correctForm.amount}
                onChange={(e) => setCorrectForm({ ...correctForm, amount: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Alasan Koreksi (min. 5 karakter)</label>
              <textarea
                rows={2}
                required
                minLength={5}
                value={correctForm.correction_note}
                onChange={(e) => setCorrectForm({ ...correctForm, correction_note: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setCorrectModal(null)}
                className="px-3 py-2 rounded-lg border border-slate-200 cursor-pointer"
              >
                Batal
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#123B67] text-white font-semibold cursor-pointer">
                Simpan Koreksi Audit
              </button>
            </div>
          </form>
        )}
      </ResponsiveModal>

      {/* Super Admin Edit Payment Modal */}
      <ResponsiveModal
        open={Boolean(editPayment)}
        onClose={() => setEditPayment(null)}
        title={editPayment ? `Edit Pembayaran ${editPayment.payment_code}` : ''}
        subtitle={editPayment ? `${editPayment.booking_code} · ${editPayment.customer_name}` : undefined}
        maxWidthClass="max-w-xl"
      >
        {editPayment && (
          <form onSubmit={handleSavePaymentEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Jenis Pembayaran</label>
                <select
                  value={editPaymentForm.payment_kind}
                  onChange={(e) => setEditPaymentForm({ ...editPaymentForm, payment_kind: e.target.value as PaymentKind })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="dp">Uang Muka (DP)</option>
                  <option value="settlement">Pelunasan</option>
                  <option value="full">Bayar Penuh</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Nominal (IDR)</label>
                <input
                  type="number"
                  required
                  min={1000}
                  value={editPaymentForm.amount}
                  onChange={(e) => setEditPaymentForm({ ...editPaymentForm, amount: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Tanggal Transfer</label>
                <input
                  type="date"
                  required
                  value={editPaymentForm.transfer_date}
                  onChange={(e) => setEditPaymentForm({ ...editPaymentForm, transfer_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Status Verifikasi</label>
                <select
                  value={editPaymentForm.status}
                  onChange={(e) =>
                    setEditPaymentForm({
                      ...editPaymentForm,
                      status: e.target.value as PaymentTransaction['status'],
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="awaiting_verification">Menunggu Verifikasi</option>
                  <option value="verified">Terverifikasi</option>
                  <option value="rejected">Ditolak</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Nama Pengirim</label>
                <input
                  type="text"
                  required
                  value={editPaymentForm.sender_name}
                  onChange={(e) => setEditPaymentForm({ ...editPaymentForm, sender_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Metode / Rekening Bank</label>
                <input
                  type="text"
                  required
                  value={editPaymentForm.bank_method}
                  onChange={(e) => setEditPaymentForm({ ...editPaymentForm, bank_method: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Catatan Koreksi / Penolakan</label>
              <input
                type="text"
                value={editPaymentForm.correction_note}
                onChange={(e) => setEditPaymentForm({ ...editPaymentForm, correction_note: e.target.value })}
                placeholder="Catatan perubahan (opsional)"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <FileUploadButton
                authToken={authToken}
                accept="image/*,.pdf"
                uploadedUrl={editPaymentForm.proof_url}
                previewAlt="Preview Bukti Transfer"
                label={editPaymentForm.proof_url ? 'Ganti Bukti Transfer' : 'Upload Bukti Transfer'}
                onUploaded={(url) => setEditPaymentForm({ ...editPaymentForm, proof_url: url })}
                onRemove={() => setEditPaymentForm({ ...editPaymentForm, proof_url: '' })}
              />
              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => setEditPayment(null)}
                  className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  data-testid="save-payment-edit-btn"
                  className="px-4 py-2 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </div>
          </form>
        )}
      </ResponsiveModal>

      {/* Super Admin Edit Refund Modal */}
      <ResponsiveModal
        open={Boolean(editRefund)}
        onClose={() => setEditRefund(null)}
        title={editRefund ? `Edit Refund ${editRefund.refund_code}` : ''}
        subtitle={editRefund ? `${editRefund.booking_code} · ${editRefund.customer_name}` : undefined}
        maxWidthClass="max-w-lg"
      >
        {editRefund && (
          <form onSubmit={handleSaveRefundEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Nominal Refund (IDR)</label>
                <input
                  type="number"
                  required
                  min={1000}
                  value={editRefundForm.amount}
                  onChange={(e) => setEditRefundForm({ ...editRefundForm, amount: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Status Refund</label>
                <select
                  value={editRefundForm.status}
                  onChange={(e) =>
                    setEditRefundForm({ ...editRefundForm, status: e.target.value as RefundRecord['status'] })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="processing">Diproses</option>
                  <option value="completed">Selesai (Refunded)</option>
                  <option value="rejected">Ditolak</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Rekening Tujuan</label>
              <input
                type="text"
                required
                value={editRefundForm.bank_destination}
                onChange={(e) => setEditRefundForm({ ...editRefundForm, bank_destination: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Alasan Refund</label>
              <textarea
                rows={2}
                required
                value={editRefundForm.reason}
                onChange={(e) => setEditRefundForm({ ...editRefundForm, reason: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditRefund(null)}
                className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer"
              >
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
        title={deleteTarget?.kind === 'payment' ? 'Hapus Transaksi Pembayaran' : 'Hapus Data Refund'}
        itemLabel={
          deleteTarget?.kind === 'payment'
            ? `${deleteTarget.item.payment_code} (${formatIdr(deleteTarget.item.amount)})`
            : deleteTarget?.kind === 'refund'
              ? `${deleteTarget.item.refund_code} (${formatIdr(deleteTarget.item.amount)})`
              : undefined
        }
        description="Data akan dihapus permanen dari sistem dan ledger pembayaran booking terkait akan dihitung ulang secara otomatis."
      />

      <InvoiceReceiptModal
        booking={invoiceBooking}
        payments={payments}
        banks={banks}
        onClose={() => setInvoiceBooking(null)}
      />
    </div>
  );
}
