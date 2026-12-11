import { useMemo, useState } from 'react';
import {
  Download,
  FileText,
  MessageCircle,
  QrCode,
  Receipt,
  Search,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import type {
  Booking,
  BookingStatus,
  ETicket,
  PaymentBankAccount,
  PaymentTransaction,
} from '../../types';
import {
  BOOKING_STATUS_ORDER,
  BOOKING_STATUS_STYLE,
  buildWhatsAppLink,
  formatIdr,
} from '../../utils/validation';
import { getStatusLabel } from '../../utils/i18n';
import {
  canIssueETicket,
  PAYMENT_STATUS_LABEL_ID,
  PAYMENT_STATUS_STYLE,
} from '../../utils/travelSystem';
import { InvoiceReceiptModal } from '../common/InvoiceReceiptModal';
import { ConfirmDeleteModal } from '../common/ResponsiveModal';

interface Props {
  bookings: Booking[];
  payments?: PaymentTransaction[];
  tickets?: ETicket[];
  banks?: PaymentBankAccount[];
  authToken: string;
  canExport: boolean;
  onIssueTicket?: (bookingId: number) => Promise<void>;
  onRefresh: () => Promise<void>;
}

export function AdminBookingsTab({
  bookings,
  payments = [],
  tickets = [],
  banks = [],
  authToken,
  canExport,
  onIssueTicket,
  onRefresh,
}: Props) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'public' | 'guest' | 'agent' | 'admin'>('all');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [invoiceBooking, setInvoiceBooking] = useState<Booking | null>(null);
  const [rejectTarget, setRejectTarget] = useState<Booking | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [busyId, setBusyId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Booking | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const issuedBookingIds = useMemo(() => new Set(tickets.map((t) => t.booking_id)), [tickets]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (sourceFilter !== 'all' && (b.source || 'public') !== sourceFilter) return false;
      if (q) {
        const hay = `${b.booking_code} ${b.full_name} ${b.email} ${b.service_name} ${b.country} ${b.agent_name || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bookings, search, statusFilter, sourceFilter]);

  const handleStatusChange = async (id: number, status: BookingStatus) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/bookings/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        await onRefresh();
        if (selectedBooking?.id === id) {
          const json = await res.json();
          setSelectedBooking(json.booking);
        }
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleRejectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectTarget || !rejectReason.trim()) return;
    setBusyId(rejectTarget.id);
    try {
      const res = await fetch(`/api/admin/bookings/${rejectTarget.id}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ reason: rejectReason }),
      });
      if (res.ok) {
        setFeedback(`Booking ${rejectTarget.booking_code} ditolak dan kursi jadwal dilepaskan.`);
        setRejectTarget(null);
        setRejectReason('');
        await onRefresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleAddNote = async (bookingId: number) => {
    if (!noteInput.trim()) return;
    const res = await fetch(`/api/admin/bookings/${bookingId}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ note: noteInput }),
    });
    if (res.ok) {
      const json = await res.json();
      setSelectedBooking(json.booking);
      setNoteInput('');
      await onRefresh();
    }
  };

  const handleDelete = (booking: Booking) => {
    setDeleteTarget(booking);
  };

  const confirmDeleteBooking = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/bookings/${deleteTarget.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (selectedBooking?.id === deleteTarget.id) setSelectedBooking(null);
      setDeleteTarget(null);
      await onRefresh();
    } finally {
      setDeleting(false);
    }
  };

  const handleExportCsv = async () => {
    const res = await fetch('/api/admin/bookings/export/csv', {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'travelerspapua-bookings.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const sourceLabel = (b: Booking) => {
    if (b.source === 'agent') return `Agent: ${b.agent_name || 'Mitra'}`;
    if (b.source === 'guest') return 'Portal Tamu';
    if (b.source === 'admin') return 'Input Admin';
    return 'Website Publik';
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Manajemen Booking & Peserta</h2>
          <p className="text-xs text-slate-500">
            Pantau booking dari Website Publik, Portal Tamu, dan Agent Travel. Kelola konfirmasi, tagihan DP/pelunasan, dan penerbitan E-Ticket.
          </p>
        </div>

        {canExport && (
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#123B67] bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer self-start"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV / Excel</span>
          </button>
        )}
      </div>

      {feedback && (
        <p className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs font-medium text-[#123B67]">
          {feedback}
        </p>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode booking, nama tamu, layanan, agent, atau negara..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
          />
        </div>
        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value as typeof sourceFilter)}
          aria-label="Filter sumber booking"
          className="px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white text-[#123B67]"
        >
          <option value="all">Semua Sumber</option>
          <option value="guest">Portal Tamu</option>
          <option value="agent">Agent Travel</option>
          <option value="public">Website Publik</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | BookingStatus)}
          aria-label="Filter status booking"
          className="px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white text-[#123B67]"
        >
          <option value="all">Semua Status ({bookings.length})</option>
          {BOOKING_STATUS_ORDER.map((st) => (
            <option key={st} value={st}>
              {getStatusLabel(st, 'id')}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="py-3 px-4 font-semibold">Kode & Sumber</th>
              <th className="py-3 px-4 font-semibold">Pelanggan</th>
              <th className="py-3 px-4 font-semibold">Layanan & Jadwal</th>
              <th className="py-3 px-4 font-semibold text-right">Tagihan & Bayar</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-slate-500">
                  Belum ada data booking yang cocok.
                </td>
              </tr>
            ) : (
              filtered.map((b) => {
                const stStyle = BOOKING_STATUS_STYLE[b.status] || BOOKING_STATUS_STYLE.pending;
                const payStyle = PAYMENT_STATUS_STYLE[b.payment_status || 'unpaid'];
                const ticketCheck = canIssueETicket(b);
                const hasTicket = issuedBookingIds.has(b.id);
                const waUrl = buildWhatsAppLink(
                  b.whatsapp,
                  `Halo ${b.full_name}, kami dari Travelerspapua mengonfirmasi permintaan booking ${b.booking_code} (${b.service_name}).`
                );
                return (
                  <tr key={b.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-4 whitespace-nowrap">
                      <p className="font-mono font-semibold text-[#123B67] tabular-nums">{b.booking_code}</p>
                      <p className="text-[11px] text-[#1687C9] font-medium">{sourceLabel(b)}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#123B67]">
                        {b.full_name} <span className="font-mono text-slate-500">({b.guests_count} org)</span>
                      </p>
                      <p className="text-[11px] text-slate-500">{b.email} · {b.country}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="max-w-[200px] truncate text-slate-700 font-medium" title={b.service_name}>
                        {b.service_name}
                      </p>
                      <p className="font-mono text-[11px] tabular-nums text-slate-500">
                        {b.arrival_date} → {b.departure_date}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                      <p className="font-bold text-[#123B67]">{formatIdr(b.total_amount)}</p>
                      <p className="text-[11px] text-emerald-700">Masuk: {formatIdr(b.paid_amount)}</p>
                      <span className={`inline-block mt-0.5 px-1.5 py-0.5 rounded border text-[10px] font-sans font-semibold ${payStyle}`}>
                        {PAYMENT_STATUS_LABEL_ID[b.payment_status || 'unpaid']}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={b.status}
                        disabled={busyId === b.id}
                        aria-label={`Ubah status ${b.booking_code}`}
                        onChange={(e) => handleStatusChange(b.id, e.target.value as BookingStatus)}
                        className={`px-2 py-1 text-[11px] font-semibold rounded-md border ${stStyle.bg} ${stStyle.text}`}
                      >
                        {BOOKING_STATUS_ORDER.map((st) => (
                          <option key={st} value={st}>
                            {getStatusLabel(st, 'id')}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setSelectedBooking(b)}
                          title="Detail & Peserta"
                          aria-label={`Detail ${b.booking_code}`}
                          className="p-1.5 rounded-md text-[#123B67] hover:bg-slate-100 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setInvoiceBooking(b)}
                          title="Invoice & Kuitansi"
                          aria-label={`Invoice ${b.booking_code}`}
                          className="p-1.5 rounded-md text-[#1687C9] hover:bg-sky-50 cursor-pointer"
                        >
                          <Receipt className="w-3.5 h-3.5" />
                        </button>
                        {onIssueTicket && !hasTicket && ticketCheck.allowed && (
                          <button
                            type="button"
                            onClick={() => onIssueTicket(b.id)}
                            title="Terbitkan E-Ticket"
                            className="p-1.5 rounded-md text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {b.status !== 'rejected' && b.status !== 'cancelled' && (
                          <button
                            type="button"
                            onClick={() => {
                              setRejectTarget(b);
                              setRejectReason('');
                            }}
                            title="Tolak dengan Alasan"
                            className="p-1.5 rounded-md text-amber-700 hover:bg-amber-50 cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${b.full_name}`}
                          className="p-1.5 rounded-md text-emerald-700 hover:bg-emerald-50"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDelete(b)}
                          aria-label={`Hapus ${b.booking_code}`}
                          className="p-1.5 rounded-md text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Booking Detail, Participants & Notes Modal */}
      {selectedBooking && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedBooking(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B67]/50 p-2.5 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[calc(100dvh-1.25rem)] sm:max-h-[88dvh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto text-xs"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 sm:px-6 py-3.5 sm:py-4 shrink-0 bg-[#F8FAFC]">
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold text-[#1687C9]">
                  {selectedBooking.booking_code} · {sourceLabel(selectedBooking)}
                </p>
                <h3 className="text-sm sm:text-base font-bold text-[#123B67] truncate">{selectedBooking.full_name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                aria-label="Tutup detail booking"
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#123B67] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-3.5 sm:p-4 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-500 block">Layanan</span>
                  <span className="font-semibold text-[#123B67]">{selectedBooking.service_name}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">WhatsApp / Email</span>
                  <span className="font-mono text-[#123B67] break-all">{selectedBooking.whatsapp}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Jadwal</span>
                  <span className="font-mono text-[#123B67]">{selectedBooking.arrival_date} s/d {selectedBooking.departure_date}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Total Tagihan</span>
                  <span className="font-mono font-bold text-[#123B67]">{formatIdr(selectedBooking.total_amount)}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Sudah Dibayar</span>
                  <span className="font-mono font-bold text-emerald-700">{formatIdr(selectedBooking.paid_amount)}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Sisa Tagihan</span>
                  <span className="font-mono font-bold text-amber-700">{formatIdr(selectedBooking.remaining_amount)}</span>
                </div>
              </div>

              {selectedBooking.participants && selectedBooking.participants.length > 0 && (
                <div className="space-y-1.5">
                  <p className="font-bold text-[#123B67]">Daftar Peserta ({selectedBooking.participants.length})</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedBooking.participants.map((p, idx) => (
                      <div key={p.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-white">
                        <p className="font-semibold text-[#123B67]">{idx + 1}. {p.full_name}</p>
                        <p className="text-[11px] text-slate-500">
                          {p.age_group === 'child' ? 'Anak' : 'Dewasa'} · {p.identity_type} {p.identity_number || '-'}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedBooking.rejection_reason && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800">
                  <strong>Alasan Penolakan:</strong> {selectedBooking.rejection_reason}
                </div>
              )}

              {selectedBooking.special_request && (
                <div className="space-y-1">
                  <span className="font-semibold text-[#123B67]">Permintaan Khusus:</span>
                  <p className="text-slate-700 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    {selectedBooking.special_request}
                  </p>
                </div>
              )}

              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <h4 className="font-bold text-[#123B67]">Catatan Internal Admin</h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {(selectedBooking.notes || []).length === 0 ? (
                    <p className="text-slate-500">Belum ada catatan admin.</p>
                  ) : (
                    (selectedBooking.notes || []).map((n) => (
                      <div key={n.id} className="p-2.5 rounded-lg bg-sky-50/70 border border-sky-100">
                        <p className="text-[#123B67]">{n.note}</p>
                        <p className="text-[10px] text-slate-500 mt-1">
                          {n.author_name} · {new Date(n.created_at).toLocaleString('id-ID')}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Tambah catatan koordinasi mitra..."
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddNote(selectedBooking.id)}
                    className="px-4 py-2 font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg cursor-pointer shrink-0"
                  >
                    Simpan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reject Booking Reason Modal */}
      {rejectTarget && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setRejectTarget(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1526]/60 p-2.5 sm:p-4 overflow-y-auto"
        >
          <form
            onSubmit={handleRejectSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[calc(100dvh-1.25rem)] flex flex-col bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4 text-xs my-auto overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#123B67]">Tolak Booking {rejectTarget.booking_code}</h3>
              <button type="button" onClick={() => setRejectTarget(null)} className="p-1 text-slate-400 cursor-pointer shrink-0">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-slate-500">
              Jika booking ditolak, kuota kursi jadwal akan otomatis dikembalikan dan tamu/agent menerima notifikasi.
            </p>
            <textarea
              rows={3}
              required
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Tuliskan alasan penolakan (contoh: cuaca tidak mendukung / jadwal penuh)..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => setRejectTarget(null)} className="px-3 py-2 rounded-lg border border-slate-200 cursor-pointer">
                Batal
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-rose-600 text-white font-semibold cursor-pointer">
                Tolak Booking
              </button>
            </div>
          </form>
        </div>
      )}

      <InvoiceReceiptModal
        booking={invoiceBooking}
        payments={payments}
        banks={banks}
        onClose={() => setInvoiceBooking(null)}
      />

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        onClose={() => !deleting && setDeleteTarget(null)}
        onConfirm={confirmDeleteBooking}
        title="Hapus Booking"
        itemLabel={deleteTarget ? `${deleteTarget.booking_code} · ${deleteTarget.full_name}` : undefined}
        description="Hapus permanen booking ini beserta riwayat catatannya?"
        busy={deleting}
      />
    </div>
  );
}
