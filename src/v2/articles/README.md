# Écrire un article de Comprendre

Les articles de la rubrique Comprendre répondent à une question d'habitant. Ils
sont faciles à lire, expliquent vraiment la science (ce qu'on cherche, comment on
le mesure, ce qu'un résultat permet ou non de conclure) et se terminent par un
quiz. L'article de référence est
[`particules-fines/index.tsx`](./particules-fines/index.tsx) : lisez-le avant
d'en écrire un autre.

## Où vit un article

- Un dossier par article : `src/v2/articles/<slug>/index.tsx`. Il exporte par
  défaut `{ meta, Body }` (type `Article` de [`types.ts`](./types.ts)).
- [`registry.ts`](./registry.ts) liste les articles et les trois parcours de
  lecture. Un article y est ajouté une fois, à sa création. Les parcours
  s'affichent sur la page Comprendre et sous « Par où commencer ? » à
  l'accueil, où chacun ouvre son premier article lisible.
- L'adresse est à plat : `/v2/comprendre/<slug>`. La porte (Air, Eau, Sols,
  Santé, Lire une mesure) est une étiquette, pas un dossier.
- `meta.status` décide de ce qui est visible :
  - `a-venir` : le titre est annoncé sur la page Comprendre, sans page ;
  - `relecture` : la page existe, avec le bandeau « Brouillon en relecture » ;
  - `publie` : relu et validé par l'Institut. Seul l'Institut décide de ce
    passage.
- `meta.checked` est le jour où les chiffres et les liens ont été vérifiés.
- [`glossary.ts`](./glossary.ts) est le glossaire : chaque mot a un
  identifiant, son intitulé et sa définition. Un `<Term id>` y renvoie, et la
  page `/v2/comprendre/glossaire` liste chaque mot avec les articles qui
  l'emploient. Ces articles sont trouvés à la construction du site, en lisant
  les `<Term id="…">` de chaque dossier : n'écrivez pas l'identifiant dans une
  variable. Un mot expliqué dans le texte plutôt que dans un `<Term>` peut
  nommer ses articles dans `articles`.

## Les neuf blocs, dans cet ordre

Tout vient de [`kit`](./kit/index.ts).

| Bloc                          | Composant                       | Règle                                                                                                          |
| ----------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Titre et chapô                | `meta.title`, `meta.standfirst` | Une question simple. Le chapô y répond en deux phrases.                                                        |
| L'essentiel en 30 secondes    | `<Essentiel>`                   | Trois `<li>`, une idée chacun, l'idée en gras.                                                                 |
| Une intuition avant de lire   | `<Guess>`                       | Une question à choix dont la réponse surprend. Une autre par section quand un chiffre surprend. Trois au plus. |
| Quatre ou cinq sections       | `<Section id title>`            | Le titre énonce l'idée. Trois paragraphes courts au plus.                                                      |
| Une figure à manipuler        | `<Figure>`                      | Une par idée difficile, une ou deux par article. Le lecteur déplace quelque chose et un nombre change.         |
| Pour aller plus loin          | `<More title>`                  | Replié. La précision pour ceux qui la veulent.                                                                 |
| Ce que cet article ne dit pas | `<Limits>`                      | Une fois, à la fin. Trois limites au plus.                                                                     |
| Et maintenant ?               | `<Next>`, `<NextCard>`          | Voir les données locales, un geste pratique, une façon de participer.                                          |
| Quiz                          | `<Quiz questions>`              | Cinq questions. Puis `<Sources items>`.                                                                        |

Autres pièces : `<Piege>` (le contresens à éviter, un par section au plus),
`<Term id>` (un mot et sa définition du glossaire, en une ou deux phrases), `<Ref n>` (renvoi à la
source numéro n), `<Reperes>`, `<HBars>`, `<BarChart>`, `<Caption>`, `<Visual>`
(une photo ou une illustration, voir plus bas).

## Règles d'écriture

1. **La réponse d'abord.** Chaque section commence par ce qu'on sait, pas par ce
   qu'on ignore. Les réserves vont dans « Ce que cet article ne dit pas », pas à
   la fin de chaque paragraphe.
2. **Des titres qui informent.** « Dans la vallée, la première source est le
   chauffage au bois », pas « Une source inattendue ».
3. **Des phrases simples.** Une idée par phrase, des mots courants, 25 mots au
   plus. Les liens logiques s'écrivent avec des mots simples (parce que, donc,
   mais) plutôt qu'avec un deux-points. Un mot savant s'explique à sa première
   apparition, ou se met dans un `<Term>`. Un mot déjà au glossaire garde sa
   définition. Un mot nouveau y entre avec la sienne, écrite selon les mêmes
   règles. Voir « Le style » plus bas.
4. **Des chiffres réels, locaux et datés.** « 13 µg/m³ à Passy en 2025 », jamais
   « imaginons 12 ». Chaque chiffre a son `<Ref>`.
5. **Expliquer la mesure.** Ce qu'on cherche, avec quel instrument ou quelle
   méthode, dans quelle unité, et ce que le résultat ne permet pas de conclure.
6. **Ni alarme ni réassurance.** On écrit ce que les données montrent, avec les
   qualificatifs de la source : « estimé », l'année, le périmètre.
7. **Les conseils pratiques sont ceux des autorités** (ADEME, ministère de la
   Santé, ARS, Atmo), cités.
8. Vouvoiement. Pas de point d'exclamation. Pas de liste là où une phrase
   suffit. Les espaces insécables se posent tout seuls : écrivez « 13 µg/m³ » et
   « pourquoi ? » avec des espaces ordinaires.

## Le style

Les premiers brouillons ont été écrits avec un modèle de langage. Cela se
lisait moins à leur vocabulaire qu'à leur rythme. Comparés à quatre articles de
vulgarisation écrits par des chercheurs sur les mêmes sujets (The Conversation
France, 2017-2021), ils avaient des phrases deux fois plus courtes (12 mots en
moyenne contre 23), trois à quatre fois plus de deux-points, et un paragraphe
sur deux finissait sur une formule. Ce ne sont pas les phrases courtes qui
trahissent un texte, ce sont les effets : la maxime, la symétrie, l'étiquette.
La lisibilité passe avant tout. On ne rallonge pas une phrase pour paraître
humain, on retire l'effet.

À éviter :

- **La chute** : une phrase brève qui redit le paragraphe en maxime (« C'est la
  barre qui descend. »). Le paragraphe s'arrête sur sa dernière information.
- **L'antithèse symétrique** : « X, pas Y », « ce n'est pas X, c'est Y »,
  « petit pour chacun, grand pour la vallée », les titres en miroir. On dit la
  chose une fois, à l'endroit.
- **Le deux-points à tout faire** et les étiquettes (« Résultat : »,
  « Première raison : »). On écrit le lien logique, ou deux phrases. Le
  deux-points reste devant une énumération ou une citation.
- **L'amorce qui annonce** (« Le droit avance par paliers. ») et **le coup en
  deux temps** (« La phrase a l'air complète. Il lui manque presque tout. »).
- **La question suivie de sa réponse**, plus d'une fois par article (les
  `<Guess>` et le quiz ne comptent pas).
- **Le participe qui traîne** en fin de phrase (« …, soulignant que… »,
  « …, montrant ainsi… »). On fait deux phrases.
- **La source vague** (« de nombreuses études montrent », « les experts
  estiment »). On nomme qui dit quoi, avec sa référence.
- **Le compte annoncé** (« trois repères », « cinq réglages ») et le rythme par
  trois quand la source ne donne pas trois éléments.
- « Et » ou « Mais » en tête de phrase en série, « Autrement dit », « En
  clair » ; la même image reprise plusieurs fois ; le fragment sans verbe dans
  le corps du texte (« Près des trois quarts : 73 %. »).
- Les tics plus connus des modèles : tiret long ou tiret d'incise, « crucial »,
  « essentiel », « majeur », « par ailleurs », « en effet », « il est important
  de noter », « non seulement… mais aussi », la morale en fin de section.

Le meilleur remède est le concret : un lieu de la vallée, une date, un chiffre
sourcé, un organisme nommé. Retirer les tics ne suffit pas si le texte reste
général.

La phrase longue et le style administratif ne sont pas des remèdes. On garde un
seul lien logique par phrase, sans chaîne de subordonnées, sans empilement de
noms abstraits, sans prudence ajoutée que la source ne porte pas. Quand une
réécriture se lit moins facilement que l'original, on garde l'original et on
retire seulement l'effet. Repères pour un article : 16 mots par phrase en
moyenne au plus, aucune phrase de plus de 25 mots sauf une énumération, moins
de 7 deux-points pour 1 000 mots, au plus un paragraphe sur six qui finit sur
une phrase courte.
`npm run report:style -- <slug> --examples` les mesure sur la page construite et
liste les phrases à relire. Ces chiffres signalent des passages, ils ne jugent
pas un texte : la relecture à voix haute décide.

## Sources

- Sources primaires ou de haute confiance, lues à la source : Atmo
  Auvergne-Rhône-Alpes, Santé publique France, Anses, ADEME, OMS, EUR-Lex,
  Légifrance, ARS, Agence de l'eau, Géorisques, INERIS, articles évalués par les
  pairs.
- Aucun chiffre sans source. Un chiffre qu'on ne peut pas relire à la source ne
  s'écrit pas.
- Le Livre blanc de l'Institut ne se cite pas et ne se lie pas tant qu'il n'est
  pas publié. Ses chiffres se reprennent depuis l'étude d'origine.
- Les données de l'atlas se citent avec leur producteur (Geod'air, Atmo,
  Hub'Eau, ARS) et leur date.

## Figures à manipuler

- Une figure montre soit des mesures, soit un modèle. Sa légende dit lequel :
  « Schéma de principe. Les chiffres décrivent ce dessin, pas une mesure faite
  dans la vallée. »
- Un modèle s'appuie sur une relation publiée et citée. Rien d'inventé.
- La figure est un composant client dans le dossier de l'article
  (`"use client"`), avec ses styles dans un module CSS du même dossier. Elle
  importe `Figure` et `Ref` depuis `../kit/figure` et `ax` depuis `../kit/ax`,
  jamais `../kit` en entier.
- Les classes communes viennent de `ax()` : `range`, `ends`, `presets`,
  `preset`, `readout`, `big`, `legend`, `tag`, `label`. Les couleurs viennent
  des variables du site : `--t`, `--td`, `--tl`, `--tp` pour la porte, `--ink`,
  `--ink2`, `--line`, `--coral`, `--sun`, `--skyd`.
- Le texte produit par la figure passe par `fr()` (`@/v2/lib/typo`).
- Elle fonctionne au clavier et au doigt sur 360 px de large, expose un
  `aria-label` ou un `aria-valuetext`, et respecte `prefers-reduced-motion`.
- Le premier rendu est le même sur le serveur et dans le navigateur : pas de
  hasard ni de date au rendu.

## Photos et illustrations

- `<Visual>` sert aux deux états d'une image. Sans `image`, il réserve la place
  et affiche la demande : « Photo à fournir », ce qu'il faut voir, une piste
  pour l'obtenir, la légende prévue. Avec `image`, il affiche la photo, sa
  légende et son crédit. Recevoir l'image ne demande donc que d'ajouter `image`.
- Une image montre ce que le texte et la figure ne montrent pas : un
  instrument, un lieu, un geste, un organisme. Jamais décorative. Deux ou trois
  par article.
- `need` se lit comme une commande passée à un photographe ou à une
  illustratrice : le sujet, le point de vue, ce qui doit être visible. Pour une
  photo, le lieu et la date de prise de vue font partie de la commande.
- `kind` vaut `photo`, `illustration` ou `schema` (un dessin explicatif). Un
  schéma se dessine en SVG dans le code : voir la section suivante.
- La légende n'affirme rien que les sources de l'article ne disent.
- Une image ne s'ajoute qu'avec son auteur et le droit de la publier. Le
  fichier va dans `public/images/articles/`.
- Lister ce qui manque : `grep -rn "<Visual" src/v2/articles`, puis écarter
  ceux qui ont déjà `image` ou `drawing`. Dans la page exportée, seuls les
  emplacements vides portent `data-visual-needed`.

## Schémas dessinés

- Un schéma est un composant SVG dans le dossier de l'article
  (`TopDownDrawing.tsx` dans `chauffage-au-bois` sert de modèle), avec ses
  styles dans un module CSS du même dossier. Il se passe à `<Visual>` par
  `drawing`, avec `credit` : « Schéma réalisé pour cet article, d'après
  l'ADEME. » `need` reste en place : c'est la commande du dessin.
- Le dessin n'affirme rien que l'article et ses sources ne disent. Pas de
  chiffre ni d'étiquette qui ne soit dans le texte.
- Le canevas fait 360 unités de large (`viewBox="0 0 360 H"`). Le kit l'affiche
  à 30rem au plus, donc les étiquettes de 13 unités restent lisibles sur un
  téléphone. Jamais moins de 12.
- Le SVG porte `role="img"`, un `<title>` et un `<desc>` qui décrit tout le
  dessin. Leurs `id`, comme ceux des dégradés, commencent par un préfixe propre
  au dessin (`cab-td-`).
- Les couleurs passent par les classes du module CSS et les variables du site,
  jamais par `var()` dans un attribut SVG. Le texte passe par `fr()`.
- Un dessin ne bouge que si le mouvement explique quelque chose : un trajet, un
  ordre, un processus. Il reçoit alors `animated`. Le kit le fait jouer quand il
  est à l'écran, ajoute un bouton pour l'arrêter et le laisse fixe pour qui
  préfère réduire les animations.
- Les animations ne s'écrivent que sous `[data-anim="on"]`. Sans cet attribut,
  le dessin est une image fixe complète : c'est elle que voient le rendu
  serveur, le lecteur qui arrête l'animation et celui qui réduit les
  mouvements. Cycle lent (6 s au moins), sans clignotement, sans JavaScript.

## Quiz

- Cinq questions qui font appliquer une idée à une situation. Pas de définition
  à réciter.
- Les mauvaises réponses sont de vraies idées reçues (« les deux chiffres
  s'additionnent »), pas des pièges de formulation.
- `why` explique la bonne réponse en une ou deux phrases. `back` est l'`id` de
  la section qui l'explique.
- Le quiz ne dit rien que l'article n'ait dit.
- La bonne réponse change de place d'une question à l'autre, et n'est pas
  toujours la plus longue.

## Avant de passer un article en relecture

1. `npm run build` passe. Il vérifie aussi que les pages `/v2` restent hors des
   moteurs de recherche.
2. Chaque `<Ref>` pointe vers une source qui dit bien ce que la phrase affirme.
3. La page a été ouverte sur un téléphone : pas de défilement horizontal, la
   figure se manipule, le quiz se termine.
4. Les liens vers d'autres articles utilisent `articleHref("<slug>")`.
5. `npm run report:style -- <slug>` ne signale plus rien, ou chaque signal a été
   relu et gardé à dessein.

Un article ne passe en `publie` qu'une fois ses `<Visual>` fournis ou retirés.
