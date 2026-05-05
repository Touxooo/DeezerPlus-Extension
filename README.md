# DeezerPlus

> Moins d'algorithme, plus de choix.

Extension Chrome qui désactive les recommandations sur Deezer pour reprendre le contrôle de son écoute.

## Pourquoi

L'algorithme de Deezer pousse en permanence des suggestions sur l'accueil. Ça empêche l'ennui, la curiosité, l'envie d'aller chercher activement de nouvelles musiques. DeezerPlus permet de masquer ces sections et de rediriger l'accueil vers une page de votre choix (favoris, playlists, profil…).

Inspiré de [IGPlus](https://chromewebstore.google.com/) pour Instagram.

## Fonctionnalités

- **Masquer "Mixes inspirés par"** — la section de mixes algorithmiques sur l'accueil
- **Masquer "Accueil" / "Explorer" (sidebar)** — les boutons de navigation orientés découverte
- **Masquer "Top titres" (artiste)** — la liste des titres les plus écoutés sur la page d'un artiste, pour ne pas se faire influencer par la popularité
- **Masquer "Artistes similaires" (artiste)** — la section des artistes similaires sur la page d'un artiste, pour éviter les recommandations algorithmiques
- **Rediriger l'accueil** — quand vous arrivez sur la home, redirection automatique vers une URL choisie (favoris, playlists, etc.)

Toutes les fonctionnalités s'activent/désactivent via la popup, à la IGPlus.

## Installation

L'extension n'est pas (encore) sur le Chrome Web Store. Pour l'installer manuellement :

1. Cloner ce repo : `git clone <url>` ou télécharger en zip
2. Ouvrir Chrome → `chrome://extensions/`
3. Activer le **Mode développeur** (en haut à droite)
4. Cliquer **Charger l'extension non empaquetée** → sélectionner le dossier `DeezerPlus/`
5. Aller sur deezer.com — les sections cachées disparaissent. Cliquer sur l'icône de l'extension pour ajuster.

## Architecture

```
DeezerPlus/
├── manifest.json     # Manifest V3
├── features.js       # Source unique de toutes les features (chargée dans content + popup)
├── content.js        # Tague le DOM, synchronise les classes, gère les redirections
├── content.css       # Règles de masquage par data-attribute
├── popup.html        # UI des toggles
├── popup.css         # Style de la popup
└── popup.js          # Logique de la popup
```

Conventions internes :

- Préfixe CSS : `dp-{feature-id}` sur `<html>` (pour activer/désactiver une règle)
- Attribut DOM : `data-dp="{marker}"` posé par JS sur les éléments à masquer
- Storage : `chrome.storage.sync` ; les clés sont les `id` de feature

## Ajouter une feature

Tout passe par [features.js](features.js). Trois patterns :

### Masquer une section par titre

```js
{
  id: 'hide-ecoute-recemment',
  type: 'hide',
  label: 'Masquer "Écouté récemment"',
  group: 'main',
  default: true,
  match: { type: 'heading-prefix', value: 'écouté récemment' },
  marker: 'ecoute-recemment'
}
```

Puis dans [content.css](content.css) :

```css
html.dp-hide-ecoute-recemment [data-dp="ecoute-recemment"] {
  display: none !important;
}
```

### Masquer un élément par sélecteur CSS

```js
{
  id: 'hide-bibliotheque',
  type: 'hide',
  label: 'Masquer "Bibliothèque" (sidebar)',
  group: 'main',
  default: false,
  match: { type: 'selector', value: 'a:has(> svg[data-testid="SquareNoteStackFilledIcon"])' },
  marker: 'sidebar-bibliotheque'
}
```

Puis la règle CSS correspondante.

### Redirection

Une seule de ce type pour l'instant — voir `redirect-home` dans [features.js](features.js).

## Limites connues

- **Localisation** : le matching `heading-prefix` et certains sélecteurs supposent l'interface française. À étendre pour d'autres langues.
- **Stabilité du DOM** : les `data-testid` Deezer sont assez stables, mais peuvent changer d'un déploiement à l'autre. Si une feature ne fonctionne plus, ouvrir DevTools et mettre à jour le sélecteur.
- **Latence redirection** : ~storage-read au cold-start, et jusqu'à 400ms (polling) sur navigation SPA interne.
- **Flash possible** : un élément peut apparaître brièvement avant d'être tagué et masqué (le matching DOM ne peut pas se faire en pur CSS).

## Roadmap (idées)

- Mode "panic" : un raccourci clavier pour tout désactiver temporairement
- Plus de sections masquables (Écouté récemment, Recommandé pour vous, Flow…)
- UI multi-langue
- Export/import de la config
