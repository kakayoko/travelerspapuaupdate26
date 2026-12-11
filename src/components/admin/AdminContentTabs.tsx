import React, { useState } from 'react';
import { Plus, Trash2, Check, Eye, MessageCircle, Star, X, Pencil, Reply, Mail } from 'lucide-react';
import type {
  Article,
  ArticleCategory,
  ContactMessage,
  Ebook,
  EbookOrder,
  EbookOrderStatus,
  GalleryItem,
  Service,
  ServiceCategory,
  TeamMember,
  Testimonial,
  TravelGuideStep,
} from '../../types';
import { FileUploadButton } from './FileUploadButton';
import { buildWhatsAppLink, formatIdr, formatUsd } from '../../utils/validation';
import { MAX_SERVICE_PHOTOS, normalizeItinerary, normalizeServicePhotos } from '../../utils/currency';
import { ConfirmDeleteModal, ResponsiveModal } from '../common/ResponsiveModal';

interface ServicesTabProps {
  services: Service[];
  categories: ServiceCategory[];
  authToken: string;
  onRefresh: () => Promise<void>;
}

export function AdminServicesTab({ services, categories, authToken, onRefresh }: ServicesTabProps) {
  const [editing, setEditing] = useState<Partial<Service> | null>(null);
  const [newCatName, setNewCatName] = useState('');
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [itineraryInput, setItineraryInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteServiceId, setDeleteServiceId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const currentPhotos = editing
    ? normalizeServicePhotos(editing.gallery_images, editing.featured_image)
    : [];

  const setServicePhotos = (nextPhotos: string[]) => {
    if (!editing) return;
    const capped = nextPhotos.map((u) => u.trim()).filter(Boolean).slice(0, MAX_SERVICE_PHOTOS);
    setEditing({
      ...editing,
      gallery_images: capped,
      featured_image: capped[0] || '',
    });
  };

  const handleAddPhotoUrl = (rawUrl: string) => {
    if (!editing) return;
    const trimmed = rawUrl.trim();
    if (!trimmed) return;
    if (currentPhotos.length >= MAX_SERVICE_PHOTOS) return;
    if (currentPhotos.includes(trimmed)) {
      setPhotoUrlInput('');
      return;
    }
    setServicePhotos([...currentPhotos, trimmed]);
    setPhotoUrlInput('');
  };

  const handleAddItineraryStep = () => {
    if (!editing || !itineraryInput.trim()) return;
    const lines = itineraryInput
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    setEditing({
      ...editing,
      itinerary: [...(editing.itinerary || []), ...lines],
    });
    setItineraryInput('');
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.name || !editing.location || !editing.short_description) return;
    setSaving(true);
    try {
      const photos = normalizeServicePhotos(editing.gallery_images, editing.featured_image);
      const pendingLines = itineraryInput
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      const payload: Partial<Service> = {
        ...editing,
        duration_label: (editing.duration_label || '').trim(),
        meeting_point: (editing.meeting_point || '').trim(),
        contact_whatsapp: (editing.contact_whatsapp || '').trim(),
        additional_info: (editing.additional_info || '').trim(),
        cancellation_policy: (editing.cancellation_policy || '').trim(),
        facilities: normalizeItinerary(editing.facilities),
        exclusions: normalizeItinerary(editing.exclusions),
        requirements: normalizeItinerary(editing.requirements),
        featured_image: photos[0] || editing.featured_image || '/src/assets/images/dampier_homestay_1796791820739.jpg',
        gallery_images: photos.length > 0 ? photos : ['/src/assets/images/dampier_homestay_1796791820739.jpg'],
        itinerary: normalizeItinerary([...(editing.itinerary || []), ...pendingLines]),
      };
      const url = editing.id ? `/api/admin/services/${editing.id}` : '/api/admin/services';
      const method = editing.id ? 'PUT' : 'POST';
      await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      });
      setEditing(null);
      setPhotoUrlInput('');
      setItineraryInput('');
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (id: number) => {
    setDeleteServiceId(id);
  };

  const confirmDeleteService = async () => {
    if (deleteServiceId == null) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/services/${deleteServiceId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setDeleteServiceId(null);
      await onRefresh();
    } finally {
      setDeleting(false);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    await fetch('/api/admin/categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ name: newCatName }),
    });
    setNewCatName('');
    await onRefresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Katalog & Kategori Layanan</h2>
          <p className="text-xs text-slate-500">Kelola homestay, diving, trip, tiket kapal, transportasi, dan oleh-oleh.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            const defaultImg = '/src/assets/images/dampier_homestay_1796791820739.jpg';
            setPhotoUrlInput('');
            setItineraryInput('');
            setEditing({
              category_id: categories[0]?.id || 1,
              name: '',
              short_description: '',
              full_description: '',
              price_idr: null,
              price_label: '',
              location: '',
              duration_label: '',
              meeting_point: '',
              contact_whatsapp: '',
              itinerary: [],
              facilities: [],
              exclusions: [],
              requirements: [],
              additional_info: '',
              cancellation_policy: '',
              is_published: true,
              featured_image: defaultImg,
              gallery_images: [defaultImg],
            });
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Layanan</span>
        </button>
      </div>

      {/* Category Quick Add */}
      <form onSubmit={handleAddCategory} className="flex flex-wrap items-center gap-2 p-4 bg-white border border-slate-200 rounded-xl">
        <span className="text-xs font-semibold text-[#123B67]">Kategori ({categories.length}):</span>
        <input
          type="text"
          value={newCatName}
          onChange={(e) => setNewCatName(e.target.value)}
          placeholder="Nama kategori baru..."
          className="px-3 py-1.5 text-xs border border-slate-200 rounded-lg flex-1 min-w-[180px]"
        />
        <button
          type="submit"
          className="px-3.5 py-1.5 text-xs font-semibold text-[#123B67] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
        >
          Tambah Kategori
        </button>
      </form>

      {editing && (
        <form onSubmit={handleSaveService} className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-[#123B67]">
              {editing.id ? 'Edit Layanan' : 'Tambah Layanan Baru'}
            </h3>
            <button type="button" onClick={() => setEditing(null)} className="text-slate-400 hover:text-[#123B67] cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Nama Layanan *</label>
              <input
                type="text"
                required
                value={editing.name || ''}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Kategori *</label>
              <select
                value={editing.category_id || 1}
                onChange={(e) => setEditing({ ...editing, category_id: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Lokasi *</label>
              <input
                type="text"
                required
                value={editing.location || ''}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Keterangan Harga *</label>
              <input
                type="text"
                required
                value={editing.price_label || ''}
                onChange={(e) => setEditing({ ...editing, price_label: e.target.value })}
                placeholder="Rp650.000 / orang / malam"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Nominal IDR (konversi mata uang &amp; sorting)</label>
              <input
                type="number"
                value={editing.price_idr ?? ''}
                onChange={(e) => setEditing({ ...editing, price_idr: e.target.value ? Number(e.target.value) : null })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Durasi Layanan</label>
              <input
                type="text"
                value={editing.duration_label || ''}
                onChange={(e) => setEditing({ ...editing, duration_label: e.target.value })}
                placeholder="Contoh: 3 Hari 2 Malam / Per Malam"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Titik Kumpul (Meeting Point)</label>
              <input
                type="text"
                value={editing.meeting_point || ''}
                onChange={(e) => setEditing({ ...editing, meeting_point: e.target.value })}
                placeholder="Contoh: Pelabuhan Waisai / Bandara Sorong"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-semibold text-[#123B67] mb-1">Link WhatsApp Mitra / Koordinator</label>
              <input
                type="text"
                value={editing.contact_whatsapp || ''}
                onChange={(e) => setEditing({ ...editing, contact_whatsapp: e.target.value })}
                placeholder="https://wa.me/628214959955"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          {/* Galeri Foto (Maks. 5 Foto) */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-bold text-[#123B67] block">
                  Galeri Foto Layanan (Maks. {MAX_SERVICE_PHOTOS} Foto)
                </span>
                <span className="text-[11px] text-slate-500">
                  Foto pertama otomatis menjadi foto utama kartu &amp; pratinjau Booking.
                </span>
              </div>
              <span
                data-testid="admin-service-photo-count"
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-mono font-bold text-[#123B67]"
              >
                {currentPhotos.length} / {MAX_SERVICE_PHOTOS} foto
              </span>
            </div>

            {currentPhotos.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {currentPhotos.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    data-testid={`admin-service-photo-${idx}`}
                    className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[4/3] bg-slate-100 relative">
                      <img src={imgUrl} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                      {idx === 0 && (
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#123B67]/85 text-white text-[10px] font-semibold">
                          Utama
                        </span>
                      )}
                    </div>
                    <div className="p-1.5 flex items-center justify-between gap-1 text-[10px]">
                      {idx > 0 ? (
                        <button
                          type="button"
                          onClick={() => {
                            const reordered = [imgUrl, ...currentPhotos.filter((_, i) => i !== idx)];
                            setServicePhotos(reordered);
                          }}
                          className="text-[#1687C9] font-semibold hover:underline cursor-pointer"
                        >
                          Jadikan Utama
                        </button>
                      ) : (
                        <span className="text-slate-400">#{idx + 1}</span>
                      )}
                      <button
                        type="button"
                        onClick={() => setServicePhotos(currentPhotos.filter((_, i) => i !== idx))}
                        aria-label={`Hapus foto ${idx + 1}`}
                        className="p-1 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                disabled={currentPhotos.length >= MAX_SERVICE_PHOTOS}
                value={photoUrlInput}
                onChange={(e) => setPhotoUrlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddPhotoUrl(photoUrlInput);
                  }
                }}
                placeholder={
                  currentPhotos.length >= MAX_SERVICE_PHOTOS
                    ? `Maksimal ${MAX_SERVICE_PHOTOS} foto tercapai`
                    : 'Tempel URL foto atau unggah file di samping...'
                }
                className="flex-1 min-w-[200px] px-3 py-2 border border-slate-300 rounded-lg bg-white disabled:bg-slate-100"
              />
              <button
                type="button"
                disabled={currentPhotos.length >= MAX_SERVICE_PHOTOS || !photoUrlInput.trim()}
                onClick={() => handleAddPhotoUrl(photoUrlInput)}
                className="px-3 py-2 text-xs font-semibold text-[#123B67] bg-white border border-slate-300 hover:bg-slate-100 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Tambah URL
              </button>
              <FileUploadButton
                authToken={authToken}
                accept="image/*"
                label="Upload Foto"
                disabled={currentPhotos.length >= MAX_SERVICE_PHOTOS}
                onUploaded={(url) => handleAddPhotoUrl(url)}
              />
            </div>
            {currentPhotos.length >= MAX_SERVICE_PHOTOS && (
              <p className="text-[11px] font-medium text-amber-700">
                Batas maksimal {MAX_SERVICE_PHOTOS} foto untuk layanan ini telah tercapai. Hapus salah satu foto untuk mengganti.
              </p>
            )}
          </div>

          <div className="text-xs">
            <label className="block font-semibold text-[#123B67] mb-1">Deskripsi Singkat *</label>
            <textarea
              rows={2}
              required
              value={editing.short_description || ''}
              onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>

          <div className="text-xs">
            <label className="block font-semibold text-[#123B67] mb-1">Deskripsi Lengkap</label>
            <textarea
              rows={3}
              value={editing.full_description || ''}
              onChange={(e) => setEditing({ ...editing, full_description: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>

          {/* Itinerary Editor */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-bold text-[#123B67] block">Itinerary Perjalanan / Rincian Aktivitas</span>
                <span className="text-[11px] text-slate-500">
                  Otomatis diterjemahkan saat pengunjung memilih bahasa lain.
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                {(editing.itinerary || []).length} item
              </span>
            </div>

            {(editing.itinerary || []).length > 0 && (
              <div className="space-y-2">
                {(editing.itinerary || []).map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-6 text-right font-mono font-bold text-[#1687C9] shrink-0">
                      {idx + 1}.
                    </span>
                    <input
                      type="text"
                      value={step}
                      onChange={(e) => {
                        const nextList = [...(editing.itinerary || [])];
                        nextList[idx] = e.target.value;
                        setEditing({ ...editing, itinerary: nextList });
                      }}
                      className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const nextList = (editing.itinerary || []).filter((_, i) => i !== idx);
                        setEditing({ ...editing, itinerary: nextList });
                      }}
                      aria-label={`Hapus itinerary ${idx + 1}`}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-start gap-2">
              <textarea
                rows={2}
                value={itineraryInput}
                onChange={(e) => setItineraryInput(e.target.value)}
                placeholder="Tulis 1 atau beberapa baris itinerary (pisah baris baru untuk beberapa poin)..."
                className="flex-1 min-w-[220px] px-3 py-2 border border-slate-300 rounded-lg bg-white"
              />
              <button
                type="button"
                onClick={handleAddItineraryStep}
                disabled={!itineraryInput.trim()}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg cursor-pointer disabled:opacity-50"
              >
                Tambah Itinerary
              </button>
            </div>
          </div>

          {/* Fasilitas, Pengecualian & Persiapan */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Fasilitas Termasuk (1 baris per poin)</label>
              <textarea
                rows={4}
                value={(editing.facilities || []).join('\n')}
                onChange={(e) => setEditing({ ...editing, facilities: e.target.value.split(/\r?\n/) })}
                placeholder="Makan 3x sehari&#10;Dermaga snorkeling&#10;Air minum isi ulang"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Tidak Termasuk (1 baris per poin)</label>
              <textarea
                rows={4}
                value={(editing.exclusions || []).join('\n')}
                onChange={(e) => setEditing({ ...editing, exclusions: e.target.value.split(/\r?\n/) })}
                placeholder="Tiket pesawat ke Sorong&#10;Kartu konservasi BLUD Rp1.000.000"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Syarat &amp; Persiapan (1 baris per poin)</label>
              <textarea
                rows={4}
                value={(editing.requirements || []).join('\n')}
                onChange={(e) => setEditing({ ...editing, requirements: e.target.value.split(/\r?\n/) })}
                placeholder="Paspor / KTP berlaku&#10;Tabir surya ramah karang"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          {/* Informasi Tambahan & Kebijakan Pembatalan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Informasi Tambahan</label>
              <textarea
                rows={3}
                value={editing.additional_info || ''}
                onChange={(e) => setEditing({ ...editing, additional_info: e.target.value })}
                placeholder="Catatan akses dermaga, sinyal, atau penjemputan..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Kebijakan Pembatalan</label>
              <textarea
                rows={3}
                value={editing.cancellation_policy || ''}
                onChange={(e) => setEditing({ ...editing, cancellation_policy: e.target.value })}
                placeholder="Ketentuan refund atau perubahan jadwal..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="inline-flex items-center gap-2 text-xs text-[#123B67]">
              <input
                type="checkbox"
                checked={editing.is_published !== false}
                onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
              />
              <span>Publikasikan di website</span>
            </label>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-xs font-semibold text-white bg-[#123B67] hover:bg-[#1687C9] rounded-lg cursor-pointer"
            >
              {saving ? 'Menyimpan...' : 'Simpan Layanan'}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="py-3 px-4 font-semibold">Nama Layanan</th>
              <th className="py-3 px-4 font-semibold">Kategori</th>
              <th className="py-3 px-4 font-semibold">Lokasi</th>
              <th className="py-3 px-4 font-semibold">Tarif</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {services.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50/60">
                <td className="py-3 px-4 font-semibold text-[#123B67]">{s.name}</td>
                <td className="py-3 px-4 text-slate-600">{s.category_name}</td>
                <td className="py-3 px-4 text-slate-600">{s.location}</td>
                <td className="py-3 px-4 font-mono text-slate-700 tabular-nums">{s.price_label}</td>
                <td className="py-3 px-4">
                  <span className={s.is_published ? 'text-emerald-700 font-semibold' : 'text-slate-500'}>
                    {s.is_published ? 'Tayang' : 'Draft'}
                  </span>
                </td>
                <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                  <button
                    type="button"
                    onClick={() => {
                      const photos = normalizeServicePhotos(s.gallery_images, s.featured_image);
                      setPhotoUrlInput('');
                      setItineraryInput('');
                      setEditing({
                        ...s,
                        duration_label: s.duration_label || '',
                        meeting_point: s.meeting_point || '',
                        contact_whatsapp: s.contact_whatsapp || '',
                        facilities: s.facilities || [],
                        exclusions: s.exclusions || [],
                        requirements: s.requirements || [],
                        additional_info: s.additional_info || '',
                        cancellation_policy: s.cancellation_policy || '',
                        gallery_images: photos,
                        featured_image: photos[0] || s.featured_image,
                        itinerary: s.itinerary || [],
                      });
                    }}
                    className="text-[#1687C9] font-semibold hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(s.id)}
                    className="text-rose-600 font-semibold hover:underline cursor-pointer"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDeleteModal
        open={deleteServiceId != null}
        onClose={() => !deleting && setDeleteServiceId(null)}
        onConfirm={confirmDeleteService}
        title="Hapus Layanan Katalog"
        description="Hapus layanan ini dari katalog Travelerspapua?"
        busy={deleting}
      />
    </div>
  );
}

export function AdminEbooksTab({
  ebooks,
  ebookOrders,
  authToken,
  onRefresh,
}: {
  ebooks: Ebook[];
  ebookOrders: EbookOrder[];
  authToken: string;
  onRefresh: () => Promise<void>;
}) {
  const [editing, setEditing] = useState<Partial<Ebook> | null>(null);
  const [deleteEbookId, setDeleteEbookId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title || !editing.description) return;
    const url = editing.id ? `/api/admin/ebooks/${editing.id}` : '/api/admin/ebooks';
    const method = editing.id ? 'PUT' : 'POST';
    await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(editing),
    });
    setEditing(null);
    await onRefresh();
  };

  const handleDelete = (id: number) => {
    setDeleteEbookId(id);
  };

  const confirmDeleteEbook = async () => {
    if (deleteEbookId == null) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/ebooks/${deleteEbookId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setDeleteEbookId(null);
      await onRefresh();
    } finally {
      setDeleting(false);
    }
  };

  const handleOrderStatus = async (orderId: number, status: EbookOrderStatus) => {
    await fetch(`/api/admin/ebook-orders/${orderId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status }),
    });
    await onRefresh();
  };

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#123B67]">Manajemen E-book Panduan</h2>
            <p className="text-xs text-slate-500">Atur harga IDR & Dollar (USD), upload PDF, cover, dan status tayang.</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditing({
                title: '',
                subtitle: 'Panduan saku, bisa dibaca tanpa sinyal.',
                description: '',
                cover_image: '/src/assets/images/ebook_raja_ampat_cover_1796791821949.jpg',
                pdf_url: '',
                price_idr: 150000,
                price_usd: 10,
                cta_label: 'Order via WhatsApp Admin',
                sort_order: ebooks.length + 1,
                is_active: true,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah E-book</span>
          </button>
        </div>

        {editing && (
          <form onSubmit={handleSave} className="p-6 bg-white border border-slate-200 rounded-xl space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Judul E-book *</label>
                <input
                  type="text"
                  required
                  value={editing.title || ''}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Subjudul</label>
                <input
                  type="text"
                  value={editing.subtitle || ''}
                  onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Harga E-book (IDR)</label>
                <input
                  type="number"
                  min={0}
                  value={editing.price_idr ?? 150000}
                  onChange={(e) => setEditing({ ...editing, price_idr: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Harga E-book (USD $)</label>
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  value={editing.price_usd ?? 10}
                  onChange={(e) => setEditing({ ...editing, price_usd: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Cover Image</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editing.cover_image || ''}
                    onChange={(e) => setEditing({ ...editing, cover_image: e.target.value })}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg"
                  />
                  <FileUploadButton
                    authToken={authToken}
                    accept="image/*"
                    label="Upload Cover"
                    onUploaded={(url) => setEditing({ ...editing, cover_image: url })}
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">File PDF E-book</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editing.pdf_url || ''}
                    onChange={(e) => setEditing({ ...editing, pdf_url: e.target.value })}
                    placeholder="/api/public/ebooks/1/download"
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg"
                  />
                  <FileUploadButton
                    authToken={authToken}
                    accept="application/pdf"
                    label="Upload PDF"
                    onUploaded={(url) => setEditing({ ...editing, pdf_url: url })}
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Link Pembelian Eksternal (opsional)</label>
                <input
                  type="url"
                  value={editing.external_link || ''}
                  onChange={(e) => setEditing({ ...editing, external_link: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#123B67] mb-1">Urutan Slide & Label Tombol</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={editing.sort_order ?? 1}
                    onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
                    className="w-20 px-3 py-2 border border-slate-300 rounded-lg tabular-nums"
                  />
                  <input
                    type="text"
                    value={editing.cta_label || 'Order via WhatsApp Admin'}
                    onChange={(e) => setEditing({ ...editing, cta_label: e.target.value })}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Deskripsi *</label>
              <textarea
                rows={2}
                required
                value={editing.description || ''}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editing.is_active !== false}
                  onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })}
                />
                <span>Aktif di slider</span>
              </label>
              <div className="flex gap-2">
                <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-slate-600 cursor-pointer">
                  Batal
                </button>
                <button type="submit" className="px-4 py-2 font-semibold text-white bg-[#123B67] rounded-lg cursor-pointer">
                  Simpan E-book
                </button>
              </div>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ebooks.map((eb) => (
            <div key={eb.id} className="p-4 bg-white border border-slate-200 rounded-xl flex justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[11px] font-mono text-[#1687C9]">
                  Slide #{eb.sort_order} · {eb.is_active ? 'Aktif' : 'Nonaktif'}
                </p>
                <h3 className="text-sm font-bold text-[#123B67]">{eb.title}</h3>
                <p className="text-xs font-semibold text-[#123B67] tabular-nums">
                  {formatIdr(eb.price_idr ?? 150000)} / {formatUsd(eb.price_usd ?? 10)}
                </p>
                <p className="text-xs text-slate-600 line-clamp-2">{eb.description}</p>
              </div>
              <div className="flex flex-col items-end justify-between text-xs shrink-0">
                <button type="button" onClick={() => setEditing(eb)} className="text-[#1687C9] font-semibold cursor-pointer">
                  Edit
                </button>
                <button type="button" onClick={() => handleDelete(eb.id)} className="text-rose-600 font-semibold cursor-pointer">
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* E-book Orders List */}
      <div className="space-y-3">
        <div>
          <h3 className="text-base font-bold text-[#123B67]">Daftar Order E-book Masuk</h3>
          <p className="text-xs text-slate-500">Order yang masuk melalui Form Order E-book di beranda atau halaman jelajah.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Kode Order</th>
                <th className="px-4 py-3 font-semibold">Pembeli</th>
                <th className="px-4 py-3 font-semibold">E-book</th>
                <th className="px-4 py-3 font-semibold">Total</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ebookOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-slate-500">
                    Belum ada order e-book tercatat.
                  </td>
                </tr>
              ) : (
                ebookOrders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="px-4 py-3 font-mono font-semibold text-[#123B67] tabular-nums">{ord.order_code}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#123B67]">{ord.buyer_name}</p>
                      <p className="text-[11px] text-slate-500">{ord.buyer_email} · {ord.buyer_whatsapp}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {ord.ebook_title} <span className="font-mono">({ord.quantity}x)</span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#123B67] tabular-nums">
                      {ord.currency === 'USD' ? formatUsd(ord.total_amount) : formatIdr(ord.total_amount)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={ord.status}
                        onChange={(e) => handleOrderStatus(ord.id, e.target.value as EbookOrderStatus)}
                        aria-label={`Ubah status order ${ord.order_code}`}
                        className="px-2 py-1 border border-slate-300 rounded-md text-xs bg-white"
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Dibayar</option>
                        <option value="delivered">PDF Dikirim</option>
                        <option value="cancelled">Dibatalkan</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <a
                        href={buildWhatsAppLink(
                          ord.buyer_whatsapp,
                          `Halo ${ord.buyer_name}, terima kasih atas order E-book (${ord.order_code}) senilai ${
                            ord.currency === 'USD' ? formatUsd(ord.total_amount) : formatIdr(ord.total_amount)
                          }. Berikut informasi konfirmasinya:`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-sky-50 text-[#123B67] hover:bg-sky-100 font-semibold"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#1687C9]" />
                        <span>WhatsApp</span>
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDeleteModal
        open={deleteEbookId != null}
        onClose={() => !deleting && setDeleteEbookId(null)}
        onConfirm={confirmDeleteEbook}
        title="Hapus E-Book"
        description="Hapus e-book panduan ini dari daftar slider?"
        busy={deleting}
      />
    </div>
  );
}

export function AdminGuidesTab({
  guides,
  authToken,
  onRefresh,
}: {
  guides: TravelGuideStep[];
  authToken: string;
  onRefresh: () => Promise<void>;
}) {
  const [editing, setEditing] = useState<TravelGuideStep | null>(null);
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    await fetch(`/api/admin/guides/${editing.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(editing),
    });
    setEditing(null);
    setSavedMsg('Panduan perjalanan diperbarui.');
    setTimeout(() => setSavedMsg(''), 2500);
    await onRefresh();
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-[#123B67]">Panduan Perjalanan & Jadwal / Tarif Resmi</h2>
        <p className="text-xs text-slate-500">
          Seluruh poin jadwal kapal Sorong–Waisai, harga tiket, dan retribusi kawasan konservasi bersifat dinamis dan dapat diubah kapan saja.
        </p>
      </div>

      {savedMsg && <p className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">{savedMsg}</p>}

      {editing && (
        <form onSubmit={handleSave} className="p-5 bg-white border border-slate-200 rounded-xl space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="font-bold text-[#123B67]">Edit Poin 0{editing.step_number}: {editing.title}</h3>
            <button type="button" onClick={() => setEditing(null)} className="text-slate-400 cursor-pointer"><X className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Judul Poin</label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Ringkasan</label>
              <input
                type="text"
                value={editing.summary}
                onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Isi Panduan</label>
            <textarea
              rows={4}
              value={editing.content}
              onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#123B67]">Rincian Jadwal & Tarif</span>
              <button
                type="button"
                onClick={() => setEditing({ ...editing, details: [...editing.details, { label: '', value: '' }] })}
                className="text-[#1687C9] font-semibold cursor-pointer"
              >
                + Tambah Baris
              </button>
            </div>
            {editing.details.map((d, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={d.label}
                  onChange={(e) => {
                    const next = [...editing.details];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setEditing({ ...editing, details: next });
                  }}
                  placeholder="Label (mis. Tiket VIP)"
                  className="px-3 py-1.5 border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  value={d.value}
                  onChange={(e) => {
                    const next = [...editing.details];
                    next[idx] = { ...next[idx], value: e.target.value };
                    setEditing({ ...editing, details: next });
                  }}
                  placeholder="Nilai (mis. Rp300.000)"
                  className="px-3 py-1.5 border border-slate-300 rounded-lg"
                />
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <button type="submit" className="px-5 py-2 font-semibold text-white bg-[#123B67] rounded-lg cursor-pointer">
              Simpan Perubahan
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {guides.map((g) => (
          <div key={g.id} className="p-4 bg-white border border-slate-200 rounded-xl flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono font-bold text-[#1687C9]">Poin 0{g.step_number}</p>
              <h3 className="text-sm font-bold text-[#123B67]">{g.title}</h3>
              <p className="text-xs text-slate-600">{g.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(g)}
              className="px-3 py-1.5 text-xs font-semibold text-[#123B67] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer shrink-0"
            >
              Edit Konten
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminArticlesTab({
  articles,
  categories,
  authToken,
  onRefresh,
}: {
  articles: Article[];
  categories: ArticleCategory[];
  authToken: string;
  onRefresh: () => Promise<void>;
}) {
  const [editing, setEditing] = useState<Partial<Article> | null>(null);
  const [previewArticle, setPreviewArticle] = useState<Partial<Article> | null>(null);
  const [deleteArticleId, setDeleteArticleId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title || !editing.content) return;
    const url = editing.id ? `/api/admin/articles/${editing.id}` : '/api/admin/articles';
    const method = editing.id ? 'PUT' : 'POST';
    await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(editing),
    });
    setEditing(null);
    await onRefresh();
  };

  const handleDelete = (id: number) => {
    setDeleteArticleId(id);
  };

  const confirmDeleteArticle = async () => {
    if (deleteArticleId == null) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/articles/${deleteArticleId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setDeleteArticleId(null);
      await onRefresh();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Berita & Artikel Wisata</h2>
          <p className="text-xs text-slate-500">Hanya Admin / Super Admin yang dapat menulis, menyunting, dan menerbitkan artikel.</p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              category_id: categories[0]?.id || 1,
              title: '',
              excerpt: '',
              content: '',
              featured_image: '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
              status: 'published',
              tags: ['Raja Ampat'],
              seo_title: '',
              meta_description: '',
            })
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tulis Artikel</span>
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="p-6 bg-white border border-slate-200 rounded-xl space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Judul Artikel *</label>
              <input
                type="text"
                required
                value={editing.title || ''}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Kategori & Status</label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={editing.category_id || 1}
                  onChange={(e) => setEditing({ ...editing, category_id: Number(e.target.value) })}
                  className="px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <select
                  value={editing.status || 'draft'}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value as 'draft' | 'published' | 'scheduled' })}
                  className="px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Publish</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">Featured Image</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={editing.featured_image || ''}
                  onChange={(e) => setEditing({ ...editing, featured_image: e.target.value })}
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg"
                />
                <FileUploadButton
                  authToken={authToken}
                  accept="image/*"
                  label="Upload"
                  onUploaded={(url) => setEditing({ ...editing, featured_image: url })}
                />
              </div>
            </div>
            <div>
              <label className="block font-semibold text-[#123B67] mb-1">SEO Title</label>
              <input
                type="text"
                value={editing.seo_title || ''}
                onChange={(e) => setEditing({ ...editing, seo_title: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Ringkasan (Excerpt)</label>
            <textarea
              rows={2}
              value={editing.excerpt || ''}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#123B67] mb-1">Isi Artikel *</label>
            <textarea
              rows={6}
              required
              value={editing.content || ''}
              onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
            />
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setPreviewArticle(editing)}
              className="inline-flex items-center gap-1 px-4 py-2 border border-slate-200 rounded-lg text-[#123B67] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview</span>
            </button>
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-slate-600 cursor-pointer">
              Batal
            </button>
            <button type="submit" className="px-5 py-2 font-semibold text-white bg-[#123B67] rounded-lg cursor-pointer">
              Simpan Artikel
            </button>
          </div>
        </form>
      )}

      <ResponsiveModal
        open={Boolean(previewArticle)}
        onClose={() => setPreviewArticle(null)}
        title={`Preview: ${previewArticle?.title || ''}`}
        maxWidthClass="max-w-2xl"
      >
        {previewArticle && (
          <div className="space-y-3">
            <p className="text-xs text-slate-500">{previewArticle.excerpt}</p>
            <div className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
              {(previewArticle.content || '').replace(/<[^>]+>/g, '')}
            </div>
          </div>
        )}
      </ResponsiveModal>

      <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="py-3 px-4 font-semibold">Judul</th>
              <th className="py-3 px-4 font-semibold">Kategori</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {articles.map((a) => (
              <tr key={a.id}>
                <td className="py-3 px-4 font-semibold text-[#123B67]">{a.title}</td>
                <td className="py-3 px-4 text-slate-600">{a.category_name}</td>
                <td className="py-3 px-4 uppercase font-mono text-[11px]">{a.status}</td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button type="button" onClick={() => setEditing(a)} className="text-[#1687C9] font-semibold cursor-pointer">Edit</button>
                  <button type="button" onClick={() => handleDelete(a.id)} className="text-rose-600 font-semibold cursor-pointer">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDeleteModal
        open={deleteArticleId != null}
        onClose={() => !deleting && setDeleteArticleId(null)}
        onConfirm={confirmDeleteArticle}
        title="Hapus Artikel"
        description="Hapus artikel berita ini secara permanen?"
        busy={deleting}
      />
    </div>
  );
}

export function AdminCommunityTabs({
  mode,
  team,
  galleries,
  testimonials,
  messages,
  isSuperAdmin = false,
  authToken,
  onRefresh,
}: {
  mode: 'team' | 'galleries' | 'testimonials' | 'messages';
  team: TeamMember[];
  galleries: GalleryItem[];
  testimonials: Testimonial[];
  messages: ContactMessage[];
  isSuperAdmin?: boolean;
  authToken: string;
  onRefresh: () => Promise<void>;
}) {
  const [newTeam, setNewTeam] = useState({ name: '', role_title: '', bio: '', photo: '/src/assets/images/team_papua_field_1796791822819.jpg', instagram: '' });
  const [newGallery, setNewGallery] = useState({ title: '', location: 'Raja Ampat', caption: '', image_url: '/src/assets/images/hero_raja_ampat_1796791820892.jpg' });
  const [newTesti, setNewTesti] = useState({ guest_name: '', origin_country: '', service_visited: '', rating: 5, quote: '', consent_verified: true, is_published: true });
  const [replyingId, setReplyingId] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replySaving, setReplySaving] = useState(false);
  const [replyError, setReplyError] = useState('');
  const [editingMsg, setEditingMsg] = useState<ContactMessage | null>(null);
  const [editMsgSaving, setEditMsgSaving] = useState(false);
  const [editMsgError, setEditMsgError] = useState('');
  const [deleteMsgId, setDeleteMsgId] = useState<number | null>(null);
  const [deletingMsg, setDeletingMsg] = useState(false);

  if (mode === 'team') {
    const handleAdd = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!newTeam.name || !newTeam.role_title) return;
      await fetch('/api/admin/team', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify(newTeam),
      });
      setNewTeam({ name: '', role_title: '', bio: '', photo: '/src/assets/images/team_papua_field_1796791822819.jpg', instagram: '' });
      await onRefresh();
    };
    return (
      <div className="space-y-5">
        <h2 className="text-lg font-bold text-[#123B67]">Team Travelerspapua</h2>
        <form onSubmit={handleAdd} className="p-4 bg-white border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <input type="text" required placeholder="Nama lengkap" value={newTeam.name} onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="text" required placeholder="Jabatan" value={newTeam.role_title} onChange={(e) => setNewTeam({ ...newTeam, role_title: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="text" placeholder="Deskripsi singkat" value={newTeam.bio} onChange={(e) => setNewTeam({ ...newTeam, bio: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg sm:col-span-2" />
          <div className="flex items-center gap-2">
            <input type="text" value={newTeam.photo} onChange={(e) => setNewTeam({ ...newTeam, photo: e.target.value })} className="flex-1 px-3 py-2 border border-slate-300 rounded-lg" />
            <FileUploadButton authToken={authToken} accept="image/*" label="Foto" onUploaded={(url) => setNewTeam({ ...newTeam, photo: url })} />
          </div>
          <button type="submit" className="px-4 py-2 font-semibold text-white bg-[#123B67] rounded-lg cursor-pointer">Tambah Anggota Tim</button>
        </form>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {team.map((m) => (
            <div key={m.id} className="p-4 bg-white border border-slate-200 rounded-xl flex justify-between gap-3 text-xs">
              <div>
                <p className="font-bold text-[#123B67]">{m.name}</p>
                <p className="text-[#1687C9]">{m.role_title}</p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await fetch(`/api/admin/team/${m.id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${authToken}` } });
                  await onRefresh();
                }}
                className="text-rose-600 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'galleries') {
    const handleAdd = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!newGallery.title) return;
      await fetch('/api/admin/galleries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify(newGallery),
      });
      setNewGallery({ title: '', location: 'Raja Ampat', caption: '', image_url: '/src/assets/images/hero_raja_ampat_1796791820892.jpg' });
      await onRefresh();
    };
    return (
      <div className="space-y-5">
        <h2 className="text-lg font-bold text-[#123B67]">Galeri Foto Lapangan</h2>
        <form onSubmit={handleAdd} className="p-4 bg-white border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <input type="text" required placeholder="Judul foto" value={newGallery.title} onChange={(e) => setNewGallery({ ...newGallery, title: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="text" placeholder="Lokasi" value={newGallery.location} onChange={(e) => setNewGallery({ ...newGallery, location: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
          <div className="flex items-center gap-2">
            <FileUploadButton authToken={authToken} accept="image/*" label="Upload Foto" onUploaded={(url) => setNewGallery({ ...newGallery, image_url: url })} />
            <button type="submit" className="px-4 py-2 font-semibold text-white bg-[#123B67] rounded-lg cursor-pointer">Simpan</button>
          </div>
        </form>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleries.map((g) => (
            <div key={g.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden text-xs">
              <img src={g.image_url} alt={g.title} className="w-full h-28 object-cover" />
              <div className="p-3 flex items-center justify-between gap-2">
                <span className="font-semibold text-[#123B67] truncate">{g.title}</span>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/galleries/${g.id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${authToken}` } });
                    await onRefresh();
                  }}
                  className="text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'testimonials') {
    const handleAdd = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!newTesti.consent_verified || !newTesti.guest_name || !newTesti.quote) return;
      await fetch('/api/admin/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify(newTesti),
      });
      setNewTesti({ guest_name: '', origin_country: '', service_visited: '', rating: 5, quote: '', consent_verified: true, is_published: true });
      await onRefresh();
    };
    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-lg font-bold text-[#123B67]">Ulasan Wisatawan & Testimoni Tamu</h2>
          <p className="text-xs text-slate-500">Menampilkan ulasan yang ditulis langsung oleh wisatawan maupun yang ditambahkan admin dalam Bahasa Indonesia.</p>
        </div>
        <form onSubmit={handleAdd} className="p-4 bg-white border border-slate-200 rounded-xl space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input type="text" required placeholder="Nama Tamu" value={newTesti.guest_name} onChange={(e) => setNewTesti({ ...newTesti, guest_name: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
            <input type="text" required placeholder="Negara Asal" value={newTesti.origin_country} onChange={(e) => setNewTesti({ ...newTesti, origin_country: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
            <input type="text" placeholder="Layanan yang Dikunjungi (opsional)" value={newTesti.service_visited} onChange={(e) => setNewTesti({ ...newTesti, service_visited: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
            <select
              value={newTesti.rating}
              onChange={(e) => setNewTesti({ ...newTesti, rating: Number(e.target.value) })}
              aria-label="Rating Bintang"
              className="px-3 py-2 border border-slate-300 rounded-lg bg-white font-semibold text-[#123B67]"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>{r} Bintang</option>
              ))}
            </select>
          </div>
          <textarea rows={2} required placeholder="Tulisan ulasan tamu..." value={newTesti.quote} onChange={(e) => setNewTesti({ ...newTesti, quote: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" required checked={newTesti.consent_verified} onChange={(e) => setNewTesti({ ...newTesti, consent_verified: e.target.checked })} />
              <span>Pelanggan menyetujui publikasi ulasan</span>
            </label>
            <button type="submit" className="px-4 py-2 font-semibold text-white bg-[#123B67] rounded-lg cursor-pointer">Simpan Ulasan</button>
          </div>
        </form>
        <div className="space-y-2">
          {testimonials.length === 0 ? (
            <p className="p-6 bg-white border border-slate-200 rounded-xl text-center text-xs text-slate-500">
              Belum ada ulasan tamu tersimpan.
            </p>
          ) : (
            testimonials.map((t) => {
              const starCount = Math.max(1, Math.min(5, Math.round(t.rating || 5)));
              return (
                <div key={t.id} className="p-4 bg-white border border-slate-200 rounded-xl flex items-start justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold text-[#123B67]">{t.guest_name} · {t.origin_country}</p>
                      <span className="inline-flex items-center gap-0.5 text-amber-500 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{starCount}/5</span>
                      </span>
                      <span className={t.is_published ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                        · {t.is_published ? 'Tayang' : 'Disembunyikan'}
                      </span>
                    </div>
                    <p className="text-slate-600">“{t.quote}”</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(`/api/admin/testimonials/${t.id}`, {
                          method: 'PUT',
                          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
                          body: JSON.stringify({ is_published: !t.is_published }),
                        });
                        await onRefresh();
                      }}
                      className="text-[#1687C9] font-semibold cursor-pointer"
                    >
                      {t.is_published ? 'Sembunyikan' : 'Tayangkan'}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(`/api/admin/testimonials/${t.id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${authToken}` } });
                        await onRefresh();
                      }}
                      aria-label={`Hapus ulasan ${t.guest_name}`}
                      className="text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  // Messages
  const handleSaveReply = async (e: React.FormEvent, msg: ContactMessage) => {
    e.preventDefault();
    const cleanReply = replyText.trim();
    if (!cleanReply) {
      setReplyError('Tulis isi balasan terlebih dahulu.');
      return;
    }
    setReplySaving(true);
    setReplyError('');
    try {
      const res = await fetch(`/api/admin/messages/${msg.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({ admin_reply_note: cleanReply, is_read: true }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setReplyError(json.error || 'Gagal menyimpan balasan.');
        return;
      }
      setReplyingId(null);
      setReplyText('');
      await onRefresh();
    } finally {
      setReplySaving(false);
    }
  };

  const handleSaveEditedMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMsg) return;
    setEditMsgSaving(true);
    setEditMsgError('');
    try {
      const res = await fetch(`/api/admin/messages/${editingMsg.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({
          name: editingMsg.name,
          email: editingMsg.email,
          whatsapp: editingMsg.whatsapp,
          subject: editingMsg.subject,
          message: editingMsg.message,
          is_read: editingMsg.is_read,
          admin_reply_note: editingMsg.admin_reply_note,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setEditMsgError(json.error || 'Gagal memperbarui pesan.');
        return;
      }
      setEditingMsg(null);
      await onRefresh();
    } finally {
      setEditMsgSaving(false);
    }
  };

  const confirmDeleteMessage = async () => {
    if (deleteMsgId == null) return;
    setDeletingMsg(true);
    try {
      const res = await fetch(`/api/admin/messages/${deleteMsgId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        if (replyingId === deleteMsgId) {
          setReplyingId(null);
          setReplyText('');
        }
        if (editingMsg?.id === deleteMsgId) {
          setEditingMsg(null);
        }
        setDeleteMsgId(null);
        await onRefresh();
      }
    } finally {
      setDeletingMsg(false);
    }
  };

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-bold text-[#123B67]">Pesan Kontak Masuk ({messages.length})</h2>
      <div className="space-y-3">
        {messages.length === 0 ? (
          <div className="p-6 bg-white border border-slate-200 rounded-xl text-center text-xs text-slate-500">
            Belum ada pesan kontak masuk.
          </div>
        ) : (
          messages.map((m) => {
            const isReplying = replyingId === m.id;
            const isEditing = editingMsg?.id === m.id;
            const defaultWaMsg = `Halo ${m.name}, membalas pesan Anda di Travelerspapua terkait "${m.subject}": ${
              (isReplying ? replyText : m.admin_reply_note) || ''
            }`.trim();
            const mailtoHref = `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent(
              `Re: ${m.subject}`
            )}&body=${encodeURIComponent(
              `Halo ${m.name},\n\nMenanggapi pesan Anda di Travelerspapua:\n${
                (isReplying ? replyText : m.admin_reply_note) || ''
              }\n\nSalam,\nTim Travelerspapua`
            )}`;

            return (
              <div
                key={m.id}
                data-testid={`contact-message-card-${m.id}`}
                className={`p-4 rounded-xl border text-xs space-y-3 ${
                  m.is_read ? 'bg-white border-slate-200' : 'bg-sky-50/50 border-[#1687C9]/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start sm:justify-between gap-3">
                  <div className="space-y-1 min-w-0 flex-1 sm:min-w-[220px]">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold text-[#123B67] break-words">{m.subject}</p>
                      <span
                        className={`px-2 py-0.5 rounded font-semibold text-[11px] ${
                          m.is_read ? 'bg-slate-100 text-slate-600' : 'bg-[#1687C9]/15 text-[#123B67]'
                        }`}
                      >
                        {m.is_read ? 'Dibaca' : 'Baru'}
                      </span>
                      {m.admin_reply_note && (
                        <span className="px-2 py-0.5 rounded font-semibold text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Sudah Dibalas
                        </span>
                      )}
                    </div>
                    <p className="text-slate-500 break-words">
                      {m.name} · {m.email} · {m.whatsapp}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto min-w-0 max-w-full">
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingMsg(null);
                          setReplyError('');
                          if (isReplying) {
                            setReplyingId(null);
                            setReplyText('');
                          } else {
                            setReplyingId(m.id);
                            setReplyText(m.admin_reply_note || '');
                          }
                        }}
                        aria-label={`Balas pesan ${m.name}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1687C9] text-white hover:bg-[#123B67] font-semibold cursor-pointer"
                      >
                        <Reply className="w-3.5 h-3.5" />
                        <span>{m.admin_reply_note ? 'Edit Balasan' : 'Balas'}</span>
                      </button>
                    )}

                    <a
                      href={buildWhatsAppLink(m.whatsapp, defaultWaMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-semibold"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Balas WA</span>
                    </a>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 text-[#123B67] hover:bg-slate-200 font-semibold"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(`/api/admin/messages/${m.id}`, {
                          method: 'PATCH',
                          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
                          body: JSON.stringify({ is_read: !m.is_read }),
                        });
                        await onRefresh();
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[#123B67] hover:bg-slate-50 font-semibold cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{m.is_read ? 'Tandai Baru' : 'Tandai Dibaca'}</span>
                    </button>

                    {isSuperAdmin && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setReplyingId(null);
                            setEditMsgError('');
                            setEditingMsg(isEditing ? null : { ...m });
                          }}
                          aria-label={`Edit pesan ${m.name}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[#123B67] hover:bg-slate-50 font-semibold cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5 text-[#1687C9]" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteMsgId(m.id)}
                          aria-label={`Hapus pesan ${m.name}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Hapus</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {!isEditing && (
                  <p className="text-slate-700 leading-relaxed whitespace-pre-line">{m.message}</p>
                )}

                {m.admin_reply_note && !isReplying && !isEditing && (
                  <div className="p-3 rounded-lg bg-emerald-50/70 border border-emerald-200/80 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-emerald-800">
                      <span>Balasan {m.replied_by || 'Super Admin'}</span>
                      {m.replied_at && (
                        <span className="font-mono text-emerald-700/80">
                          {new Date(m.replied_at).toLocaleString('id-ID')}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-700 leading-relaxed whitespace-pre-line">{m.admin_reply_note}</p>
                  </div>
                )}

                {isSuperAdmin && isReplying && (
                  <form
                    onSubmit={(e) => handleSaveReply(e, m)}
                    className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <label htmlFor={`reply-msg-${m.id}`} className="font-bold text-[#123B67]">
                        Balas Pesan {m.name}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setReplyingId(null);
                          setReplyText('');
                          setReplyError('');
                        }}
                        className="text-slate-400 hover:text-[#123B67] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea
                      id={`reply-msg-${m.id}`}
                      rows={3}
                      required
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Tulis balasan resmi untuk pesan kontak ini..."
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                    />
                    {replyError && <p className="text-rose-600 font-medium">{replyError}</p>}
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setReplyingId(null);
                          setReplyText('');
                          setReplyError('');
                        }}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 font-semibold cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        disabled={replySaving}
                        className="px-4 py-1.5 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer disabled:opacity-60"
                      >
                        {replySaving ? 'Menyimpan...' : 'Simpan Balasan'}
                      </button>
                    </div>
                  </form>
                )}

                {isSuperAdmin && isEditing && editingMsg && (
                  <form
                    onSubmit={handleSaveEditedMessage}
                    className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <span className="font-bold text-[#123B67]">Edit Pesan Kontak</span>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingMsg(null);
                          setEditMsgError('');
                        }}
                        className="text-slate-400 hover:text-[#123B67] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-[#123B67] mb-1">Nama Pengirim *</label>
                        <input
                          type="text"
                          required
                          value={editingMsg.name}
                          onChange={(e) => setEditingMsg({ ...editingMsg, name: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-[#123B67] mb-1">Email *</label>
                        <input
                          type="email"
                          required
                          value={editingMsg.email}
                          onChange={(e) => setEditingMsg({ ...editingMsg, email: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-[#123B67] mb-1">WhatsApp *</label>
                        <input
                          type="text"
                          required
                          value={editingMsg.whatsapp}
                          onChange={(e) => setEditingMsg({ ...editingMsg, whatsapp: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-[#123B67] mb-1">Subjek *</label>
                        <input
                          type="text"
                          required
                          value={editingMsg.subject}
                          onChange={(e) => setEditingMsg({ ...editingMsg, subject: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-semibold text-[#123B67] mb-1">Isi Pesan *</label>
                      <textarea
                        rows={3}
                        required
                        value={editingMsg.message}
                        onChange={(e) => setEditingMsg({ ...editingMsg, message: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#123B67] mb-1">Catatan Balasan Admin</label>
                      <textarea
                        rows={2}
                        value={editingMsg.admin_reply_note || ''}
                        onChange={(e) => setEditingMsg({ ...editingMsg, admin_reply_note: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                      />
                    </div>
                    {editMsgError && <p className="text-rose-600 font-medium">{editMsgError}</p>}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="inline-flex items-center gap-2 text-[#123B67]">
                        <input
                          type="checkbox"
                          checked={editingMsg.is_read}
                          onChange={(e) => setEditingMsg({ ...editingMsg, is_read: e.target.checked })}
                        />
                        <span>Sudah dibaca</span>
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingMsg(null);
                            setEditMsgError('');
                          }}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 font-semibold cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="submit"
                          disabled={editMsgSaving}
                          className="px-4 py-1.5 rounded-lg bg-[#123B67] hover:bg-[#1687C9] text-white font-semibold cursor-pointer disabled:opacity-60"
                        >
                          {editMsgSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            );
          })
        )}
      </div>

      <ConfirmDeleteModal
        open={deleteMsgId != null}
        title="Hapus Pesan Kontak"
        itemLabel={messages.find((m) => m.id === deleteMsgId)?.subject || 'Pesan Kontak'}
        description="Tindakan ini akan menghapus pesan kontak masuk secara permanen beserta catatan balasannya."
        busy={deletingMsg}
        onClose={() => setDeleteMsgId(null)}
        onConfirm={confirmDeleteMessage}
      />
    </div>
  );
}
