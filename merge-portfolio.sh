
#!/bin/bash

set -e

REPO_URL="https://github.com/orace18/portfolio.git"

echo "=== Vérification du dépôt Git ==="

# Initialiser Git si nécessaire
if [ ! -d ".git" ]; then
    echo "Initialisation du dépôt local..."
    git init
fi

# Vérifier si origin existe
if git remote get-url origin >/dev/null 2>&1; then
    echo "Le remote origin existe déjà."

    CURRENT_URL=$(git remote get-url origin)

    if [ "$CURRENT_URL" != "$REPO_URL" ]; then
        echo "Modification de l'URL du remote origin..."
        git remote set-url origin "$REPO_URL"
    fi
else
    echo "Connexion au dépôt GitHub..."
    git remote add origin "$REPO_URL"
fi

# Ajouter tous les fichiers locaux
git add .

# Créer un commit local si nécessaire
if ! git diff --cached --quiet; then
    git commit -m "Sauvegarde du projet local"
fi

echo "=== Récupération du dépôt distant ==="

git fetch origin

# Déterminer la branche distante
BRANCH=$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's|origin/||')

if [ -z "$BRANCH" ]; then
    BRANCH=$(git branch -r | grep -E 'origin/(main|master)$' | head -n 1 | sed 's|origin/||' | xargs)
fi

if [ -z "$BRANCH" ]; then
    echo "Impossible de détecter la branche distante."
    exit 1
fi

echo "Branche détectée : $BRANCH"

# Fusionner le contenu distant
git merge "origin/$BRANCH" --allow-unrelated-histories --no-edit || {
    echo "Conflits détectés. Résous-les manuellement."
    exit 1
}

# Ajouter les fichiers fusionnés
git add .

# Créer un commit de fusion si nécessaire
if ! git diff --cached --quiet; then
    git commit -m "Fusion du portfolio local avec GitHub"
fi

echo "=== Fusion terminée ==="

echo "Tu peux maintenant envoyer les changements avec :"
echo "git push -u origin $BRANCH"
