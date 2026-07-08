## Architecture Générale

Le projet est une application web utilisant le framework Django avec Django REST Framework (DRF) pour l’API backend. Voici les principales composantes :

- **Backend** : Django, gérant la logique d’application, l’authentification, et les APIs REST.
- **Base de Données** : SQLite (peut être migrée vers PostgreSQL ou un autre système de gestion de base de données).
- **Authentification** : Basée sur JWT (JSON Web Tokens) avec `rest_framework_simplejwt`.
- **Frontend** : Basé sur React.js.

---

## Base de Données Relationnelle

### Tables Principales

- **User** : Gère les informations des utilisateurs.
  - Champs : `email`, `username`, `first_name`, `last_name`, `phone_number`, `billing_address`, `is_active`, `is_staff`, `is_superuser`, etc.

- **Product** : Gère les produits disponibles à l’achat.
  - Champs : `name`, `price`, `brand`, `picture`, `category`, `nutritional_info`, `available_quantity`, etc.

- **Invoice** : Représente les factures associées à un utilisateur.
  - Champs : `user (ForeignKey)`, `total`, `created_at`, `produits (ManyToManyField)`.

- **Cart** : Représente le panier d’un utilisateur.
  - Champs : `user (OneToOneField)`, `produits (ManyToManyField via CartItem)`.

- **CartItem** : Modèle intermédiaire pour gérer les produits dans un panier.
  - Champs : `cart (ForeignKey)`, `product (ForeignKey)`, `quantity`.

![DB Diagram](doc/db.PNG)

### Description des relations

- **User et Invoice** : Relation Un-à-Plusieurs `(1:N)`
- **User et Cart** : Relation Un-à-Un `(1:1)`
- **Cart et Product via CartItem** : Relation Plusieurs-à-Plusieurs `(N:N)`
- **Invoice et Product** : Relation Plusieurs-à-Plusieurs `(N:N)`
- **CartItem** : Sert de modèle intermédiaire entre `Cart` et `Product` pour gérer la quantité d’un produit.

---

## Flux de Données

### Diagramme UML : Flux de Données et Relations

```plaintext
[User] --> (1:N) [Invoice]  
[User] --> (1:1) [Cart]  
[Cart] -- (N:N via CartItem) --> [Product]  
[Invoice] -- (N:N) --> [Product]  
[CartItem] -- (1:1) --> [Product]  
```

### Flux typique

1. Un utilisateur s’inscrit ou se connecte via l’API JWT.
2. L’utilisateur consulte les produits disponibles (`/api/products/`).
3. Il ajoute des produits à son panier (`/api/cart/`).
4. Le panier est modifié ou consulté (`/api/cart/`).
5. Lors de l’achat, une facture est générée (`/api/invoices/`).

---

## API REST

### JWT Token

L’authentification est gérée via JWT Tokens avec `rest_framework_simplejwt`.

**Connexion** :
  - L'utilisateur envoie ses identifiants à `/api/token/`.
  - Si valides, le backend génère un **Access Token** et un **Refresh Token**.
**Utilisation des tokens** :
  - Pour accéder aux APIs protégées, l’Access Token est inclus dans l’en-tête `Authorization`.
**Rafraîchissement du token** :
  - Lors de l'expiration, le client utilise `/api/token/refresh/` pour en obtenir un nouveau.

### Endpoints Disponibles

#### **Authentification**
`POST /api/token/`\
`POST /api/token/refresh/`

#### **Utilisateurs**
`GET /api/users/` (admin seulement)\
`POST /api/register/`

#### **Produits**
`GET /api/products/`\
`POST /api/products/` (admin seulement)

#### **Panier**
`GET /api/cart/`\
`POST /api/cart/`\
`DELETE /api/cart/`

#### **Factures**
`GET /api/invoices/`\
`POST /api/invoices/`

---

## Diagramme des Modèles

### Entités et Relations

```plaintext
User (1:1) --- (Cart)  
Cart (N:N via CartItem) --- (Product)  
Invoice (N:N) --- (Product)  
CartItem (1:1) --- (Product)  
```

---

## Exemples de Fonctionnalités Clés

### Récupération d’un Produit depuis Open Food Facts

L’API `/api/products/openfoodfacts/<barcode>/` permet de récupérer des informations nutritionnelles via un code-barres.

- L’utilisateur envoie une requête `GET` avec le code-barres.
- Le backend interroge l’API Open Food Facts.
- Les données du produit sont renvoyées si elles existent.

---

## Frontend

L’application frontend est développée en **React.js** et utilise **React Router** pour la navigation.

### **Authentification**
- **Login.js** : Permet à l’utilisateur de saisir son email et mot de passe.
- Intégration de l’authentification avec JWT via `api.js`.
- Gestion du rafraîchissement du token en cas d’expiration.

### **Navigation**
- **App.js** : Configure les routes principales (`/` pour l’accueil et `/login` pour la connexion).
- **Header** et **Footer** sont inclus globalement.

### **Pages principales**
- **Home.js** : Affiche la page d’accueil avec recommandations et témoignages.
- **Login.js** : Gère l’authentification utilisateur avec options Google et Apple.

### **Gestion des appels API**
- **api.js** : Centralise les appels API vers le backend Django.
- Ajoute automatiquement le JWT Token aux requêtes HTTP sécurisées.
- Intercepte les erreurs et tente de rafraîchir le token en cas d’expiration.

Le frontend assure une navigation fluide et une gestion sécurisée des sessions utilisateur grâce à **JWT** et **Axios**.





