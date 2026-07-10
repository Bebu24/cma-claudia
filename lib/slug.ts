// Turns a property title into a URL-safe slug:
//   "Casa en Cañada del Refugio" -> "casa-en-canada-del-refugio"
// Accents and ñ are stripped so URLs and the exported HTML filenames stay
// ASCII-safe (project convention; avoids URL-encoding issues on static hosting).
export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}
