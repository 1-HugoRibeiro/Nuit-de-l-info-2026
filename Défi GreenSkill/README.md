# Défi GreenSkill — dossier de restitution

## Fichiers

- `SKILL.md` : skill GreenSkill Analyser, copié sans modification depuis `Downloads/SKILL.md.md`. Seul le nom du fichier de destination a changé.
- `DEMONSTRATION.md` : présentation du cas fs-cli, diagnostic, correction expliquée, protocole et tableau de résultats à compléter.
- `README.md` : cette notice.

## Installation

Dans le projet à analyser, placer `SKILL.md` à l'emplacement :

```text
.claude/skills/greenskill-analyser/SKILL.md
```

Exemple de demande :

```text
/greenskill-analyser Optimise ce fichier sans changer le résultat. Propose un correctif et montre comment vérifier le gain.
```

## Projet utilisé pour la démonstration

Dépôt : https://github.com/0xBlxck/fs-cli

Fichier : https://github.com/0xBlxck/fs-cli/blob/main/src/fsexport.js

L'analyse présentée repose sur l'extrait partagé dans la conversation, pas sur une vérification de la branche actuelle. Le commit étudié reste à renseigner.

## État réel du dossier

Le skill et la documentation sont regroupés. Les originaux ont été conservés.

La démonstration décrit un travail évitable dans le calcul du titre des conversations : préparation des textes humains même lorsqu'un titre complet suffit. Ce constat est statique.

Les fichiers `fsexport-titre.patch` et `bench-titre.mjs` mentionnés dans la démonstration ont été présentés dans la conversation mais ne sont pas inclus dans ce dossier. Le module original et le module corrigé ne sont pas inclus non plus.

Aucun benchmark ni test du projet n'a été exécuté lors de la préparation de ce dossier. Aucun temps CPU, gain mémoire, coût en tokens ou gain énergétique n'est revendiqué.

## Avant une restitution quantitative

1. Rassembler le module original au commit choisi, le correctif et le banc présentés dans la conversation ; vérifier le format du patch avant application.
2. Exécuter les tests d'équivalence, puis le benchmark avant/après sur la même machine ; conserver la commande et la sortie brute.
3. Compléter `DEMONSTRATION.md` avec les résultats réellement observés et les tokens si la plateforme les fournit. Sinon, conserver « indisponibles ».
4. Présenter l'application au projet national séparément si fs-cli n'est pas ce projet.

Ne pas présenter ce dossier comme une démonstration de gains CPU mesurés tant que ces étapes ne sont pas réalisées.
