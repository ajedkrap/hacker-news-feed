# Hacker News Feed

A two-screen React Native app that consumes the Hacker News Firebase API. Built for the AutomatedPros pre-interview assessment.

## Features

- Article list with pull-to-refresh
- Sort toggle (Top / New)
- Detail screen with share and bookmark actions
- Bookmarks persist across cold restarts
- Loading, error, and empty states
- Bonus: Bookmarks tab, debounced search, offline banner, skeleton loader

## Stack

- React Native 0.85.1, TypeScript
- React Navigation v7 (native-stack + bottom-tabs)
- Zustand for state; `persist` middleware for bookmark storage
- AsyncStorage pinned to v2 (v3 currently fails the Android Gradle build)
- `@react-native-vector-icons/material-design-icons`
- `@react-native-community/netinfo` for connectivity
- Jest + React Native Testing Library

## Requirements

- Node ≥ 22.11
- Xcode 15+ (iOS), Android Studio + API 34 (Android)
- CocoaPods via Bundler

## Running the app

```bash
npm install
bundle install                                  # first time only
cd ios && bundle exec pod install && cd ..

npm run ios
# or
npm run android
```

Metro starts automatically. If it doesn't, run `npm start` in another tab.

### Tests

```bash
npm test
```

## Project structure

Feature-first, not layer-first. Each feature owns its screens, hooks, components, and utils. Cross-feature code lives under `shared/`.

```
src/
├── features/
│   ├── articles/       # list + detail screens, ArticleCard, sort toggle, hooks
│   └── bookmarks/      # tab screen, store, BookmarkButton
├── shared/
│   ├── components/     # ErrorState, EmptyState, OfflineBanner
│   ├── services/       # Hacker News API client
│   ├── theme/          # typography + colors
│   └── types/          # Article, navigation param lists
├── navigation/         # root navigator
└── store/              # article store
```

## Architecture decisions

**Zustand over Redux Toolkit.** Two stores, no async thunks. Redux adds boilerplate the app doesn't need. `persist` handles bookmark storage in one line.

**Native-stack over JS stack.** Native-stack uses the platform's native navigator, so transitions and gestures come for free. Trade-off: less header customization, which this app doesn't need.

**Feature folders over type folders.** Type-based layouts (`/screens`, `/components`, `/hooks`) force every change to touch multiple folders. Feature folders keep each change local.

**Normalize at the API boundary.** The raw Hacker News item has optional `url`, no `domain`, and includes non-story types. `toArticle()` in [api.ts](src/shared/services/api.ts) filters and maps once so the rest of the app works with a clean `Article` type.

**Parallel fetch.** Top-stories returns IDs only; each item is a separate request. `Promise.all` over the first N IDs replaces N sequential calls with one round trip.

**Typography in a theme file.** All sizes and weights live in `shared/theme/typography.ts`. One source of truth for future design changes.

**Cross-platform fonts.** iOS resolves fonts by PostScript name, Android by filename. `Platform.select` inside the theme exposes a single `fontFamily` string that maps correctly on each platform.

## Trade-offs and next steps

- **No caching layer.** Every refresh hits the network. React Query would give instant re-entry and offline reads. Skipped to keep dependencies minimal.
- **Coarse error handling.** One retry screen covers every failure mode. A production app would separate no-connection, 5xx, and deleted-item cases.
- **Client-side search only.** Filters the already-loaded list. Next step is the Algolia HN search endpoint.
- **Targeted test coverage.** Tests cover time formatting, domain parsing, and the article card render/press path. Screen-level tests for the three UI states are the next addition.
- **No error boundary.** A navigator-level boundary would prevent a render crash from taking the whole app down.
- **Accessibility is minimal.** Icon buttons have labels; that's it. Not production-ready.

---

## Technical Q&A

### 1. Old architecture (Bridge) vs new architecture (JSI / Fabric / TurboModules)

The old architecture routed every JS ↔ native call through an async, JSON-serialized bridge. Every call was async, even trivially synchronous ones, and all payloads had to be JSON. Under load the bridge became a bottleneck and a common source of jank.

JSI replaces the bridge with a C++ interface. JS can call native synchronously and pass native references (via `HostObject`) instead of copying JSON. TurboModules build on JSI to lazy-load native modules and expose typed methods. Fabric is the new renderer and commits UI updates on the UI thread, which lets JS measure layout without a round trip.

Net effect: fewer async hops, smaller payloads, lazy native module init, and primitives like Reanimated 3 worklets become possible. The cost is legacy native modules that haven't migrated and an added codegen step in the build.

### 2. A FlatList is janky during scroll. How do you diagnose it?

Start with the Perf Monitor. If JS FPS drops, the cause is render work. If UI FPS drops, it's layout, shadow thread, or image decoding.

Then walk a checklist:

- **Stable `keyExtractor`.** If keys change between renders, rows remount. Use a real id, not the index.
- **Stable `renderItem`.** Inline `renderItem={({item}) => ...}` allocates a new function every render and defeats memoization. Hoist it or wrap in `useCallback`.
- **`React.memo` on the row.** With stable props, memoized rows skip re-rendering.
- **`getItemLayout` for fixed-height rows.** Lets FlatList skip measurement and jump to offsets.
- **Images.** Large remote images decoded on the main thread kill UI FPS. Use `FastImage`, set explicit dimensions, and cache.
- **Window props.** Tune `windowSize`, `initialNumToRender`, `maxToRenderPerBatch`, and `removeClippedSubviews` based on list length and scroll speed.

If it still janks, the Hermes sampling profiler (or Flipper's React profiler) shows what's actually re-rendering and why.

### 3. When do `useCallback` and `useMemo` actually help?

Only when a specific consumer cares about referential identity. Three real cases:

1. The value is a dependency of another hook (`useEffect`, `useMemo`) and re-running that hook every render would be wrong or expensive.
2. The value is passed to a `React.memo`'d child and you want the child to skip re-rendering when its other props haven't changed.
3. The value is a FlatList prop like `renderItem` or `keyExtractor` where identity changes trigger extra work.

Outside those cases the hooks cost more than they save — you pay for the bookkeeping and dep comparison and no consumer benefits. Wrapping everything is a net slowdown and invites stale-closure bugs when dep arrays drift.

Rule of thumb: add it only when you can name the consumer that benefits.

### 4. How do you choose a state management approach?

I evaluate each piece of state on four axes:

- **Lifetime.** One render, until navigation, until app restart?
- **Scope.** One component, a subtree, or the whole app?
- **Source.** Derived from props, from the server, or owned by the client?
- **Write frequency.** Read-mostly config vs per-keystroke updates?

That maps to:

- `useState` / `useReducer` for local UI state (form inputs, toggles).
- Context for low-frequency shared state (theme, auth user). Not for high-frequency state — every consumer re-renders.
- Zustand / Jotai / Redux Toolkit for app-wide client state. Zustand when logic is simple and boilerplate matters. Redux Toolkit for strict action logs or time-travel debugging.
- React Query / SWR for server state: dedup, cache, background refetch, stale-while-revalidate. Hand-rolling these is where most RN apps accumulate bugs.

For this app: articles are server state (Zustand kept deps small; React Query would be better), bookmarks are persisted client state (Zustand + persist), sort toggle is local UI state.

### 5. How would you design offline-first?

Four concerns:

1. **Reads work offline.** Every fetch writes to a local cache (MMKV, SQLite, or a React Query persister). The UI reads from the cache first and treats the network as a background refresher. The user sees something even on a cold launch with no network.
2. **Writes are queued.** Mutations go into a local queue, apply to the cache optimistically, and replay against the server when connectivity returns. The user never waits on a spinner for their own write.
3. **Conflict resolution is a product decision.** Last-write-wins is fine for single-user data. Multi-user data needs server-side merging, CRDTs, or a conflict UI — pick one and own it.
4. **Connectivity is a signal, not a gate.** `NetInfo` feeds a global online flag that drives the banner, disables network-only actions, and kicks the mutation queue when it flips back. The UI isn't blocked on it — cached reads can still be valid.

In this app the shape is smaller: bookmarks are the only persisted write and they're local-only, so `persist` covers it. A real product needs the cache and queue layered on top.
