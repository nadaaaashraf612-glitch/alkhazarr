const mods = import.meta.glob("../assets/img/*.webp", { eager: true, import: "default" }) as Record<string, string>;
export const img: Record<string, string> = {};
for (const k in mods) img[k.split("/").pop()!.replace(".webp", "")] = mods[k];
