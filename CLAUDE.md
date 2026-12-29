# Comptoir Pro · prototype e-commerce B2B

Cas pratique (recrutement). Client fictif : distributeur CHR (équipement et consommables), clients pros, prix négociés, commandes répétitives. Prototype desktop (1440), Next.js, sans backend, déployé sur Vercel.
Hors scope : backend, ERP, création de compte réelle, devis, paiement, mobile, multilingue, pages Promotions/Sélections, écran panier vide.

## Façon de travailler
- Joséphine pilote. Réponse en une ligne quand c'est fait. Pas d'explication sauf si elle en demande. Économiser les tokens.
- **Lire uniquement ce qui est nécessaire à la tâche** : les fichiers concernés, pas tout le projet, pas les .md de docs/ sauf demande explicite. Une seule frame Figma par tâche, via le Figma MCP (fichier `g6iRtHH09FxSyqR3eCKbAV`), seulement si le prompt la cite.
- Le Figma fait foi : ne pas inventer de composant, texte ou couleur. En cas de doute, demander.
- Réutiliser les composants existants (`components/`) et les tokens de `app/globals.css`. Rien en dur. Un nouvel élément visuel = un composant réutilisable.
- Demander avant : commit, push, déploiement, nouvelle dépendance, suppression de fichier.
- Interface en français.

## Stack
Next.js (App Router) + TypeScript + Tailwind v4 (tokens via `@theme`), DM Sans (next/font). Cache Components désactivé.
État côté client en contextes React sauvegardés en **sessionStorage** (jamais localStorage) : `lib/session`, `lib/panier`, `lib/stock`, `lib/commandes`. Chaque nouvel onglet repart en visiteur avec le stock initial.
Données : `data/produits.ts` (11 produits), `data/commandes.ts`. Règles : `lib/quantite.ts` (validerQuantite), `lib/format.ts`.

## Routes
`/` landing · `/espace` accueil connecté · `/mon-catalogue` · `/catalogue/[...chemin]` (+ `?deja-commandes=1`) · `/produit/[id]` · `/panier` · `/commande/recapitulatif` · `/commande/confirmation/[id]` · `/espace/tableau-de-bord` · `/espace/commandes/[id]` · `/espace/commercial`.
Pages client : si non connecté → redirection vers `/` + modale de connexion.

## Données de démo
Cliente Sophie, Le Bistrot des Halles, Bordeaux ; commerciale Claire Martin. Toujours « lot » (jamais carton). Prix : « 86,40 € HT / lot » + « 3,60 € HT / u. ».
Dernière commande CP-2026-00117 (14/12) : Serviette ×5, Film étirable ×4 (stock 3 → ajusté à 3).
Commande de démo CP-2026-00123 : Carafe ×1 + Serviette ×5 + Film ×3 + Verre Lyon ×2 = 570,00 € HT / 684,00 € TTC. Verre Lyon : stock 120 → 118.

## Règles métier (non négociables)
1. Client connecté : prix HT négociés uniquement. Visiteur : prix publics.
2. Quantité en lots entiers. Décimal → « Un lot ne se divise pas : choisissez N ou N+1 lots. », rien n'est enregistré.
3. Quantité ≤ stock : + bloqué au max, « X max ». Au-delà : erreur, rien n'est enregistré.
4. Rupture : ajout impossible. « M'alerter » = V2.
5. Saisie invalide (vide, 0, négatif, texte, décimal, > stock) : rien n'est enregistré.
6. Commander à nouveau : panier pré-rempli ajusté au stock, avec message ; jamais de validation automatique.
7. Commande confirmée → stock décrémenté une seule fois (double clic, rechargement, retour arrière : aucun second décrément).
8. Après confirmation : récap (n°, lignes, HT / TVA 20 % / TTC), panier vidé, compteur à 0.
9. Stock décrémenté visible ensuite sur la fiche.

## Mise en page
Toutes les mises en page en colonnes utilisent `grid grid-cols-12 gap-6`, enfants en `col-span-N min-w-0`. Pas de `flex gap` ni de largeurs fixes en px pour les blocs de mise en page. `Conteneur` (`max-w-[1392px] px-10 mx-auto`) encadre header, main et footer.
