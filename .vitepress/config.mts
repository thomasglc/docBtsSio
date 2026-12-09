import { groupIconMdPlugin, groupIconVitePlugin } from 'vitepress-plugin-group-icons'
import { withMermaid } from 'vitepress-plugin-mermaid'

// https://vitepress.dev/reference/site-config
export default withMermaid ({
  title: "Bts SIO",
  description: "Documentation pour le bts sio",
  head: [
    ['link', { rel: "icon", type: "image/png", href: "/icons/alien.png" }],
  ],
  markdown: {
    lineNumbers: true,
    image: {
      lazyLoading: true
    },
    config(md) {
      md.use(groupIconMdPlugin)
    },
  },
  vite: {
    plugins: [
      groupIconVitePlugin()
    ],
  },
  lang: 'fr-FR',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Accueil', link: '/' },
    ],
    logo: '/icons/alien.png',
    outline: {
      label: "Sommaire"
    },
    search: {
      provider: 'local'
    },
    docFooter: {
      prev: false,
      next: false
    },
    sidebar: [
      {
        items: [
          {
            text: 'Programmation C#',
            collapsed: true,
            items: [
              { text: 'TP 1 - Prise en main', link: '/tp/csharp/1-prise-en-main.md' },
              { text: 'TP 2 - Anatomie d\'un programme', link: '/tp/csharp/2-anatomie.md' },
              { text: 'TP 3 - Variables et types', link: '/tp/csharp/3-variables-types.md' },
              { text: 'TP 4 - Les conditions', link: '/tp/csharp/4-conditions.md' },
              { text: 'TP 5 - Les boucles', link: '/tp/csharp/5-boucles.md' },
              { text: 'TP 6 - Les fonctions', link: '/tp/csharp/6-fonctions.md' },
              { text: 'TP bonus - Entraînement', link: '/tp/csharp/bonus-entrainement.md' },            ]
          },
          {
            text: 'Tests unitaires C#',
            collapsed: true,
            items: [
              { text: 'TP 1 - Premiers tests unitaires', link: '/tp/tests-csharp/1-premiers-tests.md' },
              // { text: 'TP 2 - La chasse aux bugs', link: '/tp/tests-csharp/2-chasse-aux-bugs.md' },
              // { text: 'TP 3 - Tester un objet et la couverture', link: '/tp/tests-csharp/3-objet-couverture.md' },
              // { text: 'TP 4 - Le TDD en binôme', link: '/tp/tests-csharp/4-tdd.md' },
              // { text: 'TP 5 - Les doublures de test', link: '/tp/tests-csharp/5-doublures.md' },
              // { text: 'TP bonus - L\'intégration continue', link: '/tp/tests-csharp/bonus-integration-continue.md' },
            ]
          },
        ]
      },
      {
        items: [
          {
            text: 'Développement web',
            collapsed: true,
            items: [
              {
                text: 'HTML / CSS',
                collapsed: true,
                items: [
                  { text: '1 - Découverte du web et première page', link: '/tp/html/1-premiere-page.md' },
                  { text: '2 - Texte, listes, liens et images', link: '/tp/html/2-liens-images.md' },
                  { text: '3 - Structure sémantique et validation', link: '/tp/html/3-structure-semantique.md' },
                  { text: '4 - Les tableaux', link: '/tp/html/4-tableaux.md' },
                  { text: '5 - Premiers pas en CSS', link: '/tp/html/5-premiers-pas-css.md' },
                  { text: '6 - Le modèle de boîte', link: '/tp/html/6-modele-de-boite.md' },
                  { text: '7 - Mise en page avec Flexbox', link: '/tp/html/7-flexbox.md' },
                  { text: '8 - Entraînement au contrôle', link: '/tp/html/8-entrainement.md' },
                  // { text: '8 - Mise en page d\'une page complète', link: '/tp/html/8-page-complete.md' },
                  // { text: '9 - Responsive design', link: '/tp/html/9-responsive.md' },
                ]
              },
              {
                text: 'PHP',
                collapsed: true,
                items: [
                  { text: '1 - Les conditions', link: '/tp/php/1-condition.md' },
                  { text: '2 - Les tableaux associatifs', link: '/tp/php/2-tableaux.md' },
                  { text: '3 - $_GET et $_POST', link: '/tp/php/3-get-post.md' },
                  { text: '4 - $_SESSION et $_COOKIES', link: '/tp/php/4-session-cookies.md' },
                  { text: '5 - PDO', link: '/tp/php/5-pdo.md' },
                ]
              },
              {
                text: 'Tests unitaires',
                collapsed: true,
                items: [
                  { text: '1 - Découverte', link: '/tp/testUnitaire/1-decouverte.md' },
                  { text: '2 - Découverte', link: '/tp/testUnitaire/2-decouverte.md' },
                  { text: '3 - Jest', link: '/tp/testUnitaire/jest/1-jest.md' },
                  { text: '4 - Jest et le DOM', link: '/tp/testUnitaire/jest/2-jest.md' },
                  { text: '5 - Bonus', link: '/tp/testUnitaire/jest/3-bonus.md' },
                ]
              },
              {
                text: 'Sécurité Web',
                collapsed: true,
                items: [
                  { text: '1 - Observer le trafic HTTP', link: '/tp/cybersecurite/1-http-devtools.md' },
                  { text: '2 - Sécuriser les mots de passe', link: '/tp/cybersecurite/2-mots-de-passe.md' },
                  { text: '3 - Les tokens JWT', link: '/tp/cybersecurite/3-jwt.md' },
                  { text: '4 - Sécuriser les routes /notes', link: '/tp/cybersecurite/4-routes-protegees.md' },
                  { text: '5 - Attaquer et corriger son API', link: '/tp/cybersecurite/5-attaquer-corriger.md' },
                ]
              },
              {
                text: 'Git',
                collapsed: true,
                items: [
                  { text: '1 - Découverte', link: '/tp/git/1-decouverte.md' },
                  { text: '2 - Git et Github', link: '/tp/git/2-gitAndGithub.md' },
                ]
              },
            ]
          },
        ]
      },
      {
        items: [
          {
            text: 'Infrastructure & Systèmes',
            collapsed: true,
            items: [
              {
                text: 'Système',
                collapsed: true,
                items: [
                  { text: '1 - Mise en place LAMP', link: '/tp/systeme/1-lamp.md' },
                  { text: '2 - Configuration WordPress', link: '/tp/systeme/2-wordpress.md' },
                ]
              },
              {
                text: 'Docker',
                collapsed: true,
                items: [
                  { text: '1 - Découverte de Docker', link: '/tp/docker/1-decouverte.md' },
                  { text: '1.5 - Construire ses propres images', link: '/tp/docker/1.5-construire-images.md' },
                  { text: '2 - Compose et WordPress', link: '/tp/docker/2-compose-wordpress.md' },
                ]
              },
              {
                text: 'Active Directory',
                collapsed: true,
                items: [
                  { text: '1 - Installation', link: '/tp/activeDirectory/1-installation.md' },
                  { text: '2 - Utilisateurs, groupes et jonction au domaine', link: '/tp/activeDirectory/2-configuration.md' },
                  { text: '3 - Stratégies de groupe (GPO)', link: '/tp/activeDirectory/3-gpo.md' },
                  { text: '4 - Partages réseau et permissions NTFS', link: '/tp/activeDirectory/4-partages-ntfs.md' },
                ]
              },
              {
                text: 'GLPI',
                collapsed: true,
                items: [
                  { text: '1 - Installation', link: '/tp/glpi/1-installation.md' },
                  { text: '2 - Gestion d\'un inventaire', link: '/tp/glpi/2-inventaire.md' },
                  { text: '3 - Gestion des tickets', link: '/tp/glpi/3-tickets.md' },
                ]
              },
              {
                text: 'PowerShell',
                collapsed: true,
                items: [
                  { text: '1 - Initiation', link: '/tp/powershell/1-initiation.md' },
                ]
              },
            ]
          },
        ]
      },
      {
        items: [
          {
            text: 'Réseau & Sécurité',
            collapsed: true,
            items: [
              {
                text: 'Réseau',
                collapsed: true,
                items: [
                  { text: '1 - Configuration ACL', link: '/tp/reseau/1-acl.md' },
                  { text: '2 - Mise en place de pfSense', link: '/tp/reseau/3-pfsense.md' },
                  { text: '3 - DMZ & Règles de pare-feu', link: '/tp/reseau/4-pfsense-dmz.md' },
                ]
              },
            ]
          },
        ]
      },
      {
        items: [
          {
            text: 'Mémos',
            collapsed: true,
            items: [
              { text: 'Erreur SDK .NET', link: '/memo/csharp-sdk-erreur.md' },
              { text: 'HTML', link: '/memo/html.md' },
              { text: 'CSS', link: '/memo/css.md' },
              { text: 'JS', link: '/memo/js.md' },
              { text: 'PHP', link: '/memo/php.md' },
              { text: 'Git', link: '/memo/git.md' },
              { text: 'Switch', link: '/memo/switch.md' },
              { text: 'Routeur', link: '/memo/routeur.md' },
              { text: 'PowerShell', link: '/memo/powershell.md' },
              { text: 'WordPress', link: '/memo/wordpress.md' },
              { text: 'Docker', link: '/memo/docker.md' },
            ]
          },
        ]
      }
    ],

    // socialLinks: [
    //   { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    // ]
  }
})
