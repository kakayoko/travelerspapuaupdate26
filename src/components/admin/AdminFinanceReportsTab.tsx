import React, { useState } from 'react';
import { FilePlus2, Lock, Pencil, Plus, Receipt, RefreshCw, Trash2, TrendingUp } from 'lucide-react';
import type { ApprovalStatus, DashboardStats, ExpenseRecord, Service, TripReport } from '../../types';
import { formatIdr } from '../../utils/validation';
import { FileUploadButton } from './FileUploadButton';
import { ConfirmDeleteModal, ResponsiveModal } from '../common/ResponsiveModal';

export function AdminFinanceReportsTab({
  stats,
  expenses,
  reports,
  services,
  authToken,
  isSuperAdmin,
  onRefresh,
}: {
  stats: DashboardStats | null;
  expenses: ExpenseRecord[];
  reports: TripReport[];
  services: Service[];
  authToken: string;
  isSuperAdmin: boolean;
  onRefresh: () => Promise<void>;
}) {
  const [subTab, setSubTab] = useState<'reports' | 'expenses'>('reports');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [editingReport, setEditingReport] = useState<TripReport | null>(null);

  // Super Admin Edit & Delete Modals
  const [superEditReport, setSuperEditReport] = useState<TripReport | null>(null);
  const [superRepForm, setSuperRepForm] = useState({
    report_type: 'trip' as TripReport['report_type'],
    title: '',
    period_label: '',
    service_name: '',
    departure_date: '',
    guide_name: '',
    total_participants: 0,
    total_bookings: 0,
    total_revenue: 0,
    total_expense: 0,
    execution_status: 'completed' as TripReport['execution_status'],
    summary_notes: '',
    field_issues: '',
    attachment_url: '',
    approval_status: 'pending' as ApprovalStatus,
    is_locked: false,
    revision_note: '',
  });
  const [editExpense, setEditExpense] = useState<ExpenseRecord | null>(null);
  const [editExpForm, setEditExpForm] = useState({
    category: 'other' as ExpenseRecord['category'],
    title: '',
    service_name: '',
    expense_date: '',
    amount: 0,
    receipt_url: '',
    notes: '',
    approval_status: 'pending' as ApprovalStatus,
    approval_note: '',
  });
  const [deleteTarget, setDeleteTarget] = useState<
    | { kind: 'report'; item: TripReport }
    | { kind: 'expense'; item: ExpenseRecord }
    | null
  >(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const [expForm, setExpForm] = useState({
    category: 'boat_fuel' as ExpenseRecord['category'],
    title: '',
    service_name: '',
    expense_date: new Date().toISOString().slice(0, 10),
    amount: '',
    receipt_url: '',
    notes: '',
  });

  const [repForm, setRepForm] = useState({
    report_type: 'trip' as TripReport['report_type'],
    title: '',
    period_label: new Date().toISOString().slice(0, 7),
    service_name: services[0]?.name || '',
    departure_date: new Date().toISOString().slice(0, 10),
    guide_name: '',
    total_participants: '0',
    total_bookings: '0',
    total_revenue: '0',
    total_expense: '0',
    execution_status: 'completed' as TripReport['execution_status'],
    summary_notes: '',
    field_issues: '',
    attachment_url: '',
    revision_note: '',
  });

  const handleExpenseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/admin/expenses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...expForm,
        amount: Number(expForm.amount),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal mencatat pengeluaran.' });
      return;
    }
    setFeedback({
      type: 'success',
      text: `Pengeluaran ${json.expense?.expense_code} berhasil dicatat${isSuperAdmin ? '.' : ' & dikirim untuk persetujuan Super Admin.'}`,
    });
    setExpForm({
      category: 'boat_fuel',
      title: '',
      service_name: '',
      expense_date: new Date().toISOString().slice(0, 10),
      amount: '',
      receipt_url: '',
      notes: '',
    });
    await onRefresh();
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const url = editingReport ? `/api/admin/reports/${editingReport.id}` : '/api/admin/reports';
    const method = editingReport ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...repForm,
        total_participants: Number(repForm.total_participants),
        total_bookings: Number(repForm.total_bookings),
        total_revenue: Number(repForm.total_revenue),
        total_expense: Number(repForm.total_expense),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal menyimpan laporan.' });
      return;
    }
    setFeedback({
      type: 'success',
      text: editingReport
        ? `Revisi laporan ${editingReport.report_code} dikirim ulang ke Super Admin.`
        : `Laporan ${json.report?.report_code} berhasil dikirim untuk review Super Admin.`,
    });
    setEditingReport(null);
    setRepForm({
      report_type: 'trip',
      title: '',
      period_label: new Date().toISOString().slice(0, 7),
      service_name: services[0]?.name || '',
      departure_date: new Date().toISOString().slice(0, 10),
      guide_name: '',
      total_participants: '0',
      total_bookings: '0',
      total_revenue: '0',
      total_expense: '0',
      execution_status: 'completed',
      summary_notes: '',
      field_issues: '',
      attachment_url: '',
      revision_note: '',
    });
    await onRefresh();
  };

  const openSuperEditReport = (r: TripReport) => {
    setSuperEditReport(r);
    setSuperRepForm({
      report_type: r.report_type,
      title: r.title,
      period_label: r.period_label,
      service_name: r.service_name || '',
      departure_date: r.departure_date || '',
      guide_name: r.guide_name || '',
      total_participants: r.total_participants,
      total_bookings: r.total_bookings,
      total_revenue: r.total_revenue,
      total_expense: r.total_expense,
      execution_status: r.execution_status,
      summary_notes: r.summary_notes,
      field_issues: r.field_issues,
      attachment_url: r.attachment_url,
      approval_status: r.approval_status,
      is_locked: r.is_locked,
      revision_note: '',
    });
  };

  const handleSaveSuperReportEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!superEditReport) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/reports/${superEditReport.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...superRepForm,
        total_participants: Number(superRepForm.total_participants),
        total_bookings: Number(superRepForm.total_bookings),
        total_revenue: Number(superRepForm.total_revenue),
        total_expense: Number(superRepForm.total_expense),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal memperbarui laporan.' });
      return;
    }
    setFeedback({ type: 'success', text: `Laporan ${superEditReport.report_code} berhasil diperbarui.` });
    setSuperEditReport(null);
    await onRefresh();
  };

  const openEditExpense = (exp: ExpenseRecord) => {
    setEditExpense(exp);
    setEditExpForm({
      category: exp.category,
      title: exp.title,
      service_name: exp.service_name || '',
      expense_date: exp.expense_date,
      amount: exp.amount,
      receipt_url: exp.receipt_url,
      notes: exp.notes,
      approval_status: exp.approval_status,
      approval_note: exp.approval_note || '',
    });
  };

  const handleSaveExpenseEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editExpense) return;
    setFeedback(null);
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
    setFeedback(null);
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
            ? `Laporan ${deleteTarget.item.report_code} berhasil dihapus.`
            : `Pengeluaran ${deleteTarget.item.expense_code} berhasil dihapus.`,
      });
      setDeleteTarget(null);
      await onRefresh();
    } finally {
      setDeleteBusy(false);
    }
  };

  const fin = stats?.financial;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Laporan Operasional, Trip & Keuangan</h2>
          <p className="text-xs text-slate-500">
            Susun laporan trip, booking, keuangan, atau pengeluaran operasional untuk disetujui Super Admin.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubTab('reports')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'reports' ? 'bg-[#123B67] text-white' : 'bg-white border border-slate-200 text-[#123B67]'
            }`}
          >
            Laporan Admin ({reports.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('expenses')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              subTab === 'expenses' ? 'bg-[#123B67] text-white' : 'bg-white border border-slate-200 text-[#123B67]'
            }`}
          >
            Pengeluaran Operasional ({expenses.length})
          </button>
        </div>
      </div>

      {fin && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="p-4 bg-white border border-slate-200 rounded-xl">
            <p className="text-[11px] text-slate-500">Pembayaran Masuk Terverifikasi</p>
            <p className="text-xl font-extrabold font-mono text-emerald-700 mt-1 tabular-nums">
              {formatIdr(fin.verified_cash_in)}
            </p>
          </div>
          <div className="p-4 bg-white border border-slate-200 rounded-xl">
            <p className="text-[11px] text-slate-500">Pengeluaran Disetujui</p>
            <p className="text-xl font-extrabold font-mono text-rose-700 mt-1 tabular-nums">
              {formatIdr(fin.approved_expenses)}
            </p>
          </div>
          <div className="p-4 bg-white border border-slate-200 rounded-xl">
            <p className="text-[11px] text-slate-500">Komisi Agent Tercatat</p>
            <p className="text-xl font-extrabold font-mono text-[#1687C9] mt-1 tabular-nums">
              {formatIdr(fin.total_commissions)}
            </p>
          </div>
          <div className="p-4 bg-[#0B1526] text-white border border-slate-800 rounded-xl">
            <p className="text-[11px] text-sky-200 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-emerald-400" />
              <span>Estimasi Laba Bersih</span>
            </p>
            <p className="text-xl font-extrabold font-mono text-emerald-300 mt-1 tabular-nums">
              {formatIdr(fin.net_operating_profit)}
            </p>
          </div>
        </div>
      )}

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

      {subTab === 'reports' ? (
        <div className="space-y-6">
          <form onSubmit={handleReportSubmit} className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-[#123B67] flex items-center gap-1.5">
                <FilePlus2 className="w-4 h-4 text-[#1687C9]" />
                <span>
                  {editingReport ? `Revisi Laporan ${editingReport.report_code}` : 'Buat Laporan Baru untuk Super Admin'}
                </span>
              </h3>
              {editingReport && (
                <button
                  type="button"
                  onClick={() => setEditingReport(null)}
                  className="text-slate-500 hover:text-[#123B67] cursor-pointer"
                >
                  Batalkan Revisi
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Jenis Laporan</label>
                <select
                  value={repForm.report_type}
                  onChange={(e) => setRepForm({ ...repForm, report_type: e.target.value as TripReport['report_type'] })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="trip">Laporan Trip / Keberangkatan</option>
                  <option value="booking">Laporan Booking</option>
                  <option value="financial">Laporan Keuangan</option>
                  <option value="agent">Laporan Performa Agent</option>
                </select>
              </div>
              <div className="lg:col-span-2">
                <label className="block font-semibold text-[#123B67] mb-1">Judul Laporan</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Laporan Operasional Trip Piaynemo Batch #1"
                  value={repForm.title}
                  onChange={(e) => setRepForm({ ...repForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Periode (YYYY-MM)</label>
                <input
                  type="text"
                  value={repForm.period_label}
                  onChange={(e) => setRepForm({ ...repForm, period_label: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Peserta</label>
                <input
                  type="number"
                  value={repForm.total_participants}
                  onChange={(e) => setRepForm({ ...repForm, total_participants: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Total Pendapatan (IDR)</label>
                <input
                  type="number"
                  value={repForm.total_revenue}
                  onChange={(e) => setRepForm({ ...repForm, total_revenue: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Total Pengeluaran (IDR)</label>
                <input
                  type="number"
                  value={repForm.total_expense}
                  onChange={(e) => setRepForm({ ...repForm, total_expense: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Status Pelaksanaan</label>
                <select
                  value={repForm.execution_status}
                  onChange={(e) => setRepForm({ ...repForm, execution_status: e.target.value as TripReport['execution_status'] })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="completed">Selesai Lancar</option>
                  <option value="ongoing">Sedang Berjalan</option>
                  <option value="scheduled">Terjadwal</option>
                  <option value="incident">Ada Catatan Lapangan</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Ringkasan Laporan</label>
                <textarea
                  rows={3}
                  required
                  value={repForm.summary_notes}
                  onChange={(e) => setRepForm({ ...repForm, summary_notes: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Kendala Lapangan / Catatan Revisi</label>
                <textarea
                  rows={3}
                  value={editingReport ? repForm.revision_note : repForm.field_issues}
                  onChange={(e) =>
                    editingReport
                      ? setRepForm({ ...repForm, revision_note: e.target.value })
                      : setRepForm({ ...repForm, field_issues: e.target.value })
                  }
                  placeholder={editingReport ? 'Jelaskan perbaikan revisi yang dilakukan...' : 'Opsional: kendala cuaca, dermaga, dll.'}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <FileUploadButton
                authToken={authToken}
                accept="image/*,.pdf"
                label={repForm.attachment_url ? 'Lampiran Terunggah' : 'Upload Lampiran Laporan'}
                onUploaded={(url) => setRepForm({ ...repForm, attachment_url: url })}
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer"
              >
                {editingReport ? 'Kirim Revisi Laporan' : 'Kirim Laporan ke Super Admin'}
              </button>
            </div>
          </form>

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="py-3 px-4 font-semibold">Kode & Jenis</th>
                  <th className="py-3 px-4 font-semibold">Judul & Pembuat</th>
                  <th className="py-3 px-4 font-semibold text-right">Pendapatan / Biaya</th>
                  <th className="py-3 px-4 font-semibold">Status Persetujuan</th>
                  <th className="py-3 px-4 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reports.map((r) => (
                  <tr key={r.id}>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <p className="font-mono font-bold text-[#123B67]">{r.report_code}</p>
                      <p className="font-mono text-[10px] uppercase text-slate-500">{r.report_type}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#123B67]">{r.title}</p>
                      <p className="text-[11px] text-slate-500">
                        Oleh {r.created_by_name} · {r.period_label}
                      </p>
                      {r.review_note && (
                        <p className="text-[11px] text-amber-800 mt-0.5">Review: {r.review_note}</p>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                      <p className="text-emerald-700 font-semibold">{formatIdr(r.total_revenue)}</p>
                      <p className="text-rose-600 text-[11px]">{formatIdr(r.total_expense)}</p>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-semibold ${
                          r.approval_status === 'approved'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : r.approval_status === 'revision_requested'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : r.approval_status === 'rejected'
                                ? 'bg-rose-50 text-rose-700 border-rose-200'
                                : 'bg-sky-50 text-[#123B67] border-sky-200'
                        }`}
                      >
                        {r.is_locked && <Lock className="w-3 h-3" />}
                        <span>{r.approval_status}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {!r.is_locked && !isSuperAdmin && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingReport(r);
                              setRepForm({
                                report_type: r.report_type,
                                title: r.title,
                                period_label: r.period_label,
                                service_name: r.service_name || '',
                                departure_date: r.departure_date || '',
                                guide_name: r.guide_name || '',
                                total_participants: String(r.total_participants),
                                total_bookings: String(r.total_bookings),
                                total_revenue: String(r.total_revenue),
                                total_expense: String(r.total_expense),
                                execution_status: r.execution_status,
                                summary_notes: r.summary_notes,
                                field_issues: r.field_issues,
                                attachment_url: r.attachment_url,
                                revision_note: '',
                              });
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-semibold cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>Revisi</span>
                          </button>
                        )}
                        {isSuperAdmin && (
                          <>
                            <button
                              type="button"
                              onClick={() => openSuperEditReport(r)}
                              data-testid={`edit-report-${r.id}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-sky-200 bg-sky-50 text-[#123B67] hover:bg-[#1687C9] hover:text-white font-semibold cursor-pointer transition-colors"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget({ kind: 'report', item: r })}
                              data-testid={`delete-report-${r.id}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white font-semibold cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Hapus</span>
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <form onSubmit={handleExpenseSubmit} className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-4 text-xs">
            <h3 className="font-bold text-[#123B67] flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-[#1687C9]" />
              <span>Catat Pengeluaran Operasional</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <select
                value={expForm.category}
                onChange={(e) => setExpForm({ ...expForm, category: e.target.value as ExpenseRecord['category'] })}
                className="px-3 py-2 border border-slate-300 rounded-lg bg-white"
              >
                <option value="boat_fuel">BBM & Operasional Speedboat</option>
                <option value="homestay_partner">Setoran Mitra Homestay</option>
                <option value="guide_fee">Honor Pemandu / Guide</option>
                <option value="port_retribution">Retribusi Dermaga / BLUD</option>
                <option value="marketing">Pemasaran</option>
                <option value="office">Operasional Kantor</option>
                <option value="other">Lainnya</option>
              </select>
              <input
                type="text"
                required
                placeholder="Keterangan Pengeluaran"
                value={expForm.title}
                onChange={(e) => setExpForm({ ...expForm, title: e.target.value })}
                className="px-3 py-2 border border-slate-300 rounded-lg"
              />
              <input
                type="number"
                required
                min={1000}
                placeholder="Nominal (IDR)"
                value={expForm.amount}
                onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })}
                className="px-3 py-2 border border-slate-300 rounded-lg font-mono"
              />
              <input
                type="date"
                required
                value={expForm.expense_date}
                onChange={(e) => setExpForm({ ...expForm, expense_date: e.target.value })}
                className="px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <FileUploadButton
                authToken={authToken}
                accept="image/*,.pdf"
                label={expForm.receipt_url ? 'Nota Terunggah' : 'Upload Foto Nota (opsional)'}
                onUploaded={(url) => setExpForm({ ...expForm, receipt_url: url })}
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer"
              >
                <Receipt className="w-3.5 h-3.5" />
                <span>Simpan Pengeluaran</span>
              </button>
            </div>
          </form>

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="py-3 px-4 font-semibold">Kode & Tanggal</th>
                  <th className="py-3 px-4 font-semibold">Keterangan</th>
                  <th className="py-3 px-4 font-semibold text-right">Nominal</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  {isSuperAdmin && <th className="py-3 px-4 font-semibold text-right">Aksi</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {expenses.map((e) => (
                  <tr key={e.id}>
                    <td className="py-3 px-4 font-mono whitespace-nowrap">
                      <p className="font-bold text-[#123B67]">{e.expense_code}</p>
                      <p className="text-[11px] text-slate-500">{e.expense_date}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#123B67]">{e.title}</p>
                      <p className="text-[11px] text-slate-500">
                        {e.category} · oleh {e.created_by_name}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-rose-700 tabular-nums whitespace-nowrap">
                      {formatIdr(e.amount)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${
                          e.approval_status === 'approved'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : e.approval_status === 'rejected'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {e.approval_status}
                      </span>
                    </td>
                    {isSuperAdmin && (
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditExpense(e)}
                            data-testid={`edit-expense-${e.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-sky-200 bg-sky-50 text-[#123B67] hover:bg-[#1687C9] hover:text-white font-semibold cursor-pointer transition-colors"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget({ kind: 'expense', item: e })}
                            data-testid={`delete-expense-${e.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white font-semibold cursor-pointer transition-colors"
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
        </div>
      )}

      {/* Super Admin Edit Report Modal */}
      <ResponsiveModal
        open={Boolean(superEditReport)}
        onClose={() => setSuperEditReport(null)}
        title={superEditReport ? `Edit Laporan ${superEditReport.report_code}` : ''}
        subtitle={superEditReport ? `Dibuat oleh ${superEditReport.created_by_name}` : undefined}
        maxWidthClass="max-w-2xl"
      >
        {superEditReport && (
          <form onSubmit={handleSaveSuperReportEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Jenis Laporan</label>
                <select
                  value={superRepForm.report_type}
                  onChange={(e) =>
                    setSuperRepForm({ ...superRepForm, report_type: e.target.value as TripReport['report_type'] })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="trip">Laporan Trip / Keberangkatan</option>
                  <option value="booking">Laporan Booking</option>
                  <option value="financial">Laporan Keuangan</option>
                  <option value="agent">Laporan Performa Agent</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Periode</label>
                <input
                  type="text"
                  required
                  value={superRepForm.period_label}
                  onChange={(e) => setSuperRepForm({ ...superRepForm, period_label: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-[#123B67] mb-1">Judul Laporan</label>
                <input
                  type="text"
                  required
                  value={superRepForm.title}
                  onChange={(e) => setSuperRepForm({ ...superRepForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Peserta</label>
                <input
                  type="number"
                  min={0}
                  value={superRepForm.total_participants}
                  onChange={(e) => setSuperRepForm({ ...superRepForm, total_participants: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Total Booking</label>
                <input
                  type="number"
                  min={0}
                  value={superRepForm.total_bookings}
                  onChange={(e) => setSuperRepForm({ ...superRepForm, total_bookings: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Total Pendapatan (IDR)</label>
                <input
                  type="number"
                  min={0}
                  value={superRepForm.total_revenue}
                  onChange={(e) => setSuperRepForm({ ...superRepForm, total_revenue: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Total Pengeluaran (IDR)</label>
                <input
                  type="number"
                  min={0}
                  value={superRepForm.total_expense}
                  onChange={(e) => setSuperRepForm({ ...superRepForm, total_expense: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Status Pelaksanaan</label>
                <select
                  value={superRepForm.execution_status}
                  onChange={(e) =>
                    setSuperRepForm({
                      ...superRepForm,
                      execution_status: e.target.value as TripReport['execution_status'],
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="completed">Selesai Lancar</option>
                  <option value="ongoing">Sedang Berjalan</option>
                  <option value="scheduled">Terjadwal</option>
                  <option value="incident">Ada Catatan Lapangan</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Status Persetujuan</label>
                <select
                  value={superRepForm.approval_status}
                  onChange={(e) => {
                    const nextStatus = e.target.value as ApprovalStatus;
                    setSuperRepForm({
                      ...superRepForm,
                      approval_status: nextStatus,
                      is_locked: nextStatus === 'approved',
                    });
                  }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="pending">Menunggu Review</option>
                  <option value="approved">Disetujui</option>
                  <option value="revision_requested">Perlu Revisi</option>
                  <option value="rejected">Ditolak</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Ringkasan Laporan</label>
              <textarea
                rows={3}
                required
                value={superRepForm.summary_notes}
                onChange={(e) => setSuperRepForm({ ...superRepForm, summary_notes: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Kendala Lapangan</label>
                <textarea
                  rows={2}
                  value={superRepForm.field_issues}
                  onChange={(e) => setSuperRepForm({ ...superRepForm, field_issues: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Catatan Perubahan (Audit)</label>
                <textarea
                  rows={2}
                  value={superRepForm.revision_note}
                  onChange={(e) => setSuperRepForm({ ...superRepForm, revision_note: e.target.value })}
                  placeholder="Opsional..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <FileUploadButton
                authToken={authToken}
                accept="image/*,.pdf"
                label={superRepForm.attachment_url ? 'Ganti Lampiran' : 'Upload Lampiran'}
                onUploaded={(url) => setSuperRepForm({ ...superRepForm, attachment_url: url })}
              />
              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => setSuperEditReport(null)}
                  className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  data-testid="save-report-edit-btn"
                  className="px-4 py-2 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </div>
          </form>
        )}
      </ResponsiveModal>

      {/* Super Admin Edit Expense Modal */}
      <ResponsiveModal
        open={Boolean(editExpense)}
        onClose={() => setEditExpense(null)}
        title={editExpense ? `Edit Pengeluaran ${editExpense.expense_code}` : ''}
        subtitle={editExpense ? `Input oleh ${editExpense.created_by_name}` : undefined}
        maxWidthClass="max-w-xl"
      >
        {editExpense && (
          <form onSubmit={handleSaveExpenseEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Kategori Biaya</label>
                <select
                  value={editExpForm.category}
                  onChange={(e) =>
                    setEditExpForm({ ...editExpForm, category: e.target.value as ExpenseRecord['category'] })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="boat_fuel">BBM & Operasional Speedboat</option>
                  <option value="homestay_partner">Setoran Mitra Homestay</option>
                  <option value="guide_fee">Honor Pemandu / Guide</option>
                  <option value="port_retribution">Retribusi Dermaga / BLUD</option>
                  <option value="marketing">Pemasaran</option>
                  <option value="office">Operasional Kantor</option>
                  <option value="other">Lainnya</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Tanggal Pengeluaran</label>
                <input
                  type="date"
                  required
                  value={editExpForm.expense_date}
                  onChange={(e) => setEditExpForm({ ...editExpForm, expense_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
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
                  required
                  min={1000}
                  value={editExpForm.amount}
                  onChange={(e) => setEditExpForm({ ...editExpForm, amount: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Status Persetujuan</label>
                <select
                  value={editExpForm.approval_status}
                  onChange={(e) =>
                    setEditExpForm({ ...editExpForm, approval_status: e.target.value as ApprovalStatus })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Disetujui</option>
                  <option value="revision_requested">Perlu Revisi</option>
                  <option value="rejected">Ditolak</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Catatan</label>
              <textarea
                rows={2}
                value={editExpForm.notes}
                onChange={(e) => setEditExpForm({ ...editExpForm, notes: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <FileUploadButton
                authToken={authToken}
                accept="image/*,.pdf"
                label={editExpForm.receipt_url ? 'Ganti Nota' : 'Upload Nota'}
                onUploaded={(url) => setEditExpForm({ ...editExpForm, receipt_url: url })}
              />
              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => setEditExpense(null)}
                  className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  data-testid="save-expense-edit-btn"
                  className="px-4 py-2 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </div>
          </form>
        )}
      </ResponsiveModal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        busy={deleteBusy}
        title={deleteTarget?.kind === 'report' ? 'Hapus Laporan Operasional' : 'Hapus Pengeluaran Operasional'}
        itemLabel={
          deleteTarget?.kind === 'report'
            ? `${deleteTarget.item.report_code} · ${deleteTarget.item.title}`
            : deleteTarget?.kind === 'expense'
              ? `${deleteTarget.item.expense_code} · ${formatIdr(deleteTarget.item.amount)}`
              : undefined
        }
        description="Data akan dihapus permanen dari sistem dan dicatat pada audit log Super Admin."
      />
    </div>
  );
}
