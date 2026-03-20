/**
 * Génère une clé stable pour un élément : utilise `id` si présent,
 * sinon tombe back sur la représentation JSON ou la valeur primitive.
 */
export function keyOf(el) {
  if (el && typeof el === "object") return el.id ?? JSON.stringify(el);
  return el;
}

/**
 * Retourne une représentation lisible complète d'un élément.
 * - objets -> `{ key: value, ... }`
 * - tableaux -> `[v1, v2, ...]`
 * - primitifs -> String(value)
 */
export function display(el) {
  if (el == null) return String(el);

  if (Array.isArray(el)) {
    return (
      `[` +
      el
        .map((v) => (typeof v === "object" ? JSON.stringify(v) : String(v)))
        .join(", ") +
      `]`
    );
  }

  if (typeof el === "object") {
    const parts = Object.entries(el).map(
      ([k, v]) =>
        `${k}: ${v == null ? String(v) : typeof v === "object" ? JSON.stringify(v) : String(v)}`,
    );
    return `{ ${parts.join(", ")} }`;
  }

  return String(el);
}

/**
 * Convertit un tableau d'éléments en tableau de leurs `id` si présent,
 * sinon retourne la valeur primitive.
 */
export function toIds(arr = []) {
  if (!Array.isArray(arr)) return [];
  return arr.map((el) =>
    el && typeof el === "object" && "id" in el ? el.id : el,
  );
}
