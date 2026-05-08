#!/bin/bash

# ==========================================
# GroundJob Website Deployment Script
# ==========================================

# Configuration
# Adjust these paths if folders move in the future
SERVER_PATH="/Volumes/Disk D/website_backend_servers/groundjob_server"
# Using the specific Node version we verified works (v20.13.1)
NODE_BIN_PATH="/Users/bernardkangave/.nvm/versions/node/v20.13.1/bin"

echo "Using Node version:"
export PATH="$NODE_BIN_PATH:$PATH"
node -v

# 1. Build the React Website
echo "------------------------------------------"
echo "🚧 Building groundjob_website..."
echo "------------------------------------------"
npm run build

# Check if build succeeded
if [ $? -ne 0 ]; then
    echo "❌ React Build failed. Stopping deployment."
    exit 1
fi

# 2. Update Server Folder (Preserving /app)
echo "------------------------------------------"
echo "📂 Copying files to deployment folder..."
echo "------------------------------------------"

# Verify server directory exists
if [ ! -d "$SERVER_PATH/public" ]; then
    echo "❌ Error: Deployment directory not found at $SERVER_PATH/public"
    exit 1
fi

# Copy the built files (dist) to the server's public folder
# Note: 'cp -R' overwrites files with the same name but does NOT delete
# existing folders like 'app' unless they are in the source, so Flutter is safe.
cp -R dist/* "$SERVER_PATH/public/"

# 3. Deploy to Firebase
echo "------------------------------------------"
echo "🚀 Deploying to Firebase Hosting..."
echo "------------------------------------------"
cd "$SERVER_PATH"
firebase deploy --only hosting

echo "------------------------------------------"
echo "✅ Website update complete!"
echo "------------------------------------------"
