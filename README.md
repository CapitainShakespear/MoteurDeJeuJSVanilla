
Projet de jeu 2D réalisé en JavaScript avec HTML5 Canvas.  
Ce dépôt contient une version partiellement fonctionnelle datant de 2016.

---

## 🎮 Lancer le projet

1. Télécharger ou cloner le dépôt
2. Ouvrir `Game.html` dans un navigateur moderne

# Structure du projet

Game.html → point d’entrée du jeu

Game.js → logique principale (boucle de jeu, états)

Player.js, Enemy.js, Subzero.js → entités jouables et adversaires

Entity.js → classe de base

Level.js, LevelFactory.js, LevelElement.js → gestion des niveaux

Input.js → gestion clavier/souris

Sprite.js → affichage et animations

RessLoader.js → chargement des ressources

img/ → assets graphiques (sprites, fonds, boutons)

# Limitations

Code écrit en 2016 → utilise var et prototypes (avant l’adoption généralisée des class ES6 et let/const)

Partiellement fonctionnel (certaines features incomplètes, fichiers .bak)

Pas de delta-time moderne → dépendant du framerate

Pas optimisé pour un grand nombre d’entités

Utiliser class, let/const et modules ES6

Ajouter une gestion robuste du delta-time

Centraliser les constantes de gameplay (vitesses, tailles…)

Améliorer la gestion des collisions avec une grille spatiale
