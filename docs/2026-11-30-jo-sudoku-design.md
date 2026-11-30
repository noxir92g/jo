# JO — Module Sudoku (design)

## Intention
Cadeau de Noël : un sudoku 9×9 classique en argile. L'app génère une grille qu'elle
reproduit sur le plateau, et lui permet de voir la solution (indice par case ou
solution complète). Elle joue sur l'argile, pas sur l'écran.

## Objectifs
- Générer une grille 9×9 avec **solution unique**, en 3 niveaux : Facile / Moyen / Difficile.
- Afficher la grille de départ lisiblement (pour la recopier sur le plateau).
- Indice : toucher une case vide → révèle son chiffre.
- Bouton « Voir la solution » avec confirmation.
- Sauvegarder les grilles (sur le téléphone) pour retrouver la solution d'une grille
  restée plusieurs jours sur le plateau.
- Installable sur iPhone, gratuitement.

## Non-objectifs (pour l'instant)
- Jouer / saisir des chiffres dans l'app.
- Notifications pendant ses gardes (étape suivante — l'architecture doit le permettre).
- Comptes, synchronisation entre appareils.

## Anti-objectifs
- Une grille avec plusieurs solutions ou sans solution (le plateau en argile la rendrait injouable).
- Révéler la solution par accident.
- Tout ce qui coûte de l'argent (pas de compte Apple Developer payant).

## Contraintes
- Pas de compte Apple Developer, pas de Xcode (Mac pro).
- iPhone, Safari ; hors-ligne souhaitable.

## Approches envisagées
1. **Web app installable (PWA)** — *choisie*. Gratuite, s'ajoute à l'écran d'accueil,
   mises à jour automatiques, notifications web push possibles plus tard (iOS ≥ 16.4).
2. App native SwiftUI + Apple ID gratuit — écartée : expire tous les 7 jours, nécessite
   Xcode et un câble, pas de push à distance.
3. App native + compte payant / TestFlight — écartée : 99 €/an.

## Décisions (mes choix, à corriger si besoin)
- Accueil = « JO » avec des tuiles de modules ; Sudoku est le premier,
  pour pouvoir ajouter des fonctionnalités ensuite.
- Plateau supposé complet : 9 pièces de chaque chiffre (81 pièces), aucune contrainte de stock.
- Hébergement gratuit (GitHub Pages ou équivalent).
- Sauvegarde locale sur le téléphone (localStorage).

## Laissé au développeur
- Stack front (vanilla vs framework léger), algorithme de génération (backtracking +
  vérification d'unicité, retrait de cases selon le niveau), design visuel doux / romantique.
