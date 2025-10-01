# Device Dashboard

A cross-platform mobile application built with React, Vite, and Capacitor that displays device information, network status, and provides sharing capabilities.

## Features

- **Device Information**: Display device details using Capacitor Device API
- **Network Status**: Monitor network connectivity and status
- **Share Functionality**: Share content using native device sharing
- **Cross-Platform**: Runs on both Android and iOS
- **Fast Development**: Built with Vite for lightning-fast development

## Tech Stack

- **Frontend**: React 19.1.1 + Vite
- **Mobile Framework**: Capacitor 7.4.3
- **Styling**: CSS
- **Build Tool**: Vite
- **Linting**: ESLint

## Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn**
- **Java 17** (for Android development)
- **Android SDK** (for Android builds)
- **Android Studio** (recommended for Android development)
- **Xcode** (for iOS development - macOS only)

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/iamwind-dev/device-dashboard
   cd device-dashboard
   ```
2. **Install dependencies**

   ```bash
   npm install
   ```
3. **Install Capacitor CLI globally (if not already installed)**

   ```bash
   npm install -g @capacitor/cli
   ```

## Development

### Web Development

Run the app in your browser for development:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

Build the web version:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Mobile Development

### Android

1. **Build the web app first**

   ```bash
   npm run build
   ```
2. **Sync with Capacitor**

   ```bash
   npx cap sync android
   ```
3. **Run on Android device/emulator**

   ```bash
   npx cap run android
   ```
4. **Open in Android Studio** (optional)

   ```bash
   npx cap open android
   ```
