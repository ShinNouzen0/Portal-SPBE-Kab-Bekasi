"use client";

import { useState } from "react";
import {
  Sprout,
  Users,
  HeartPulse,
  GraduationCap,
  Landmark,
  HeartHandshake,
  FileCheck,
  Briefcase,
  Trees,
  ShieldAlert,
  Bus,
  Globe,
  Compass,
  Building,
  Building2,
  FileText,
  Layers,
  LucideIcon,
} from "lucide-react";
import clsx from "clsx";

interface CategoryEmblemConfig {
  icon: LucideIcon;
  bgLight: string;
  bgDark: string;
  textLight: string;
  textDark: string;
  borderLight: string;
  borderDark: string;
}

const CATEGORY_EMBLEMS: Record<string, CategoryEmblemConfig> = {
  "Pangan & Pertanian": {
    icon: Sprout,
    bgLight: "bg-emerald-50",
    bgDark: "dark:bg-emerald-950/60",
    textLight: "text-emerald-600",
    textDark: "dark:text-emerald-400",
    borderLight: "border-emerald-200/90",
    borderDark: "dark:border-emerald-800/80",
  },
  "Kependudukan & Catatan Sipil": {
    icon: Users,
    bgLight: "bg-sky-50",
    bgDark: "dark:bg-sky-950/60",
    textLight: "text-sky-600",
    textDark: "dark:text-sky-400",
    borderLight: "border-sky-200/90",
    borderDark: "dark:border-sky-800/80",
  },
  "Kesehatan": {
    icon: HeartPulse,
    bgLight: "bg-rose-50",
    bgDark: "dark:bg-rose-950/60",
    textLight: "text-rose-600",
    textDark: "dark:text-rose-400",
    borderLight: "border-rose-200/90",
    borderDark: "dark:border-rose-800/80",
  },
  "Pendidikan & Pelatihan": {
    icon: GraduationCap,
    bgLight: "bg-indigo-50",
    bgDark: "dark:bg-indigo-950/60",
    textLight: "text-indigo-600",
    textDark: "dark:text-indigo-400",
    borderLight: "border-indigo-200/90",
    borderDark: "dark:border-indigo-800/80",
  },
  "Pajak, Keuangan & Retribusi": {
    icon: Landmark,
    bgLight: "bg-amber-50",
    bgDark: "dark:bg-amber-950/60",
    textLight: "text-amber-600",
    textDark: "dark:text-amber-400",
    borderLight: "border-amber-200/90",
    borderDark: "dark:border-amber-800/80",
  },
  "Sosial & Kesejahteraan": {
    icon: HeartHandshake,
    bgLight: "bg-purple-50",
    bgDark: "dark:bg-purple-950/60",
    textLight: "text-purple-600",
    textDark: "dark:text-purple-400",
    borderLight: "border-purple-200/90",
    borderDark: "dark:border-purple-800/80",
  },
  "Perizinan & Investasi": {
    icon: FileCheck,
    bgLight: "bg-violet-50",
    bgDark: "dark:bg-violet-950/60",
    textLight: "text-violet-600",
    textDark: "dark:text-violet-400",
    borderLight: "border-violet-200/90",
    borderDark: "dark:border-violet-800/80",
  },
  "Tenaga Kerja & Transmigrasi": {
    icon: Briefcase,
    bgLight: "bg-orange-50",
    bgDark: "dark:bg-orange-950/60",
    textLight: "text-orange-600",
    textDark: "dark:text-orange-400",
    borderLight: "border-orange-200/90",
    borderDark: "dark:border-orange-800/80",
  },
  "Lingkungan Hidup & Kebersihan": {
    icon: Trees,
    bgLight: "bg-teal-50",
    bgDark: "dark:bg-teal-950/60",
    textLight: "text-teal-600",
    textDark: "dark:text-teal-400",
    borderLight: "border-teal-200/90",
    borderDark: "dark:border-teal-800/80",
  },
  "Keamanan, Ketertiban & Kebencanaan": {
    icon: ShieldAlert,
    bgLight: "bg-red-50",
    bgDark: "dark:bg-red-950/60",
    textLight: "text-red-600",
    textDark: "dark:text-red-400",
    borderLight: "border-red-200/90",
    borderDark: "dark:border-red-800/80",
  },
  "Transportasi & Lalu Lintas": {
    icon: Bus,
    bgLight: "bg-cyan-50",
    bgDark: "dark:bg-cyan-950/60",
    textLight: "text-cyan-600",
    textDark: "dark:text-cyan-400",
    borderLight: "border-cyan-200/90",
    borderDark: "dark:border-cyan-800/80",
  },
  "Komunikasi, Informatika & SPBE": {
    icon: Globe,
    bgLight: "bg-blue-50",
    bgDark: "dark:bg-blue-950/60",
    textLight: "text-blue-600",
    textDark: "dark:text-blue-400",
    borderLight: "border-blue-200/90",
    borderDark: "dark:border-blue-800/80",
  },
  "Pariwisata & Kebudayaan": {
    icon: Compass,
    bgLight: "bg-fuchsia-50",
    bgDark: "dark:bg-fuchsia-950/60",
    textLight: "text-fuchsia-600",
    textDark: "dark:text-fuchsia-400",
    borderLight: "border-fuchsia-200/90",
    borderDark: "dark:border-fuchsia-800/80",
  },
  "Perumahan & Kawasan Permukiman": {
    icon: Building,
    bgLight: "bg-slate-50",
    bgDark: "dark:bg-slate-800",
    textLight: "text-slate-600",
    textDark: "dark:text-slate-300",
    borderLight: "border-slate-200",
    borderDark: "dark:border-slate-700",
  },
  "Pemberdayaan Masyarakat & Desa": {
    icon: Building2,
    bgLight: "bg-lime-50",
    bgDark: "dark:bg-lime-950/60",
    textLight: "text-lime-700",
    textDark: "dark:text-lime-400",
    borderLight: "border-lime-200/90",
    borderDark: "dark:border-lime-800/80",
  },
  "Pengawasan & Akuntabilitas": {
    icon: FileText,
    bgLight: "bg-blue-50",
    bgDark: "dark:bg-blue-950/60",
    textLight: "text-blue-700",
    textDark: "dark:text-blue-300",
    borderLight: "border-blue-200/90",
    borderDark: "dark:border-blue-800/80",
  },
};

const DEFAULT_EMBLEM: CategoryEmblemConfig = {
  icon: Layers,
  bgLight: "bg-gradient-to-br from-blue-50 to-indigo-100",
  bgDark: "dark:from-slate-700 dark:to-slate-800",
  textLight: "text-blue-600",
  textDark: "dark:text-blue-400",
  borderLight: "border-blue-100/80",
  borderDark: "dark:border-slate-600",
};

export function getCategoryEmblem(category?: string): CategoryEmblemConfig {
  if (!category) return DEFAULT_EMBLEM;
  // Match exact or prefix
  if (CATEGORY_EMBLEMS[category]) return CATEGORY_EMBLEMS[category];
  const foundKey = Object.keys(CATEGORY_EMBLEMS).find(
    (k) => category.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(category.toLowerCase())
  );
  return foundKey ? CATEGORY_EMBLEMS[foundKey] : DEFAULT_EMBLEM;
}

export interface ServiceLogoProps {
  src?: string | null;
  alt: string;
  category?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  innerClassName?: string;
}

export default function ServiceLogo({
  src,
  alt,
  category,
  size = "md",
  className,
  innerClassName,
}: ServiceLogoProps) {
  const [imgError, setImgError] = useState(false);

  const emblem = getCategoryEmblem(category);
  const Icon = emblem.icon;

  // Determine container dimensions based on size
  const sizeClasses = {
    xs: "w-8 h-8 rounded-lg",
    sm: "w-9 h-9 sm:w-10 sm:h-10 rounded-xl",
    md: "w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl",
    lg: "w-14 h-14 sm:w-16 sm:h-16 rounded-2xl",
    xl: "w-20 h-20 rounded-3xl",
  }[size];

  // Icon sizing
  const iconSizeClasses = {
    xs: "w-4 h-4",
    sm: "w-5 h-5",
    md: "w-5 h-5 sm:w-7 sm:h-7",
    lg: "w-7 h-7 sm:w-8 sm:h-8",
    xl: "w-10 h-10",
  }[size];

  // A logo is considered custom if it exists, is not empty, and is not the generic placeholder default.png
  const hasCustomLogo =
    Boolean(src) &&
    src !== "" &&
    src !== "/logos/default.png" &&
    !imgError;

  return (
    <div
      className={clsx(
        "relative flex items-center justify-center shrink-0 border overflow-hidden transition-all duration-300 shadow-xs",
        sizeClasses,
        hasCustomLogo
          ? "bg-white dark:bg-slate-800/90 border-slate-200/90 dark:border-slate-700/80 p-1.5"
          : `${emblem.bgLight} ${emblem.bgDark} ${emblem.borderLight} ${emblem.borderDark}`,
        className
      )}
    >
      {hasCustomLogo ? (
        <img
          src={src as string}
          alt={alt}
          onError={() => setImgError(true)}
          className={clsx(
            "w-full h-full object-contain select-none transition-transform duration-300",
            innerClassName
          )}
          loading="lazy"
        />
      ) : (
        <Icon
          className={clsx(
            iconSizeClasses,
            emblem.textLight,
            emblem.textDark,
            "transition-colors duration-300",
            innerClassName
          )}
        />
      )}
    </div>
  );
}
