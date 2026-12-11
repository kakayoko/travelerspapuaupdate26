import React, { useState } from 'react';
import { CalendarDays, CheckCircle2, Pencil, Plus, QrCode, Ticket, Trash2, Users } from 'lucide-react';
import type { Booking, ETicket, Service, TicketCheckin, TripSchedule } from '../../types';
import { formatIdr } from '../../utils/validation';
import { canIssueETicket, PAYMENT_STATUS_LABEL_ID } from '../../utils/travelSystem';
import { ETicketQrModal } from '../common/ETicketQrModal';
import { ConfirmDeleteModal, ResponsiveModal } from '../common/ResponsiveModal';

export function AdminSchedulesTab({
  schedules,
  services,
  authToken,
  onRefresh,
}: {
  schedules: TripSchedule[];
  services: Service[];
  authToken: string;
  onRefresh: () => Promise<void>;
}) {
  const [form, setForm] = useState({
    service_id: services[0]?.id ? String(services[0].id) : '',
    departure_date: '',
    return_date: '',
    capacity: '12',
    adult_price_idr: '3500000',
    child_price_idr: '2500000',
    guide_name: 'Tim Lapangan Waisai',
    meeting_point: 'Dermaga Pelabuhan Waisai, Raja Ampat',
  });
  const [feedback, setFeedback] = useState<string | null>(null);
  const [deleteSched, setDeleteSched] = useState<TripSchedule | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/admin/schedules', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        ...form,
        service_id: Number(form.service_id),
        capacity: Number(form.capacity),
        adult_price_idr: Number(form.adult_price_idr),
        child_price_idr: Number(form.child_price_idr),
      }),
    });
    if (res.ok) {
      setFeedback('Jadwal keberangkatan trip baru berhasil ditambahkan.');
      setForm({ ...form, departure_date: '', return_date: '' });
      await onRefresh();
    } else {
      const json = await res.json();
      setFeedback(json.error || 'Gagal membuat jadwal trip.');
    }
  };

  const handleStatusChange = async (id: number, status: TripSchedule['status']) => {
    await fetch(`/api/admin/schedules/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status }),
    });
    await onRefresh();
  };

  const handleConfirmDelete = async () => {
    if (!deleteSched) return;
    setDeleteBusy(true);
    try {
      await fetch(`/api/admin/schedules/${deleteSched.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setDeleteSched(null);
      await onRefresh();
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#123B67]">Jadwal Trip, Kuota Peserta & Anti-Overbooking</h2>
        <p className="text-xs text-slate-500">
          Atur jadwal keberangkatan, harga dewasa/anak, pemandu lapangan, dan pantau sisa kursi secara real-time.
        </p>
      </div>

      {feedback && (
        <p className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs font-medium text-[#123B67]">
          {feedback}
        </p>
      )}

      <form onSubmit={handleCreate} className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-4 text-xs">
        <h3 className="font-bold text-[#123B67] flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
          <span>Tambah Jadwal Trip Baru</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Produk Trip</label>
            <select
              required
              value={form.service_id}
              onChange={(e) => setForm({ ...form, service_id: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
            >
              <option value="">-- Pilih Produk --</option>
              {services.map((s) => (
                <option key={s.id} value={String(s.id)}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Tanggal Berangkat</label>
            <input
              type="date"
              required
              value={form.departure_date}
              onChange={(e) => setForm({ ...form, departure_date: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Tanggal Selesai</label>
            <input
              type="date"
              required
              value={form.return_date}
              onChange={(e) => setForm({ ...form, return_date: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Kuota Maksimal (Orang)</label>
            <input
              type="number"
              required
              min={1}
              value={form.capacity}
              onChange={(e) => setForm({ ...form, capacity: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Harga Dewasa (IDR)</label>
            <input
              type="number"
              required
              value={form.adult_price_idr}
              onChange={(e) => setForm({ ...form, adult_price_idr: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Harga Anak (IDR)</label>
            <input
              type="number"
              required
              value={form.child_price_idr}
              onChange={(e) => setForm({ ...form, child_price_idr: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Nama Pemandu / Guide</label>
            <input
              type="text"
              value={form.guide_name}
              onChange={(e) => setForm({ ...form, guide_name: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Titik Kumpul</label>
            <input
              type="text"
              value={form.meeting_point}
              onChange={(e) => setForm({ ...form, meeting_point: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-lg bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer"
        >
          Simpan Jadwal Trip
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {schedules.map((s) => {
          const pct = Math.min(100, Math.round((s.booked_seats / Math.max(1, s.capacity)) * 100));
          const remaining = Math.max(0, s.capacity - s.booked_seats);
          return (
            <div key={s.id} className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-bold text-[#1687C9]">{s.schedule_code}</p>
                  <h4 className="text-sm font-bold text-[#123B67]">{s.service_name}</h4>
                  <p className="text-slate-500 mt-0.5 flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="font-mono">
                      {s.departure_date} s/d {s.return_date}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <select
                    value={s.status}
                    onChange={(e) => handleStatusChange(s.id, e.target.value as TripSchedule['status'])}
                    className="px-2 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-semibold text-[#123B67]"
                  >
                    <option value="open">Tersedia</option>
                    <option value="full">Penuh</option>
                    <option value="ongoing">Berjalan</option>
                    <option value="completed">Selesai</option>
                    <option value="cancelled">Dibatalkan</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setDeleteSched(s)}
                    aria-label={`Hapus jadwal ${s.schedule_code}`}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-slate-600 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#1687C9]" />
                    Terisi {s.booked_seats} / {s.capacity} kursi
                  </span>
                  <span className={remaining === 0 ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold'}>
                    Sisa {remaining}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${remaining === 0 ? 'bg-rose-500' : 'bg-[#1687C9]'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px]">
                <div>
                  <span className="text-slate-400 block">Dewasa / Anak</span>
                  <span className="font-mono font-semibold text-[#123B67]">
                    {formatIdr(s.adult_price_idr)} / {formatIdr(s.child_price_idr)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Guide & Titik Kumpul</span>
                  <span className="text-slate-700 truncate block">{s.guide_name} · {s.meeting_point}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ConfirmDeleteModal
        open={Boolean(deleteSched)}
        onClose={() => setDeleteSched(null)}
        onConfirm={handleConfirmDelete}
        busy={deleteBusy}
        title="Hapus Jadwal Keberangkatan"
        itemLabel={deleteSched ? `${deleteSched.schedule_code} · ${deleteSched.service_name}` : undefined}
        description="Jadwal keberangkatan ini akan dihapus permanen dari sistem."
      />
    </div>
  );
}

export function AdminTicketsTab({
  tickets,
  checkins,
  bookings,
  authToken,
  isSuperAdmin = false,
  onRefresh,
}: {
  tickets: ETicket[];
  checkins: TicketCheckin[];
  bookings: Booking[];
  authToken: string;
  isSuperAdmin?: boolean;
  onRefresh: () => Promise<void>;
}) {
  const [selectedBookingId, setSelectedBookingId] = useState('');
  const [meetingPoint, setMeetingPoint] = useState('Dermaga Pelabuhan Waisai, Raja Ampat');
  const [scanCode, setScanCode] = useState('');
  const [scanFeedback, setScanFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [previewTicket, setPreviewTicket] = useState<ETicket | null>(null);

  // Super Admin Edit & Delete Ticket
  const [editTicket, setEditTicket] = useState<ETicket | null>(null);
  const [editForm, setEditForm] = useState({
    service_name: '',
    guest_name: '',
    guest_email: '',
    guest_phone: '',
    departure_date: '',
    return_date: '',
    guests_count: 1,
    participant_names_text: '',
    status: 'valid' as ETicket['status'],
    meeting_point: '',
    admin_contact: '',
    terms: '',
  });
  const [deleteTicket, setDeleteTicket] = useState<ETicket | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const issuedBookingIds = new Set(tickets.map((t) => t.booking_id));
  const eligibleBookings = bookings.filter(
    (b) => !issuedBookingIds.has(b.id) && canIssueETicket(b).allowed
  );

  const handleIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBookingId) return;
    setFeedback(null);
    const res = await fetch('/api/admin/tickets/issue', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        booking_id: Number(selectedBookingId),
        meeting_point: meetingPoint,
      }),
    });
    const json = await res.json();
    if (res.ok && json.ticket) {
      setSelectedBookingId('');
      setPreviewTicket(json.ticket);
      await onRefresh();
    } else {
      setFeedback({ type: 'error', text: json.error || 'Gagal menerbitkan E-Ticket.' });
    }
  };

  const handleQrVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanCode.trim()) return;
    setScanFeedback(null);
    const res = await fetch('/api/admin/tickets/verify-qr', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ code: scanCode, mark_used: true }),
    });
    const json = await res.json();
    setScanFeedback({
      ok: Boolean(res.ok && json.valid),
      text: json.message || json.error || 'Hasil verifikasi QR.',
    });
    await onRefresh();
  };

  const handleStatusChange = async (id: number, status: ETicket['status']) => {
    await fetch(`/api/admin/tickets/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status }),
    });
    await onRefresh();
  };

  const openEditTicket = (t: ETicket) => {
    setEditTicket(t);
    setEditForm({
      service_name: t.service_name,
      guest_name: t.guest_name,
      guest_email: t.guest_email,
      guest_phone: t.guest_phone,
      departure_date: t.departure_date,
      return_date: t.return_date,
      guests_count: t.guests_count,
      participant_names_text: (t.participant_names || []).join('\n'),
      status: t.status,
      meeting_point: t.meeting_point,
      admin_contact: t.admin_contact,
      terms: t.terms,
    });
  };

  const handleSaveTicketEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTicket) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/tickets/${editTicket.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        service_name: editForm.service_name,
        guest_name: editForm.guest_name,
        guest_email: editForm.guest_email,
        guest_phone: editForm.guest_phone,
        departure_date: editForm.departure_date,
        return_date: editForm.return_date,
        guests_count: Number(editForm.guests_count),
        participant_names: editForm.participant_names_text
          .split(/\n|,/)
          .map((s) => s.trim())
          .filter(Boolean),
        status: editForm.status,
        meeting_point: editForm.meeting_point,
        admin_contact: editForm.admin_contact,
        terms: editForm.terms,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setFeedback({ type: 'error', text: json.error || 'Gagal memperbarui E-Ticket.' });
      return;
    }
    setFeedback({ type: 'success', text: `E-Ticket ${editTicket.ticket_number} berhasil diperbarui.` });
    setEditTicket(null);
    await onRefresh();
  };

  const handleConfirmDeleteTicket = async () => {
    if (!deleteTicket) return;
    setDeleteBusy(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/tickets/${deleteTicket.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: json.error || 'Gagal menghapus E-Ticket.' });
        return;
      }
      setFeedback({ type: 'success', text: `E-Ticket ${deleteTicket.ticket_number} berhasil dihapus.` });
      setDeleteTicket(null);
      await onRefresh();
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#123B67]">Manajemen E-Ticket & Verifikasi QR Code</h2>
        <p className="text-xs text-slate-500">
          Terbitkan E-Ticket resmi untuk booking yang sudah DP/Lunas, unduh PDF, kirim via WhatsApp, atau lakukan check-in peserta di dermaga.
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Issue New E-Ticket */}
        <form onSubmit={handleIssue} className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
          <h3 className="font-bold text-[#123B67] flex items-center gap-1.5">
            <Ticket className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
            <span>Terbitkan E-Ticket Baru</span>
          </h3>
          <select
            required
            value={selectedBookingId}
            onChange={(e) => setSelectedBookingId(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
          >
            <option value="">-- Pilih Booking Layak Terbit ({eligibleBookings.length}) --</option>
            {eligibleBookings.map((b) => (
              <option key={b.id} value={String(b.id)}>
                {b.booking_code} · {b.full_name} ({b.service_name} · {PAYMENT_STATUS_LABEL_ID[b.payment_status]})
              </option>
            ))}
          </select>
          <input
            type="text"
            value={meetingPoint}
            onChange={(e) => setMeetingPoint(e.target.value)}
            placeholder="Titik Kumpul Keberangkatan"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg"
          />
          <button
            type="submit"
            disabled={!selectedBookingId}
            className="px-4 py-2 rounded-lg bg-[#1687C9] hover:bg-[#123B67] text-white font-semibold cursor-pointer disabled:opacity-50"
          >
            Terbitkan & Kirim ke Dashboard Tamu
          </button>
        </form>

        {/* QR Check-in Scanner Input */}
        <form onSubmit={handleQrVerify} className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-3 text-xs">
          <h3 className="font-bold text-[#123B67] flex items-center gap-1.5">
            <QrCode className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
            <span>Check-In Cepat QR / Nomor Tiket</span>
          </h3>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={scanCode}
              onChange={(e) => setScanCode(e.target.value)}
              placeholder="Scan QR payload atau ketik TKT-TP-..."
              className="flex-1 px-3 py-2 border border-slate-300 rounded-lg font-mono"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer shrink-0"
            >
              Verifikasi & Check-In
            </button>
          </div>
          {scanFeedback && (
            <p
              className={`p-2.5 rounded-lg border font-medium ${
                scanFeedback.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              {scanFeedback.text}
            </p>
          )}
        </form>
      </div>

      {/* E-Tickets Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="py-3 px-4 font-semibold">Nomor Tiket</th>
              <th className="py-3 px-4 font-semibold">Tamu & Booking</th>
              <th className="py-3 px-4 font-semibold">Trip & Tanggal</th>
              <th className="py-3 px-4 font-semibold">Status Tiket</th>
              <th className="py-3 px-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50/70">
                <td className="py-3 px-4 font-mono font-bold text-[#123B67] whitespace-nowrap">
                  {t.ticket_number}
                </td>
                <td className="py-3 px-4">
                  <p className="font-semibold text-[#123B67]">{t.guest_name} ({t.guests_count} org)</p>
                  <p className="font-mono text-[11px] text-[#1687C9]">{t.booking_code}</p>
                </td>
                <td className="py-3 px-4">
                  <p className="font-medium text-slate-700">{t.service_name}</p>
                  <p className="font-mono text-[11px] text-slate-500">{t.departure_date}</p>
                </td>
                <td className="py-3 px-4">
                  <select
                    value={t.status}
                    onChange={(e) => handleStatusChange(t.id, e.target.value as ETicket['status'])}
                    className="px-2 py-1 rounded-md border border-slate-200 bg-white text-[11px] font-semibold"
                  >
                    <option value="valid">Valid</option>
                    <option value="used">Sudah Digunakan</option>
                    <option value="cancelled">Dibatalkan</option>
                    <option value="invalid">Tidak Valid</option>
                  </select>
                </td>
                <td className="py-3 px-4 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewTicket(t)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#EFF7FC] text-[#123B67] hover:bg-[#1687C9] hover:text-white font-semibold cursor-pointer transition-colors"
                    >
                      <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Preview QR & PDF</span>
                    </button>
                    {isSuperAdmin && (
                      <>
                        <button
                          type="button"
                          onClick={() => openEditTicket(t)}
                          data-testid={`edit-ticket-${t.id}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 text-[#123B67] hover:bg-[#1687C9] hover:text-white font-semibold cursor-pointer transition-colors"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTicket(t)}
                          data-testid={`delete-ticket-${t.id}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white font-semibold cursor-pointer transition-colors"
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

      {checkins.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-2 text-xs">
          <h3 className="font-bold text-[#123B67] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Log Check-In QR Terbaru</span>
          </h3>
          <div className="divide-y divide-slate-100">
            {checkins.slice(0, 6).map((c) => (
              <div key={c.id} className="py-2 flex flex-wrap justify-between gap-2">
                <span className="font-mono font-semibold text-[#123B67]">{c.ticket_number}</span>
                <span className="text-slate-600">Oleh {c.checked_by_name} · {c.location_note}</span>
                <span className="font-mono text-slate-400">{new Date(c.checked_at).toLocaleString('id-ID')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Super Admin Edit E-Ticket Modal */}
      <ResponsiveModal
        open={Boolean(editTicket)}
        onClose={() => setEditTicket(null)}
        title={editTicket ? `Edit E-Ticket ${editTicket.ticket_number}` : ''}
        subtitle={editTicket ? `Booking ${editTicket.booking_code}` : undefined}
        maxWidthClass="max-w-2xl"
      >
        {editTicket && (
          <form onSubmit={handleSaveTicketEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Nama Paket Trip</label>
                <input
                  type="text"
                  required
                  value={editForm.service_name}
                  onChange={(e) => setEditForm({ ...editForm, service_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Status E-Ticket</label>
                <select
                  value={editForm.status}
                  onChange={(e) => setEditForm({ ...editForm, status: e.target.value as ETicket['status'] })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="valid">Valid</option>
                  <option value="used">Sudah Digunakan</option>
                  <option value="cancelled">Dibatalkan</option>
                  <option value="invalid">Tidak Valid</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Nama Pemesan / Tamu</label>
                <input
                  type="text"
                  required
                  value={editForm.guest_name}
                  onChange={(e) => setEditForm({ ...editForm, guest_name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Jumlah Peserta</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={editForm.guests_count}
                  onChange={(e) => setEditForm({ ...editForm, guests_count: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Email Tamu</label>
                <input
                  type="email"
                  required
                  value={editForm.guest_email}
                  onChange={(e) => setEditForm({ ...editForm, guest_email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">WhatsApp Tamu</label>
                <input
                  type="text"
                  required
                  value={editForm.guest_phone}
                  onChange={(e) => setEditForm({ ...editForm, guest_phone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Tanggal Berangkat</label>
                <input
                  type="date"
                  required
                  value={editForm.departure_date}
                  onChange={(e) => setEditForm({ ...editForm, departure_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Tanggal Kembali</label>
                <input
                  type="date"
                  required
                  value={editForm.return_date}
                  onChange={(e) => setEditForm({ ...editForm, return_date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Titik Kumpul</label>
                <input
                  type="text"
                  required
                  value={editForm.meeting_point}
                  onChange={(e) => setEditForm({ ...editForm, meeting_point: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Kontak Admin Lapangan</label>
                <input
                  type="text"
                  required
                  value={editForm.admin_contact}
                  onChange={(e) => setEditForm({ ...editForm, admin_contact: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Daftar Nama Peserta (1 baris per peserta)</label>
              <textarea
                rows={3}
                value={editForm.participant_names_text}
                onChange={(e) => setEditForm({ ...editForm, participant_names_text: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Syarat & Ketentuan Tiket</label>
              <textarea
                rows={2}
                value={editForm.terms}
                onChange={(e) => setEditForm({ ...editForm, terms: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditTicket(null)}
                className="px-3.5 py-2 rounded-lg border border-slate-200 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                data-testid="save-ticket-edit-btn"
                className="px-4 py-2 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>
        )}
      </ResponsiveModal>

      <ConfirmDeleteModal
        open={Boolean(deleteTicket)}
        onClose={() => setDeleteTicket(null)}
        onConfirm={handleConfirmDeleteTicket}
        busy={deleteBusy}
        title="Hapus E-Ticket"
        itemLabel={deleteTicket ? `${deleteTicket.ticket_number} · ${deleteTicket.guest_name}` : undefined}
        description="E-Ticket dan riwayat check-in terkait akan dihapus permanen. Booking masih dapat diterbitkan ulang jika memenuhi syarat."
      />

      <ETicketQrModal
        ticket={previewTicket}
        authToken={authToken}
        onClose={() => setPreviewTicket(null)}
      />
    </div>
  );
}
