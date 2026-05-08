#!/bin/bash

# ==========================================
# GroundJob Flutter App Deployment Script
# ==========================================

# Configuration
FLUTTER_PROJECT_PATH="/Volumes/Disk D/Flutter_Development/diaspora_automation_system"
SERVER_PATH="/Volumes/Disk D/website_backend_servers/groundjob_server"

# Check if flutter is accessible
if ! command -v flutter &> /dev/null; then
    echo "❌ Error: 'flutter' command not found."
    echo "   Please make sure Flutter is installed and in your PATH."
    exit 1
fi

# 1. Build the Flutter App
echo "------------------------------------------"
echo "🐦 Building Flutter App (diaspora_automation_system)..."
echo "------------------------------------------"
cd "$FLUTTER_PROJECT_PATH"

# Clean build to ensure no caching issues with base-href
# echo "Cleaning old build..."
# flutter clean 
# (Commented out 'flutter clean' to speed it up, uncomment if you see weird caching)

echo "Compiling for Web..."
# Critical: --base-href "/app/" ensures the app knows it lives in a subdirectory
flutter build web --release --base-href "/app/"

if [ $? -ne 0 ]; then
    echo "❌ Flutter Build failed. Stopping deployment."
    exit 1
fi

# 2. Update Server Folder
echo "------------------------------------------"
echo "📂 Copying files to deployment folder..."
echo "------------------------------------------"

# Ensure the destination directory exists
mkdir -p "$SERVER_PATH/public/app"

# Remove old files inside /app/ ONLY
# Warning: Be very careful with rm -rf
rm -rf "$SERVER_PATH/public/app/"*

# Copy the new build files
cp -R build/web/* "$SERVER_PATH/public/app/"

# 3. Deploy to Firebase
echo "------------------------------------------"
echo "🚀 Deploying to Firebase Hosting..."
echo "------------------------------------------"
cd "$SERVER_PATH"
firebase deploy --only hosting

echo "------------------------------------------"
echo "✅ Flutter App update complete!"
echo "------------------------------------------"
