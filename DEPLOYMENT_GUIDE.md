# Deployment Guide

This guide explains how to update the live **GroundJob** website.

## Prerequisites

*   **Node.js**: The script behaves best with Node v20+ (Auto-handled by the script).
*   **Firebase CLI**: Must be installed and logged in (`firebase login`).

## ⚡ Quick Start (Recommended)

We have created an automated script that handles building, copying, and deploying safely.

1.  Open your terminal in this directory:
    ```bash
    cd "/Volumes/Disk D/groundjob_website"
    ```
2.  Run the deployment script:
    ```bash
    ./deploy_website.sh
    ```

**What this script does:**
1.  Builds the React website (`npm run build`).
2.  Copies the new files to the hosting server folder.
    *   *Note: It safely overwrites the website files without deleting the Flutter app in the `/app` subfolder.*
3.  Runs `firebase deploy` to push the changes live.

---

## 🛠 Manual Method

If you prefer to do it step-by-step manually:

1.  **Build the Website**:
    ```bash
    npm run build
    ```
    This creates a `dist` folder with your production code.

2.  **Copy Files**:
    Copy the contents of `dist` to your server's public folder.
    *   **Source**: `/Volumes/Disk D/groundjob_website/dist/*`
    *   **Destination**: `/Volumes/Disk D/website_backend_servers/groundjob_server/public/`
    *   *Warning*: Do **NOT** delete the `app` folder in the destination, or the Flutter app will go offline.

3.  **Deploy**:
    Navigate to the server folder and deploy.
    ```bash
    cd "/Volumes/Disk D/website_backend_servers/groundjob_server"
    firebase deploy --only hosting
    ```
