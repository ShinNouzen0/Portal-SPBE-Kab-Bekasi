"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  X,
  Building2,
  Layers,
  UserCircle,
  FileText,
  MessageSquare,
  Settings,
  CheckCircle2,
  AlertCircle,
  Info,
} from "lucide-react";
import clsx from "clsx";
import { FaqItem } from "@/services/serviceStore";

interface FaqFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (faq: Omit<FaqItem, "id"> | Partial<FaqItem>) => void;
  initialData?: FaqItem | null;
  currentAdminAgency?: string;
  isSuperAdmin: boolean;
  opdList: string[];
}

export default function FaqFormModal({
  isOpen,
  onClose,
  onSave,
  initialData,
  currentAdminAgency = "Badan Pendapatan Daerah",
  isSuperAdmin,
  opdList,
}: FaqFormModalProps) {
  const isEditing = Boolean(initialData);

  // Default values
  const defaultCategory = !isSuperAdmin ? "dinas" : "akun";
  const defaultAgency = !isSuperAdmin ? currentAdminAgency : "Diskominfosantik";

  const [category, setCategory] = useState<string>(defaultCategory);
  const [agency, setAgency] = useState<string>(defaultAgency);
  const [question, setQuestion] = useState<string>("");
  const [answer, setAnswer] = useState<string>("");
  const [order, setOrder] = useState<number>(1);
  const [isActive, setIsActive] = useState<boolean>(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset or initialize state whenever modal opens or initialData changes
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setCategory(initialData.category || (!isSuperAdmin ? "dinas" : "akun"));
        setAgency(initialData.agency || (!isSuperAdmin ? currentAdminAgency : "Diskominfosantik"));
        setQuestion(initialData.question || "");
        setAnswer(initialData.answer || "");
        setOrder(initialData.order || 1);
        setIsActive(initialData.isActive !== false);
      } else {
        setCategory(!isSuperAdmin ? "dinas" : "akun");
        setAgency(!isSuperAdmin ? currentAdminAgency : "Diskominfosantik");
        setQuestion("");
        setAnswer("");
        setOrder(1);
        setIsActive(true);
      }
      setErrors({});
    }
  }, [isOpen, initialData, isSuperAdmin, currentAdminAgency]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!question.trim()) {
      newErrors.question = "Judul pertanyaan wajib diisi.";
    }
    if (!answer.trim()) {
      newErrors.answer = "Jawaban lengkap wajib diisi.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // For Admin OPD, always enforce category 'dinas' and their agency
    const finalCategory = !isSuperAdmin ? "dinas" : category;
    const finalAgency = !isSuperAdmin
      ? currentAdminAgency
      : category === "dinas"
      ? agency || "Diskominfosantik"
      : "Diskominfosantik";

    onSave({
      category: finalCategory,
      agency: finalAgency,
      question: question.trim(),
      answer: answer.trim(),
      order: Number(order) || 1,
      isActive,
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="relative w-full max-w-xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10 my-6"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/40">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-xs">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {isEditing ? "Edit Pertanyaan FAQ" : "Tambah Pertanyaan FAQ Baru"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {!isSuperAdmin
                    ? `Otomatis ditautkan ke ${currentAdminAgency}`
                    : "Kelola pertanyaan dan jawaban bantuan SPBE Kabupaten Bekasi"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Tutup Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[78vh] overflow-y-auto custom-scrollbar">
            {/* Automatic OPD Banner for Admin OPD */}
            {!isSuperAdmin ? (
              <div className="p-3.5 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-800/60 flex items-start gap-3">
                <Building2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
                    Otomatisasi Kategori OPD Aktif
                  </p>
                  <p className="text-[11px] text-indigo-700 dark:text-indigo-300 mt-0.5 leading-snug">
                    Karena Anda masuk sebagai <strong>Admin OPD</strong>, pertanyaan FAQ ini secara otomatis diklasifikasikan ke dalam <strong>FAQ Layanan Dinas</strong> khusus untuk <strong>{currentAdminAgency}</strong>.
                  </p>
                </div>
              </div>
            ) : (
              /* Super Admin Controls */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Kategori Pertanyaan <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                  >
                    <option value="dinas">🏛️ Layanan Dinas / OPD</option>
                    <option value="akun">👤 Akun & Akses</option>
                    <option value="layanan">📄 Layanan Publik</option>
                    <option value="pengaduan">💬 Pengaduan Masyarakat</option>
                    <option value="teknis">⚙️ Kendala Teknis</option>
                    <option value="lainnya">❓ Lainnya / Umum</option>
                  </select>
                </div>

                {category === "dinas" ? (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Perangkat Daerah (OPD) Pengelola <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={agency}
                      onChange={(e) => setAgency(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                    >
                      <option value="Badan Pendapatan Daerah">Badan Pendapatan Daerah (Bapenda)</option>
                      <option value="Dinas Kependudukan dan Pencatatan Sipil">Dinas Kependudukan dan Pencatatan Sipil</option>
                      <option value="Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu">Dinas Penanaman Modal & PTSP</option>
                      <option value="Dinas Kesehatan">Dinas Kesehatan</option>
                      <option value="Diskominfosantik">Diskominfosantik</option>
                      {opdList
                        .filter(
                          (o) =>
                            ![
                              "Badan Pendapatan Daerah",
                              "Dinas Kependudukan dan Pencatatan Sipil",
                              "Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu",
                              "Dinas Kesehatan",
                              "Diskominfosantik",
                            ].includes(o)
                        )
                        .map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Urutan Tampilan
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={order}
                      onChange={(e) => setOrder(parseInt(e.target.value) || 1)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Question Input */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Judul Pertanyaan (Question) <span className="text-rose-500">*</span>
                </label>
                <span className="text-[10px] text-slate-400 font-mono">
                  {question.length} karakter
                </span>
              </div>
              <input
                type="text"
                autoFocus
                placeholder="Contoh: Bagaimana cara memeriksa tagihan dan membayar PBB-P2 secara daring?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className={clsx(
                  "w-full px-3.5 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none transition-all",
                  errors.question
                    ? "border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                    : "border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                )}
              />
              {errors.question && (
                <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.question}
                </p>
              )}
            </div>

            {/* Answer Textarea */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Jawaban Lengkap (Answer) <span className="text-rose-500">*</span>
                </label>
                <span className="text-[10px] text-slate-400 font-mono">
                  {answer.length} karakter
                </span>
              </div>
              <textarea
                rows={5}
                placeholder="Tuliskan penjelasan detail langkah-langkah, persyaratan, alur, atau kanal bantuan resmi terkait..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className={clsx(
                  "w-full px-3.5 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-xs leading-relaxed focus:outline-none transition-all resize-none",
                  errors.answer
                    ? "border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                    : "border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                )}
              />
              {errors.answer && (
                <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.answer}
                </p>
              )}
            </div>

            {/* Toggle Status Aktif */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60">
              <input
                type="checkbox"
                id="isActiveToggle"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <label
                htmlFor="isActiveToggle"
                className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer select-none"
              >
                Publikasikan langsung ke Portal Publik (Status: Aktif)
              </label>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/25 active:scale-95 transition-all"
              >
                {isEditing ? "Simpan Perubahan" : "Terbitkan FAQ"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
