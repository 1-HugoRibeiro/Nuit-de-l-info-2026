# Démonstration — GreenSkill Analyser : essais Python et cas fs-cli

## Synthèse des résultats disponibles

Ce document distingue deux expériences sur le script de test `demo_greenskill.py` et un cas sur le projet `fs-cli`.

| Cas | Résultat disponible | Niveau de preuve dans ce dossier |
|---|---|---|
| Python — agrégation des ventes | CPU médian : 94,98 → 2,56 ms par bilan ; appels catalogue inchangés | Mesures et tests rapportés dans le compte rendu transmis par l’utilisateur |
| Python — cache local des prix | Appels catalogue : 12 000 → 30 par bilan ; gain CPU non concluant | Mesures et tests rapportés dans un autre compte rendu transmis par l’utilisateur |
| fs-cli — préparation du titre | Parcours et tableaux temporaires évités lorsque le titre est complet | Analyse du code et correctif proposé ; aucune sortie du benchmark de ce correctif communiquée |

**Provenance.** Les résultats Python ci-dessous sont repris des comptes rendus partagés dans la conversation. Ils n’ont pas été reproduits indépendamment lors de la rédaction de ce document. Les sorties brutes des essais, les versions exactes des scripts et les caractéristiques complètes de la machine ne sont pas jointes au présent dossier.

Les expériences Python ont des versions de départ différentes : leurs gains ne doivent être ni additionnés ni attribués à `fs-cli`. Les intitulés « avant » et « après » utilisés pendant l’échange désignaient parfois deux réponses d’audit, et non deux exécutions successives d’un même programme.

## A. Démonstration Python : agrégation des ventes

### Service rendu et problème

La fonction `bilan` calcule le montant total des ventes par client, dans l’ordre de première apparition des clients. Le scénario annoncé comporte **12 000 ventes, 400 clients et 30 produits**. Les quantités négatives et les clients dont le total est nul doivent être préservés.

La version de départ construit une liste de clients, puis reparcourt toutes les ventes pour chaque client. Pour 400 clients et 12 000 ventes, la boucle interne examine 4,8 millions de couples client/vente. La recherche des clients déjà rencontrés ajoute des recherches linéaires.

### Correction rapportée

Le correctif regroupe les ventes par client dans un dictionnaire, puis additionne les montants de chaque groupe. Il supprime les parcours complets répétés et conserve une consultation du catalogue par vente. Il stocke toutefois les ventes regroupées : aucun gain mémoire n’a été mesuré et la mémoire supplémentaire ne doit pas être qualifiée de négligeable sans mesure.

### Résultats transmis

Selon le compte rendu fourni : même machine, même processus, même jeu de données et **sept paires alternées** avant/après.

| Indicateur | Avant | Après |
|---|---:|---:|
| Temps CPU médian par bilan | 94,98 ms | 2,56 ms |
| Écart interquartile du CPU | 8,69 ms | 1,01 ms |
| Appels au catalogue par bilan | 12 000 | 12 000 |
| Tests fonctionnels fournis | Réussis selon le compte rendu | Réussis selon le compte rendu |

La différence des médianes est de **92,42 ms CPU par bilan**, soit environ **97,3 % de réduction** sur ce scénario. Ce calcul n’est pas une médiane des écarts appariés : les sept paires brutes n’ont pas été fournies.

Le compte rendu indique que les trois cas de `verifier()` passent. Il rapporte aussi un contrôle de l’ordre des appels sur un petit cas synthétique ; cela ne constitue pas une preuve exhaustive de tous les comportements possibles du catalogue.

**Conclusion limitée au scénario :** une réduction du CPU est rapportée pour cette version du script et ces données. Aucune mesure énergétique, aucun gain mémoire et aucun coût en tokens ne sont disponibles.

## B. Démonstration Python distincte : cache local des prix

### Service rendu et correction

Cette expérience part d’une fonction qui agrège déjà les ventes en un passage. Elle interroge cependant le catalogue à chaque vente, alors que le jeu de données contient seulement **30 produits distincts pour 12 000 ventes**.

Le correctif mémorise le prix de chaque produit dans un dictionnaire local à un appel de `bilan`. Il repose sur la précondition indiquée dans le compte rendu : **les tarifs sont fixes pendant un bilan**. Cette réutilisation ne doit pas être appliquée à des prix dont la fraîcheur ou les effets de lecture font partie du contrat.

### Résultats transmis

| Indicateur | Avant | Après |
|---|---:|---:|
| Lectures du catalogue par bilan | 12 000 | 30 |
| Temps CPU médian rapporté | 1,28 ms, sur cinq essais | De 1,01 à 2,13 ms selon le lancement |
| Équivalence fonctionnelle | Tests internes annoncés réussis | Résultats et ordre annoncés inchangés |

La réduction du nombre d’appels est de **99,75 %**, soit **400 fois moins d’appels**. Les valeurs CPU après correction correspondent à différents lancements, pas à un intervalle de confiance : la conclusion du compte rendu reste **gain CPU non concluant**.

**Contrepartie :** le cache conserve jusqu’à 30 prix dans ce scénario. Son coût mémoire n’a pas été mesuré.

Ces lectures sont des appels au catalogue du script de test. Elles ne constituent pas une mesure de requêtes réseau, d’octets transférés ou d’énergie économisée. Aucune mesure d’une version combinant ce cache et le correctif de l’expérience A n’a été fournie.

## C. Cas open source : fs-cli

Les sections suivantes décrivent le correctif de calcul du titre. Contrairement aux essais Python, ce cas ne dispose pas encore de résultats d’exécution communiqués pour ce correctif.

## 1. Livrable et installation

Le livrable principal est le skill `greenskill-analyser`. Son contenu est conservé sans modification.

Nom attendu du fichier : `SKILL.md`, et non `SKILL.md.md`.

Emplacement dans le projet :

```text
.claude/skills/greenskill-analyser/SKILL.md
```

Le présent document accompagne le skill : l’enregistrer séparément sous `DEMONSTRATION.md`. Il n’est pas nécessaire de charger cette démonstration à chaque audit. Elle contient la solution du cas étudié et ne doit donc pas être fournie lors d’un test de détection à l’aveugle.

## 2. Projet étudié

- Dépôt : https://github.com/0xBlxck/fs-cli
- Fichier concerné : `src/fsexport.js`.
- Adresse du fichier sur la branche principale : https://github.com/0xBlxck/fs-cli/blob/main/src/fsexport.js
- Version étudiée : extrait partagé pendant la préparation de cette démonstration ; commit exact à renseigner avant la restitution.
- Service rendu : convertir des conversations France Student pour les exporter dans une archive contenant les conversations et les projets.
- Périmètre du correctif : calcul du titre dans `toClaudeAiConversation` et extraction de la logique de repli de `betterTitle` dans une fonction auxiliaire.

Les constats ci-dessous portent sur le code fourni et le correctif proposé. Ils ne constituent pas une vérification de l’état actuel de la branche principale du dépôt.

## 3. Demande adressée au skill

```text
/greenskill-analyser Optimise ce fichier sans changer le résultat.
Propose un correctif et montre comment vérifier le gain.
```

Le fichier d’origine est fourni sans indiquer la ligne fautive. L’utilisateur n’a pas à connaître le défaut avant l’audit.

## 4. Problème détecté

Dans le code d’origine, le nom de la conversation est calculé ainsi :

```js
name: betterTitle(
  meta.title || chat?.title,
  out.filter(m => m.sender === 'human').map(m => m.text)
),
```

La liste des textes humains est construite avant l’appel à `betterTitle`. Or cette fonction renvoie immédiatement le titre nettoyé lorsque celui-ci est complet : elle n’utilise alors pas cette liste.

Le travail évitable est donc un parcours des messages exportés, un parcours des messages humains sélectionnés et deux tableaux temporaires. Il ne faut pas confondre ce travail de préparation du titre avec la conversion des messages, qui reste nécessaire.

Pour un titre à reconstruire, le code d’origine prépare également tous les textes humains alors que la sélection utilise le premier texte humain ne commençant pas par `[Reprise`, ou, à défaut, le premier texte humain.

## 5. Correction proposée

Le correctif :

1. Nettoie et examine le titre avant de préparer les textes humains.
2. Pour un titre complet, utilise directement le titre nettoyé.
3. Pour un titre à reconstruire, parcourt les messages déjà nettoyés et fusionnés jusqu’au premier candidat admissible. À défaut, conserve le premier message humain.
4. Réutilise les règles existantes de formatage dans une fonction auxiliaire `titleFromUserTexts`.
5. Conserve la signature publique de `betterTitle`.

Le correctif ne modifie pas les paramètres de compression, les appels réseau, les identifiants, les messages exportés ni leur ordre. Leur équivalence reste à vérifier par exécution des tests.

**Précondition :** les textes dans `out` sont les chaînes non vides produites par la conversion existante. La sélection doit porter sur les messages après fusion, et non sur les messages bruts.

**Contrepartie :** le critère reconnaissant une reprise est utilisé à deux endroits ; une évolution de cette convention doit préserver leur cohérence.

**Retour arrière :** annuler ensemble les modifications du calcul du titre et l’extraction de la fonction auxiliaire.

Les autres candidats repérés, notamment le double filtrage des conversations dans `buildFsExport`, sont indépendants. Ils ne sont pas inclus dans cette mesure afin de ne pas mélanger leurs effets.

## 6. Gain statique démontrable

Soient `M` le nombre de messages après fusion et `H` le nombre de messages humains parmi eux.

| Scénario | Travail du code d’origine pour sélectionner les textes | Travail après correction |
|---|---|---|
| Titre complet | `M` visites par `filter`, puis `H` visites par `map` ; deux tableaux temporaires | Aucun parcours supplémentaire des messages pour le titre |
| Titre à reconstruire | Préparation de tous les textes humains, puis sélection | Recherche arrêtée au premier humain admissible ; au pire `M` messages examinés, puis formatage du candidat |

Ces décomptes viennent de l’analyse du code. Ils ne constituent ni un temps CPU mesuré, ni une réduction chiffrée de la mémoire maximale, ni une estimation d’énergie.

## 7. Validation fournie et exécution à réaliser

Deux fichiers ont été préparés pendant l’échange :

- `fsexport-titre.patch` : correctif du calcul du titre.
- `bench-titre.mjs` : tests d’équivalence et comparaison du CPU par conversion.

Les conserver avec le module d’origine et la version corrigée. Vérifier la validité du fichier patch avant son application ; un diff copié dans un message peut nécessiter une correction de format.

### Vérifications fonctionnelles

Comparer les objets de conversation entiers, pas seulement leur titre, sur les cas suivants :

- conversation vide ;
- assistant seul ;
- titre complet, notamment avec étiquette technique ;
- titre tronqué ;
- titre absent dans les métadonnées et dans le chat ;
- message `/goal` ;
- reprise suivie d’une vraie question séparée par un assistant ;
- reprises seules ;
- messages humains consécutifs fusionnés ;
- message technique ignoré ;
- conversation longue.

Pour l’export complet, fixer la date et les données, puis comparer tout le résultat, y compris le Buffer ZIP. Le banc fourni utilise une seule conversation par export : il ne valide pas tous les ordres d’achèvement possibles sur plusieurs conversations concurrentes.

### Mesure CPU

Le banc prévoit quatre scénarios :

| Messages de rôles alternés | Titre |
|---:|---|
| 20 | Complet |
| 20 | Tronqué |
| 20 000 | Complet |
| 20 000 | Tronqué |

Préparer les données hors chronométrage. Après échauffement, alterner les versions sur neuf paires et conserver les résultats bruts. Publier la médiane des écarts appariés ainsi qu’une mesure de dispersion.

Le banc mesure le CPU du processus par conversion, en microsecondes. Il compare également les exports pour vérifier leur équivalence, mais ne chronomètre pas la fabrication complète du ZIP. Une mesure supplémentaire est nécessaire pour annoncer un gain CPU par export complet.

Si les écarts sont instables ou proches du bruit de mesure, conclure « gain CPU non concluant sur ce scénario ».

### Informations à relever

- Commit de départ.
- Version de Node.js et dépendances utiles.
- Système et matériel.
- Commande exécutée et sortie brute.
- Nombre de répétitions par échantillon.
- Tokens consommés par l’audit et les reprises, si disponibles.

## 8. Résultats et coût en tokens

**Statut du cas fs-cli : aucune sortie d’exécution du banc du correctif de titre n’a été communiquée.** Son patch et son banc ont été présentés dans la conversation, mais leurs tests et mesures ne peuvent pas être présentés comme réussis. Cette limite ne concerne pas les résultats Python rapportés dans les sections A et B. Les deux fichiers techniques ne sont pas inclus dans le dossier documentaire au moment de cette révision.

| Indicateur | État actuel |
|---|---|
| Travail inutile identifié | Déduit du code fourni |
| Correctif | Proposé |
| Tests d’équivalence | Fournis ; exécution non attestée |
| CPU avant/après | Non mesuré dans les éléments communiqués |
| Pic mémoire | Non mesuré |
| Énergie et CO₂ | Non mesurés ; aucune conversion proposée |
| Tokens d’audit et de correction | Indisponibles dans les éléments communiqués |
| Volume réel d’utilisation | Inconnu |

Tableau à compléter avec les sorties réelles :

| Messages | Titre | CPU avant, µs/conversion | CPU après, µs/conversion | Médiane des économies appariées, µs/conversion | Dispersion |
|---:|---|---:|---:|---:|---|
| 20 | Complet | À mesurer | À mesurer | À mesurer | À mesurer |
| 20 | Tronqué | À mesurer | À mesurer | À mesurer | À mesurer |
| 20 000 | Complet | À mesurer | À mesurer | À mesurer | À mesurer |
| 20 000 | Tronqué | À mesurer | À mesurer | À mesurer | À mesurer |

Une économie appariée vaut `CPU_avant − CPU_après` : une valeur positive représente une économie, une valeur négative une régression.

Si `T` tokens sont relevés et qu’un gain `G` par conversion est mesuré, présenter les deux nombres séparément. Pour `N` conversions correspondant au scénario, le ratio est `1 000 × N × G / T`, en unités économisées pour 1 000 tokens. Toute extrapolation doit être nommée « projection ». Ce ratio n’est pas un bilan énergétique.

## 9. Conclusion pour le défi

Les comptes rendus Python transmis apportent deux résultats distincts : **97,3 % de réduction du CPU médian** pour l’agrégation des ventes sur le scénario testé, et **99,75 % d’appels au catalogue en moins** pour le cache local des prix sur une autre version. Le second cas ne démontre pas de réduction du CPU. Ces résultats sont rapportés par l’utilisateur, sans reproduction indépendante ni sorties brutes jointes à ce dossier.

Le cas `fs-cli` montre une autre détection : la préparation inutile des textes lorsque le titre d’une conversation est déjà complet. Le correctif et un banc de test ont été proposés dans la conversation. Leur exécution et le gain CPU correspondant ne sont pas encore documentés. Les gains Python ne sont pas des gains de `fs-cli`.

### Éléments restant à joindre pour une restitution complète

- **Essais Python :** versions originales et corrigées, bancs de test, environnement et sorties brutes si disponibles, pour permettre de reproduire les résultats rapportés.
- **Cas open source fs-cli :** commit exact, patch applicable, banc exécutable et sorties réelles des tests et mesures.
- **Coût de l’IA :** compteurs de tokens de l’audit et de la correction si disponibles. À défaut, conserver « indisponibles » ; aucun ratio numérique gain/tokens ne peut être calculé avec les éléments actuels.
- **Projet national :** montrer l’utilisation du skill sur son code si ce projet est distinct de fs-cli, sans lui attribuer les résultats des autres cas.

Le dossier contient donc un skill réutilisable, des résultats rapportés sur une démonstration synthétique et une étude de cas open source encore à mesurer. Aucun gain énergétique ni réduction de CO₂ n’est revendiqué.
