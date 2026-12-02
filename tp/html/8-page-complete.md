---
outline: deep
---

# TP 8 - Mise en page d'une page complète

<Badge type="info" text="BTS SIO 1ère année" />  <Badge type="warning" text="Bloc 1 - Développement web" />  <Badge type="danger" text="VS Code · CSS · Inspecteur" />

::: info Contexte
La médiathèque a demandé à une agence de dessiner sa nouvelle page d'accueil. L'agence vous envoie une **maquette** : l'image de la page à obtenir, avec ses mesures et ses couleurs. Reproduire une maquette en HTML et en CSS s'appelle l'**intégration** : c'est l'une des tâches d'un développeur web.
:::

::: warning Modalités
Ce TP se déroule **individuellement**, dans votre dossier `mediatheque` du TP 7. Complétez le **document de restitution** au fil de la séance : **3 captures** 📸 et **3 questions courtes**. Déposez-le sur Moodle **avant la fin du TP**, au format **PDF**.

📥 <a href="/tp8-html-restitution.docx" download style="font-weight:600">Télécharger le document de restitution</a>
:::

---

## Ce que vous allez apprendre

| Concept | Description |
|---|---|
| **Découper une maquette** | Repérer les boîtes, de la plus grande à la plus petite |
| **Centrer une page** | `max-width` et `margin: 0 auto` |
| **Imbriquer des conteneurs** | Un conteneur flex **dans** un autre |
| **La balise `<aside>`** | Un contenu annexe, à côté du contenu principal |
| **Un code propre** | Des règles rangées et des commentaires `/* … */` |

---

## Mission 1 - Découper la maquette

### Tâche 1.1 - Étudier la maquette

Voici la page d'accueil à obtenir. **Clic droit** puis **Ouvrir l'image dans un nouvel onglet** : gardez-la ouverte pendant tout le TP.

![La maquette : un en-tête sur toute la largeur, une bannière bleue, trois sections à gauche, un encadré à droite et un pied de page bleu](/tp/html/tp8-maquette.png)

L'agence a ajouté une fiche de mesures :

| Zone | Mesures et couleurs |
|---|---|
| **En-tête** | Toute la largeur de la fenêtre, fond blanc, padding `12px 32px`, trait du bas de 4 px en `#3748A0` |
| **Contenu** | 1100 px de large **au plus**, centré, padding de 24 px |
| **Bannière** | Fond `#1E2D78`, textes blancs, tout est centré, padding `40px 24px`, marge du bas de 24 px, titre sans marge |
| **Bouton de la bannière** | Fond blanc, texte `#1E2D78`, sans marge en haut |
| **Colonnes** | 24 px entre les deux, la colonne de gauche prend toute la place libre |
| **Encadré `En bref`** | 300 px de large, fond `#EEF1FB`, padding de 20 px, trait de gauche de 6 px en `#B86E18` |
| **Pied de page** | Toute la largeur de la fenêtre, fond `#1E2D78`, texte blanc, padding `12px 32px` |

### Tâche 1.2 - Repérer les boîtes

Avant d'écrire la moindre ligne, on **découpe** la maquette en boîtes, de la plus grande à la plus petite :

![Les boîtes de la page : header, main, footer, puis à l'intérieur de main la bannière et les deux colonnes](/tp/html/tp8-zones.svg)

::: tip Document de restitution - Question 1
Complétez la **Question 1** : quelles boîtes sont des conteneurs flex, et dans quel sens ?
:::

---

## Mission 2 - Les grandes boîtes

On commence par les boîtes communes aux **cinq pages** : `header`, `main` et `footer`.

### Tâche 2.1 - Partir sur de bonnes bases

Ajoutez cette règle **tout en haut** de `style.css` :

```css
* {
    box-sizing: border-box;
}
```

L'étoile `*` désigne **tous les éléments** : maintenant, `width` compte toujours le padding et la bordure. Puis :

1. Dans la règle `section`, supprimez `box-sizing: border-box;`, devenu inutile, et `max-width: 800px;` : c'est `main` qui limitera la largeur.
2. Dans la règle `body`, ajoutez `margin: 0;` : la bande de 8 pixels autour de la page, vue au TP 6, disparaît.

### Tâche 2.2 - L'en-tête et le pied de page

Complétez les règles `header` et `footer` avec les mesures de la fiche.

::: info Un trait sur un seul côté
`border-bottom` et `border-left` s'écrivent comme `border`, mais ne dessinent qu'un seul côté.
:::

### Tâche 2.3 - Centrer le contenu

Ajoutez cette règle, puis ouvrez la page **Infos pratiques** en plein écran :

```css
main {
    max-width: 1100px;
    margin: 0 auto;
    padding: 24px;
}
```

| Ligne | Son rôle |
|---|---|
| `max-width: 1100px;` | Le contenu ne dépasse jamais 1100 pixels de large |
| `margin: 0 auto;` | 0 en haut et en bas. À gauche et à droite, le navigateur **partage la place qui reste** : le contenu est centré |
| `padding: 24px;` | Le texte ne touche pas les bords |

Supprimez `max-width`, actualisez la page et observez, puis **remettez la ligne**.

::: tip Document de restitution - Question 2
Complétez la **Question 2** : pourquoi `margin: 0 auto;` ne suffit-il pas ?
:::

Les cinq pages ont changé. Voici l'agenda :

![L'agenda : en-tête et pied de page sur toute la largeur, contenu centré avec deux cartes par ligne](/tp/html/tp8-socle.png)

::: tip 📸 Capture 1
Faites une capture de l'agenda en plein écran.
:::

---

## Mission 3 - La bannière

### Tâche 3.1 - Le HTML

Dans `index.html`, entourez le `<h1>` et l'introduction d'une `<div>`, et ajoutez un bouton :

```html
<div class="banniere">
    <h1>Médiathèque de Colmar</h1>
    <p class="intro">Livres, BD, mangas, films et jeux vidéo : la culture pour tous, au cœur de Colmar.</p>
    <a href="catalogue.html" class="bouton">Voir le catalogue</a>
</div>
```

### Tâche 3.2 - Le conteneur

Écrivez la règle `.banniere`, d'après la fiche. Pour placer les trois éléments **en colonne**, au milieu de la largeur, utilisez Flexbox. Ajoutez aussi `text-align: center;` pour les textes qui passent sur deux lignes.

### Tâche 3.3 - Le titre invisible

Le titre a disparu ! Il est bleu `#1E2D78`, comme le fond de la bannière. Ajoutez cette règle :

```css
.banniere h1 {
    color: white;
}
```

Pour comprendre, déplacez-la un instant **tout en haut** de `style.css`, bien avant la règle `h1` : le titre reste blanc. Remettez-la à sa place.

::: tip Document de restitution - Question 3
Complétez la **Question 3** : pourquoi `.banniere h1` gagne-t-elle contre `h1` ?
:::

Sur le même modèle, écrivez les règles `.banniere .intro` et `.banniere .bouton`, puis réglez les marges d'après la fiche :

![La bannière : titre blanc, introduction en italique et bouton blanc, les uns sous les autres et centrés](/tp/html/tp8-banniere.png)

::: info Vérifiez avec l'inspecteur
En plein écran, la bannière mesure environ **226 pixels** de haut. Si elle est plus haute, il reste une marge à supprimer.
:::

---

## Mission 4 - Les deux colonnes

### Tâche 4.1 - Le HTML

Toujours dans `index.html`, placez vos trois sections dans une première boîte, et ajoutez l'encadré juste après :

```html
<div class="colonnes">
    <div class="contenu">
        <!-- vos trois sections -->
    </div>

    <aside>
        <h2>En bref</h2>
        <h3>Horaires</h3>
        <ul>
            <li>De 13 h à 19 h : mardi, jeudi et vendredi</li>
            <li>De 10 h à 18 h : mercredi et samedi</li>
        </ul>
        <h3>À ne pas manquer</h3>
        <p>Tournoi de jeux vidéo, samedi 14 novembre à 14 h.</p>
        <p><a href="agenda.html">Voir tout l'agenda</a></p>
    </aside>
</div>
```

::: info La balise aside
`<aside>` contient une information **annexe** : on peut la retirer sans gêner la lecture de la page.
:::

### Tâche 4.2 - Le CSS

Écrivez les règles `.colonnes`, `.contenu` et `aside`, d'après la fiche. Puis contrôlez deux points :

1. Dans l'inspecteur, l'encadré mesure **300 pixels** de large.
2. Il s'arrête **juste après son texte**, comme sur la maquette.

::: details Mon encadré est trop étroit
La colonne de gauche réclame la largeur de ses longs textes, et l'encadré doit se serrer. Avec `flex: 1;`, elle se contente de la **place libre**.
:::

::: details Mon encadré descend jusqu'en bas
C'est le même piège que pour la couverture du TP 7 : par défaut, les éléments **s'étirent** sur l'axe secondaire.
:::

::: info Des conteneurs imbriqués
Le conteneur flex `.collections` est maintenant **dans** un autre conteneur flex, `.colonnes` : toutes les mises en page se construisent ainsi.
:::

::: tip 📸 Capture 2
Faites une capture de toute la page d'accueil. Pour la voir en entier, dézoomez avec **Ctrl** et **-**.
:::

---

## Mission 5 - Fidèle, propre et valide

### Tâche 5.1 - Comparer avec la maquette

Affichez la maquette et votre page côte à côte, et vérifiez chaque point :

| À vérifier | |
|---|---|
| L'en-tête et le pied de page touchent les deux bords de la fenêtre | ☐ |
| En plein écran, `main` mesure 1100 pixels et il est centré | ☐ |
| Dans la bannière, tout est centré et lisible | ☐ |
| Il y a 24 pixels entre la bannière et les colonnes, et entre les deux colonnes | ☐ |
| L'encadré mesure 300 pixels, avec un trait orange à gauche | ☐ |
| Les couleurs sont celles de la fiche | ☐ |

### Tâche 5.2 - Ranger la feuille de style

Un **commentaire** s'écrit entre `/*` et `*/`. Le navigateur l'ignore, mais il vous aide à vous repérer :

```css
/* La bannière de l'accueil */
.banniere {
    /* … */
}
```

1. Regroupez les règles qui vont ensemble : les textes, les tableaux, l'en-tête et le menu, les cartes, la bannière, les colonnes…
2. Écrivez un commentaire au-dessus de chaque groupe.
3. Remettez le fichier en forme avec **Maj + Alt + F**.
4. Vérifiez les cinq pages : rien ne doit avoir changé.

### Tâche 5.3 - Zéro erreur partout

Passez `style.css` au validateur CSS, puis `index.html` au validateur HTML.

::: tip 📸 Capture 3
Faites une capture du message vert du validateur HTML pour `index.html`.
:::

---

## Pour aller plus loin

### Bonus 1 - Un pied de page toujours en bas

Ouvrez le catalogue en plein écran, en dézoomant si besoin : la page est courte, et le pied de page ne touche pas le bas de la fenêtre. Faites de `body` un conteneur flex **en colonne**, haut d'au moins toute la fenêtre (`min-height: 100vh;`), et donnez à `main` toute la place libre. Le contenu a changé de largeur ? Ajoutez `width: 100%;` à `main`.

### Bonus 2 - Les infos en deux colonnes

Dans `infos.html`, placez les horaires et les tarifs côte à côte, **sans écrire une seule ligne de CSS** : réutilisez des classes du site.

### Bonus 3 - L'en-tête toujours visible

Cherchez sur [MDN](https://developer.mozilla.org/fr/docs/Web/CSS/position) la valeur `sticky` de la propriété `position`, puis gardez l'en-tête en haut de la fenêtre quand on fait défiler la page.

### Bonus 4 - Votre propre maquette

Sur une feuille, dessinez une nouvelle mise en page pour votre coup de cœur : les boîtes, leurs mesures et leurs couleurs. Faites-la valider par votre professeur, puis intégrez-la.

---

## Rendu

::: danger Rendu sur Moodle
Déposez votre **document de restitution au format PDF** sur Moodle avant la fin de la séance. Il contient **3 captures** et **3 réponses**.
:::

::: info La suite
Gardez votre dossier `mediatheque`. La page est fidèle à la maquette sur un ordinateur, mais sur un **téléphone** ? Au prochain TP, vous adapterez tout le site aux petits écrans.
:::
