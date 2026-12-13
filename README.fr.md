# Preuve Capture OVIA

Des clips de preuve enregistrés par agent pour la livraison OVIA. Un agent de code enregistre un changement construit, monte la capture en courte démonstration ou en comparaison Avant et Après, masque les données personnelles et s’arrête à une porte de validation humaine nommée avant toute publication ou tout envoi.

## Contenu du dépôt

- Le moteur de capture, dérivé du plugin ouvert Open Capture. Voir NOTICE.md pour la source, le commit amont épinglé et les conditions de licence. Le manuel amont se trouve dans UPSTREAM-README.md.
- Le dossier ovia, la couche OVIA :
  - style-preset.json, le style maison et les règles de sous-titres en forme lisible par machine.
  - screenplay-master.json, un scénario maître avec des pistes de sous-titres en anglais, en français et en espagnol, des masques nommés et le bloc de validation.
  - build-screenplay.mjs, un générateur qui produit un fichier Screenplay v1 valide pour une langue choisie.
  - check-screenplay.mjs, la porte de préflight. La porte vérifie la longueur et le jeu de caractères des sous-titres, l’ordre des sous-titres, la couverture des masques en rectangle et en temps, la sûreté de l’image de couverture, le bloc de validation, l’accent maison, les modes d’affichage de la frappe et la présence de la piste de langue choisie.
  - CAPTURE-EDIT-RULES.md, l’ensemble des règles en toutes lettres.

## Démarrage rapide

```
node src/cli/index.mjs doctor --json
node ovia/build-screenplay.mjs --master ovia/screenplay-master.json --lang fr --out screenplay.fr.json
node ovia/check-screenplay.mjs --master ovia/screenplay-master.json --screenplay screenplay.fr.json --lang fr
node src/cli/index.mjs validate screenplay.fr.json --json
node src/cli/index.mjs render screenplay.fr.json -o proof-fr.mp4 --json
```

Exigences : Node.js 22 ou plus récent, FFmpeg et ffprobe dans le PATH. Zéro dépendance npm dans le moteur.

## Déroulement

1. Planifier la liste de plans et nommer chaque champ qui exige un masque.
2. Enregistrer avec des comptes de test uniquement.
3. Construire le scénario pour la langue choisie et passer la porte.
4. Rendre, puis regarder le fichier entier à taille finale et vérifier chaque masque à chaque zoom.
5. Une personne nommée valide un fichier exact pour une destination exacte.
6. Partager le fichier validé. Conserver le scénario avec le dossier de travail.

## Statut

Essai Phase 0 réussi le 12 décembre 2026 sur le changement de langue de la page d’accueil OVIA : enregistrement, scénario validé, rendus masqués en deux formats, un second rendu avec une empreinte d’image décodée identique, et un rendu de sous-titres français vérifié image par image. La Phase 1 ajoute cette couche OVIA. La poussée de cette arborescence vers l’organisation Oviainc passe par la voie GitHub.
