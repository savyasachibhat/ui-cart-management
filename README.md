# Project 4 — State Management (Shopping Cart, Angular Signals)

A small storefront ("Indian Bazaar") with a product catalog and a shopping cart, built to show state management with Angular's own Signals primitives - `signal()`, `computed()`, and `effect()` - rather than a third-party library. The roadmap for this project explicitly allowed NgRx or Signals (Angular) / Redux Toolkit or Zustand (React); Signals was picked because it's the current, built-in answer and doesn't need an extra dependency to demonstrate the same ideas: a single source of truth, state derived automatically instead of recalculated by hand, and side effects that react to state changes. No backend - see "Why no backend" below.

## Try it

```
cd frontend
npm install
npm start
```

Add a few items, open the cart, try the promo code **DIWALI10** (10% off) or **FIRSTBUY** (15% off) - or something made up, to see the "not valid" message. Refresh the page: the cart survives (the promo code deliberately doesn't - see below).

## The two stores

**`CatalogStore`** - owns the product list and the current search/category/sort choices as signals. `filteredProducts` is a single `computed()` combining all three - change any one of them and it recalculates automatically. No component ever filters or sorts the list itself; they just read `filteredProducts()`.

**`CartStore`** - owns exactly one piece of real state: `items = signal<{ productId, quantity }[]>([])`. Everything else is derived:

```
items (signal)
  └─ lineItems (computed)       resolves each item's product + line total
       └─ subtotalInPaise (computed)
            └─ discountInPaise (computed)   driven by promoCode (signal) + a lookup table
                 └─ totalInPaise (computed)
  └─ itemCount (computed)
  └─ isEmpty (computed)
```

Nothing here is ever "kept in sync by hand" - there's no `updateTotal()` method that has to be remembered and called from five different places. Add an item, remove one, change a quantity, apply a promo code - the totals are just always correct because they're computed from the same source every time, not stored and updated separately.

**The one side effect**: an `effect()` in `CartStore`'s constructor writes `items()` to `localStorage` every time it changes - one line, and every single mutation method (`addItem`, `removeItem`, `updateQuantity`, `clearCart`) gets persistence for free, without any of them needing to call a `save()` function themselves. The promo code is deliberately *not* persisted - a quick demonstration that an `effect()` only reacts to the signals it actually reads inside it, not everything in the store.

## Why no backend

Same reasoning as projects 2 and 3: this is about *client-side state*, which doesn't need a server to show. The product catalog is static seed data; a real version of this would fetch it from an API, but the state-management code (the stores above) wouldn't change at all - `items` would still be the one real signal, everything else would still be `computed()` from it.

## Project layout

```
frontend/
  vendor/ui-kit/                    Vendored build output from Project 1 (Button, Card, Badge, Modal)
  src/app/
    core/
      models/                       Product, CartItem, Category
      data/products.data.ts         Static seed catalog (11 products, 4 categories)
      stores/
        catalog.store.ts            Search/category/sort signals + computed filteredProducts
        cart.store.ts                items signal + every computed total + the persistence effect
    features/
      catalog/                       product-list, product-card, catalog-filters
      cart/                          cart-panel, cart-item-row
    layout/app-shell/                 Header with cart badge, opens the cart in a ui-kit Modal
```

## Four real zoneless-Angular gotchas found across this portfolio so far

This project adds a new one on top of the three found in earlier projects - all four are worth knowing before writing Signals-based code (or tests for it) in this Angular version:

1. **(Project 1)** A test host component mutating a plain property doesn't reliably trigger `detectChanges()` - needs a real `signal()`.
2. **(Project 3)** `computed()` silently caches a `FormGroup.value` read forever, since `.value` isn't a signal - use a plain getter instead.
3. **(Project 3)** `fakeAsync()`/`tick()` throw immediately - they need `zone.js/testing`, which isn't installed.
4. **(This project) `effect()` doesn't flush synchronously the instant a signal changes.** A test that writes to a signal and immediately asserts on the `effect()`'s side effect (here, reading back from `localStorage`) will see the *old* state, because the effect is scheduled to run on the next tick, not immediately. Angular's `TestBed.flushEffects()` (now deprecated in favour of `TestBed.tick()`) forces pending effects to run synchronously - call it right after the signal write, before asserting on anything the effect was supposed to do.

## Tools, packages & software

**Software & runtime**

| Item | Version | Why it's used |
|---|---|---|
| Node.js / npm | Local dev | Runs the Angular CLI and dev server |
| Angular CLI | `22.3.x` | `signal()`, `computed()`, `effect()` - no extra state-management library |

**Packages**

| Package | Version | Why it's used |
|---|---|---|
| `ui-kit` | vendored from Project 1 | Button, Card, Badge, Modal - the cart opens in `ui-kit`'s Modal component |
| `@angular/cdk` | `^22.3.4` | Transitive dependency of `ui-kit`'s Modal (focus trapping) |

**Testing**

| Package | Version | Why it's used |
|---|---|---|
| `vitest` | `^5.0.0` | Runs both stores' tests, including the `TestBed.tick()`-flushed persistence test |

No permission-blocked tools on this project.

## What this project demonstrates

- A hand-rolled Signals store (the same shape NgRx's `signalStore()` formalizes, built from first principles here to show the underlying mechanism isn't magic)
- `computed()` chains - derived state built from other derived state, recalculating automatically
- `effect()` for a side effect (persistence) decoupled from every place that could trigger it
- A fourth genuine zoneless-Angular testing gotcha, on top of the three found earlier in this portfolio, each one documented honestly rather than smoothed over
- Reusing Project 1's `ui-kit` a third time (Button, Card, Badge, and for the first time, Modal) via the same vendoring pattern
