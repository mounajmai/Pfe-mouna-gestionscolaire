# Frontend React - Système de Gestion Scolaire

## 🎯 **Description**

Application React moderne intégrée avec le backend Symfony pour la gestion complète d'un établissement scolaire. Interface responsive avec authentification multi-rôles et tableaux de bord personnalisés.

## ✨ **Fonctionnalités Principales**

### 🔐 **Authentification Multi-Rôles**
- **Interface de connexion avec onglets** : Admin, Enseignant, Étudiant
- **Authentification JWT** avec le backend Symfony
- **Gestion des tokens** et sessions persistantes
- **Inscription autonome** pour les étudiants
- **Contrôle des statuts** et permissions par rôle

### 👨‍💼 **Espace Administrateur**
- **Tableau de bord complet** avec statistiques en temps réel
- **Gestion des enseignants** : CRUD complet avec filtres et pagination
- **Gestion des étudiants** : CRUD complet avec filtres et pagination
- **Gestion des matières** : Support des sous-matières et hiérarchies
- **Profil administrateur** : Modification des informations et sécurité
- **Graphiques et visualisations** : Recharts pour les statistiques

### 👨‍🏫 **Espace Enseignant**
- **Dashboard personnalisé** : Vue d'ensemble des cours et étudiants
- **Mes matières** : Liste des cours enseignés avec détails
- **Statistiques personnelles** : Nombre d'étudiants, classes, heures
- **Planning** : Aperçu de l'emploi du temps
- **Interface verte** : Navigation et design adaptés

### 👨‍🎓 **Espace Étudiant**
- **Dashboard étudiant** : Vue d'ensemble de la scolarité
- **Mes matières** : Cours suivis avec coefficients et enseignants
- **Profil complet** : Gestion des informations personnelles
- **Statistiques académiques** : Répartition des coefficients
- **Interface violette** : Navigation et design adaptés

## 🛠️ **Technologies Utilisées**

- **React 18** avec Hooks et Context API
- **Vite** pour le bundling et le développement
- **Tailwind CSS** pour le styling
- **shadcn/ui** pour les composants UI
- **Lucide React** pour les icônes
- **Recharts** pour les graphiques
- **Axios** pour les appels API

## 🚀 **Installation et Configuration**

### Prérequis
- Node.js 18+ et pnpm
- Backend Symfony en cours d'exécution sur le port 8000

### Installation
```bash
# Cloner le projet
git clone <repository-url>
cd school-management-app

# Installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm run dev -- --host
```

### Configuration API
Le frontend est configuré pour communiquer avec le backend Symfony :
- **URL de base** : `http://localhost:8000/api`
- **Authentification** : JWT avec tokens stockés en localStorage
- **CORS** : Configuré pour accepter les requêtes cross-origin

## 📁 **Structure du Projet**

```
src/
├── components/           # Composants React
│   ├── ui/              # Composants UI réutilisables
│   ├── Login.jsx        # Interface de connexion multi-rôles
│   ├── Layout.jsx       # Layout administrateur
│   ├── TeacherLayout.jsx # Layout enseignant
│   ├── StudentLayout.jsx # Layout étudiant
│   ├── Dashboard.jsx    # Tableau de bord admin
│   ├── TeacherDashboard.jsx # Tableau de bord enseignant
│   ├── StudentDashboard.jsx # Tableau de bord étudiant
│   ├── Teachers.jsx     # Gestion des enseignants
│   ├── Students.jsx     # Gestion des étudiants
│   ├── Subjects.jsx     # Gestion des matières
│   ├── AdminProfile.jsx # Profil administrateur
│   ├── StudentProfile.jsx # Profil étudiant
│   └── StudentRegister.jsx # Inscription étudiant
├── contexts/
│   └── AuthContext.jsx  # Contexte d'authentification
├── App.jsx              # Composant principal
└── main.jsx            # Point d'entrée
```

## 🔑 **Comptes de Démonstration**

### Administrateur
- **Email** : `admin@school.com`
- **Mot de passe** : `admin123`

### Enseignants
- **Jean Martin** : `jean.martin@school.com` / `teacher123` (Mathématiques)
- **Marie Dubois** : `marie.dubois@school.com` / `marie2024` (Français)
- **Pierre Durand** : `pierre.durand@school.com` / `pierre456` (Sciences - Inactif)

### Étudiants
- **Alice Dupont** : `alice.dupont@student.com` / `alice2024` (Terminale S)
- **Bob Martin** : `bob.martin@student.com` / `bob123456` (Première ES)
- **Claire Moreau** : `claire.moreau@student.com` / `claire789` (Seconde - Inactif)

## 🎨 **Interface Utilisateur**

### Design System
- **Couleurs principales** :
  - Admin : Bleu (#3b82f6)
  - Enseignant : Vert (#10b981)
  - Étudiant : Violet (#8b5cf6)
- **Typographie** : Inter font family
- **Composants** : shadcn/ui avec Tailwind CSS
- **Responsive** : Mobile-first design

### Navigation
- **Sidebar** : Navigation principale avec icônes
- **Header** : Informations utilisateur et déconnexion
- **Breadcrumbs** : Navigation contextuelle
- **Modals** : Formulaires et confirmations

## 📊 **Fonctionnalités Avancées**

### Gestion des Données
- **Pagination** : Navigation par pages avec contrôles
- **Filtres** : Recherche et filtrage en temps réel
- **Tri** : Colonnes triables dans les tableaux
- **Validation** : Formulaires avec validation côté client

### Sécurité
- **Authentification JWT** : Tokens sécurisés
- **Gestion des rôles** : Accès contrôlé par permissions
- **Validation des formulaires** : Prévention des erreurs
- **Gestion des erreurs** : Messages d'erreur explicites

### Performance
- **Lazy loading** : Chargement à la demande
- **Optimisation des requêtes** : Cache et debouncing
- **Bundle splitting** : Code splitting automatique
- **Hot reload** : Développement en temps réel

## 🔧 **API Integration**

### Services Disponibles
- **AuthService** : Authentification et gestion des utilisateurs
- **TeacherService** : CRUD enseignants
- **StudentService** : CRUD étudiants
- **SubjectService** : CRUD matières et sous-matières
- **DashboardService** : Statistiques et données agrégées

### Gestion des Erreurs
- **Intercepteurs Axios** : Gestion automatique des erreurs
- **Messages utilisateur** : Feedback visuel des opérations
- **Retry logic** : Nouvelle tentative en cas d'échec
- **Fallback UI** : Interface de secours

## 📱 **Responsive Design**

- **Mobile First** : Optimisé pour les appareils mobiles
- **Breakpoints** : sm, md, lg, xl, 2xl
- **Touch Support** : Interactions tactiles
- **Adaptive Layout** : Mise en page adaptative

## 🚀 **Déploiement**

### Build de Production
```bash
# Construire l'application
pnpm run build

# Prévisualiser le build
pnpm run preview
```

### Variables d'Environnement
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_NAME=Système de Gestion Scolaire
```

## 🧪 **Tests**

### Tests Unitaires
```bash
# Lancer les tests
pnpm run test

# Tests en mode watch
pnpm run test:watch

# Coverage
pnpm run test:coverage
```

## 📝 **Changelog**

### Version 2.0.0 - Intégration Backend
- ✅ Intégration complète avec le backend Symfony
- ✅ Authentification JWT fonctionnelle
- ✅ CRUD en temps réel pour tous les modules
- ✅ Tableaux de bord avec données dynamiques
- ✅ Gestion des profils utilisateur
- ✅ Interface responsive optimisée

### Version 1.0.0 - Version Initiale
- ✅ Interface React avec données simulées
- ✅ Authentification locale
- ✅ Composants UI complets
- ✅ Navigation multi-rôles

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
- Créer une issue sur GitHub
- Contacter l'équipe de développement
- Consulter la documentation du backend Symfony

---

**Développé avec ❤️ pour la gestion scolaire moderne**

