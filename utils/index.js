export function normalizedText(text) {
  if (typeof text !== "string") {
    return text;
  }

  // 1. Normaliza a string para a forma NFD (Normalization Form D).
  //    Isso separa os caracteres de base dos seus diacríticos (acentos).
  //    Ex: 'á' se torna 'a' e o acento (caractere de combinação).
  const normalized = text.normalize("NFD");

  // 2. Usa uma RegEx para remover todos os caracteres de combinação (diacríticos).
  //    A RegEx /\p{Mn}/gu corresponde a todos os "Mark, nonspacing" (diacríticos).
  //    O flag 'u' é para Unicode, essencial para trabalhar com a maioria dos caracteres.
  const cleaned = normalized.replace(/\p{Mn}/gu, "");

  return cleaned;
}

export function formatScientificName(value) {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}
