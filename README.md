<div align="center">

# 🏋️‍♂️ Increment Fitness App

**A modern React Native & Expo fitness tracking application showcasing nested navigation (Stack, Drawer, and Bottom Tabs) and conditional authentication flows.**

[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactnative.dev/)
[![React](https://img.shields.io/badge/React-19.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![React Navigation](https://img.shields.io/badge/React%20Navigation-v7-6B52AE?style=for-the-badge&logo=react&logoColor=white)](https://reactnavigation.org/)
[![VS Code](https://img.shields.io/badge/VS%20Code-Ready-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white)](https://code.visualstudio.com/)

</div>

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🧭 UML & Architecture Diagrams (Mermaid)](#-uml--architecture-diagrams-mermaid)
- [📁 Project Structure](#-project-structure)
- [💻 VS Code Setup Guide](#-vs-code-setup-guide)
- [🚀 Beginner Step-by-Step Guide (From Scratch on PC)](#-beginner-step-by-step-guide-from-scratch-on-pc)
- [📱 Expected Results & Screenshots](#-expected-results--screenshots)
- [🛠️ Troubleshooting](#️-troubleshooting)

---

## ✨ Features

- 🔐 **Conditional Authentication Flow**: Switches cleanly between `LoginScreen` and the main application via `isSignedIn` state in `App.js`.
- 🧭 **3-Level Nested Navigation**:
  - **Native Stack** (`App.js`): Manages Auth (`Login`), the main `Application` shell, and `ExerciseDetails`.
  - **Drawer Navigator** (`AppDrawer.js`): Side menu switching between `Home` (`MainTabs`) and `Settings`.
  - **Bottom Tab Navigator** (`MainTabs.js`): Quick switching between `Journal`, `My Routines`, and `Profile`.
- 🎨 **Modern Athletic UI/UX**: Centralised Slate & Emerald theme (`constants/theme.js`), `@expo/vector-icons`, muscle-group filter pills, interactive set checkboxes, and grouped settings switches.
- 🌐 **Cross-Platform**: Runs on **PC Web Browser**, **Android/iOS Simulators**, and **Physical Phones** via Expo Go.

---

## 🧭 UML & Architecture Diagrams (Mermaid)

### 1. Navigation Architecture Flowchart

```mermaid
flowchart TD
    A["App.js (NavigationContainer + Native Stack)"] -->|isSignedIn == false| B["LoginScreen (Sign In)"]
    A -->|isSignedIn == true| C["Application (AppDrawer)"]
    A -->|isSignedIn == true| D["ExerciseDetailsScreen"]

    C -->|Drawer: Home| E["MainTabs (Bottom Tab Navigator)"]
    C -->|Drawer: Settings| F["SettingsScreen"]

    E -->|Tab 1| G["JournalScreen"]
    E -->|Tab 2| H["RoutinesScreen"]
    E -->|Tab 3| I["ProfileScreen"]

    G -->|Tap Exercise Card| D
    I -->|Tap Sign Out| B
```

### 2. Component & Data UML Class Diagram

```mermaid
classDiagram
    class App {
        -boolean isSignedIn
        +render() NavigationContainer
    }
    class AppDrawer {
        +onLogout()
        +render() DrawerNavigator
    }
    class MainTabs {
        +onLogout()
        +render() BottomTabNavigator
    }
    class LoginScreen {
        +onLogin()
    }
    class JournalScreen {
        -string selectedFilter
        +navigateToDetails(exerciseId, name)
    }
    class ExerciseDetailsScreen {
        -boolean[] completedSets
        +toggleSet(index)
    }
    class RoutinesScreen
    class ProfileScreen {
        +onLogout()
    }
    class SettingsScreen {
        -boolean useKg
        -boolean restTimer
        -boolean notifications
    }
    class ExerciseData {
        +number id
        +string name
        +string muscleGroup
        +string equipment
        +number targetSets
        +string targetReps
        +string lastWeight
        +string difficulty
        +string tips
    }

    App --> LoginScreen : renders when signed out
    App --> AppDrawer : renders when signed in
    App --> ExerciseDetailsScreen : stack route
    AppDrawer --> MainTabs : Home
    AppDrawer --> SettingsScreen : Settings
    MainTabs --> JournalScreen : Tab
    MainTabs --> RoutinesScreen : Tab
    MainTabs --> ProfileScreen : Tab
    JournalScreen ..> ExerciseData : reads
    ExerciseDetailsScreen ..> ExerciseData : looks up by id
```

### 3. User Flow Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant Login as LoginScreen
    participant App as App.js (Stack)
    participant Journal as JournalScreen
    participant Details as ExerciseDetailsScreen
    participant Profile as ProfileScreen

    User->>Login: Tap "Sign In (Demo)"
    Login->>App: onLogin() -> setIsSignedIn(true)
    App->>Journal: Mount AppDrawer -> MainTabs -> Journal
    User->>Journal: Tap an exercise (e.g., Front Squat)
    Journal->>Details: navigation.navigate("ExerciseDetails", { exerciseId, name })
    User->>Details: Tap sets to mark complete
    User->>Profile: Switch to Profile tab & tap "Sign Out"
    Profile->>App: onLogout() -> setIsSignedIn(false)
    App->>Login: Redirect to LoginScreen
```

---

## 📁 Project Structure

```text
Increment-Fitness-App/
├── README.md
└── increment-fitness-app/
    ├── App.js                         # Entry point (gesture-handler + Root Stack)
    ├── app.json                       # Expo app configuration
    ├── index.js                       # Expo root component registration
    ├── package.json                   # Dependencies & npm scripts
    ├── constants/
    │   └── theme.js                   # Shared COLORS and SHADOWS tokens
    ├── data/
    │   └── exercises.js               # Exercise dataset (id, name, muscleGroup, tips...)
    ├── navigation/
    │   ├── AppDrawer.js               # Drawer Navigator (Home & Settings)
    │   └── MainTabs.js                # Bottom Tabs (Journal, Routines, Profile)
    └── screens/
        ├── LoginScreen.js             # Demo authentication screen
        ├── JournalScreen.js           # Exercise list, session summary & muscle filters
        ├── ExerciseDetailsScreen.js   # Exercise metrics, interactive sets & form cue
        ├── RoutinesScreen.js          # Structured workout split cards
        ├── ProfileScreen.js           # Athlete stats & Sign Out button
        └── SettingsScreen.js          # App preferences with interactive switches
```

---

## 💻 VS Code Setup Guide

If you are new to React Native development, **Visual Studio Code (VS Code)** is the recommended editor.

### 1. Open the Project in VS Code
1. Download and install [Visual Studio Code](https://code.visualstudio.com/).
2. Open VS Code, go to **File → Open Folder...** and select the `increment-fitness-app` folder.

### 2. Recommended VS Code Extensions
Open the **Extensions** panel (`Ctrl + Shift + X` on Windows/Linux, `Cmd + Shift + X` on macOS) and install:

| Extension | Purpose |
| :--- | :--- |
| **Expo Tools** (`expo.vscode-expo-tools`) | Autocomplete & debugging for `app.json` and Expo projects |
| **ES7+ React/Redux/React-Native snippets** (`dsznajder.es7-react-js-snippets`) | Fast React Native component snippets (`rnfe`, `rnf`) |
| **Prettier - Code formatter** (`esbenp.prettier-vscode`) | Automatic code formatting on save |
| **Path Intellisense** (`christian-kohler.path-intellisense`) | Autocomplete for relative file imports (`../screens/...`) |
| **Markdown Preview Mermaid Support** (`bierner.markdown-mermaid`) | Renders the Mermaid UML diagrams inside this `README.md` |

### 3. Essential VS Code Shortcuts
- **Open Integrated Terminal**: ``Ctrl + ` `` (or **Terminal → New Terminal**).
- **Quick Open File**: `Ctrl + P` then type a file name (e.g., `JournalScreen.js`).
- **Format Document**: `Shift + Alt + F` (Windows) / `Shift + Option + F` (macOS).
- **Preview `README.md` (with Mermaid UML)**: Open `README.md` and press `Ctrl + Shift + V`.

---

## 🚀 Beginner Step-by-Step Guide (From Scratch on PC)

Follow these steps to recreate and run this project on your own PC.

### Step 1: Install Prerequisites
1. **Node.js (LTS)**: Download and install from [nodejs.org](https://nodejs.org/). Verify in a terminal:
   ```bash
   node -v
   npm -v
   ```
2. **Git** *(optional, for cloning)*: Download from [git-scm.com](https://git-scm.com/).
3. **Expo Go** *(optional, for testing on your phone)*: Install **Expo Go** from the Google Play Store or Apple App Store.

### Step 2: Create the Expo Project
Open your terminal and run:
```bash
npx create-expo-app@latest increment-fitness-app --template blank
cd increment-fitness-app
```

### Step 3: Install Navigation, Icons & Web Dependencies
Install React Navigation packages:
```bash
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/drawer @react-navigation/bottom-tabs
```

Install Expo-compatible native modules, icons, and web support:
```bash
npx expo install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated @expo/vector-icons react-dom react-native-web @expo/metro-runtime
```

> **Important**: `import 'react-native-gesture-handler';` must always be the **very first line** of `App.js`.

### Step 4: Create the Project Folders & Files
Inside `increment-fitness-app/`, create the folders `constants/`, `data/`, `navigation/`, and `screens/`, then add the files shown in the [Project Structure](#-project-structure) section.

### Step 5: Run the App on Your PC or Phone

#### Option A: Open directly in your PC Web Browser (Fastest)
```bash
npx expo start --web -c
```
Your browser will open automatically at `http://localhost:8081`.

#### Option B: Open on Your Phone with Expo Go
```bash
npx expo start -c
```
Scan the QR code in the terminal with **Expo Go**.

> **Tip for Windows / School Wi-Fi**: If your phone gets stuck on a blank screen or fails to connect, your firewall or Wi-Fi is blocking port `8081`. Run with **tunnel mode** instead:
> ```bash
> npx expo start --tunnel -c
> ```

#### Option C: Open in Android Emulator (PC)
Start your Android Virtual Device in Android Studio, then run `npx expo start -c` and press **`a`** in the terminal.

---

## 📱 Expected Results & Screenshots

When running the app, you can test the complete user journey across all 6 screens:

| Screen | What You Should See & Test | Screenshot Preview |
| :--- | :--- | :--- |
| **1. Login Screen** | Brand badge (`INCREMENT`), pre-filled demo credentials, and **Sign In (Demo)** button. | *Add `login.png` or capture from `localhost:8081`* |
| **2. Journal Screen** | Dark summary card (`Strength & Hypertrophy`), filter pills (`All`, `Legs`, `Arms`), and exercise cards. | *Add `journal.png` or capture from `localhost:8081`* |
| **3. Exercise Details** | Tapping any exercise opens its details, target sets/reps, interactive set checkboxes, and **Form Cue**. | *Add `details.png` or capture from `localhost:8081`* |
| **4. Routines Screen** | Bottom tab **My Routines** displaying structured workout splits with duration & level tags. | *Add `routines.png` or capture from `localhost:8081`* |
| **5. Drawer & Settings** | Top-left menu icon opens the **Drawer**; tapping **Settings** shows interactive `Switch` toggles. | *Add `settings.png` or capture from `localhost:8081`* |
| **6. Profile Screen** | Bottom tab **Profile** showing athlete stats (`28 Workouts`, `6 d Streak`) and **Sign Out** button. | *Add `profile.png` or capture from `localhost:8081`* |

> **How to add your own screenshots**: Run `npx expo start --web -c`, press `F12` in Chrome/Edge and toggle the **Device Toolbar** (`Ctrl + Shift + M`) to preview in mobile size (e.g., iPhone 14 / Pixel 7), save screenshots into `docs/screenshots/`, and link them in the table above using `![Login](docs/screenshots/login.png)`.

---

## 🛠️ Troubleshooting

- **Blank screen on phone / Network error**: Use `npx expo start --tunnel -c` to bypass Windows Firewall or public Wi-Fi restrictions.
- **Metro cache issues after editing files**: Always restart with `-c` (`npx expo start -c`) to clear the bundler cache.
- **Drawer crash on startup**: Verify `import 'react-native-gesture-handler';` is on line 1 of `App.js`.
