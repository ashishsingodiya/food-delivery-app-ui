# Food Delivery App UI

A modern food delivery mobile app built with **React Native** and **Expo SDK 55**. The UI is inspired by apps like Swiggy, Uber Eats, and Zomato, with a focus on clean layouts, reusable components, and a full navigation flow using **React Navigation** (not Expo Router).

This project uses mock data and local state—there is no real backend. Auth persists a dummy token via AsyncStorage for demo purposes.

## Demo

[![Food Delivery App UI Demo](https://img.youtube.com/vi/YXEAgP9Baqo/hqdefault.jpg)](https://youtu.be/YXEAgP9Baqo)

**Watch on YouTube:** [Food Delivery App UI Demo](https://youtu.be/YXEAgP9Baqo)

## Features

- **Onboarding & auth** — Onboarding, login, and sign-up screens with session persistence
- **Home** — Restaurant listings, category pills, promos, and search entry
- **Restaurant detail** — Menu browsing and add-to-cart
- **Cart** — Quantity controls, cart badge on the Orders tab
- **Search** — Browse and filter restaurants
- **Orders** — Order history UI
- **Profile drawer** — Profile, My Orders, Settings, Help, and logout
- **Deep linking** — `foodapp://restaurant/:id` opens a restaurant directly

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React Native 0.83, Expo SDK 55 |
| Language | TypeScript |
| Navigation | React Navigation 7 (Native Stack, Bottom Tabs, Drawer) |
| State | React Context API (`AuthContext`, `CartContext`) |
| Storage | AsyncStorage (auth token) |
| Styling | React Native `StyleSheet` API |

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [Bun](https://bun.sh/) or npm/yarn (project includes `bun.lock`)
- [Expo Go](https://expo.dev/go) on a physical device, or Xcode / Android Studio for simulators

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/ashishsingodiya/food-delivery-app-ui
   cd food-delivery-app-ui
   ```

2. **Install dependencies**

   ```bash
   bun install
   ```

   Or with npm:

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   bun start
   ```

   Or:

   ```bash
   npx expo start
   ```

4. **Run on a platform**

   | Command | Platform |
   |---------|----------|
   | `bun run ios` | iOS simulator / device |
   | `bun run android` | Android emulator / device |
   | `bun run web` | Web browser |

   Scan the QR code with Expo Go, or press `i` / `a` in the terminal for iOS / Android.

## Project Structure

```
food-delivery-app-ui/
├── App.tsx                 # Root providers + NavigationContainer
├── index.ts                # Entry point
├── app.json                # Expo config (scheme: foodapp)
├── assets/                 # Icons, splash, images
└── src/
    ├── components/         # Reusable UI (RestaurantCard, HomeHeader, etc.)
    ├── context/            # AuthContext, CartContext
    ├── data/               # Mock restaurants, orders, settings, etc.
    ├── navigation/         # Navigators, linking config
    └── screens/            # Screen components by feature
        ├── auth/
        ├── cart/
        ├── drawer/
        ├── home/
        ├── onboarding/
        ├── orders/
        ├── profile/
        ├── restaurant/
        └── search/
```

## Navigation

The app uses nested navigators:

```
RootNavigator
├── AuthNavigator (logged out)
│   ├── Onboarding
│   ├── Login
│   └── Signup
└── AppNavigator (logged in) — Bottom Tabs
    ├── HomeTab — Native Stack
    │   ├── Home
    │   ├── RestaurantDetail
    │   └── Cart
    ├── Search
    ├── Orders (cart badge)
    └── Profile — Drawer
        ├── ProfileHome
        ├── My Orders
        ├── Settings
        └── Help
```

Deep linking is configured in `src/navigation/linking.ts` with the `foodapp://` URL scheme.

## Data Models

Mock data lives under `src/data/`. Core shapes:

**Restaurant**

- `id`, `name`, `cuisine`, `rating`, `deliveryTime`, `deliveryFee`, `address`
- `images[]`, `menuItems[]`

**MenuItem**

- `id`, `name`, `description`, `price`, `isVeg`, `rating`, `images[]`

## Scripts

| Script | Description |
|--------|-------------|
| `start` | Start Expo dev server |
| `ios` | Start with iOS target |
| `android` | Start with Android target |
| `web` | Start with web target |

## Development Notes

- Navigation architecture is intentional—avoid swapping React Navigation for Expo Router.
- Prefer small, reusable components and separate style files where the codebase already does.
- UI work should target the requested screen only; avoid changing unrelated business logic.
- For Expo SDK 55 APIs, refer to the [Expo v55 docs](https://docs.expo.dev/versions/v55.0.0/).

## Related Files

- `AGENTS.md` — Contributor and AI agent guidelines for this repo
