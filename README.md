# Portfolio Professionnel — Amadou Touré

Portfolio statique indépendant conçu de zéro en **HTML5 sémantique**, **CSS3 moderne** et **JavaScript natif (Vanilla JS)**, sans framework ni étape de compilation. Prêt pour un hébergement gratuit et direct sur **GitHub Pages**.

---

## Architecture du projet

```text
amadou-portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   └── animations.js
├── assets/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── projects/
│   │   └── certificates/
│   ├── icons/
│   │   └── monogram.svg
│   └── documents/
│       └── cv-amadou-toure.pdf
├── favicon.ico
├── robots.txt
├── sitemap.xml
└── README.md
```

Tous les liens et ressources utilisent exclusivement des **chemins relatifs** afin de fonctionner sans erreur aussi bien en local que sous `https://amadoutoure14.github.io/<nom-du-repository>/`.

---

## Déploiement pas à pas sur GitHub Pages

### 1. Créer un nouveau dépôt GitHub indépendant
1. Connectez-vous à votre compte GitHub (`amadoutoure14`).
2. Cliquez sur **New repository**.
3. Choisissez un nouveau nom (par exemple `amadou-portfolio` ou `amadoutoure14.github.io`), distinct de l'ancien dépôt `portefolio`.
4. Laissez le dépôt en **Public** et ne créez pas de fichier README initial si vous poussez directement le dossier local.

### 2. Envoyer les fichiers depuis votre poste local
Ouvrez un terminal dans le dossier **`amadou-portfolio/`** (et non dans un autre dépôt existant) :

```bash
cd amadou-portfolio
git init
git branch -M main
git add .
git commit -m "Initialisation du portfolio professionnel"
git remote add origin https://github.com/amadoutoure14/<nom-du-repository>.git
git push -u origin main
```

### 3. Activer GitHub Pages
1. Dans votre dépôt sur GitHub, ouvrez l'onglet **Settings**.
2. Dans le menu latéral gauche, sélectionnez **Pages**.
3. Sous **Build and deployment > Source**, choisissez **Deploy from a branch**.
4. Sous **Branch** :
   - Sélectionnez la branche **`main`**.
   - Sélectionnez le dossier **`/ (root)`**.
5. Cliquez sur **Save**.

Après 1 à 2 minutes, votre portfolio sera accessible à l'adresse :
`https://amadoutoure14.github.io/<nom-du-repository>/`

*(Note : pensez à mettre à jour le nom du dépôt dans `robots.txt` et `sitemap.xml` une fois le nom final choisi.)*

---

## Mettre à jour le site après publication

1. Modifiez les fichiers localement (textes dans `index.html`, données projets dans `js/main.js`, ou remplacez `assets/documents/cv-amadou-toure.pdf`).
2. Vérifiez localement en ouvrant un serveur statique simple :
   ```bash
   python -m http.server 8000
   ```
   Puis ouvrez `http://localhost:8000`.
3. Publiez vos modifications :
   ```bash
   git add .
   git commit -m "Mise à jour du contenu"
   git push
   ```
GitHub Pages redéploie automatiquement le site à chaque `push` sur `main`.

---

## Ajouter un domaine personnalisé ultérieurement

1. Chez votre registrar (OVH, Namecheap, Cloudflare, etc.), créez des enregistrements DNS :
   - Pour un domaine racine (`exemple.com`), quatre enregistrements **A** pointant vers les IP GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`), ou un **CNAME** `www` vers `amadoutoure14.github.io`.
2. Dans GitHub (**Settings > Pages > Custom domain**), saisissez votre nom de domaine et cliquez sur **Save** (cela crée automatiquement un fichier `CNAME` à la racine du dépôt).
3. Cochez **Enforce HTTPS** dès que le certificat TLS est émis par GitHub.

---

## Points de contenu à compléter si souhaité

- **Köma (`koima`)** : préciser les fonctionnalités métier internes issues des dépôts privés `koma_api` et `koma_admin` dans `index.html` et `js/main.js`.
- **Wassa / E-Poissonnerie (`wassa`)** : confirmer le statut réel et les fonctionnalités après analyse de `Wassa` et `api-epoissonnerie`.
- **Justificatifs PDF des diplômes et certifications** : vous pouvez déposer vos PDF dans `assets/documents/` puis ajouter les liens de consultation dans la section `#formations` de `index.html`.
- **CV PDF** : le fichier `assets/documents/cv-amadou-toure.pdf` a été généré à partir du document `Amadou Touré CV.docx` fourni ; remplacez-le simplement par une version plus récente si vous mettez votre CV à jour.
