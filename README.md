# 📇 ProfileCardApp - Dynamic & Themed Profile Interface

**ProfileCardApp** is an advanced, highly interactive mobile application developed with **React Native (Expo)**. It showcases an elegant list of professional profiles, demonstrating proficiency in dynamic theming (Dark/Light mode), layout animations, custom typography, and responsive design principles.

---

## 🚀 Project Purpose

The primary goal of this project is to build a robust and visually appealing user interface that adapts to user preferences and device sizes. Moving beyond static lists, this app focuses on:
* **Theming:** A fully integrated Light and Dark mode that dynamically updates the entire UI without needing a reload.
* **Fluid Interactivity:** Expandable cards with smooth layout animations to reveal more information without cluttering the initial view.
* **Responsive Architecture:** Adapting component dimensions based on the device's screen width (e.g., scaling gracefully on tablets).

---

## 🛠️ Tech Stack & Architecture

This project employs a well-structured **Component-Based Architecture** and utilizes the following key technologies:

### 1. Core Framework & UI
* **React Native (Expo SDK 54):** Used for building the cross-platform application.
* **Expo Fonts:** Implemented to integrate custom typography (`Montserrat` and `MontserratBold`) for a unique, polished brand identity across all platforms.

### 2. Design System & Theming
* **Centralized Theme Engine (`theme.js`):** * *Purpose:* To maintain a single source of truth for the app's design language.
    * *Logic:* Colors (light/dark dictionaries), spacing, border radii, and font families are exported as constants. This prevents magic numbers and hardcoded colors, making global UI changes instantaneous.

### 3. State Management & Animations
* **React Hooks (`useState`, `useWindowDimensions`):** Manages local states for theme toggling, like/follow button interactions, and responsive width calculations.
* **`LayoutAnimation`:** Used to animate the expansion and collapse of the profile bio sections, providing a smooth, native-feeling transition rather than abrupt visual jumps.

---

## 📱 Key Features

### ✅ Dynamic Light/Dark Mode
Users can toggle between Light and Dark themes using a floating action button. The state change is instantly propagated through the `currentTheme` prop to all child components, updating backgrounds, text colors, and the native `StatusBar`.

### ✅ Expandable Bio Sections (Accordion Style)
Instead of overwhelming the user with text, each profile card features a "View Bio" / "Hide Bio" toggle. Leveraging `LayoutAnimation`, the card seamlessly resizes to reveal or hide the user's detailed biography.

### ✅ Responsive Layout Adjustments
By utilizing the `useWindowDimensions` hook, the app detects if it's running on a large screen (width > 500px). If so, it restricts the profile cards to a maximum width (e.g., 60%), preventing them from stretching awkwardly on iPads or desktop web views.

### ✅ Interactive Social Actions
Each card includes independent "Like" and "Follow" buttons with visual feedback and state toggling, logging the specific user interactions to the console.

---

## 💡 Challenges & Solutions

During development, several platform-specific UI challenges were addressed:

### 1. Enabling LayoutAnimations on Android
* **Challenge:** `LayoutAnimation` works out-of-the-box on iOS, but on Android, expanding the bio section causes instantaneous, jarring layout changes.
* **Solution:** I implemented a platform check (`Platform.OS === 'android'`) within the `ProfileCard` component and explicitly enabled the experimental UIManager flag (`UIManager.setLayoutAnimationEnabledExperimental(true)`). This ensured smooth animations on both operating systems.

### 2. Preventing Font Loading Errors (FOUC)
* **Challenge:** Attempting to render text with custom fonts before the font files are fully loaded into the device memory causes crashes or fallback fonts to appear.
* **Solution:** Used the `useFonts` hook in `App.js` and added an early return (`if (!fontsLoaded) return null;`). This ensures the `ProfileScreen` is only mounted once the typography assets are completely ready.

---

## 📂 Project Structure

```bash
ProfileCardApp/
├── assets/              # Splash screens, icons, and custom fonts (Montserrat)
├── src/      
│   ├── components/      
│   │   └── ProfileCard.js   # Reusable, expandable profile card component
│   ├── screens/      
│   │   └── ProfileScreen.js # Main screen managing the FlatList and Theme state
│   └── theme.js             # Global design system (Colors, Spacing, Fonts)
├── App.js               # Entry point & Font Loading
├── app.json             # Expo configuration
└── package.json
```

---

## 🚀 How to Set Up and Run the Project
Please follow these instructions to run the application on your local machine.

## 1. Prerequisites

Node.js: (Version 18 or higher)

Expo Go App: Installed on your physical mobile device.

## 2. Installation Steps

### Step 1: Clone the Repository
```bash
git clone [https://github.com/YOUR_GITHUB_USERNAME/ProfileCardApp.git](https://github.com/YOUR_GITHUB_USERNAME/ProfileCardApp.git)
cd ProfileCardApp
```

### Step 2: Install Dependencies
```bash
npm install
```

## 3. Running the Application

### Step 3: Start the Server
```bash
npx expo start
```

### Step 4: Launch on Your Device
Scan the QR code displayed in your terminal using the Expo Go app (Android) or your default Camera app (iOS).
