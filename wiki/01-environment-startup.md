# Environment Startup

This page explains how to start the complete Exercise 5 environment.

## Prerequisites

Install:

- Git
- Docker Desktop
- Node.js and npm
- Expo Go or a supported mobile simulator

Verify:

```bash
git --version
docker --version
docker compose version
node --version
npm --version
```

## Clone the Repository

```bash
git clone https://github.com/AmitRothschild1/WOLT.git
cd WOLT
git switch EX-5
```

## Start the Backend Environment

From the repository root:

```bash
docker compose up --build -d
```

Verify:

```bash
docker compose ps
```

Expected services:

| Service | Description | Port |
|---|---|---:|
| `db` | MongoDB | 27017 |
| `ex2` | Exercise 2 recommendation server | 5555 |
| `ex3` | Node.js backend | 3000 |

View backend logs:

```bash
docker compose logs -f ex3
```

Stop the system:

```bash
docker compose down
```

## Verify the Backend

List restaurants:

```bash
curl http://localhost:3000/api/restaurants
```

Retrieve a restaurant menu:

```bash
curl http://localhost:3000/api/restaurants/1/products
```

## Seed Demo Data

With MongoDB running:

```bash
npm ci
npm run seed
```

Verify the seed result:

```bash
curl http://localhost:3000/api/restaurants
```

## MongoDB

MongoDB is available locally at:

```text
mongodb://localhost:27017/wolt
```

It can be inspected using MongoDB Compass.

View MongoDB logs:

```bash
docker compose logs db
```

## Start the React Native Application

In another terminal:

```bash
cd mobile
npm ci
npx expo start
```

If Expo has stale cached output:

```bash
npx expo start --clear
```

### Android Emulator

```bash
npm run android
```

The Android emulator normally uses:

```text
http://10.0.2.2:3000
```

### iOS Simulator

From the Expo terminal, press:

```text
i
```

The iOS simulator normally uses:

```text
http://localhost:3000
```

### Physical Device

A physical phone must use the development computer's local network IP.

On macOS:

```bash
ipconfig getifaddr en0
```

Test the address in the phone browser:

```text
http://MAC_IP:3000/api/restaurants
```

The phone and computer must use the same Wi-Fi network. Local-network permission must be enabled for Expo Go.

## Startup Evidence

Add the final Docker Compose screenshot here:

```markdown
![Docker Compose services running](images/docker-compose-running.png)
```

Add the final connected mobile home screenshot here:

```markdown
![Mobile application connected to backend](images/mobile-home.png)
```