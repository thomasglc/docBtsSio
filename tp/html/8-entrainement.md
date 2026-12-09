---
outline: deep
---

# TP 8 - Entraînement au contrôle

<Badge type="info" text="BTS SIO 1ère année" />  <Badge type="warning" text="Bloc 1 - Développement web" />  <Badge type="danger" text="Entraînement · 1h30" />

::: info Contexte
Au contrôle pratique, vous recevrez une **maquette** et vous l'intégrerez **seul**, en **1 h 30**. Aujourd'hui, vous vous entraînez dans les mêmes conditions, avec la page d'accueil du **Repaire du Jeu**, un bar à jeux de société de Colmar.
:::

::: warning Modalités
- Travail **individuel**, en **1 h 30**, comme le jour du contrôle.
- Vous avez droit à vos dossiers de TP, aux sujets de TP de ce site et aux validateurs du W3C.
- Vous rendez votre dossier compressé, `Nom_Prénom.zip`, sur Moodle.
:::


## Mission 1 - Préparer

### Tâche 1.1 - Le dossier de départ

📥 <a href="/tp/html/entrainement-depart.zip" download style="font-weight:600">Télécharger le dossier de départ</a>

1. Décompressez-le, puis ouvrez le dossier `repaire-du-jeu` dans VS Code.
2. Il contient les images, la maquette et `textes.txt`. Copiez-collez les textes, mais écrivez **vous-même** toutes les balises.
3. Créez `index.html`, puis `style.css` dans un dossier `css`.

### Tâche 1.2 - La maquette

Ouvrez `maquette.png` à côté de VS Code : vous la consulterez tout le temps.

![La maquette du Repaire du Jeu : un en-tête blanc avec le logo et le menu, un bandeau bordeaux avec un bouton, trois formules côte à côte, le jeu du mois, le tableau des horaires et un pied de page brun](/tp/html/entrainement-maquette.png)

La charte de la page :

| Élément | Mise en forme |
|---|---|
| **La page** (`body`) | Fond `#FBF7F2`, texte `#2B2118`, police `Verdana, Geneva, sans-serif`, aucune marge |
| **Les titres** (`h1`, `h2`, `h3`) | Police `Georgia, "Times New Roman", serif` |
| **Les titres de section** (`h2`) | Texte `#7A2E3B` sur un fond `#F1E4D3`, padding `8px 16px` |
| **Les sous-titres** (`h3`) | Texte `#A35A00` |
| **L'en-tête** | Fond blanc, padding `12px 32px`. Le logo à gauche, le menu à droite, centrés en hauteur |
| **Le logo** | 220 pixels de large |
| **Le menu** | Sans puces ni retrait, 32 pixels entre les liens. Liens `#7A2E3B` de 18 pixels, sans soulignement |
| **Le contenu** (`main`) | Padding `24px 32px` |
| **L'accueil** (`.accueil`) | Fond `#7A2E3B`, texte blanc, padding de 32 pixels. Titre blanc de 40 pixels, sans marge en haut |
| **Le bouton** (`.bouton`) | Un bloc de 220 pixels de large au plus. Fond `#D98E04`, texte `#2B2118` centré et sans soulignement, padding `12px 24px` |
| **Les formules** (`.cartes`) | Côte à côte, 24 pixels entre elles, toutes de la même largeur |
| **Une formule** (`.carte`) | Fond blanc, bordure de 1 pixel `#E6D9CC`, padding de 20 pixels |
| **Les prix** (`.prix`) | Texte `#7A2E3B` de 20 pixels |
| **Le jeu du mois** (`.presentation`) | L'image de 200 pixels de large à gauche du texte, 24 pixels entre les deux |
| **Le tableau** | Bordures fusionnées, comme dans votre médiathèque. Légende en italique, avec un padding de 8 pixels en bas |
| **Les cellules** (`th`, `td`) | Bordure de 1 pixel `#E6D9CC`, padding `8px 16px`. En-têtes : fond `#7A2E3B`, texte blanc. Autres cellules : fond blanc |
| **Le pied de page** | Fond `#2B2118`, texte blanc de 14 pixels, padding `8px 32px`. L'adresse à gauche, votre nom à droite |

---

## Mission 2 - Le HTML d'abord

### Tâche 2.1 - Toute la structure

Écrivez toute la page, de haut en bas, avec ces noms :

| Zone | Ce qu'elle contient | Balises, classes et identifiants |
|---|---|---|
| **En-tête** | Le logo, puis un menu de 3 liens | `header`, `nav` et une liste |
| **Accueil** | Le titre de la page, un texte et le bouton | `section` de classe `accueil`, lien de classe `bouton` |
| **Nos formules** | Un titre, puis 3 formules | `section` d'identifiant `formules`. Une `div` de classe `cartes` autour de 3 `div` de classe `carte`. Les prix ont la classe `prix` |
| **Le jeu du mois** | Un titre, puis l'image et une `div` pour son texte | `section` d'identifiant `jeu-du-mois`, `div` de classe `presentation` autour de l'image et du texte |
| **Horaires** | Un titre, puis le tableau et sa légende | `section` d'identifiant `horaires` |
| **Pied de page** | L'adresse, puis votre nom | `footer` |

Les liens du menu mènent à `#formules`, `#jeu-du-mois` et `#horaires`. Le bouton mène aux horaires.

::: info Un lien vers une partie de la page
Le lien `href="#horaires"` amène à l'élément qui porte `id="horaires"`, comme au bonus 2 du TP 2.
:::

Sans CSS, tout s'affiche en noir sur blanc, les zones empilées : c'est normal.

### Tâche 2.2 - Zéro erreur

Passez `index.html` au validateur HTML, et corrigez **toutes** les erreurs avant d'écrire la première ligne de CSS.

---

## Mission 3 - Le CSS

### Tâche 3.1 - Du général au particulier

Liez `style.css` à la page, puis suivez la charte dans cet ordre :

1. La page et les titres.
2. L'accueil et son bouton.
3. Les formules, les prix et le tableau.

Laissez de côté, pour l'instant, tout ce qui se place **côte à côte**.

### Tâche 3.2 - Les zones côte à côte

Sur la maquette, **cinq** boîtes placent leurs enfants côte à côte. Pour chacune, trouvez le **conteneur**, puis réglez l'espace et l'alignement d'après la charte.

::: details Un indice : le plan des boîtes
![Le plan des boîtes : header, nav ul, .cartes, .presentation et footer sont des conteneurs flex](/tp/html/entrainement-plan.svg)
:::

::: details Mes formules ne se mettent pas côte à côte
`display: flex;` s'écrit sur le **parent** des éléments à placer.
:::

---


## Pour aller plus loin

### Bonus 1 - Une quatrième formule

Ajoutez la formule **Tournoi** : le premier samedi du mois, 12 € par personne. Sans toucher au CSS, les quatre formules doivent rester côte à côte et de la même largeur.

### Bonus 2 - L'image à droite

Placez l'image du jeu à droite de son texte de deux façons : en modifiant le HTML, puis sans toucher au HTML (revoyez le bonus 2 du TP 7).

### Bonus 3 - Contre la montre

Dans un nouveau dossier, refaites toute la page sans regarder votre code. Combien de temps vous faut-il ?

---

## Rendu

::: danger Rendu sur Moodle
Déposez `Nom_Prénom.zip` sur Moodle avant la fin de la séance.
:::

::: info Le jour du contrôle
Même déroulé, mêmes règles, avec une autre maquette : la grille sera celle de la Tâche 4.1, avec les valeurs de la nouvelle charte.
:::
