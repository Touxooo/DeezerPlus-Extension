const DP_FEATURES = [
  {
    id: 'hide-mixes-inspires-par',
    type: 'hide',
    label: 'Masquer "Mixes inspirés par"',
    description: 'Cache la section de mixes algorithmiques sur la page d\'accueil.',
    group: 'main',
    default: true,
    match: { type: 'heading-prefix', value: 'mixes inspirés par' },
    marker: 'mixes-inspires-par'
  },
  {
    id: 'hide-sidebar-accueil',
    type: 'hide',
    label: 'Masquer "Accueil" (sidebar)',
    description: 'Cache l\'icône Accueil dans la barre latérale.',
    group: 'main',
    default: true,
    match: { type: 'selector', value: 'a:has(> svg[data-testid="HouseOutlinedIcon"])' },
    marker: 'sidebar-accueil'
  },
  {
    id: 'hide-sidebar-explorer',
    type: 'hide',
    label: 'Masquer "Explorer" (sidebar)',
    description: 'Cache l\'icône Explorer dans la barre latérale.',
    group: 'main',
    default: true,
    match: { type: 'selector', value: 'a:has(> svg[data-testid="CompassOutlinedIcon"])' },
    marker: 'sidebar-explorer'
  },
  {
    id: 'hide-top-titres-artiste',
    type: 'hide',
    label: 'Masquer "Top titres" (artiste)',
    description: 'Cache la section des titres les plus écoutés sur la page d\'un artiste, pour éviter de se faire influencer par la popularité.',
    group: 'main',
    default: true,
    match: { type: 'heading-prefix', value: 'top titres' },
    marker: 'top-titres-artiste'
  },
  {
    id: 'hide-artistes-similaires-artiste',
    type: 'hide',
    label: 'Masquer "Artistes similaires" (artiste)',
    description: 'Cache la section des artistes similaires sur la page d\'un artiste, pour éviter les recommandations algorithmiques.',
    group: 'main',
    default: true,
    match: { type: 'heading-prefix', value: 'artistes similaires' },
    marker: 'artistes-similaires-artiste'
  },
  {
    id: 'redirect-home',
    type: 'redirect',
    label: 'Rediriger l\'accueil',
    description: 'Quand vous arrivez sur l\'accueil, redirige automatiquement vers une page de votre choix.',
    group: 'main',
    default: false,
    target: {
      id: 'redirect-home-target',
      placeholder: '/fr/profile/123456789/loved',
      help: 'Astuce : ouvrez la page voulue dans Deezer, copiez son URL et collez-la ici.',
      default: ''
    }
  }
];

if (typeof window !== 'undefined') {
  window.DP_FEATURES = DP_FEATURES;
}
