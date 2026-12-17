# Comptoir Pro · prototype e-commerce B2B

> À placer à la racine du projet sous le nom `CLAUDE.md` : Claude Code le lit automatiquement à chaque session.

## 1. Contexte

Cas pratique (recrutement). Client **fictif** : Comptoir Pro, distributeur d'équipements et de consommables pour la restauration (~2 000 références, ~1 500 clients pros : restaurants, traiteurs, hôtels). Prix négociés par client, commandes très répétitives. Objectif V1 : un site sobre qui rend la recommande rapide et fiable.

**Livrable :** prototype interactif **desktop**, codé, déployé sur Vercel, avec les 11 produits fictifs présents dans le Figma. Rendu le jeudi 17/12.

**Hors scope (ne pas coder) :** ERP, backend, base de données, ouverture/gestion de compte réelle, devis, variantes produits complexes, multilingue, paiement, mobile, pages Promotions et Sélections.

Le design de référence existe déjà en haute fidélité dans Figma : c'est la source de vérité visuelle.
- Fichier : `g6iRtHH09FxSyqR3eCKbAV` (« Hello Pomelo - Case Study »)
- Page prototype : `39:185` · Page design system : `39:186`

## 2. Façon de travailler

- **Joséphine pilote.** Réponses courtes (une ligne quand c'est fait), sans explication sauf si elle en demande. Économiser les tokens.
- **Petites étapes.** Un écran ou un composant à la fois.
- **Demande avant** : toute commande git (`commit`, `push`), tout déploiement Vercel, toute installation de dépendance non listée ci-dessous, toute suppression de fichier.
- **Git :** une seule branche poussée vers Vercel (son flux habituel). Pas de PR, pas de stratégie de branches à mettre en place.
- **Fidélité au Figma :** quand un écran est demandé, lire le nœud Figma correspondant (Figma MCP si disponible) avant de coder. Ne pas inventer de composant, de texte ou de couleur absent du design. En cas d'écart ou de doute, poser la question plutôt que deviner.
- **Design system d'abord :** aucune couleur, taille de texte ou rayon en dur dans les composants. Tout passe par les variables CSS (section 4). Un nouvel élément visuel = d'abord un composant réutilisable, puis utilisé dans les pages.
- **Langue :** interface et réponses en français. Tutoiement.

## 3. Stack

- **Next.js** (App Router) + **TypeScript** + **Tailwind CSS**.
- **Tokens en variables CSS** dans `app/globals.css`, exposés à Tailwind (`@theme` en Tailwind v4).
- **Police :** DM Sans via `next/font/google`.
- **Pas de backend.** Les données vivent dans des fichiers du projet (`data/products.ts`, `data/client.ts`, `data/orders.ts`).
- **État (panier, stock, commandes)** : un contexte React côté client, sauvegardé dans le `localStorage` pour survivre à un rechargement de page.
- **Cible :** desktop, largeur de maquette 1 440 px. Pas d'adaptation mobile.
- **Déploiement :** Vercel (sur demande de Joséphine uniquement).

## 4. Design system (résumé, détail à importer depuis Figma)

- **Couleurs** (collection de variables « Couleurs », 17 tokens) : primaire vert olive `#4A5D3A` ; crèmes `#FCF0DC` / `#F1E7CB` ; encre `#181029` ; terracotta `#AD7558` (décoratif seulement, **jamais en texte** : non conforme AA) → `#8E5136` (terracotta-700) pour le texte ; états succès / alerte / erreur.
- **Rayons** (collection « Rayons ») : `rayon/controle` 2 px · `rayon/carte` 4 px · `rayon/bloc` 28 px · `rayon/plein` 999 px (pastilles, badges, chips).
- **Typographie** (styles `ui/*`, DM Sans) : display 80 (-2 %) / 56 (-1 %) ; titres 40 / 32 / 24 SemiBold ; nav 16 ; corps 18 / 16 ; label 14 Medium ; petit 13 ; prix 28 / 20 ; bouton 16. Les styles `prez/*` servent aux slides, pas au site.
- **Composants clés** (board « Commerce » `96:212`) : navbar (visiteur / client), carte produit (défaut / ajouté / rupture) et carte compacte, sélecteur de quantité (défaut / max atteint / erreur / désactivé), message (info / alerte / erreur / succès), chip filtre, groupe filtre, ligne panier, total commande, étapes commande, statut commande, menu espace client, FAB contact + fenêtre chat (modale), footer.
- Prochaine étape : générer `globals.css` à partir des variables Figma (valeurs exactes), avant de coder les écrans.

## 5. Écrans et routes

Séquence de démo (l'ordre de construction suit cet ordre) :

| # | Écran | Route proposée | Nœud Figma |
|---|---|---|---|
| 01 | Accueil visiteur | `/` | `40:187` |
| 09 | Connexion (modale sur 01) | `/` + modale | `103:2139` |
| 10 | Accueil connecté (Commander à nouveau + catalogue perso + Nos sélections) | `/espace` | `99:79`, `99:371`, `99:577` |
| 03 | Catalogue filtré par catégorie (Vaisselle › Verres & carafes), filtres visibles | `/catalogue/[...categorie]` | `100:754` |
| 11 | Catalogue « déjà commandés » | `/catalogue?deja-commandes=1` | `100:1042` |
| 12 | Fiche produit client (+ erreur, stock max, ajouté) | `/produit/[slug]` | `101:1154` → `101:1402` |
| 13 | Panier (pré-rempli, ajusté au stock) | `/panier` | `102:1409` |
| 15 | Récapitulatif | `/commande/recapitulatif` | `102:1601` |
| 16 | Confirmation | `/commande/confirmation/[id]` | `102:1739` |
| 12e | Retour fiche : stock décrémenté | `/produit/[slug]` | `101:1470` |
| 17 | Espace client (tableau de bord) | `/espace/tableau-de-bord` | `103:1814` |
| 19 | Détail d'une commande | `/espace/commandes/[id]` | `103:1927` |
| 21 | Mon commercial | `/espace/commercial` | `103:2046` |

Les routes sont une proposition : à valider avec Joséphine. FAB contact présent sur tous les écrans sauf la modale 09 et la page 21.

## 6. Données de démo (doivent rester cohérentes entre écrans)

- **Cliente connectée :** Sophie, Le Bistrot des Halles, Bordeaux. **Commerciale attitrée :** Claire Martin.
- **Vocabulaire :** toujours « lot » (jamais carton, colis, boîte). Prix affiché en gros `86,40 € HT / lot`, prix unitaire en petit dessous `3,60 € HT / u.`. Format français : virgule décimale, espace avant €.
- **Dernière commande** `CP-2026-00117` (14/12) : serviettes 5 lots + film étirable 4 lots. Stock du film = 3 → le panier pré-rempli est **ajusté à 3** avec un message.
- **Commande passée pendant la démo** `CP-2026-00123` : carafe 1 lot 27,00 + serviettes 210,00 + film 3 lots 160,20 + verre Lyon 2 lots 172,80 = **570,00 € HT / 684,00 € TTC**.
- **Verre Lyon :** 86,40 € HT / lot, 3,60 € HT / u., stock 120 → **118 après commande**.
- Les 11 produits (décision : on s'en tient à ceux du Figma) : reprendre noms, prix, conditionnements et stocks **depuis les écrans Figma**. Ne pas inventer de valeur qui contredit le design ; si une valeur manque, demander.

## 7. Règles métier (non négociables, à tester)

1. **Prix HT** partout côté client connecté. Le client connecté voit **uniquement ses prix négociés** (pas de prix public barré à côté). Le visiteur voit les prix publics.
2. **Quantité saisie en LOTS** (décision de Joséphine, 17/12). Le champ ne prend que des lots entiers : la règle « multiple du conditionnement » est donc garantie par construction. Une saisie décimale (ex. « 2,5 lots », écran 12b `101:1239`) affiche l'état « erreur » du sélecteur + « Un lot ne se divise pas : choisissez 2 ou 3 lots. » et **n'enregistre rien** : panier inchangé. Afficher l'équivalent en unités en dessous (« = 48 unités »).
3. **Quantité ≤ stock.** Le sélecteur se bloque au maximum disponible (bouton + désactivé, mention « X max »). Une saisie au-delà affiche l'erreur et n'enregistre rien.
4. **Rupture (stock 0) :** ajout impossible (état « rupture » de la carte, bouton désactivé). « M'alerter quand dispo » = V2, ne pas coder.
5. **Saisie invalide** (vide, 0, négatif, décimal, texte, non multiple, > stock) : **rien n'est enregistré**, ni dans le panier ni dans le stock.
6. **Panier pré-rempli** (« Commander à nouveau ») : reprend la dernière commande, ajuste chaque ligne au stock disponible avec un message, et **ne valide jamais seul** : la confirmation reste toujours requise.
7. **Commande confirmée → stock décrémenté une seule fois.** Pas de double décrément si on double-clique sur « Confirmer », si on recharge la page de confirmation ou si on revient en arrière. (Bouton désactivé pendant la validation + commande enregistrée avec son identifiant, décrément lié à cet identifiant.)
8. **Récap après confirmation :** numéro de commande, lignes, totaux HT / TVA / TTC. Le panier est vidé et **le compteur du panier dans la navbar revient à 0**.
9. Le stock décrémenté doit être **visible ensuite** (retour sur la fiche du verre Lyon : 118).

Avant chaque livraison, dérouler la séquence de démo complète et vérifier ces 9 points un par un.

## 8. Hors V1 (ne pas coder, tags V2 éventuels seulement)

Écran panier vide (pas nécessaire pour la démo), alerte de réassort, listes, commandes programmées, timeline de statut de commande (statut = badge simple « Confirmée »), commande express par import, comparateur, recherche avancée, création de compte réelle.
