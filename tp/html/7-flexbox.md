---
outline: deep
---

# TP 7 - Mise en page avec Flexbox

<Badge type="info" text="BTS SIO 1ère année" />  <Badge type="warning" text="Bloc 1 - Développement web" />  <Badge type="danger" text="VS Code · CSS · Inspecteur" />

::: info Contexte
Les pages sont aérées, mais tout s'empile de haut en bas : le menu est une liste verticale, et chaque carte de l'agenda prend toute la largeur. Aujourd'hui, vous placez les éléments **côte à côte** avec **Flexbox**, l'outil de mise en page que vous utiliserez dans tous vos sites.
:::

::: warning Modalités
Ce TP se déroule **individuellement**, dans votre dossier `mediatheque` du TP 6. Complétez le **document de restitution** au fil de la séance : **3 captures** 📸 et **3 questions courtes**. Déposez-le sur Moodle **avant la fin du TP**, au format **PDF**.

📥 <a href="/tp7-html-restitution.docx" download style="font-weight:600">Télécharger le document de restitution</a>
:::

---

## Ce que vous allez apprendre

| Concept | Description |
|---|---|
| **Le conteneur flex** | `display: flex` s'écrit sur le **parent** et place ses **enfants directs** |
| **Les deux axes** | `justify-content` et `align-items`, en ligne ou en colonne |
| **Les espaces** | `gap` entre les éléments, `flex-wrap` pour passer à la ligne |
| **Les tailles** | `flex: 1` pour partager la place libre |
| **Le sélecteur descendant** | `nav ul` : les `<ul>` placés **dans** un `<nav>` |

---

## Mission 1 - S'entraîner dans le bac à sable

### Tâche 1.1 - Observer

Ouvrez le <a href="/tp/html/bac-a-sable-flexbox.html" target="_blank" rel="noopener"><strong>bac à sable Flexbox</strong></a>. Dans l'onglet **Explorer**, faites ces essais dans l'ordre :

| Essai | Ce que vous devez voir |
|---|---|
| 1. `display` : `block`, puis `flex` | Les boîtes s'empilent, puis se placent **côte à côte** |
| 2. `justify-content` : toutes les valeurs | Les boîtes bougent le long de la flèche **bleue**, l'axe principal |
| 3. `align-items` : toutes les valeurs | Les boîtes bougent le long de la flèche **orange**, l'axe secondaire |
| 4. `flex-direction` : `column`, puis refaites les essais 2 et 3 | Les flèches ont **tourné**, et les deux propriétés avec elles |
| 5. `row` et 10 boîtes, puis réduisez la largeur du conteneur | Les boîtes **débordent** |
| 6. `flex-wrap` : `wrap` | Les boîtes passent **à la ligne** |
| 7. `nowrap` et 3 boîtes dans toute la largeur, puis les réglages de `flex` | Les boîtes se partagent la **place libre** |

### Tâche 1.2 - Retenir les deux axes

Un conteneur flex a toujours **deux axes**. `flex-direction` choisit le sens de l'axe principal :

![Les deux axes : en ligne, l'axe principal est horizontal ; en colonne, il est vertical](/tp/html/tp7-axes.svg)

::: tip À retenir
`justify-content` suit **toujours** l'axe principal, et `align-items` l'axe secondaire.
:::

::: tip Document de restitution - Question 1
Complétez la **Question 1** : quelle propriété pour quel déplacement ?
:::

### Tâche 1.3 - Relever les 10 défis

Ouvrez l'onglet **Défis** : cette fois, c'est vous qui **écrivez le CSS**. Amenez chaque boîte sur sa place, en pointillés. Si vous êtes bloqué, cliquez sur **Un indice**.

::: tip 📸 Capture 1
Faites une capture du bilan : **10 défis réussis sur 10**.
:::

---

## Mission 2 - Un vrai menu

### Tâche 2.1 - Trouver le bon conteneur

Voici l'en-tête de vos pages, de la plus grande boîte à la plus petite :

```text
header
├── img              le logo
└── nav
    └── ul
        ├── li       Accueil
        ├── li       Infos pratiques
        ├── li       Catalogue
        ├── li       Agenda
        └── li       Mon coup de cœur
```

On veut placer les liens côte à côte. Essayez cette règle, à la fin de `style.css` :

```css
nav {
    display: flex;
}
```

Le menu reste **vertical** ! Un conteneur flex ne place que ses **enfants directs**. Regardez l'arbre : `nav` n'a qu'un enfant direct, `ul`. Pour placer les `li`, le conteneur doit être leur **parent direct**. Modifiez le sélecteur :

```css
nav ul {
    display: flex;
}
```

::: info Le sélecteur descendant
`nav ul`, avec un **espace**, désigne les `<ul>` placés **dans** un `<nav>`. Les autres listes du site ne changent pas.
:::

::: tip Document de restitution - Question 2
Complétez la **Question 2** : pourquoi `nav` ne suffit-il pas ?
:::

### Tâche 2.2 - Mettre le menu en forme

Les liens sont sur une ligne, mais collés, avec leurs puces. Complétez la règle **ligne par ligne** :

```css
nav ul {
    display: flex;
    gap: 24px;
    list-style: none;
    padding: 0;
}
```

| Ligne | Ce qui change à l'écran |
|---|---|
| `gap: 24px;` | 24 pixels **entre** les liens |
| `list-style: none;` | Les puces disparaissent |
| `padding: 0;` | Le menu se décale vers la gauche : la liste n'a plus de retrait |

### Tâche 2.3 - Le logo à gauche, le menu à droite

Dans l'arbre, quel est le **parent direct** du logo et de `nav` ? Écrivez sa règle, avec **trois lignes** de Flexbox, pour obtenir ce résultat :

![Le logo à gauche et le menu horizontal à droite, centrés en hauteur l'un par rapport à l'autre](/tp/html/tp7-menu.png)

::: details Un indice
Chacun de son côté, c'est le défi 3. À mi-hauteur, c'est le défi 5.
:::

::: info Gardez une fenêtre assez large
Dans une petite fenêtre, le menu se serre : vous réglerez ce problème au TP 9.
:::

### Tâche 2.4 - Flexbox dans l'inspecteur

Faites un clic droit sur le logo, puis **Inspecter**.

1. Un badge **flex** signale chaque conteneur : pour l'instant, `<header>` et `<ul>`.

   ![L'arbre de l'inspecteur, avec le badge flex sur header et ul](/tp/html/tp7-badges.png)

2. Cliquez sur le badge de `<header>` : dans la page, la **place libre** est hachurée.

   ![L'en-tête, avec la place libre hachurée entre le logo et le menu](/tp/html/tp7-espace-libre.png)

3. Sélectionnez la ligne `<header>`. Dans l'onglet **Styles**, cliquez sur la petite icône à côté de `display: flex`, puis essayez les boutons :

   ![L'éditeur Flexbox de l'inspecteur, avec un bouton pour chaque valeur](/tp/html/tp7-editeur.png)

::: tip Vous ne risquez rien
L'inspecteur ne modifie pas vos fichiers : **F5** remet la page comme avant.
:::

---

## Mission 3 - Les cartes de l'agenda

### Tâche 3.1 - Une boîte autour des cartes

Les quatre `<article>` sont dans `<main>`, mais `<main>` contient aussi le titre et l'introduction. Pour placer **seulement les cartes**, entourez-les d'une `<div>` :

```html
<div class="cartes">
    <!-- les quatre articles -->
</div>
```

Dans la règle `article`, supprimez `margin-bottom: 24px;` : les espaces seront réglés par `gap`.

### Tâche 3.2 - Des cartes qui s'adaptent

Ajoutez ces lignes **une par une**, dans cet ordre, et observez l'agenda à chaque fois :

| Règle | Ligne à ajouter | Ce qui change à l'écran |
|---|---|---|
| 1. `.cartes` | `display: flex;` | Les cartes sont côte à côte, collées, de largeurs différentes |
| 2. `.cartes` | `gap: 24px;` | 24 pixels entre les cartes |
| 3. `article` | `flex: 1;` | Les cartes se partagent la place : **la même largeur** pour toutes |
| 4. `article` | `min-width: 350px;` | Rétrécissez la fenêtre : les cartes restent assez larges, mais elles **débordent** |
| 5. `.cartes` | `flex-wrap: wrap;` | Les cartes qui ne tiennent plus passent **à la ligne** |

Changez la largeur de la fenêtre jusqu'à voir **deux cartes par ligne** :

![L'agenda avec deux cartes par ligne, de même largeur](/tp/html/tp7-agenda.png)

::: tip 📸 Capture 2
Faites une capture de l'agenda, avec deux cartes par ligne.
:::

### Tâche 3.3 - La dernière carte

Élargissez la fenêtre jusqu'à voir **trois cartes** sur la première ligne. La quatrième est seule : quelle largeur prend-elle ?

::: info Votre écran est trop petit ?
Dézoomez la page avec **Ctrl** et **-**, puis revenez à la normale avec **Ctrl** et **0**.
:::

::: tip Document de restitution - Question 3
Complétez la **Question 3** : pourquoi la dernière carte est-elle si large ?
:::

---

## Mission 4 - À vous de jouer

Avant d'écrire du code, posez-vous toujours ces **trois questions** :

1. **Quels éléments** est-ce que je veux placer ?
2. **Quel est leur parent direct ?** C'est lui, le conteneur. S'il contient aussi autre chose, j'ajoute une `<div>` autour des éléments à placer.
3. **En ligne ou en colonne ?** Je choisis ensuite l'alignement sur chaque axe.

Voici votre aide-mémoire :

| Je veux… | J'écris… | Dans la règle… |
|---|---|---|
| Placer les éléments côte à côte | `display: flex;` | du **conteneur** |
| Les mettre en colonne | `display: flex;` et `flex-direction: column;` | du **conteneur** |
| Les répartir sur l'axe principal | `justify-content` : `flex-start`, `center`, `flex-end`, `space-between`… | du **conteneur** |
| Les aligner sur l'axe secondaire | `align-items` : `stretch`, `flex-start`, `center`, `flex-end` | du **conteneur** |
| Laisser de l'espace entre eux | `gap: 24px;` | du **conteneur** |
| Les laisser passer à la ligne | `flex-wrap: wrap;` | du **conteneur** |
| Leur faire partager la place libre | `flex: 1;` | des **éléments** |

### Exercice 1 - Le pied de page

Sur les cinq pages, placez l'adresse **à gauche** et votre nom **à droite**. La ligne `text-align: center;` du TP 5 ne sert plus : supprimez-la.

### Exercice 2 - Les collections de l'accueil

Placez les trois collections côte à côte, **de la même largeur**, avec 24 pixels entre elles. Leur conteneur aura la classe `collections` :

![Les trois collections côte à côte, de la même largeur](/tp/html/tp7-collections.png)

::: details Un indice
Une collection, c'est un `<h3>` **et** son `<p>` : mettez-les ensemble dans une `<div>`. Vous avez maintenant trois éléments à placer. Pour les désigner tous les trois, pensez au sélecteur descendant.
:::

### Exercice 3 - Votre coup de cœur

Placez la couverture **à gauche** et les trois sections **à droite**, avec 24 pixels entre les deux. Le conteneur aura la classe `presentation`. Dans le CSS, réglez la largeur de la couverture à 200 pixels :

![La page coup de cœur : la couverture à gauche, les trois sections à droite](/tp/html/tp7-coup-de-coeur.png)

::: details Un indice
Il n'y a que **deux** éléments à placer : la couverture, et une `<div>` qui contient les trois sections. Cette `<div>` prend toute la place libre.
:::

::: details Ma couverture est déformée !
![La couverture étirée sur toute la hauteur des textes](/tp/html/tp7-couverture-etiree.png)

Par défaut, les éléments **s'étirent** sur l'axe secondaire : c'est la valeur `stretch`. Dans l'aide-mémoire, trouvez la propriété de cet axe, puis choisissez une autre valeur.
:::

::: tip 📸 Capture 3
Faites une capture de votre page coup de cœur.
:::

---

## Mission 5 - Zéro erreur partout

Passez `style.css` au validateur CSS, puis `index.html`, `agenda.html` et votre page coup de cœur au validateur HTML. Vérifiez enfin les **cinq** pages dans le navigateur : l'en-tête et le pied de page ont changé partout.

---

## Pour aller plus loin

### Bonus 1 - Les drapeaux

Dans une nouvelle page `drapeaux.html`, avec sa propre feuille `css/drapeaux.css`, dessinez trois drapeaux de 300 × 200 pixels, **sans aucune image** :

- la **France** : trois bandes verticales ;
- l'**Allemagne** : trois bandes horizontales ;
- la **Colombie** : la bande jaune prend la moitié de la hauteur, la bleue et la rouge se partagent le reste.

### Bonus 2 - Changer l'ordre

Cherchez sur [MDN](https://developer.mozilla.org/fr/docs/Web/CSS/order) la propriété `order`, puis placez la couverture **à droite** des textes, **sans modifier le HTML**. Un lecteur d'écran, qui lit la page à voix haute aux personnes aveugles, suit-il l'ordre de l'écran ou celui du HTML ?

### Bonus 3 - Alignés en bas

Ajoutez à la fin de chaque carte de l'agenda un paragraphe `Inscription à l'accueil`, avec la classe `inscription`. Dans une même ligne, ces paragraphes ne sont pas toujours à la même hauteur : faites de chaque carte un conteneur **en colonne**, puis cherchez l'effet de `margin-top: auto;` sur la classe `inscription`.

### Bonus 4 - Flexbox Froggy

Aidez les grenouilles à rejoindre leurs nénuphars dans [Flexbox Froggy](https://flexboxfroggy.com/#fr), un jeu de 24 niveaux en français. À l'ouverture, **refusez les cookies**.

---

## Rendu

::: danger Rendu sur Moodle
Déposez votre **document de restitution au format PDF** sur Moodle avant la fin de la séance. Il contient **3 captures** et **3 réponses**.
:::

::: info La suite
Gardez votre dossier `mediatheque`. Au prochain TP, vous recevrez une **maquette** de la page d'accueil : un en-tête, une bannière, deux colonnes et un pied de page. À vous de la reproduire !
:::
