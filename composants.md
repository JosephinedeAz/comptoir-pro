# Spec composants (extraite du Figma, page design system 39:186)

Notation : `$token` = classe Tailwind du token (ex. `$vert-500` → `bg-vert-500` / `text-vert-500` / `border-vert-500`). Tailles en px. `p` = padding haut,droite,bas,gauche. Bordures **intérieures** (box-sizing border-box / ring inset). Texte sans style Figma → taille + graisse indiquées (utiliser le token de même taille + `font-medium` / `font-semibold`).

Règles générales :
- Survol / focus / actif = CSS (`hover:`, `focus-visible:`, `aria-current`, `aria-expanded`). Transitions 200 ms ease.
- États dépendant des données = props typées.
- Composants d'affichage seulement : pas de state global ; props + événements (`onAjouter`, `onChange`, `onFermer`…).
- Photos : div `bg-creme-200`, prop `src?` pour plus tard (next/image).
- Textes = valeurs par défaut des props (contenu de démo).

---

## components/icones/
Un composant par icône, `size` (défaut 24, 20 pour Fermer/Envoyer), couleur via `currentColor` (remplacer les fill/stroke codés en dur).

```svg
<!-- Recherche 24 (fill) -->
<path fill-rule="evenodd" clip-rule="evenodd" d="M14.76 13.27L20.49 19L19 20.49L13.27 14.76C12.2 15.53 10.91 16 9.5 16C5.91 16 3 13.09 3 9.5C3 5.91 5.91 3 9.5 3C13.09 3 16 5.91 16 9.5C16 10.91 15.53 12.2 14.76 13.27ZM9.5 5C7.01 5 5 7.01 5 9.5C5 11.99 7.01 14 9.5 14C11.99 14 14 11.99 14 9.5C14 7.01 11.99 5 9.5 5Z" fill="currentColor"/>
<!-- Panier 24 (stroke 1.5, round) -->
<path d="M2 3H5L7.4 14.2C7.47013 14.5439 7.65864 14.8523 7.93271 15.0716C8.20679 15.2909 8.54908 15.4071 8.9 15.4H17.6C17.9373 15.4122 18.2689 15.3102 18.5411 15.1106C18.8133 14.911 19.0102 14.6254 19.1 14.3L21 7H6.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10.8 19.5C10.8 20.218 10.218 20.8 9.5 20.8C8.782 20.8 8.2 20.218 8.2 19.5C8.2 18.782 8.782 18.2 9.5 18.2C10.218 18.2 10.8 18.782 10.8 19.5Z" stroke="currentColor" stroke-width="1.5"/>
<path d="M18.3 19.5C18.3 20.218 17.718 20.8 17 20.8C16.282 20.8 15.7 20.218 15.7 19.5C15.7 18.782 16.282 18.2 17 18.2C17.718 18.2 18.3 18.782 18.3 19.5Z" stroke="currentColor" stroke-width="1.5"/>
<!-- Contact 24 (stroke 1.6) -->
<path d="M4 14V12C4 9.87827 4.84285 7.84344 6.34315 6.34315C7.84344 4.84285 9.87827 4 12 4C14.1217 4 16.1566 4.84285 17.6569 6.34315C19.1571 7.84344 20 9.87827 20 12V14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
<path d="M4.5 13H5.5C6.32843 13 7 13.6716 7 14.5V17.5C7 18.3284 6.32843 19 5.5 19H4.5C3.67157 19 3 18.3284 3 17.5V14.5C3 13.6716 3.67157 13 4.5 13Z" stroke="currentColor" stroke-width="1.6"/>
<path d="M18.5 13H19.5C20.3284 13 21 13.6716 21 14.5V17.5C21 18.3284 20.3284 19 19.5 19H18.5C17.6716 19 17 18.3284 17 17.5V14.5C17 13.6716 17.6716 13 18.5 13Z" stroke="currentColor" stroke-width="1.6"/>
<path d="M19 19V19.5C19 20.163 18.7366 20.7989 18.2678 21.2678C17.7989 21.7366 17.163 22 16.5 22H13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
<!-- Fermer 20 -->
<path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
<!-- Envoyer 20 -->
<path d="M3 10H15M11 5L16 10L11 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
```

## components/boutons/
**Bouton** — props `variante: 'cta' | '01' | '02' | '03'`, `fleche?: boolean` (01/02), `href?` (→ Link), `disabled?`, `pleineLargeur?`. Texte `text-bouton`.
- cta/01/02 : h 40, p 12,20 ; gap 10 ; rayon `controle` ; bordure 1.5 de la couleur de fond.
  - cta : fond `terracotta-700`, texte `blanc` → survol : fond `blanc`, texte `terracotta-700`.
  - 01 : fond `encre`, texte `blanc` → survol : fond `creme-200`, texte `encre`.
  - 02 : fond `vert-500`, texte `blanc` → survol : fond `vert-100`, texte et bordure `vert-700`.
  - flèche (01/02) : trait horizontal 1.5 couleur texte, 34 px de long, **s'allonge à 82 px au survol**, pointe →.
- 03 (lien texte) : p 4,0, texte `encre` → survol `vert-500` souligné ; actif (`aria-current`) `encre` souligné.
- disabled : opacité 0.4, pas de survol.

## components/navigation/
**Navbar** — props `profil: 'visiteur' | 'client'`, `nbArticles`, `etablissement`. Conteneur 1312 de large, fond `creme-100`, rayon `bloc`, p 14,24 ; barre en ligne gap 24, centrée verticalement.
- Logo « COMPTOIR PRO » 24 SemiBold `encre`.
- Entrées (gap 32), sous-composant **Item** : p 4,8, rayon `carte`, `text-nav encre` ; ouvert/actif = souligné.
  - visiteur : Secteurs · Catégories · Nos services
  - client : Secteurs · Catégories · Commander à nouveau (lien, pas de menu)
- ChampRecherche qui remplit l'espace restant (flex-1).
- Actions (gap 20) : visiteur = Bouton 03 « Se connecter » + Bouton cta « Créer un compte » + icône Panier 32 ; client = CompteClient + BoutonPanier.
- Menu ouvert (clic ou survol d'une entrée, `aria-expanded`) : la navbar s'agrandit, p 14,24,24,24, gap 16, le menu (720×340) s'affiche sous la barre. Fermeture : clic extérieur, Échap.
  - Secteurs → MenuSecteurs.
  - Catégories → même structure : colonne gauche (320, fond `creme-200`, p 24, gap 24) = Vaisselle · Petit matériel · Hygiène · Emballages ; colonne droite (400, fond `creme-100`, p 24, gap 12) = titre `text-titre-03` « Vaisselle » + liens Assiettes · **Verres & carafes** · Couverts · Tasses & mugs · Plats de service.
  - Nos services → même structure, contenu placeholder (Rubrique 1-4 / Lien 1-5).

**MenuSecteurs** — 720×340, deux colonnes comme ci-dessus. Gauche : Hôtellerie · Restauration · Traiteur & évènementiel · Bar & Cafés (sous-items). Survol d'un secteur → il passe actif (souligné + flèche trait 32 px) et la colonne droite (opacité 0 → 1) affiche son titre + 5 catégories + lien « Voir tout {secteur} → » (`text-label vert-500` souligné).
- Hôtellerie : Petit-déjeuner & buffet · Chambre & accueil · Arts de la table · Hygiène & entretien · Linge & textile
- Restauration : Cuisson · Préparation · Arts de la table · Hygiène & entretien · Vente à emporter
- Traiteur, Bar : mêmes gabarits (contenu à reprendre du Figma 48:283 si besoin, sinon 5 catégories plausibles).
**SousItem** : p 4,8, gap 8, rayon `carte`, `text-nav encre`.

**CompteClient** — bouton texte : « Espace client ▾ » `text-label encre` / dessous « Le Bistrot des Halles » `text-petit encre-secondaire`. Ouvre MenuEspaceClient en liste déroulante.

**BoutonPanier** — 40×40, icône Panier 24 centrée ; si `nb > 0` : BadgeCompteur en haut à droite. Lien vers /panier, `aria-label="Panier, N articles"`.

**MenuEspaceClient** — prop `actif`. 260 de large, fond `creme-100`, rayon `carte`, p 16,12, gap 4. Titre « Espace client » `text-petit encre-secondaire`. Items (h 44, p 10,12, rayon `controle`) : Tableau de bord · Mes commandes · Commande express · Mon commercial · Mon profil. Actif : fond `vert-100`, texte `vert-700` 16 SemiBold ; sinon `text-corps encre`.

**Footer** — pleine largeur, fond `encre`, p 56,100, 4 colonnes égales gap 48 (chacune col gap 12) :
- « COMPTOIR PRO » `text-titre-03 creme-100` + « Distributeur indépendant d'équipement et de consommables CHR depuis 25 ans. »
- Catalogue : Vaisselle · Petit matériel · Hygiène · Emballages
- Comptoir Pro : Nos services · Créer un compte · Contact
- Aide : Livraison · Conditions de vente · Mentions légales
Titres de colonne `text-label creme-100`, liens `text-corps creme-200`.

## components/cartes/
**CarteSecteur** — 367×326 (largeur fluide), photo en fond, rayon `carte`, p 24, colonne. Voile dégradé `encre` vers le bas : repos 60 % → 10 % → 0 % (haut → bas), survol 10 % → 45 % → 90 %. Contenu (gap 12) : titre `text-titre-02 blanc` ; description `text-corps blanc` (opacité 0 → 1 au survol) ; Bouton 01 « Découvrir » pleine largeur (opacité 0 → 1). Repos : contenu en haut ; survol : contenu en bas. Lien sur toute la carte.

**CarteSelection** — prop `taille: 'grande' | 'petite'`. Fond `vert-700` (ou photo), rayon `carte`, contenu calé en bas, voile `encre` 70 % → 15 % → 0 % (bas → haut).
- grande : 600×600, p 40, gap 14, titre `text-titre-01`, description `text-corps-l`.
- petite : 600×292, p 28, gap 10, titre `text-titre-02`, description `text-corps`.
- Surtitre pastille : fond `terracotta-700`, rayon `plein`, p 4,10, texte 13 Medium `blanc` « Sélection de saison ». Titre « Prêts pour Noël », description « Vaisselle de fête, nappage et emballages traiteur pour vos menus de fin d'année. », lien « Voir la sélection → » `text-bouton`. Tous les textes `blanc`.

**BandeauCompte** — pleine largeur, fond `creme-200`, rayon `bloc`, p 40,48, ligne espacée, centrée verticalement, gap 40. Gauche (gap 12) : « Rejoignez nos 1 500 clients professionnels » `text-titre-01 encre` / « Vos prix négociés · un commercial attitré · vos commandes habituelles en un clic » `text-corps-l encre-secondaire`. Droite : Bouton cta « Créer un compte ».

**CarteProduit** — prop `etat: 'defaut' | 'ajoute' | 'rupture'` + données produit. 296 de large, fond `blanc`, bordure 1 `bordure`, rayon `carte`, p 16, colonne gap 12 :
1. Photo 180 de haut, fond `creme-200`, rayon `controle`.
2. Nom 18 Medium `encre` ; « Réf. CP-0142 · Lot de 24 » `text-petit encre-secondaire` (gap 4).
3. Prix (gap 2) : ligne gap 8 = « 86,40 € HT / lot » `text-prix encre` + tag « Votre prix » (fond `vert-100`, texte `text-petit vert-700`, rayon `plein`, p 2,8 ; **client connecté seulement**) ; dessous « 3,60 € HT / u. » `text-petit encre-secondaire`.
4. Stock `text-petit` : « ● En stock · 120 lots » `succes` ; rupture : « ● Rupture de stock · réassort sous 10 jours » `erreur`.
5. Ajout (gap 10) : SelecteurQuantite pleine largeur + Bouton 02 pleine largeur « Ajouter ». Ajouté : bouton style survol 02 (fond `vert-100`, texte `vert-700`) « ✓ Ajouté ». Rupture : sélecteur `desactive`, bouton « Indisponible » désactivé (opacité 0.4).
Visiteur : pas de tag, prix public.

**CarteProduitCompacte** — prop `stock: 'ok' | 'limite'`. 160 de large, fond `blanc`, bordure 1 `bordure`, rayon `carte`, p 12, gap 8 : photo 104 de haut (`creme-200`, rayon `controle`) ; nom 16 Medium ; prix lot 18 SemiBold + prix unitaire `text-petit encre-secondaire` ; stock `text-petit` « ● En stock » `succes` ou « ● Stock limité · 3 lots » `alerte`. Lien vers la fiche.

## components/saisie/
**Champ** — props `libelle`, `erreur?`. Colonne gap 6 : libellé `text-label encre` ; input h 50, p 12,14, fond `blanc`, bordure 1 `bordure`, rayon `controle`, `text-corps` ; focus : bordure 2 `vert-500` ; erreur : bordure 2 `erreur` + message `text-petit erreur` (relié par `aria-describedby`, `aria-invalid`).

**ChampRecherche** — h 44, p 10,14, gap 10, fond `blanc`, bordure 1 `bordure`, rayon `controle`. Icône Recherche 24 `encre-secondaire` + input placeholder « Nom ou référence produit » `text-corps encre-secondaire`. Focus : bordure 2 `vert-500`.

**SelecteurQuantite** — props `valeur`, `max`, `tailleLot`, `etat: 'defaut' | 'max' | 'erreur' | 'desactive'`, `message?`, `onChange`. Colonne gap 6.
- Contrôle h 46, fond `blanc`, bordure 1 `bordure`, rayon `controle`, en ligne : bouton « – » 40 de large | input centré (« 2 lots », `text-label encre`, séparé par bordures gauche/droite `bordure`) | bouton « + » 40. Signes `text-corps-l`.
- Aide dessous `text-petit` : défaut `encre-secondaire` « = 48 unités ».
- max : « + » désactivé (opacité 0.3), aide `alerte` « Maximum disponible : 3 lots ».
- erreur : bordure 2 `erreur`, valeur `erreur`, aide `erreur` = message de validerQuantite.
- desactive : fond `creme-200`, opacité 0.4, pas d'aide.

**CaseACocher** — gap 10 : case 18×18, rayon `controle`, bordure 1.5 `bordure`, fond `blanc` ; cochée : fond et bordure `vert-500` + coche blanche 2 px. Libellé `text-corps encre`. Input natif.

**ChipFiltre** — fond `vert-100`, rayon `plein`, p 6,10,6,12, gap 8 ; libellé `text-label vert-700` + bouton « ✕ » (`aria-label="Retirer le filtre …"`).

**GroupeFiltre** — prop `ouvert`. 248 de large, bordure basse 1 `bordure`, p 16,0, gap 12. En-tête (bouton, `aria-expanded`) : titre `text-label encre` + « – » / « + » `text-corps-l`. Options : CaseACocher en colonne gap 10 (ex. Conditionnement : Lot de 6 · Lot de 12 · Lot de 24).

## components/commande/
**EtapesCommande** — prop `etape: 'panier' | 'recapitulatif' | 'confirmation'`. Ligne gap 12 : 3 étapes (pastille 24×24 rayon `plein` + libellé `text-label`, gap 8) séparées par un trait 40×1 `bordure`.
- Étape en cours : pastille `vert-500` chiffre blanc 13 SemiBold, libellé `encre`.
- Étape passée : pastille `vert-500` « ✓ » blanc, libellé `encre-secondaire`.
- Étape à venir : pastille `creme-200` chiffre `encre-secondaire`, libellé `encre-secondaire`.
Libellés : Panier · Récapitulatif · Confirmation. `aria-current="step"`.

**LignePanier** — prop `mode: 'edition' | 'ajustee' | 'lecture'`. Pleine largeur (880), bordure basse 1 `bordure`, p 20,0, colonne gap 12. Ligne gap 16 centrée : vignette 64×64 (`creme-200`, rayon `controle`) ; nom 16 Medium + « Réf. … · Lot de 24 » `text-petit encre-secondaire` (232 de large) ; prix unitaire `text-corps encre-secondaire` (flex-1) ; SelecteurQuantite 192 ; total ligne `text-prix encre` (flex-1, « 172,80 € HT ») ; Bouton 03 « Supprimer ».
- ajustee : sélecteur en état `max` + Message alerte pleine largeur dessous : « Quantité ajustée au stock disponible : 3 lots au lieu de 4 (dernière commande). »
- lecture : pas de sélecteur ni Supprimer ; quantité texte « 2 lots (48 u.) » `text-corps encre`.

**LigneMontant** — prop `poids: 'normal' | 'total'`. Ligne espacée. normal : libellé `text-corps encre-secondaire`, valeur `text-corps encre`. total : libellé 18 SemiBold `encre`, valeur `text-prix encre`.

**TotalCommande** — prop `contexte: 'panier' | 'recapitulatif' | 'confirmation'`, montants, `onAction`. 400 de large, fond `blanc`, bordure 1 `bordure`, rayon `carte`, p 24, gap 16. Titre « Total de la commande » `text-titre-03`. Lignes : Sous-total HT · Livraison « Selon vos conditions » · **Total HT** (poids total).
- panier : + Bouton 02 fléché pleine largeur « Vérifier ma commande » + note `text-petit encre-secondaire` « Prix HT négociés · conditionnement et stock contrôlés à chaque ligne ».
- récapitulatif : + TVA 20 % · Total TTC + Bouton 02 « Confirmer la commande » + note « Stock vérifié une dernière fois au clic · décrémenté une seule fois ». Bouton désactivé pendant la validation.
- confirmation : + TVA 20 % · Total TTC, pas de bouton.

## components/feedback/
**Message** — prop `type: 'info' | 'alerte' | 'erreur' | 'succes'`. Ligne gap 8, p 10,12, rayon `controle`, texte `text-label`. Icône texte + message :
- info : fond `vert-100`, texte `vert-700`, « i »
- alerte : fond `alerte-fond`, texte `alerte`, « ⚠ »
- erreur : fond `erreur-fond`, texte `erreur`, « ⚠ » ; `role="alert"`
- succes : fond `succes-fond`, texte `succes`, « ✓ » ; `role="status"`

**BadgeCompteur** — fond `terracotta-700`, texte `blanc` 13 SemiBold, rayon `plein`, p 2,6, min 20×22.

**StatutCommande** — pastille rayon `plein`, p 4,10, texte 13 Medium : confirmée (`vert-100` / `vert-700`), en préparation (`alerte-fond` / `alerte`), livrée (`succes-fond` / `succes`). En V1 seule « Confirmée » est utilisée.

## components/contact/
**FabContact** — prop `connecte`. Bouton fixe en bas à droite, 56×56, rond, fond `vert-500`, icône Contact 24 blanche, ombre `0 4px 12px` encre 18 % ; survol : fond `vert-700`, ombre `0 6px 18px` encre 28 %, infobulle visible (fond `encre`, texte `text-label blanc`, rayon `carte`, p 8,12, à gauche du bouton) : « Des questions ? Contactez un commercial » (visiteur) / « Des questions ? Contactez Claire » (client). Clic → ouvre FenetreChat.

**FenetreChat** — prop `connecte`, `onFermer`. Modale centrée, fond assombri (`encre` 40 %), fermeture clic extérieur + Échap, focus piégé, `role="dialog"`. Fenêtre 380 de large, fond `creme-100`, rayon `bloc`, ombre `0 12px 32px` encre 22 %, coins arrondis (overflow hidden) :
- En-tête : fond `vert-500`, p 16,16,16,20, gap 12 : avatar 40 rond `vert-700` avec icône Contact ; titre 16 SemiBold `blanc` + sous-titre `text-petit vert-100` ; bouton Fermer 20 blanc à droite.
  - visiteur : « Service commercial » / « Comptoir Pro · lun.–ven. 8h–18h »
  - client : « Claire Martin » / « Votre commerciale attitrée · en ligne »
- Messages (h 280, p 20, gap 8) : bulle (fond `blanc`, bordure 1 `bordure`, rayon `carte`, p 12,14, 280 de large) « Joignez-nous au 01 20 30 40 50 ou saisissez votre message dans le chat. » `text-corps` ; horodatage `text-petit encre-secondaire` « Comptoir Pro · à l'instant » / « Claire · à l'instant ».
- Saisie : fond `blanc`, bordure haute 1 `bordure`, p 12,16, gap 8 : input placeholder « Écrivez votre message… » + bouton envoyer 40 rond `vert-500` icône Envoyer blanche. Envoi = ajoute la bulle localement, rien d'autre.

---

## lib/
- **lib/quantite.ts** : `validerQuantite(saisie: string, stock: number)` → `{ ok: true, valeur }` ou `{ ok: false, message }`. Saisie en lots entiers. Décimal → « Un lot ne se divise pas : choisissez N ou N+1 lots. » ; > stock → « Maximum disponible : {stock} lots » ; vide, 0, négatif, texte → refusé avec message. Si `ok: false`, rien n'est enregistré.
- **lib/format.ts** : `prixLot(n)` → « 86,40 € HT / lot » ; `prixUnitaire(n)` → « 3,60 € HT / u. » ; `montant(n)` → « 570,00 € » (Intl fr-FR, espace insécable avant €).
