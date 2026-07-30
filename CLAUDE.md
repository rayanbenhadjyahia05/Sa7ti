# Projet — Sa7ti (صحتي) — Plateforme de Santé Tunisienne

## Contexte du projet

Application web de gestion de santé pour les patients tunisiens. Permet de trouver un médecin, prendre rendez-vous, suivre ses ordonnances, analyses et messages avec les praticiens.

Le nom "Sa7ti" (صحتي) signifie "ma santé" en arabe tunisien. Le "7" dans "Sa7ti" remplace la lettre arabe ح (ha), convention courante dans le langage internet tunisien.

Public cible : patients tunisiens de 20 à 60 ans cherchant à gérer leur parcours de soins en ligne.

Principe fondamental : AUCUNE donnée fictive. Toutes les données affichées sur le site doivent provenir de sources réelles (back-office admin, base de données). Les sections sans données affichent un état vide clair.

---

## Stack technique

* Framework : Next.js 14.2.35 (App Router)
* Langage : TypeScript 5.5
* CSS : Tailwind CSS 3.4 avec variables CSS sémantiques (mode clair/sombre)
* Authentification : HMAC-SHA256 via Web Crypto API (compatible Edge + Node)
* Stockage : JSON local (data/doctors.json) — migration Supabase prévue
* Font : Inter (Google Fonts, chargée via next/font)
* i18n : Français, Arabe tunisien (RTL), Anglais — segment [locale] dynamique
* Hébergement : Vercel (prévu) — domaine cible : sa7ti.tn
* Repo GitHub : https://github.com/rayanbenhadjyahia05/Myrecup (branche claude/sa7ti-nextjs-setup-50oj7e)

### Dépendances

Aucune dépendance tierce au-delà de Next.js, React, Tailwind et TypeScript. Le projet reste volontairement léger.

---

## Structure du projet

```
sa7ti/
├── CLAUDE.md                         ← ce fichier
├── data/
│   └── doctors.json                  ← données médecins (source de vérité, vide par défaut)
├── public/
│   ├── logo-mark.png                 ← logo symbole (croix médicale "S", fond transparent)
│   └── og.png                        ← image Open Graph (1200x630)
├── src/
│   ├── app/
│   │   ├── globals.css               ← tokens CSS sémantiques, classes .glass et .panel
│   │   ├── icon.png                  ← favicon (128x128)
│   │   ├── robots.ts                 ← bloque /admin et /api
│   │   ├── sitemap.ts                ← sitemap × 3 locales avec hreflang
│   │   ├── api/
│   │   │   ├── admin/login/route.ts  ← POST login (cookie HttpOnly)
│   │   │   ├── admin/logout/route.ts ← POST logout
│   │   │   ├── doctors/route.ts      ← GET (public) + POST (admin)
│   │   │   └── doctors/[id]/route.ts ← PUT + DELETE (admin)
│   │   ├── (site)/[locale]/          ← site public multilingue
│   │   │   ├── layout.tsx            ← layout racine (HTML lang/dir, Header, Footer, OG)
│   │   │   ├── page.tsx              ← accueil (hero, recherche, spécialités, comment ça marche)
│   │   │   ├── not-found.tsx         ← 404
│   │   │   ├── medecins/page.tsx     ← annuaire médecins (filtres: nom, spécialité, ville)
│   │   │   └── patient/             ← espace patient
│   │   │       ├── layout.tsx        ← sidebar + contenu
│   │   │       ├── page.tsx          ← tableau de bord
│   │   │       ├── rendez-vous/      ← rendez-vous
│   │   │       ├── messages/         ← messagerie
│   │   │       ├── ordonnances/      ← ordonnances
│   │   │       ├── analyses/         ← résultats d'analyses
│   │   │       └── profil/           ← profil patient
│   │   └── (admin)/admin/            ← back-office
│   │       ├── layout.tsx            ← chrome admin (logo, badge, logout)
│   │       ├── page.tsx              ← gestion médecins (CRUD)
│   │       └── login/page.tsx        ← page de connexion
│   ├── components/
│   │   ├── Header.tsx                ← nav principale + burger mobile + langue + thème
│   │   ├── Footer.tsx                ← pied de page
│   │   ├── Logo.tsx                  ← logo mark + wordmark "Sa7ti" (7 en vert menthe)
│   │   ├── Icon.tsx                  ← système d'icônes SVG inline (~25 icônes)
│   │   ├── ThemeToggle.tsx           ← bascule clair/sombre (localStorage)
│   │   ├── ThemeScript.tsx           ← script inline pour éviter le flash de thème
│   │   ├── LanguageSwitcher.tsx      ← sélecteur FR/ع/EN
│   │   ├── SearchBar.tsx             ← barre de recherche (nom + ville)
│   │   ├── DoctorFilters.tsx         ← filtres médecins (nom, spécialité, ville)
│   │   ├── EmptyState.tsx            ← état vide réutilisable (icône, titre, texte, CTA)
│   │   ├── PageHeading.tsx           ← titre de page réutilisable
│   │   ├── PatientSidebar.tsx        ← sidebar patient (desktop + slide-out mobile)
│   │   └── admin/
│   │       ├── AdminDoctors.tsx      ← CRUD médecins (formulaire + liste)
│   │       └── AdminLogout.tsx       ← bouton déconnexion admin
│   ├── lib/
│   │   ├── auth.ts                   ← auth admin (HMAC-SHA256, cookies, constant-time compare)
│   │   ├── medical.ts                ← listes de référence (spécialités, villes tunisiennes)
│   │   ├── patient.ts                ← config navigation patient
│   │   ├── site.ts                   ← URL et nom du site
│   │   ├── store/
│   │   │   └── doctors.ts            ← CRUD fichier JSON (seul fichier à changer pour Supabase)
│   │   └── i18n/
│   │       ├── config.ts             ← locales, RTL, noms de langues
│   │       ├── types.ts              ← interface Dictionary (contrat de traduction)
│   │       ├── dictionaries.ts       ← getDictionary(locale) avec fallback
│   │       └── dict/
│   │           ├── fr.ts             ← français
│   │           ├── ar.ts             ← arabe tunisien (tounsi)
│   │           └── en.ts             ← anglais
│   └── middleware.ts                 ← garde admin + redirection locale
└── .env.local.example                ← variables d'environnement requises
```

---

## Palette de couleurs (design tokens)

```
// Palette Sa7ti (couleurs de marque)
primary:   "#1E6F9F"   // bleu principal — CTA, en-têtes, icônes
mint:      "#2FBF8F"   // vert menthe accent — disponibilité, succès
cream:     "#F6F8FB"   // fond clair

// Tokens sémantiques (pilotés par variables CSS, changent en mode sombre)
bg:        "--bg"       // fond de page
surface:   "--surface"  // cartes, panneaux
ink:       "--ink"      // texte principal
ink-muted: "--ink-muted"// texte secondaire
ink-faint: "--ink-faint"// texte désactivé
```

### Glassmorphisme

Le design utilise des classes utilitaires `.glass` et `.panel` définies dans globals.css pour le style glassmorphisme (fond semi-transparent, blur, bordure subtile).

---

## Système i18n

* 3 locales : fr (défaut), ar (arabe tunisien, RTL), en
* Segment URL dynamique [locale] : /fr/medecins, /ar/medecins, /en/medecins
* Le middleware redirige / vers /{locale préférée du navigateur}
* Les spécialités utilisent un champ value canonique (en français) pour le filtrage croisé entre langues
* Les villes utilisent leur nom en caractères latins dans toutes les langues (aligné sur les données du back-office)
* L'arabe utilise le dialecte tunisien (tounsi), pas le littéraire

### Ajouter une traduction

1. Créer `src/lib/i18n/dict/{code}.ts` conforme à l'interface Dictionary
2. Ajouter le code dans locales (`src/lib/i18n/config.ts`)
3. Si RTL, l'ajouter dans rtlLocales
4. Mettre à jour localeNames et localeShort
5. Ajouter l'import dans `src/lib/i18n/dictionaries.ts`

---

## Authentification admin

* Mot de passe unique stocké dans ADMIN_PASSWORD (défaut dev : sa7ti2026)
* Session = cookie HttpOnly signé HMAC-SHA256 via Web Crypto API
* TTL : 7 jours
* Nom du cookie : sa7ti_admin
* Compatible Edge (middleware) et Node (routes API)
* Comparaison à temps constant pour résister aux attaques temporelles
* Secret de signature dans ADMIN_SESSION_SECRET

### Routes protégées

Le middleware redirige vers /admin/login toute requête /admin/* (sauf /admin/login) sans cookie valide.

---

## Données médicales de référence

### Spécialités

Médecine générale, Cardiologie, Dermatologie, Pédiatrie, Gynécologie, Ophtalmologie, Dentiste, Laboratoire, Pharmacie

### Villes

Tunis, Sfax, Sousse, Ariana, Nabeul, Monastir

Définies dans `src/lib/medical.ts`. Utilisées par le back-office admin et les filtres publics.

---

## Conventions de code

* Langue du code : variables, fonctions et commentaires en anglais
* Langue du contenu : texte visible en français (via dictionnaires i18n)
* Composants en PascalCase : DoctorFilters.tsx
* Fichiers utilitaires en camelCase : doctors.ts
* Indentation : 2 espaces
* Toujours utiliser `const` sauf si réassignation nécessaire
* Pas de `console.log` en production
* Commits en français, clairs et courts
* `useSearchParams()` doit toujours etre wrappé dans `<Suspense>` (requis pour le build Vercel)
* Aucune donnée fictive — les sections sans données affichent un EmptyState

---

## Variables d'environnement

```
ADMIN_PASSWORD=...                    # mot de passe admin (défaut dev : sa7ti2026)
ADMIN_SESSION_SECRET=...              # secret HMAC pour signer les sessions
NEXT_PUBLIC_SITE_URL=https://sa7ti.tn # URL publique du site
```

Voir `.env.local.example` pour le template.

---

## Commandes utiles

```
npm run dev      # développement (Turbopack)
npm run build    # build production
npm run lint     # vérification ESLint
npx tsc --noEmit # vérification TypeScript
```

---

## Stockage des données (migration prévue)

Actuellement : fichier JSON local (`data/doctors.json`) — fonctionne en dev.

En production (Vercel) : le disque est en lecture seule. Il faudra migrer vers Supabase (ou autre BDD). Seul le fichier `src/lib/store/doctors.ts` est à modifier — tout le reste du code passe par ses fonctions exportées (getDoctors, addDoctor, updateDoctor, deleteDoctor).

---

## Roadmap

### Fait

* Accueil avec hero, recherche, spécialités, "comment ça marche"
* Annuaire médecins avec filtres (nom, spécialité, ville)
* Espace patient (dashboard, rendez-vous, messages, ordonnances, analyses, profil)
* Back-office admin avec CRUD médecins complet
* Authentification admin (HMAC-SHA256, cookie HttpOnly)
* i18n 3 langues (FR, AR tounsi, EN) avec support RTL
* Mode sombre sans flash
* Design glassmorphisme responsive
* Logo intégré (mark + wordmark)
* SEO (sitemap, robots, OG image, metadata, hreflang)
* Sidebar patient responsive (desktop + slide-out mobile)
* Page 404 personnalisée

### A faire

* Migration stockage vers Supabase (production Vercel)
* Authentification patient (inscription/connexion)
* Prise de rendez-vous en ligne (fonctionnelle, pas juste UI)
* Messagerie patient-médecin (fonctionnelle)
* Gestion ordonnances et analyses (fonctionnelle)
* Notifications (email, push)
* Profil patient éditable avec sauvegarde
* Dashboard admin avec statistiques
* Déploiement Vercel + domaine sa7ti.tn
* Création repo GitHub dédié (actuellement sur branche du repo MyRecup)

---

## Ce que Claude NE doit PAS faire

* Ne jamais committer de clés API ou secrets dans le code
* Ne jamais modifier .env.local directement — demander les valeurs d'abord
* Ne pas installer de dépendances npm sans le signaler
* Ne pas supprimer de fichiers existants sans confirmation
* Ne pas changer la structure des dossiers sans en discuter
* Pas de console.log en production
* Ne jamais ajouter de données fictives (pas de faux médecins, faux rendez-vous, etc.)
* Ne jamais wrapper useSearchParams sans Suspense

---

## Contact

* Porteur du projet : entrepreneur solo, basé en France (Occitanie)
* Email : rayanbenhadjyahia05@gmail.com
* Niveau dev : débutant en progression — privilégier les solutions simples
