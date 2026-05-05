# Instructions pour Claude

## Règle obligatoire : README à jour avec les features

**Toute modification de [features.js](features.js) (ajout, suppression, ou changement du `label`/`description` d'une feature) DOIT être accompagnée d'une mise à jour de la section "Fonctionnalités" du [README.md](README.md) dans le même commit.**

- Ajout d'une feature → ajouter une puce `- **Label** — courte explication` dans la liste.
- Suppression d'une feature → retirer la puce correspondante.
- Renommage / changement de portée → mettre à jour le libellé et l'explication.

Si tu modifies `features.js` sans toucher au README, considère le travail incomplet et corrige avant de proposer un commit. Ne demande pas confirmation pour cette mise à jour : c'est obligatoire.

## Pourquoi

Le README est la seule doc utilisateur. S'il diverge de `features.js`, les gens découvrent des fonctionnalités au hasard ou en cherchent qui n'existent plus. Le coût d'oubli se paye en confusion à chaque release.
