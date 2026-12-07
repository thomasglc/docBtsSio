---
outline: deep
---

# TP 9 - Responsive design

<Badge type="info" text="BTS SIO 1ère année" />  <Badge type="warning" text="Bloc 1 - Développement web" />  <Badge type="danger" text="VS Code · CSS · Inspecteur" />

::: info Contexte
Plus de la moitié des visiteurs de la médiathèque ouvrent le site sur leur **téléphone**. Mais la maquette du TP 8 est faite pour un ordinateur : sur un petit écran, la page déborde. Aujourd'hui, vous rendez le site **responsive** : les mêmes pages s'adaptent à toutes les largeurs d'écran.
:::

::: warning Modalités
Ce TP se déroule **individuellement**, dans votre dossier `mediatheque` du TP 8. Complétez le **document de restitution** au fil de la séance : **3 captures** 📸 et **3 questions courtes**. Déposez-le sur Moodle **avant la fin du TP**, au format **PDF**.

📥 <a href="/tp9-html-restitution.docx" download style="font-weight:600">Télécharger le document de restitution</a>
:::

---

## Ce que vous allez apprendre

| Concept | Description |
|---|---|
| **Le mode Appareil** | Afficher son site comme sur un téléphone, avec l'inspecteur |
| **La balise viewport** | Sans elle, le téléphone affiche la page en miniature |
| **Les media queries** | Des règles CSS réservées à certaines largeurs d'écran |
| **Flexbox sur téléphone** | Empiler les colonnes avec `flex-direction: column` |
| **Les images et les tableaux** | Rien ne dépasse de l'écran |

---

## Mission 1 - Le site sur un téléphone

### Tâche 1.1 - Le mode Appareil

1. Ouvrez l'accueil, puis l'inspecteur avec **F12**.
2. En haut à gauche de l'inspecteur, cliquez sur l'icône avec deux écrans, ou appuyez sur **Ctrl + Maj + M**.
3. Au-dessus de la page, dans le menu **Dimensions**, choisissez **Réactivité** (*Responsive* en anglais). Tapez **360** dans la première case : c'est la largeur de nombreux téléphones.
4. Actualisez avec **F5**, puis ouvrez les **cinq pages** : qu'est-ce qui dépasse de l'écran ? Qu'est-ce qui est trop serré ?

::: tip 📸 Capture 1
Faites une capture de l'accueil à 360 pixels, **avant** vos modifications.
:::

### Tâche 1.2 - La balise viewport

Cette ligne est dans vos pages depuis le TP 1. Dans `index.html`, **coupez-la** (**Ctrl + X**), enregistrez et actualisez :

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

![À gauche, sans la balise, toute la page est en miniature. À droite, avec la balise, le texte est lisible mais la page dépasse de l'écran](/tp/html/tp9-viewport.png)

Sans elle, le téléphone dessine la page comme sur un écran d'environ **980 pixels**, puis la **réduit** : tout est minuscule. **Recollez la ligne** : le texte redevient lisible. La page dépasse encore de l'écran, et c'est le CSS qui va régler ce problème.

::: tip Document de restitution - Question 1
Complétez la **Question 1** : à quoi sert la balise viewport ?
:::

---

## Mission 2 - Une première media query

### Tâche 2.1 - Un test bien visible

Tout **à la fin** de `style.css`, ajoutez :

```css
@media (max-width: 900px) {
    body {
        background-color: lightblue;
    }
}
```

| Partie | Son rôle |
|---|---|
| `@media` | Commence une **media query** : des règles réservées à certains écrans |
| `(max-width: 900px)` | La **condition** : une page de 900 pixels de large **ou moins** |
| Les grandes accolades | Elles contiennent des règles complètes, avec leurs propres accolades |

Dans la case de la largeur, tapez **901**, puis **900** : le fond devient bleu.

### Tâche 2.2 - Toujours à la fin du fichier

Coupez la media query et collez-la **tout en haut** de `style.css`. À 360 pixels, le fond n'est plus bleu !

Quand deux règles ont la **même précision**, c'est la **dernière écrite** qui gagne. Remettez la media query **à la fin** du fichier : elle y restera toujours.

::: tip Document de restitution - Question 2
Complétez la **Question 2** : pourquoi la media query doit-elle rester à la fin ?
:::

### Tâche 2.3 - Le point de rupture

La largeur à laquelle la mise en page change s'appelle le **point de rupture**. On le place là où **la page commence à mal s'afficher** : tapez **840**, puis **820**, et observez le menu. En gardant un peu de marge, ce sera **900 pixels**.

### Tâche 2.4 - L'en-tête

Dans la media query, remplacez la règle de test `body` par quatre règles. La première est donnée :

```css
@media (max-width: 900px) {
    h1 {
        font-size: 28px;
    }

    /* vos trois règles */
}
```

À 360 pixels, voici ce qu'elles doivent donner :

| Règle | Résultat attendu |
|---|---|
| `h1` | Un titre de 28 pixels |
| `header` | Le logo **au-dessus** du menu |
| `nav ul` | Des liens **au milieu**, qui passent **à la ligne**, sans `gap` |
| `nav a` | Des liens assez grands pour le **doigt** : en bloc, avec un `padding` de 12 pixels |

![Sur un téléphone, le logo est au-dessus du menu, et les liens centrés tiennent sur plusieurs lignes](/tp/html/tp9-entete.png)

::: details Un indice
Passez l'en-tête **en colonne** : il est déjà en `display: flex`, inutile de répéter cette ligne. Pour `nav ul`, relisez l'aide-mémoire du TP 7. Pour `nav a`, pensez au bouton du TP 6 : un lien en ligne ne repousse pas ses voisins.
:::

---

## Mission 3 - Rien ne dépasse

Les deux règles de cette mission valent pour **tous** les écrans : écrivez-les **avant** la media query.

### Tâche 3.1 - Les images

Avec cette règle, une image n'est **jamais plus large que sa boîte** :

```css
img {
    max-width: 100%;
}
```

### Tâche 3.2 - Les tableaux

À 360 pixels, ouvrez le catalogue : le tableau dépasse, et **toute la page** glisse avec lui. Un tableau ne peut pas devenir plus étroit que son contenu : on le met dans une boîte qui **défile**.

```html
<div class="defilement">
    <table>
        <!-- le contenu du tableau -->
    </table>
</div>
```

```css
.defilement {
    overflow-x: auto;
}
```

`overflow-x: auto;` fait défiler **la boîte** de gauche à droite, seulement si son contenu est trop large. Entourez aussi les **deux** tableaux de `infos.html`.

![Le catalogue sur un téléphone : le tableau glisse dans sa boîte, le reste de la page ne bouge pas](/tp/html/tp9-tableau.png)

::: tip 📸 Capture 2
Faites une capture du catalogue à 360 pixels.
:::

---

## Mission 4 - À vous de jouer

Complétez la media query pour régler ces cinq problèmes, à 360 pixels :

| Page | Le problème | Le résultat attendu |
|---|---|---|
| Accueil | Les deux colonnes sont écrasées | Elles s'empilent, et l'encadré prend **toute la largeur** |
| Accueil | Les trois collections sont trop étroites | Elles s'empilent aussi |
| Coup de cœur | Les textes sont coincés à côté de la couverture | La couverture est **au-dessus** des textes, **au milieu** |
| Agenda | Les cartes dépassent de l'écran | Chaque carte prend **toute la largeur** |
| Toutes | Le pied de page est trop serré | L'adresse est **au-dessus** de votre nom |

![Sur un téléphone : l'accueil, la page coup de cœur et l'agenda, avec tous les éléments empilés](/tp/html/tp9-resultats.png)

::: details Un indice pour empiler
Une seule ligne suffit, la même que pour l'en-tête. Pour ne pas la répéter, groupez les sélecteurs avec des **virgules**, comme dans `h1, h2, h3`.
:::

::: details Un indice pour la couverture
En colonne, les axes ont tourné : la largeur est devenue l'axe **secondaire**. Quelle propriété place les éléments au milieu de cet axe ?
:::

::: details Un indice pour les cartes et l'encadré
Les cartes ont toujours `min-width: 350px;`, et l'encadré `width: 300px;`. Dans la media query, remplacez ces valeurs par un **pourcentage** : `100%`, c'est toute la largeur du parent.
:::

::: tip Document de restitution - Question 3
Complétez la **Question 3** : quelle ligne empile les deux colonnes, et que deviennent les axes ?
:::

::: tip 📸 Capture 3
Faites une capture de **toute** la page d'accueil à 360 pixels : au-dessus de la page, ouvrez le menu **⋮**, puis cliquez sur **Effectuer une capture d'écran en taille réelle**. L'image arrive dans vos téléchargements.
:::

---

## Mission 5 - Tester tous les écrans

Testez les **cinq pages** à ces trois largeurs :

| Largeur | Écran | À vérifier |
|---|---|---|
| **360 px** | Téléphone | Rien ne dépasse, tout est lisible |
| **768 px** | Tablette | Rien ne dépasse, tout est lisible |
| **1280 px** | Ordinateur | Les pages sont **les mêmes** qu'à la fin du TP 8 |

Passez ensuite `style.css` au validateur CSS, puis `catalogue.html` et `infos.html` au validateur HTML.

---

## Pour aller plus loin

### Bonus 1 - Un deuxième point de rupture

Sur une tablette de 768 pixels, les trois collections ont la place de rester côte à côte. Avec une **deuxième media query**, empilez-les seulement sur les écrans de **600 pixels ou moins**.

### Bonus 2 - Le mode sombre

Une media query peut aussi suivre les **réglages** de l'appareil :

```css
@media (prefers-color-scheme: dark) {
    /* les couleurs du mode sombre */
}
```

Écrivez une version sombre du site. Pour la tester, cliquez sur l'icône en forme de **pinceau**, en haut de l'onglet **Styles**. Attention au logo !

### Bonus 3 - Prêt à imprimer

Les règles de `@media print` servent seulement à l'**impression**. Faites disparaître le menu et le bouton avec `display: none;`, puis vérifiez le résultat avec **Ctrl + P**.

### Bonus 4 - Comment font les autres ?

Ouvrez votre site préféré en mode Appareil et réduisez peu à peu la largeur. Où se trouvent ses points de rupture ? Que devient son menu sur un téléphone ?

---

## Rendu

::: danger Rendu sur Moodle
Déposez votre **document de restitution au format PDF** sur Moodle avant la fin de la séance. Il contient **3 captures** et **3 réponses**.
:::

::: info La suite
Gardez votre dossier `mediatheque`. Le site s'adapte maintenant à tous les écrans. Au prochain TP, place aux **finitions** : des liens et des boutons qui réagissent à la souris, et des tableaux plus faciles à lire.
:::
