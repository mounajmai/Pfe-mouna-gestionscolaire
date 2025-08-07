# Backend Symfony - Système de Gestion Scolaire

## 🎯 **Description**

API REST complète développée avec Symfony 6.4 pour la gestion d'un établissement scolaire. Authentification JWT, gestion multi-rôles et CRUD complet pour enseignants, étudiants et matières.

## ✨ **Fonctionnalités**

### 🔐 **Authentification JWT**
- **Login multi-rôles** : Admin, Enseignant, Étudiant
- **Tokens JWT sécurisés** avec clés RSA
- **Gestion des sessions** et refresh tokens
- **Contrôle d'accès** par rôles et permissions

### 👨‍💼 **Gestion Administrative**
- **CRUD Enseignants** : Création, lecture, mise à jour, suppression
- **CRUD Étudiants** : Gestion complète des profils étudiants
- **CRUD Matières** : Support des sous-matières et hiérarchies
- **Statistiques** : Données agrégées et métriques

### 📊 **API REST Complète**
- **Endpoints standardisés** : GET, POST, PUT, DELETE
- **Pagination** : Navigation par pages avec métadonnées
- **Filtres et recherche** : Critères multiples et tri
- **Validation** : Contrôles côté serveur avec messages d'erreur

### 🔧 **Configuration CORS**
- **Cross-Origin** : Compatible avec le frontend React
- **Headers sécurisés** : Configuration optimale pour la production
- **Méthodes autorisées** : GET, POST, PUT, DELETE, OPTIONS

## 🚀 **Démarrage Rapide**

### Méthode 1 : Script automatique (Recommandé)
```bash
# Rendre le script exécutable
chmod +x start-server.sh

# Démarrer le serveur
./start-server.sh
```

### Méthode 2 : Démarrage manuel
```bash
# Installation des dépendances
composer install --no-dev --optimize-autoloader

# Migration de la base de données
php bin/console doctrine:migrations:migrate --no-interaction

# Génération des clés JWT
php bin/console lexik:jwt:generate-keypair

# Démarrage du serveur
php -S 0.0.0.0:8001 -t public
```

## 📋 **Prérequis**

- **PHP 8.1+** avec extensions :
  - `php-sqlite3` (base de données)
  - `php-json` (API JSON)
  - `php-mbstring` (chaînes de caractères)
  - `php-xml` (configuration)
- **Composer** pour la gestion des dépendances
- **OpenSSL** pour les clés JWT

### Installation des prérequis (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install -y php8.1 php8.1-cli php8.1-sqlite3 php8.1-json php8.1-mbstring php8.1-xml
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
```

## 🔗 **Endpoints API**

### Authentification
- `POST /api/login` - Connexion utilisateur
- `POST /api/register` - Inscription étudiant
- `GET /api/profile` - Profil utilisateur connecté
- `PUT /api/profile` - Mise à jour du profil

### Enseignants
- `GET /api/teachers` - Liste des enseignants
- `POST /api/teachers` - Créer un enseignant
- `GET /api/teachers/{id}` - Détails d'un enseignant
- `PUT /api/teachers/{id}` - Modifier un enseignant
- `DELETE /api/teachers/{id}` - Supprimer un enseignant

### Étudiants
- `GET /api/students` - Liste des étudiants
- `POST /api/students` - Créer un étudiant
- `GET /api/students/{id}` - Détails d'un étudiant
- `PUT /api/students/{id}` - Modifier un étudiant
- `DELETE /api/students/{id}` - Supprimer un étudiant

### Matières
- `GET /api/subjects` - Liste des matières
- `POST /api/subjects` - Créer une matière
- `GET /api/subjects/{id}` - Détails d'une matière
- `PUT /api/subjects/{id}` - Modifier une matière
- `DELETE /api/subjects/{id}` - Supprimer une matière

### Tableaux de bord
- `GET /api/dashboard/admin` - Statistiques administrateur
- `GET /api/dashboard/teacher` - Données enseignant
- `GET /api/dashboard/student` - Données étudiant

## 🔑 **Comptes de Test**

### Administrateur
- **Email** : `admin@school.com`
- **Mot de passe** : `admin123`
- **Rôle** : `ROLE_ADMIN`

### Enseignants
- **Jean Martin** : `jean.martin@school.com` / `teacher123` (Mathématiques)
- **Marie Dubois** : `marie.dubois@school.com` / `marie2024` (Français)
- **Pierre Durand** : `pierre.durand@school.com` / `pierre456` (Sciences - Inactif)

### Étudiants
- **Alice Dupont** : `alice.dupont@student.com` / `alice2024` (Terminale S)
- **Bob Martin** : `bob.martin@student.com` / `bob123456` (Première ES)
- **Claire Moreau** : `claire.moreau@student.com` / `claire789` (Seconde - Inactif)

## 📁 **Structure du Projet**

```
src/
├── Controller/          # Contrôleurs API
│   ├── AuthController.php
│   ├── TeacherController.php
│   ├── StudentController.php
│   └── SubjectController.php
├── Entity/              # Entités Doctrine
│   ├── User.php
│   └── Subject.php
├── Repository/          # Repositories Doctrine
│   ├── UserRepository.php
│   └── SubjectRepository.php
└── DataFixtures/        # Données de test
    └── AppFixtures.php

config/
├── packages/            # Configuration des bundles
├── routes/              # Configuration des routes
└── jwt/                 # Clés JWT (générées automatiquement)

var/
├── cache/               # Cache Symfony
├── log/                 # Logs de l'application
└── data.db              # Base de données SQLite
```

## ⚙️ **Configuration**

### Variables d'environnement (.env)
```env
# Base de données
DATABASE_URL="sqlite:///%kernel.project_dir%/var/data.db"

# CORS
CORS_ALLOW_ORIGIN='*'

# JWT
JWT_SECRET_KEY=%kernel.project_dir%/config/jwt/private.pem
JWT_PUBLIC_KEY=%kernel.project_dir%/config/jwt/public.pem
JWT_PASSPHRASE=your_passphrase
```

### Configuration CORS (config/packages/nelmio_cors.yaml)
```yaml
nelmio_cors:
    defaults:
        origin_regex: true
        allow_origin: ['*']
        allow_methods: ['GET', 'OPTIONS', 'POST', 'PUT', 'PATCH', 'DELETE']
        allow_headers: ['Content-Type', 'Authorization']
        expose_headers: ['Link']
        max_age: 3600
    paths:
        '^/api/':
            allow_origin: ['*']
            allow_headers: ['X-Custom-Auth', 'Content-Type', 'Authorization']
            allow_methods: ['POST', 'PUT', 'GET', 'DELETE', 'OPTIONS']
            max_age: 3600
```

## 🛠️ **Développement**

### Commandes utiles
```bash
# Vérifier la configuration
php bin/console debug:config

# Lister les routes
php bin/console debug:router

# Vider le cache
php bin/console cache:clear

# Créer une migration
php bin/console make:migration

# Exécuter les migrations
php bin/console doctrine:migrations:migrate

# Charger les fixtures
php bin/console doctrine:fixtures:load
```

### Tests API avec curl
```bash
# Login
curl -X POST http://localhost:8001/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@school.com","password":"admin123"}'

# Liste des enseignants (avec token)
curl -X GET http://localhost:8001/api/teachers \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🔧 **Dépannage**

### Problèmes courants

#### Port déjà utilisé
```bash
# Vérifier les processus sur le port 8001
lsof -i :8001

# Arrêter le serveur
pkill -f "php -S.*8001"
```

#### Erreurs de permissions
```bash
# Permissions sur le dossier var/
chmod -R 777 var/

# Permissions sur les clés JWT
chmod 644 config/jwt/*.pem
```

#### Base de données corrompue
```bash
# Supprimer et recréer la base
rm var/data.db
php bin/console doctrine:migrations:migrate --no-interaction
```

## 📊 **Monitoring**

### Logs
- **Serveur** : `server.log` (créé automatiquement)
- **Application** : `var/log/dev.log`
- **Erreurs** : `var/log/error.log`

### Métriques
- **Performances** : Temps de réponse API
- **Utilisation** : Nombre de requêtes par endpoint
- **Erreurs** : Taux d'erreur par type

## 🚀 **Déploiement**

### Production
```bash
# Variables d'environnement
export APP_ENV=prod
export APP_DEBUG=0

# Optimisation
composer install --no-dev --optimize-autoloader
php bin/console cache:clear --env=prod
php bin/console cache:warmup --env=prod
```

### Docker (optionnel)
```dockerfile
FROM php:8.1-cli
COPY . /app
WORKDIR /app
RUN composer install --no-dev
EXPOSE 8001
CMD ["php", "-S", "0.0.0.0:8001", "-t", "public"]
```

## 📝 **Changelog**

### Version 1.0.0
- ✅ API REST complète avec Symfony 6.4
- ✅ Authentification JWT fonctionnelle
- ✅ CRUD pour enseignants, étudiants et matières
- ✅ Configuration CORS pour frontend React
- ✅ Base de données SQLite avec fixtures
- ✅ Documentation API complète

## 🤝 **Contribution**

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 **Licence**

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 **Support**

Pour toute question ou problème :
- Vérifier les logs dans `server.log`
- Consulter la documentation Symfony
- Créer une issue sur GitHub

---

**Développé avec ❤️ pour la gestion scolaire moderne**

