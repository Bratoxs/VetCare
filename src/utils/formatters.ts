/**
 * Deja únicamente números (0-9).
 * Útil para cédula, teléfono, códigos, etc.
 */
export function soloNumeros(valor: string): string {
  return valor.replace(/\D/g, "");
}

/**
 * Deja únicamente letras (incluye tildes, ñ y espacios).
 * Útil para nombres y apellidos.
 */
export function soloLetras(valor: string): string {
  return valor.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/g, "");
}

/**
 * Deja letras, espacios y punto (útil si guardas títulos como "Dr. Marco Bravo").
 */
export function soloLetrasYTitulo(valor: string): string {
  return valor.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ.\s]/g, "");
}