#!/bin/bash

echo "💥 NexaPlay AUTO DEPLOY START..."

# 1. Ajouter fichiers
git add .

# 2. Commit automatique avec timestamp
git commit -m "🚀 auto deploy $(date '+%Y-%m-%d %H:%M:%S')"

# 3. Push vers GitHub
git push origin main

# 4. Message final
echo "⚡ PUSH DONE - Railway va deploy automatiquement"
echo "🎮 NexaPlay ONLINE SOON..."
