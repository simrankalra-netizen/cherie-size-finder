// shadcn's helper: joins class names and lets later Tailwind classes win over
// earlier ones (for example a className passed in overriding a default).
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
