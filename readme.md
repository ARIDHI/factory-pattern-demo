## Architechture

factory-pattern-demo/
│
├── factories/
│   └── PageFactory.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── specs/
│   └── ecommerce.e2e.ts
│
├── test-data/
│
├── wdio.conf.ts
├── tsconfig.json
├── package.json
└── package-lock.json

## Framework

![alt text](image.png)

## Context

Le Factory Pattern est particulièrement utile dans un framework QA Automation lorsque la création des objets dépend du contexte d'exécution.
1. Dans quels contextes privilégier Factory Pattern ?
1. Framework multi-plateforme
Imagine que tu automatises Android et iOS avec Appium.

Tu peux avoir :
- AndroidLoginPage
- IOSLoginPage
- WebLoginPage
La Factory sélectionne la bonne classe selon la plateforme.
const loginPage = PageFactory.create(platform);


Tu évites de disperser des conditions if/else dans tous tes tests.
2. Framework multi-environnement
Tu travailles sur plusieurs applications ou environnements :
- DEV
- QA
- PREPROD
- PROD
La Factory peut créer le bon client API, le bon navigateur ou le bon composant selon la configuration.
3. Gestion de plusieurs navigateurs
Tu dois exécuter les tests sur :
- Chrome
- Firefox
- Edge
- Safari
Une Factory peut centraliser la création des composants spécifiques à chaque navigateur.
4. Framework avec plusieurs types de données
Tu peux créer différents objets selon le type de scénario :
- Utilisateur standard
- Utilisateur administrateur
- Utilisateur bloqué
- Utilisateur invité
La Factory centralise leur construction.
2. Exemple lié à ton expérience mobile Lacoste
Imaginons que tu développes un framework Android/iOS.
Test automatisé
LoginTest


Factory
MobilePageFactory
!
Android
!
AndroidLoginPage
!
iOS
!
IOSLoginPage


Le test peut utiliser une abstraction commune, tandis que la Factory fournit l'implémentation adaptée à la plateforme.
3. Quand ne pas utiliser Factory ?
Évite ce pattern lorsque :
- Tu as seulement deux ou trois classes simples.
- La création des objets ne varie jamais.
- Une simple instanciation suffit.
- La Factory ajoute plus de complexité que de valeur.
