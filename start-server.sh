#!/bin/bash

# Script de démarrage du backend Symfony
# Système de Gestion Scolaire

echo "🚀 Démarrage du Backend Symfony..."

# Vérification des prérequis
if ! command -v php &> /dev/null; then
    echo "❌ PHP n'est pas installé"
    exit 1
fi

if ! command -v composer &> /dev/null; then
    echo "❌ Composer n'est pas installé"
    exit 1
fi

# Installation des dépendances
echo "📦 Installation des dépendances..."
composer install --no-dev --optimize-autoloader

# Vérification de la base de données
echo "🗄️ Vérification de la base de données..."
php bin/console doctrine:migrations:migrate --no-interaction

# Génération des clés JWT si nécessaire
if [ ! -f config/jwt/private.pem ]; then
    echo "🔐 Génération des clés JWT..."
    php bin/console lexik:jwt:generate-keypair
fi

# Nettoyage du cache
echo "🧹 Nettoyage du cache..."
php bin/console cache:clear

# Démarrage du serveur
echo "🌐 Démarrage du serveur sur http://localhost:8001..."
echo "📝 Logs disponibles dans server.log"
echo "🛑 Pour arrêter le serveur : pkill -f 'php -S.*8001'"
echo ""

# Arrêt du serveur existant s'il y en a un
pkill -f "php -S.*8001" 2>/dev/null

# Démarrage en arrière-plan
nohup php -S 0.0.0.0:8001 -t public > server.log 2>&1 &

echo "✅ Serveur démarré avec succès !"
echo "🔗 API disponible sur : http://localhost:8001"
echo "📚 Documentation API : http://localhost:8001/api/docs"
echo ""
echo "🔑 Comptes de test :"
echo "   Admin: admin@school.com / admin123"
echo "   Enseignant: jean.martin@school.com / teacher123"
echo "   Étudiant: alice.dupont@student.com / alice2024"

