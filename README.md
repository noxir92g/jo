# JO

Petite web app perso, installable sur iPhone. Premier module : **Sudoku**
(génère des grilles 9×9 à solution unique, indice par case, solution complète).

## Développer

```bash
npm test                      # tests (Node ≥ 20, aucune dépendance)
python3 -m http.server 4173   # puis http://localhost:4173
```

Après toute modification d'un fichier, incrémenter `CACHE` dans `sw.js`
(`jo-v1` → `jo-v2`…) sinon le téléphone garde l'ancienne version. Après un push, attendre ~10 min
(cache de GitHub Pages) avant d'ouvrir l'app sur le téléphone.

## Mettre en ligne (GitHub Pages, gratuit)

1. Créer un dépôt `jo` sur GitHub, puis :
   `git remote add origin https://github.com/noxir92g/jo.git && git push -u origin main`
2. Sur GitHub : Settings → Pages → Source « Deploy from a branch » → `main` / `/ (root)`.
3. L'app est disponible sur `https://noxir92g.github.io/jo/` après ~1 minute.

## Installer sur l'iPhone

Ouvrir l'URL dans **Safari** → bouton Partager → **« Sur l'écran d'accueil »**.
L'app s'ouvre ensuite en plein écran et fonctionne hors-ligne.

## Ajouter un module

Ajouter une entrée dans `MODULES` (`src/views/home.js`) et une route dans `src/app.js`.
