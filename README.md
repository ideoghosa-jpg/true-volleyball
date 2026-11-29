# True Volleyball — Android and Google Play build kit

This project contains the existing 3D volleyball game in `www/index.html`, wrapped with Capacitor. The Android project is generated during setup/build; it is not committed to this source archive.

## What has been improved in this package

- Set the permanent Android application ID to `com.truevolleyball.game`.
- Added Three.js as a pinned project dependency and a preparation script that copies it into `www/`. The app can then load its 3D engine locally instead of depending on a live CDN connection at startup.
- Added an Android GitHub Actions workflow that creates the Android project, sets landscape orientation, builds a debug APK, and publishes it as a downloadable workflow artifact.
- Added build scripts and Android setup instructions.
- Expanded the venue selection from five to eight courts, including Tropical Bay, Blue Lagoon and Moonlight Beach outdoor courts.
- Improved jump and spike jump animations and raised the jump rating scale; the existing Training screen still lets you upgrade jump skill.
- Added saved player appearance choices for skin tone, hair colour and hairstyle alongside the existing kits, shoes and accessories.
- Added an Ultra graphics setting (may reduce performance or battery life on older phones).

## Build an APK on your computer

Install Node.js 20 LTS and Android Studio (including the Android SDK and platform tools). Then open a terminal in this project folder and run:

```bash
npm install
npx cap add android
npm run sync
node scripts/set-landscape.js
cd android
```

On Windows, run:

```bat
gradlew.bat assembleDebug
```

On macOS/Linux, run:

```bash
chmod +x gradlew
./gradlew assembleDebug
```

The debug APK is created at:

`android/app/build/outputs/apk/debug/app-debug.apk`

You can install this APK on an Android phone for testing. Debug APKs are for testing, not Google Play publishing.

## Build through GitHub Actions

1. Create a GitHub repository and upload/push the contents of this folder to its `main` branch.
2. Open the repository's **Actions** tab.
3. Select **Build True Volleyball Android APK**.
4. Choose **Run workflow** (or push a commit to `main`).
5. When the workflow finishes, open its run and download the `true-volleyball-debug-apk` artifact.

## Prepare a Google Play release

Google Play normally expects a signed Android App Bundle (`.aab`) for a new app. Open the generated `android` project in Android Studio, configure a release signing key under **Build → Generate Signed Bundle / APK → Android App Bundle**, and build the signed release bundle. Keep the keystore and passwords private and backed up; losing them can prevent future updates.

Before publishing, you still need to test the game on real devices, complete the Play Console app details and content-rating forms, provide a privacy policy URL and screenshots, and meet the current Play Console account/testing requirements. This archive does not publish the game automatically.

## Current game limitations

- The project contains a 3D match, menu screens, player/court options, training and local progress storage. The new courts and appearance settings are implemented in the existing game, but still need play-testing on Android devices for visual quality and performance.
- The Online screen is not a complete online multiplayer match. The included Node.js server only creates/joins rooms and relays messages; live match synchronization still needs development and a hosted WebSocket server.
- In-game gems are not connected to real-money purchases. Do not sell digital items until Google Play Billing is implemented.
- The game uses browser storage for local progress. Test save/restore behaviour on target phones before release.
- Bundling Three.js removes the external CDN requirement for the 3D engine. Any other external resources added later must also be bundled if fully offline operation is required.

## Optional lobby server

```bash
cd server
npm install
npm start
```

Host it on a service that supports WebSockets and configure the resulting secure `wss://` address in the game's Online screen. This is only a room/lobby relay, not finished networked gameplay.
