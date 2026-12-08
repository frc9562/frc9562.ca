import { clsx, type ClassValue } from "clsx";

// Plain clsx: tailwind-merge would treat custom utilities such as
// `text-display-lg` as colours and drop them.
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
