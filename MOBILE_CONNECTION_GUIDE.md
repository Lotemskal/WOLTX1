# How to Connect to the Mobile App

This guide explains how to run the WOLT mobile app on an Android emulator.

## What You Need

Install these programs before you start:

- Node.js and npm
- Docker Desktop
- Android Studio
- An Android emulator, such as Pixel 6

The mobile app uses Expo Go. Expo will install or open Expo Go on the emulator.

## 1. Start Docker Desktop

Open Docker Desktop and wait until it is ready.

## 2. Start the Backend

Open PowerShell in the project folder and enter the `WOLT` folder:

```powershell
cd .\WOLT
docker compose up --build
```

Keep this PowerShell window open.

The backend should be available on:

```text
http://localhost:3000
```

You can test it in a browser:

```text
http://localhost:3000/api/restaurants
```

The Android emulator connects to the same backend through:

```text
http://10.0.2.2:3000/api
```

`10.0.2.2` is the Android emulator's special address for the host computer. Do not replace it with `localhost` when using the emulator.

## 3. Start the Android Emulator

1. Open Android Studio.
2. Open **Device Manager**.
3. Start the **Pixel 6** emulator.
4. Wait until the Android home screen is fully loaded.
5. Unlock the emulator if needed.

## 4. Check the Emulator Connection

Open a new PowerShell window and run:

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" devices
```

A working emulator should appear like this:

```text
List of devices attached
emulator-5554    device
```

If it says `offline`, see the troubleshooting section below.

## 5. Start the Mobile App

In a new PowerShell window, go from the project folder to the `mobile` folder:

```powershell
cd .\WOLT\mobile
```

Install the packages if this is the first run:

```powershell
npm install
```

Start the Android app:

```powershell
npm run android
```

Expo will start Metro Bundler and open the app in the emulator. Keep this PowerShell window open while using the app.

An address similar to this may appear:

```text
exp://172.x.x.x:8081
```

This is the Expo development address. It is created automatically. You normally do not need to type or send it anywhere.

## 6. Use the App

When the app opens:

1. Register a new user, or log in with an existing user.
2. Open the restaurant list.
3. Select a restaurant and view its products.
4. Add products to the cart and create an order.

### Search and filter restaurants

On the Discovery screen, type in the search box to find restaurants by name, category, description, or address. Dish names and descriptions are also searchable. Use the category buttons to show Italian, Japanese, burger, or healthy restaurants. Clear the search and select **All** to show the full restaurant list.

The Docker backend must stay running while you use the app.

## Troubleshooting

### `adb` is not recognized

Use the full ADB path:

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" devices
```

To make `adb` available in the current PowerShell window, run:

```powershell
$env:Path += ";$env:LOCALAPPDATA\Android\Sdk\platform-tools"
```

### The emulator is `offline`

Run:

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" kill-server
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" start-server
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" devices
```

If it is still offline:

1. Close the emulator.
2. Open Android Studio and go to **Device Manager**.
3. Open the menu next to Pixel 6.
4. Select **Cold Boot Now**.
5. Wait for Android to load fully.
6. Run the `devices` command again.

If this still does not work, use **Wipe Data** in Device Manager and restart the emulator. Wipe Data removes the emulator's saved data.

### Expo starts, but the app does not open

Make sure `adb devices` shows the emulator as `device`, and then run:

```powershell
npm run android
```

If Metro Bundler is already running, press `a` in its PowerShell window to open the Android app.

### The app opens, but no data appears

Check these items:

1. Docker Desktop is running.
2. `docker compose up --build` is still running in the `WOLT` folder.
3. `http://localhost:3000/api/restaurants` works in the computer's browser.
4. The mobile API address is `http://10.0.2.2:3000/api`.

### Port 3000 or 8081 is already in use

Close old backend or Expo processes, and then start the project again. Only one process should use each port.

## Quick Start Summary

Use three windows:

1. **Docker/backend:** Run `docker compose up --build` in `WOLT`.
2. **Android emulator:** Start Pixel 6 and wait until it is ready.
3. **Mobile app:** Run `npm run android` in `WOLT\mobile`.
