"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronDown, 
  Search, 
  Layers, 
  UserCircle, 
  FileText, 
  MessageSquare, 
  Settings, 
  HelpCircle, 
  Phone, 
  Mail, 
  Clock,
  MessageCircle,
  Building2,
} from "lucide-react";
import clsx from "clsx";
import { useFaqs, useSettings, incrementFaqClick } from "@/services/serviceStore";

export const faqCategories = [
  { id: "dinas", label: "FAQ Dinas / OPD", icon: Building2 },
  { id: "semua", label: "Semua Umum", icon: Layers },
  { id: "akun", label: "Akun & Akses", icon: UserCircle },
  { id: "layanan", label: "Layanan Publik", icon: FileText },
  { id: "pengaduan", label: "Pengaduan", icon: MessageSquare },
  { id: "teknis", label: "Teknis", icon: Settings },
  { id: "lainnya", label: "Lainnya", icon: HelpCircle },
];

export default function FaqSection() {
  const { faqs } = useFaqs();
  const { settings } = useSettings();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState("semua");
  const [selectedOpd, setSelectedOpd] = useState("semua");
  const [searchQuery, setSearchQuery] = useState("");

  // Listen to cross-component category selection (e.g. from service catalog shortcut)
  useEffect(() => {
    const handleSelectCategory = (e: any) => {
      if (e.detail) {
        setSelectedCategory(e.detail);
        setOpenIndex(0);
        const faqSection = document.getElementById("faq");
        if (faqSection) {
          faqSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };
    window.addEventListener("select-faq-category", handleSelectCategory);
    return () => window.removeEventListener("select-faq-category", handleSelectCategory);
  }, []);

  const activeFaqs = faqs.filter((f) => f.isActive !== false);

  const filteredFaqs = activeFaqs.filter((faq) => {
    // When "semua" is selected, only display general/public FAQs without mixing in OPD-specific FAQs
    const matchesCategory =
      selectedCategory === "semua"
        ? faq.category !== "dinas"
        : faq.category === selectedCategory;

    const matchesOpd =
      selectedCategory !== "dinas" ||
      selectedOpd === "semua" ||
      faq.agency === selectedOpd ||
      (selectedOpd === "Badan Pendapatan Daerah" && (faq.agency === "Bapenda" || (faq.agency || "").toLowerCase().includes("pendapatan") || (faq.agency || "").toLowerCase().includes("bapenda"))) ||
      (selectedOpd === "Dinas Kependudukan dan Pencatatan Sipil" && (faq.agency === "Disdukcapil" || (faq.agency || "").toLowerCase().includes("dukcapil"))) ||
      (selectedOpd === "Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu" && (faq.agency === "DPMPTSP" || (faq.agency || "").toLowerCase().includes("penanaman modal") || (faq.agency || "").toLowerCase().includes("dpmptsp"))) ||
      (selectedOpd === "Dinas Kesehatan" && (faq.agency === "Dinkes" || (faq.agency || "").toLowerCase().includes("kesehatan") || (faq.agency || "").toLowerCase().includes("dinkes"))) ||
      (selectedOpd === "Diskominfosantik" && (!faq.agency || faq.agency === "Diskominfosantik" || (faq.agency || "").toLowerCase().includes("kominfo")));
    const q = (searchQuery || "").toLowerCase().trim();
    const matchesSearch =
      q === "" ||
      (faq.question || "").toLowerCase().includes(q) ||
      (faq.answer || "").toLowerCase().includes(q) ||
      (faq.agency && faq.agency.toLowerCase().includes(q));
    return matchesCategory && matchesOpd && matchesSearch;
  });

  const toggleFaq = (index: number) => {
    const isOpening = openIndex !== index;
    setOpenIndex(isOpening ? index : null);
    if (isOpening && filteredFaqs[index]) {
      incrementFaqClick(filteredFaqs[index].id);
    }
  };

  return (
    <section id="faq" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 scroll-mt-16">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Breadcrumb */}
        <div className="text-sm text-slate-400 dark:text-slate-500 mb-8">
          <a href="#beranda" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</a>
          <span className="mx-2">›</span>
          <span className="text-slate-700 dark:text-slate-300">Bantuan & FAQ</span>
        </div>

        {/* Hero Header */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3">
                Pusat Bantuan & <span className="text-blue-600 dark:text-blue-400">FAQ</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                Temukan jawaban atas pertanyaan yang paling sering diajukan seputar layanan SPBE Kabupaten Bekasi.
              </p>
            </div>
            
            {/* Decorative Chat Bubbles */}
            <div className="hidden md:flex items-center justify-center relative w-36 h-28 shrink-0">
              <div className="absolute top-0 right-4 w-20 h-14 bg-blue-600 rounded-2xl rounded-br-sm flex items-center justify-center shadow-lg shadow-blue-600/20">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <div className="absolute bottom-0 left-4 w-22 h-12 bg-blue-500 rounded-2xl rounded-bl-sm flex items-center justify-center shadow-lg shadow-blue-500/20 px-4">
                <span className="text-white text-xl font-bold">?</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="flex items-center bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
            <div className="pl-5 text-slate-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              suppressHydrationWarning
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setOpenIndex(null); }}
              placeholder='Cari pertanyaan, misalnya "buat akun", "login", "pengaduan"...'
              className="flex-1 px-4 py-4 bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none text-sm md:text-base"
            />
            <button className="m-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors flex items-center gap-2 shrink-0">
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex overflow-x-auto gap-3 mb-6 pb-1 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]" suppressHydrationWarning>
          {faqCategories.map((cat) => {
            const Icon = cat.icon;
            const isCatSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setOpenIndex(null);
                }}
                className={clsx(
                  "flex flex-col items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold transition-all shrink-0 min-w-[80px]",
                  isCatSelected
                    ? "bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 shadow-xs"
                    : "bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-slate-600"
                )}
              >
                <div className="flex items-center gap-1">
                  <Icon className="w-5 h-5" />
                  {cat.id === "dinas" && (
                    <ChevronDown className={clsx("w-3.5 h-3.5 transition-transform", isCatSelected && "rotate-180 text-blue-600 dark:text-blue-400")} />
                  )}
                </div>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* OPD Sub-Filter Dropdown Selector */}
        <AnimatePresence>
          {selectedCategory === "dinas" && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mb-8 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-blue-50/90 via-indigo-50/70 to-blue-50/90 dark:from-slate-800/90 dark:via-indigo-950/40 dark:to-slate-800/90 border border-blue-200/80 dark:border-blue-900/60 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-600/10 dark:bg-blue-400/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <span>Pilih Perangkat Daerah (OPD)</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                      {filteredFaqs.length} Topik
                    </span>
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Pilih dinas atau badan terkait untuk melihat FAQ spesifik instansi
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <label htmlFor="faq-opd-select" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Instansi:
                </label>
                <div className="relative">
                  <select
                    id="faq-opd-select"
                    value={selectedOpd}
                    onChange={(e) => {
                      setSelectedOpd(e.target.value);
                      setOpenIndex(null);
                    }}
                    className="appearance-none pl-3.5 pr-8 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-900 border border-blue-300 dark:border-blue-700 text-slate-800 dark:text-slate-100 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="semua">Semua Perangkat Daerah ({activeFaqs.filter(f => f.category === "dinas").length})</option>
                    <option value="Badan Pendapatan Daerah">Badan Pendapatan Daerah (Bapenda)</option>
                    <option value="Dinas Kependudukan dan Pencatatan Sipil">Dinas Kependudukan & Catatan Sipil (Disdukcapil)</option>
                    <option value="Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu">Dinas Penanaman Modal & PTSP (DPMPTSP)</option>
                    <option value="Dinas Kesehatan">Dinas Kesehatan (Dinkes)</option>
                    <option value="Diskominfosantik">Diskominfosantik (Kominfo)</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FAQ Section Header */}
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Pertanyaan yang Sering Diajukan
          </h3>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3 mb-14">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <motion.div
                  key={faq.question}
                  layout
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
                  transition={{ delay: index * 0.05, duration: 0.25, ease: "easeOut" }}
                  className={clsx(
                    "bg-white dark:bg-slate-800 rounded-xl border transition-colors duration-200",
                    openIndex === index
                      ? "border-blue-300 dark:border-blue-500/40 shadow-sm"
                      : "border-slate-200 dark:border-slate-700 hover:border-blue-200 dark:hover:border-slate-600"
                  )}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-4 md:p-5 text-left group/btn"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 flex-1 pr-4">
                      <span className="font-medium text-slate-800 dark:text-slate-100 group-hover/btn:text-blue-600 dark:group-hover/btn:text-blue-400 transition-colors duration-200">
                        {faq.question}
                      </span>
                      {faq.category === "dinas" && (
                        <span className="inline-flex items-center gap-1 w-fit px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/80 shrink-0">
                          <Building2 className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                          {faq.agency || "Layanan Dinas"}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <motion.div
                        animate={{ rotate: openIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className={clsx(
                          "transition-colors duration-200",
                          openIndex === index ? "text-blue-600 dark:text-blue-400" : "text-slate-400"
                        )}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 md:px-5 pb-4 md:pb-5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-700/50 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
              >
                <Search className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                <p className="text-slate-500 dark:text-slate-400 font-medium">Tidak ada pertanyaan ditemukan</p>
                <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Coba ubah kata kunci atau kategori pencarian Anda.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Contact Card */}
        <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 md:p-8">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Butuh bantuan lebih lanjut?
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            Tim kami siap membantu Anda.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a 
              suppressHydrationWarning
              href={`https://api.whatsapp.com/send/?phone=${(settings.contactPhone || "6281313131967").replace(/[^0-9]/g, "")}&text=Helpdesk+TIK+SPBE&type=phone_number&app_absent=0`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500/40 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-600 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white">Hubungi Kami</div>
                <div className="text-xs text-slate-500 dark:text-slate-400" suppressHydrationWarning>{settings.contactPhone || "via WhatsApp"}</div>
              </div>
            </a>
            
            <a 
              suppressHydrationWarning
              href={`mailto:${settings.contactEmail || "spbe@bekasikab.go.id"}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500/40 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-600 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white">Kirim Email</div>
                <div className="text-xs text-slate-500 dark:text-slate-400" suppressHydrationWarning>{settings.contactEmail || "spbe@bekasikab.go.id"}</div>
              </div>
            </a>
            
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700">
              <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white">Jam Operasional</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">08.00 - 16.00 WIB</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
