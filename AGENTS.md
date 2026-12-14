# Design system du site

Site à construire : [décris le site : portfolio, vitrine, app web, etc.]
Stack : [ex. React + Vite + Tailwind, ou Next.js, ou HTML/CSS pur]

## Inspiration
Style institutionnel moderne, inspiré de anip.bj : propre, très arrondi,
beaucoup d'espace blanc, gros titres gras. Les captures jointes (dossier /design-ref)
font foi. En cas de doute, copie le rendu des captures.

## Couleurs (variables CSS / tokens Tailwind)
- --blue: #2C4E8F        (couleur principale : header, hero, footer, cartes mises en avant)
- --blue-dark: #243F75   (bordures basses, hover)
- --navy: #14213D        (titres)
- --cyan: #5BB4D6        (mots mis en valeur, petits traits sous les titres, boutons secondaires)
- --yellow: #F5C914      (boutons d'action principaux, pastilles de date/étiquettes)
- --card: #F0F4FA        (fond des cartes)
- --mint: #EDF6F5        (fond des blocs d'intro)
- --text: #3A4658        (texte courant)
- Blanc pour les fonds de page.

## Typographie
Montserrat (Google Fonts), graisses 400, 500, 600, 700, 800.
- Titres : 800, couleur --navy, un mot clé du titre en --cyan.
- Sous-titres : 700. Texte : 400 à 500, interligne ~1.6.
- Étiquettes en petites majuscules, 700, espacées.

## Composants
- Barre du haut bleue : liens rapides à gauche, bouton jaune à droite (texte --navy, gras, majuscules).
- Navigation blanche sous la barre, logo à gauche, ombre légère.
- Hero : grande carte arrondie (radius 24px) en --blue, titre blanc en 800 avec un mot en --cyan,
  bouton --cyan, motif de cercles concentriques légèrement plus clairs en fond.
- Sections : petit numéro "01" en --cyan, titre en --navy, trait --cyan de 48px sous le titre.
- Cartes : fond --card, radius 16 à 20px, ombre douce, bordure basse de 3px en --blue.
  Une carte sur trois peut être pleine --blue avec texte blanc.
- Boutons : radius 8px, flèche "↗" à droite, léger lift au hover.
- Pastilles (dates, tags) : fond --yellow, texte --navy, très arrondies.
- Pied de page : fond --blue, texte blanc, colonnes de liens, bouton jaune.
- Pas de bande vert-jaune-rouge.

## Règles
- Mobile first, responsive, accessible (contraste AA, focus visibles, alt sur les images).
- Pas de tirets longs dans les textes. Textes en français.
- Garde les couleurs et espacements dans des variables, jamais de valeurs en dur.
- Compose avec de petits composants réutilisables (Button, Card, SectionTitle, Pill).