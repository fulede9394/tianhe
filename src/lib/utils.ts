import { clsx, type ClassValue } from "clsx"
import { format } from "date-fns"
import { zhCN } from "date-fns/locale"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(iso: string, fmt = "yyyy-MM-dd") {
  return format(new Date(iso), fmt, { locale: zhCN })
}

export function formatDateTime(iso: string) {
  return formatDate(iso, "yyyy-MM-dd HH:mm")
}
