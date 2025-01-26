import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateToken(type: string): string {
  const key = process.env.NEXT_PUBLIC_SECRET_KEY!;

  // Encryption logic using XOR on 'type' and 'timestamp'
  const encrypted = type
    .split("")
    .map(
      (char, index) =>
        char.charCodeAt(0) ^ key[index % key.length].charCodeAt(0)
    )
    .map((code) => String.fromCharCode(code))
    .join("");

  // Convert to Base64 to generate the final token
  return Buffer.from(encrypted).toString("base64");
}
