# Second Serving

A personal recipe notebook for IN3210, index 234095F. Part 1 covers the account flow. The React Native CLI project is SecondServing and the suggested GitHub repository name is second-serving.

## Run on Android from Windows

Use Node 22.11 or later, JDK 17 and the Android Studio SDK with the platform and build tools requested by android/build.gradle. Configure ANDROID_HOME and add platform-tools to PATH. Start an Android Virtual Device in Android Studio or connect an Android phone with USB debugging and confirm the device appears in adb devices.

Extract the whole folder (including .git), then open two terminals in second-serving.

    npm ci
    npm start

In the second terminal:

    npm run android

Sign in with the public DummyJSON demo username emilys and password emilyspass. Registration simulates creating a user, so use example details and sign in with the demo account afterwards. Internet access is required to authenticate and validate a restored session.

For iOS use macOS with Xcode and CocoaPods. Run npm ci, bundle install, then cd ios and bundle exec pod install. Return to the project root and run npm run ios.

## Account flow

App.tsx restores a session or shows the auth form. AuthScreen.tsx handles form state and user feedback. The auth API module calls POST /auth/login, GET /auth/me and POST /users/add on DummyJSON. The session module stores the access token with react-native-keychain. A successful login opens a small personalised Home screen. Logout clears the credential. Expired sessions require a fresh login. Transient restoration errors allow retry.

## Design decisions to review for your final README

- Registration and login share the same field components. Registration has stronger input requirements. Login accepts an existing account's password as entered.
- The token goes into platform-backed credential storage. Only a name and ID reach the signed-in UI.
- The app reports success only after secure storage succeeds. A temporary connection failure during startup preserves the token for retry.

## Checks

    npm run typecheck
    npm run lint
    npm test -- --runInBand
    git log --oneline --reverse

On your phone, try an empty submission, a wrong password, simulated registration and a valid login. Force-close and reopen within an hour and check that the name returns. Log out and reopen again. Test large text and the keyboard on your smallest target screen.

## Next milestone

Add typed React Navigation with Home and Favourites tabs and recipe details by ID. Use Redux Toolkit and RTK Query with TheMealDB for recipe discovery. Store favourites, private kitchen notes and app-owned photos on the device per user. These features are planned. Continue with feature-based commits as you implement them.

## Services

- DummyJSON auth documentation: https://dummyjson.com/docs/auth
- Simulated registration: https://dummyjson.com/docs/users
- Recipe API for Part 2: https://www.themealdb.com/api.php
