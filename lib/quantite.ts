type ResultatOk = { ok: true; valeur: number };
type ResultatErreur = { ok: false; message: string };
export type ResultatQuantite = ResultatOk | ResultatErreur;

export function validerQuantite(saisie: string, stock: number): ResultatQuantite {
  const trimmed = saisie.trim();

  if (trimmed === '' || trimmed === '0') {
    return { ok: false, message: 'Veuillez saisir une quantité.' };
  }

  const num = Number(trimmed.replace(',', '.'));

  if (isNaN(num) || trimmed === '') {
    return { ok: false, message: 'Veuillez saisir un nombre entier de lots.' };
  }

  if (!Number.isInteger(num)) {
    const bas = Math.floor(num);
    const haut = Math.ceil(num);
    return {
      ok: false,
      message: `Un lot ne se divise pas : choisissez ${bas} ou ${haut} lots.`,
    };
  }

  if (num < 1) {
    return { ok: false, message: 'La quantité doit être au moins 1 lot.' };
  }

  if (num > stock) {
    return { ok: false, message: `Maximum disponible : ${stock} lots` };
  }

  return { ok: true, valeur: num };
}
