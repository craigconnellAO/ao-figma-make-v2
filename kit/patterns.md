# AO Page Patterns

> Multi-component recipes for the screens designers build most often. Use these as the structural starting point — they encode the right component order, hierarchy, and breakpoints. Adapt the content, keep the structure.

Patterns covered:

1. [Sign in](#1--sign-in)
2. [Validated form](#2--validated-form-eg-delivery-check)
3. [Product detail page (PDP)](#3--product-detail-page-pdp)
4. [Basket / order summary](#4--basket--order-summary)
5. [Modal confirmation](#5--modal-confirmation)
6. [Empty state](#6--empty-state)
7. [Order confirmation](#7--order-confirmation)
8. [Category / product listing](#8--category--product-listing)
9. [Account dashboard](#9--account-dashboard)
10. [Checkout flow](#10--checkout-flow)

All patterns assume the `:root` block from `tokens.md` and the typography setup from `typography.md` are present.

---

## Header Selection Guide

Every page starts with a header. Use the blueprint from `kit/components.md` §14 — never invent a custom header.

| Page type | Header variant | Notes |
|---|---|---|
| Homepage, PDP, category listing, search results | **Core Site Header** | Full mobile + desktop with search, categories, proposition bar |
| Account dashboard, order history, saved items | **Core Site Header** | Same as above |
| Sign in, registration | **Core Site Header** | User needs access to search/navigation |
| Checkout (delivery, contact, payment) | **Checkout Header** | Simplified — logo + phone info + basket. No search, no categories. |
| Order confirmation | **Checkout Header** | Keep the focused, distraction-free feel post-purchase |
| Basket page | **Basket Header** | Like checkout but adds Account icon |

**Key rules:**
- The checkout header exists to reduce distractions — don't add search or categories back.
- The core header has both mobile and desktop variants in the same `<header>` element; CSS handles responsive show/hide at 991px.
- Always include the green accent bar (`.nav-accent`) on both variants.
- Sticky positioning (`position: sticky; top: 0; z-index: 20`) on all variants.

---

## 1 · Sign in

Single-column, centred, max 420px. One primary CTA, one secondary route.

```html
<main style="max-width: 420px; margin: 4rem auto; padding: 0 1rem;">
  <div style="text-align:center; margin-bottom: 2rem;">
    <h1 class="t-display" style="margin-bottom: 0.5rem;">Sign in to your account</h1>
    <p class="t-body t-secondary">Use your email to track orders, save addresses, and check your delivery slots.</p>
  </div>

  <div class="card card-raised" style="display:flex; flex-direction:column; gap: 1rem;">
    <div class="field" data-aods="field">
      <label class="field-label" for="signin-email">Email address</label>
      <input class="field-input" id="signin-email" type="email" autocomplete="email">
    </div>

    <div class="field" data-aods="field">
      <label class="field-label" for="signin-password">Password</label>
      <input class="field-input" id="signin-password" type="password" autocomplete="current-password">
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; font-size: 0.875rem;">
      <label style="display:flex; gap:0.5rem; align-items:center;">
        <input type="checkbox"> Stay signed in
      </label>
      <a href="#" class="t-link">Forgotten password?</a>
    </div>

    <button class="btn btn-primary btn-full" data-aods="button">Sign in</button>
  </div>

  <p style="text-align:center; margin-top: 1.5rem;" class="t-body-sm">
    New to AO? <a href="#" class="t-link">Create an account</a>
  </p>
</main>
```

**Rules:** primary CTA is full-width on a focused single-task screen. "Forgotten password?" is a `t-link`, not a button — it's a navigation, not an action.

---

## 2 · Validated form (e.g. delivery check)

The canonical validated-form pattern: helper text by default, switch to error/success when the user submits.

```html
<div class="card card-raised" data-aods="card" style="max-width: 480px;">
  <h3 class="t-title" style="margin-bottom: 1.25rem;">Check delivery to your postcode</h3>

  <div class="field" style="margin-bottom: 1rem;">
    <label class="field-label" for="postcode">Postcode</label>
    <input class="field-input" id="postcode" type="text" placeholder="e.g. M1 1AA" autocomplete="postal-code">
    <p class="field-msg is-helper">We deliver to all UK mainland postcodes.</p>
  </div>

  <div class="field" style="margin-bottom: 1rem;">
    <label class="field-label" for="email">Email for delivery updates</label>
    <input class="field-input is-success" id="email" type="email" value="craig@example.com">
    <p class="field-msg is-success"><i class="ico ico-tick" aria-hidden="true"></i> Valid email address.</p>
  </div>

  <div class="field" style="margin-bottom: 1.5rem;">
    <label class="field-label" for="phone">Phone number</label>
    <input class="field-input is-error" id="phone" type="tel" value="0777" aria-invalid="true" aria-describedby="phone-msg">
    <p class="field-msg is-error" id="phone-msg">Enter a valid UK mobile or landline number.</p>
  </div>

  <button class="btn btn-primary btn-full" data-aods="button">Check availability</button>
</div>
```

**Rules:** helper text by default, validation states only after the user has interacted. One Notice above the form for global errors (e.g. server-side). One primary CTA at the bottom.

---

## 3 · Product detail page (PDP)

Two-column on desktop (image pane + details), single-column on mobile. Specs and reviews live in tabs or accordions below the fold.

```html
<nav aria-label="Breadcrumb" data-aods="breadcrumb" style="margin-bottom: 1.5rem;">
  <ol class="crumb">
    <li><a href="/">Home</a><span class="crumb-sep" aria-hidden="true">›</span></li>
    <li><a href="/appliances">Appliances</a><span class="crumb-sep" aria-hidden="true">›</span></li>
    <li><span aria-current="page">Washing machines</span></li>
  </ol>
</nav>

<section style="display:grid; grid-template-columns: 480px 1fr; gap: 3rem; align-items:start;">
  <!-- Image pane -->
  <div class="card" style="aspect-ratio: 1; padding: 0; display:flex; align-items:center; justify-content:center;">
    <img src="…" alt="Bosch Series 6 washing machine" style="max-width:80%; max-height:80%;">
  </div>

  <!-- Detail pane -->
  <div style="display:flex; flex-direction:column; gap: 1.25rem;">
    <div>
      <span class="tag tag-highlight" data-aods="tag">New</span>
      <span class="tag tag-success" data-aods="tag">In stock</span>
    </div>

    <h1 class="t-display">Bosch Series 6 9kg Washing Machine</h1>

    <div style="display:flex; align-items:baseline; gap: 0.75rem;">
      <span class="t-display-lg" style="font-size: 2rem;">£549</span>
      <span class="t-body t-secondary" style="text-decoration: line-through;">£599</span>
      <span class="tag tag-error" data-aods="tag">Save £50</span>
    </div>

    <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap: 0.5rem;">
      <li><i class="ico ico-tick" aria-hidden="true"></i> Free delivery tomorrow</li>
      <li><i class="ico ico-tick" aria-hidden="true"></i> 2-year AO guarantee included</li>
      <li><i class="ico ico-tick" aria-hidden="true"></i> Recycle your old appliance for £25</li>
    </ul>

    <div style="display:flex; gap: 1rem; align-items:center;">
      <span class="t-body-sm t-secondary">Quantity</span>
      <div class="qty-control" data-aods="quantity">
        <button class="qty-btn" aria-label="Decrease">−</button>
        <span class="qty-val">1</span>
        <button class="qty-btn" aria-label="Increase">+</button>
      </div>
    </div>

    <button class="btn btn-primary btn-lg btn-full" data-aods="button">Add to basket</button>
    <button class="btn btn-secondary btn-full" data-aods="button">Save to wishlist</button>

    <div class="notice notice-info" role="note" data-aods="notice">
      <i class="ico ico-info notice-icon" aria-hidden="true"></i>
      <div class="notice-content">
        <strong class="notice-title">Professional installation available.</strong>
        <span class="notice-body">Add fitting for £69.</span>
      </div>
    </div>
  </div>
</section>

<!-- Specs + reviews -->
<section style="margin-top: 3rem;">
  <div class="tab-list" role="tablist">
    <button class="tab-item active" role="tab">Specifications</button>
    <button class="tab-item" role="tab">Reviews</button>
    <button class="tab-item" role="tab">Delivery &amp; returns</button>
  </div>
  <div class="tab-panel" role="tabpanel" style="padding-top: 1.5rem;">…</div>
</section>
```

**Rules:** image pane is fixed 480px on desktop. Primary action is "Add to basket", supporting is "Save to wishlist". Don't stack three CTAs in a row — third option goes into a Notice or below the fold.

---

## 4 · Basket / order summary

Two-column on desktop (line items + order summary card). Summary card is `card-raised` and sticky on long pages.

```html
<h1 class="t-display" style="margin-bottom: 1.5rem;">
  Your basket <span style="font-size: 1.125rem; color: var(--type-tertiary); font-family: 'Inter'; font-weight: 400;">(2 items)</span>
</h1>

<section style="display:grid; grid-template-columns: 1fr 360px; gap: 2.5rem; align-items:start;">
  <!-- Line items -->
  <div style="display:flex; flex-direction:column; gap: 1rem;">

    <div class="card" data-aods="card">
      <div style="display:flex; gap: 1rem;">
        <img src="…" alt="" style="width:96px; height:96px; object-fit:contain; background: var(--gray-10); border-radius: var(--radius-sm);">
        <div style="flex:1;">
          <h3 class="t-title">Bosch Series 6 9kg Washing Machine</h3>
          <p class="t-body-sm t-secondary">Energy A+++ · 1,400 rpm</p>
          <div style="display:flex; gap: 1rem; align-items:center; margin-top: 0.75rem;">
            <div class="qty-control" data-aods="quantity">
              <button class="qty-btn" aria-label="Decrease">−</button>
              <span class="qty-val">1</span>
              <button class="qty-btn" aria-label="Increase">+</button>
            </div>
            <a href="#" class="t-link t-body-sm">Remove</a>
          </div>
        </div>
        <div style="text-align:right;">
          <div class="t-title">£549</div>
        </div>
      </div>
    </div>

    <!-- Add-ons -->
    <div class="card" data-aods="card">
      <h2 class="t-title-sm" style="margin-bottom: 1rem;">Add to your order</h2>
      <div class="toggle-group" data-aods="checkbox-group">
        <label class="toggle-item" data-aods="checkbox">
          <input type="checkbox" value="install">
          <div class="toggle-item-body">
            <div class="toggle-item-label">Professional installation</div>
            <div class="toggle-item-sub">+£69 — install, level, and test.</div>
          </div>
        </label>
        <label class="toggle-item" data-aods="checkbox">
          <input type="checkbox" value="warranty">
          <div class="toggle-item-body">
            <div class="toggle-item-label">3-year warranty</div>
            <div class="toggle-item-sub">+£59 — parts and labour.</div>
          </div>
        </label>
      </div>
    </div>
  </div>

  <!-- Order summary -->
  <aside class="card card-raised" data-aods="card" style="position: sticky; top: 80px;">
    <h2 class="t-title-sm" style="margin-bottom: 1.25rem;">Order summary</h2>

    <div style="display:flex; flex-direction:column; gap: 0.5rem; font-size: 0.9375rem;">
      <div style="display:flex; justify-content:space-between;"><span>Subtotal</span><span>£549.00</span></div>
      <div style="display:flex; justify-content:space-between;"><span>Delivery</span><span>Free</span></div>
    </div>

    <div class="card-divider"></div>

    <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom: 1.25rem;">
      <span class="t-title-sm">Total</span>
      <span class="t-title-lg">£549.00</span>
    </div>

    <button class="btn btn-primary btn-full btn-lg" data-aods="button">Checkout</button>

    <div class="notice notice-success" role="status" data-aods="notice" style="margin-top: 1rem;">
      <i class="ico ico-tick-circle notice-icon" aria-hidden="true"></i>
      <div class="notice-content">
        <strong class="notice-title">You've qualified for free delivery.</strong>
      </div>
    </div>
  </aside>
</section>
```

**Rules:** summary card sticks at `top: 80px` (under the nav). One primary CTA — "Checkout". Edit actions on items are `t-link`, not buttons.

---

## 5 · Modal confirmation

Use modals **only** when an inline alternative is exhausted (e.g. destructive confirmation, focused single-task).

```html
<div role="dialog" aria-modal="true" aria-labelledby="modal-title"
     style="position:fixed; inset:0; background: rgba(1,22,48,0.6); display:flex; align-items:center; justify-content:center; padding: 1rem; z-index: 50;">
  <div class="card card-raised" style="max-width: 480px; width: 100%; box-shadow: var(--shadow-lg);" data-aods="modal">
    <h2 id="modal-title" class="t-title" style="margin-bottom: 0.5rem;">Cancel this order?</h2>
    <p class="t-body" style="margin-bottom: 1.5rem;">Your order #AO-228341 will be cancelled and refunded within 3–5 working days.</p>

    <div style="display:flex; gap: 0.75rem; justify-content:flex-end;">
      <button class="btn btn-tertiary" data-aods="button">Keep order</button>
      <button class="btn btn-primary" data-aods="button">Yes, cancel order</button>
    </div>
  </div>
</div>
```

**Rules:** the destructive action is the primary because it's what the user came here to do. Escape key closes. Focus traps inside the dialog. Previous focus is restored on close.

---

## 6 · Empty state

When there's nothing to show, give the user one clear next step.

```html
<div class="card" data-aods="card" style="text-align:center; padding: 3rem 1.5rem;">
  <i class="ico ico-basket ico-3x" style="margin-bottom: 0.75rem;" aria-hidden="true"></i>
  <h2 class="t-title-lg" style="margin-bottom: 0.5rem;">Your basket is empty</h2>
  <p class="t-body t-secondary" style="max-width: 40ch; margin: 0 auto 1.5rem;">
    Browse our latest appliances and add something you'll love.
  </p>
  <button class="btn btn-primary" data-aods="button">Shop appliances</button>
</div>
```

**Rules:** one CTA, verb-first. One sentence of supporting copy. No multiple parallel suggestions ("or browse this, or that, or that") — pick the most likely next step.

---

## 7 · Order confirmation

Single-column centred layout, max 640px. The emotional peak of the purchase flow: confirm the outcome, tell the user what happens next, then give them somewhere to go. Brand energy belongs here.

```html
<main style="max-width: 640px; margin: 0 auto; padding: 0 1.5rem 4rem;">

  <!-- Confirmation hero -->
  <div style="text-align:center; padding: 2.5rem 1.5rem 1.5rem;">
    <div style="width:72px; height:72px; border-radius:50%;
                background:var(--ui-success-base); border:2px solid var(--ui-success-accent);
                display:flex; align-items:center; justify-content:center;
                margin:0 auto 1.25rem; font-size:2rem;" aria-hidden="true"><i class="ico ico-tick"></i></div>
    <h1 class="t-display-headline" style="margin-bottom:0.5rem;">You're all set, Sarah.</h1>
    <p class="t-body t-secondary" style="max-width:44ch; margin:0 auto;">
      Your order is confirmed. We'll keep you updated every step of the way.
    </p>
    <span style="display:inline-flex; align-items:center; gap:0.5rem;
                 background:var(--gray-10); border:1px solid var(--gray-40);
                 border-radius:var(--radius-2xl); padding:0.375rem 1rem;
                 font-size:0.875rem; color:var(--type-tertiary); margin-top:0.625rem;">
      Order <strong style="color:var(--type-secondary);">#AO-228341</strong> · 16 May 2026
    </span>
  </div>

  <!-- Delivery summary -->
  <div class="card" data-aods="card" style="margin-bottom:1rem;">
    <h2 class="t-title" style="margin-bottom:1rem;">Your delivery</h2>
    <p class="t-body-sm" style="font-weight:600;">Thursday 17 May, 8am–6pm</p>
    <p class="t-body-sm t-secondary">14 Maple Close, Manchester, M14 5RQ</p>
    <div class="card-divider"></div>
    <div class="notice notice-success" role="status" data-aods="notice">
      <i class="ico ico-tick-circle notice-icon" aria-hidden="true"></i>
      Confirmation sent to <strong>sarah@example.com</strong>
    </div>
  </div>

  <!-- What happens next -->
  <div class="card" data-aods="card" style="margin-bottom:1.5rem;">
    <h2 class="t-title" style="margin-bottom:1.25rem;">What happens next</h2>
    <!-- Repeat for each step: -->
    <div style="display:flex; gap:1rem; padding:0.875rem 0; border-bottom:1px solid var(--gray-30);">
      <div style="width:28px; height:28px; border-radius:50%; flex-shrink:0;
                  background:var(--type-primary); color:#fff; display:flex;
                  align-items:center; justify-content:center;
                  font-size:0.75rem; font-weight:700;">1</div>
      <div>
        <p class="t-body-sm" style="font-weight:600; margin-bottom:0.25rem;">Confirmation email on its way</p>
        <p class="t-body-sm t-secondary">Full summary sent to your inbox within a few minutes.</p>
      </div>
    </div>
    <!-- Add steps 2, 3 following the same pattern -->
  </div>

  <!-- CTAs -->
  <div style="display:flex; flex-direction:column; gap:0.75rem; align-items:center;">
    <a href="#" class="btn btn-primary btn-lg btn-full" data-aods="button">Track your order</a>
    <a href="#" class="btn btn-secondary btn-full" data-aods="button">Continue shopping</a>
  </div>

</main>
```

**Rules:** `t-display-headline` is reserved for this page and true campaign moments — it earns its size here because the user just completed something. One primary CTA ("Track your order"), one secondary. Never use a modal on this page — all content is inline.

---

## 8 · Category / product listing

Two-column desktop layout: filter sidebar (240px, sticky) + product grid (fluid, 3 columns). Single column on mobile with filters hidden behind a "Filter" button.

```html
<!-- Breadcrumb + page header -->
<nav aria-label="Breadcrumb" data-aods="breadcrumb">
  <ol class="crumb">
    <li><a href="/">Home</a><span class="crumb-sep" aria-hidden="true">›</span></li>
    <li><a href="/appliances">Appliances</a><span class="crumb-sep" aria-hidden="true">›</span></li>
    <li><span aria-current="page">Washing machines</span></li>
  </ol>
</nav>

<div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:1.5rem;">
  <div>
    <h1 class="t-display">Washing machines</h1>
    <p class="t-body-sm t-secondary">127 products</p>
  </div>
</div>

<div style="display:grid; grid-template-columns:240px 1fr; gap:2rem; align-items:start;">

  <!-- Filter sidebar -->
  <aside style="position:sticky; top:80px;">
    <div style="margin-bottom:1.25rem;">
      <p style="font-size:0.875rem; font-weight:600; color:var(--type-secondary);
                margin-bottom:0.625rem; padding-bottom:0.5rem; border-bottom:1px solid var(--gray-30);">
        Brand
      </p>
      <label style="display:flex; align-items:center; gap:0.5rem; padding:0.3125rem 0;
                    font-size:0.875rem; cursor:pointer;">
        <input type="checkbox" checked style="accent-color:var(--action-secondary-base);">
        Bosch
      </label>
      <!-- repeat for each filter option -->
    </div>
  </aside>

  <!-- Main content -->
  <div>
    <!-- Active filter chips + sort -->
    <div style="display:flex; justify-content:space-between; margin-bottom:1rem; align-items:center; flex-wrap:wrap; gap:0.75rem;">
      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        <button style="display:inline-flex; align-items:center; gap:0.375rem;
                       padding:0.3125rem 0.75rem; border-radius:var(--radius-2xl);
                       font-size:0.8125rem; font-weight:500;
                       background:var(--ui-highlight-base); color:var(--ui-highlight-contrast);
                       border:1px solid var(--ui-highlight-accent); cursor:pointer;">
          Bosch <i class="ico ico-close ico-xs" aria-hidden="true"></i>
        </button>
      </div>
      <select style="appearance:none; padding:0.5rem 2rem 0.5rem 0.875rem;
                     border:1px solid var(--gray-40); border-radius:var(--radius-sm);
                     font-family:'Inter',sans-serif; font-size:0.875rem; background:#fff;">
        <option>Sort: Featured</option>
        <option>Price: low to high</option>
      </select>
    </div>

    <!-- Product grid: 3-up desktop, 2-up tablet, 1-up mobile -->
    <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:1rem;">
      <div style="background:#fff; border:1px solid var(--gray-40);
                  border-radius:var(--radius-md); overflow:hidden;" data-aods="card">
        <div style="aspect-ratio:1; background:var(--gray-10); display:flex;
                    align-items:center; justify-content:center; font-size:3.5rem;
                    border-bottom:1px solid var(--gray-30);" aria-hidden="true">🫧</div>
        <div style="padding:1rem; display:flex; flex-direction:column; gap:0.5rem;">
          <span class="tag tag-success" data-aods="tag">In stock</span>
          <p style="font-size:0.9375rem; font-weight:500; color:var(--type-secondary); line-height:1.35;">
            Bosch Series 6 9kg Washing Machine
          </p>
          <p class="t-body-sm t-secondary">9kg · 1,400 rpm · Energy A+++</p>
          <p style="font-family:'SmileyFace',Georgia,serif; font-weight:700;
                    font-size:1.375rem; color:var(--type-primary); margin-top:auto; padding-top:0.5rem;">
            £549
          </p>
        </div>
        <div style="padding:0 1rem 1rem;">
          <button class="btn btn-primary btn-full" data-aods="button">Add to basket</button>
        </div>
      </div>
      <!-- repeat tiles -->
    </div>

  </div>
</div>
```

**Rules:** one `btn-primary` per tile ("Add to basket"). Price in `t-title-lg` or SmileyFace Bold — never Inter. Product images on `var(--gray-10)` background only. Active filters use the `ui-highlight` surface, not custom colours. Out-of-stock tiles use `btn-inactive`.

---

## 9 · Account dashboard

Two-column desktop layout: main content (orders, 2/3) + sidebar quick links (1/3, sticky). Personalised greeting in a dark navy header band; functional utility tone throughout.

```html
<!-- Account header band (sits below the global nav) -->
<div style="background:var(--type-primary); padding:2rem 1.5rem;">
  <div style="max-width:1100px; margin:0 auto; display:flex; justify-content:space-between; align-items:flex-end;">
    <div>
      <p style="font-family:'SmileyFace',Georgia,serif; font-weight:700;
                font-size:1.75rem; color:#fff; line-height:1.2;">Good morning, Sarah.</p>
      <p style="font-size:0.875rem; color:rgba(255,255,255,0.6); margin-top:0.25rem;">Member since 2019 · 7 orders</p>
    </div>
    <button class="btn btn-secondary" style="color:rgba(255,255,255,0.7); border-color:rgba(255,255,255,0.3);"
            data-aods="button">Sign out</button>
  </div>
</div>

<!-- Main content grid -->
<div style="display:grid; grid-template-columns:1fr 280px; gap:2rem; align-items:start; max-width:1100px; margin:2rem auto; padding:0 1.5rem;">

  <!-- Orders -->
  <div class="card" data-aods="card">
    <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:1rem;">
      <h2 class="t-title">Recent orders</h2>
      <a href="#" class="t-link-sm">View all</a>
    </div>

    <!-- Order row -->
    <div style="padding:1.25rem 0; border-bottom:1px solid var(--gray-30);">
      <div style="display:flex; justify-content:space-between; margin-bottom:0.75rem; flex-wrap:wrap; gap:0.5rem;">
        <div style="display:flex; gap:0.5rem; align-items:center;">
          <span style="font-size:0.875rem; font-weight:600;">#AO-228341</span>
          <span class="t-body-sm t-secondary">16 May 2026</span>
        </div>
        <span class="tag tag-highlight" data-aods="tag">In transit</span>
      </div>
      <div style="display:flex; gap:0.75rem; align-items:center;">
        <div style="width:44px; height:44px; background:var(--gray-10);
                    border:1px solid var(--gray-30); border-radius:var(--radius-sm);
                    display:flex; align-items:center; justify-content:center; font-size:1.25rem;"
             aria-hidden="true">🫧</div>
        <span style="font-size:0.875rem; color:var(--type-secondary); flex:1;">Bosch Series 6 9kg Washing Machine</span>
        <span style="font-size:0.875rem; font-weight:600; color:var(--type-primary);">£549</span>
      </div>
      <div style="display:flex; justify-content:space-between; margin-top:1rem; flex-wrap:wrap; gap:0.5rem;">
        <span class="t-body-sm t-secondary">Total: <strong style="color:var(--type-secondary);">£618.00</strong></span>
        <a href="#" class="btn btn-secondary btn-sm" data-aods="button">Track order</a>
      </div>
    </div>
    <!-- repeat for additional orders -->
  </div>

  <!-- Sidebar -->
  <aside style="position:sticky; top:80px; display:flex; flex-direction:column; gap:1rem;">
    <div class="card" data-aods="card">
      <h2 class="t-title-sm" style="margin-bottom:0.5rem;">My account</h2>
      <!-- Each quicklink: -->
      <a href="#" style="display:flex; align-items:center; justify-content:space-between;
                         padding:0.875rem 0; border-bottom:1px solid var(--gray-30);
                         text-decoration:none;">
        <span style="font-size:0.9375rem; color:var(--type-secondary);">Address book</span>
        <span style="color:var(--gray-60);" aria-hidden="true">›</span>
      </a>
      <!-- repeat for: Payment methods, Personal details, Communication preferences -->
    </div>
  </aside>

</div>
```

**Rules:** personalised greeting uses SmileyFace Bold at 1.75rem (below `t-display` but above `t-title-lg`). Order rows are **not** cards — they're divider-separated rows inside a single card. One primary CTA per order maximum ("Track order" or "Buy again"). The sidebar uses `t-link-sm` chevron rows, not buttons.


---

## 10 · Checkout flow

The checkout is a multi-step, single-task flow: Delivery → Contact → Payment. Uses the **Checkout Header** (simplified, distraction-free). Two-column grid on desktop (main + order summary sidebar), single-column on mobile.

### Layout

```html
<main class="checkout-grid">
  <div class="checkout-main">
    <!-- Step panels live here -->
  </div>
  <aside class="checkout-sidebar">
    <div class="checkout-sidebar__inner card card-raised" data-aods="card">
      <!-- Order summary -->
    </div>
  </aside>
</main>
```

```css
.checkout-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
}
.checkout-main { min-width: 0; }
.checkout-sidebar { min-width: 0; }

@media (min-width: 900px) {
  .checkout-grid {
    grid-template-columns: 3fr 2fr;
    gap: 40px;
    padding: 40px 32px;
  }
  .checkout-sidebar {
    position: sticky;
    top: 80px;
    align-self: start;
  }
}
```

### Step Navigator (chevron tabs)

A 3-step chevron bar using `clip-path` polygons. Active step is blue; completed steps are light-blue with clickable navigation; future steps are greyed out and disabled.

```html
<nav class="steps" role="tablist" aria-label="Checkout steps">
  <button class="steps__tab steps__tab--completed" role="tab" aria-selected="false">
    <span class="steps__tab-label">Delivery</span>
  </button>
  <button class="steps__tab" role="tab" aria-selected="true" aria-current="step">
    <span class="steps__tab-label">Contact</span>
  </button>
  <button class="steps__tab" role="tab" aria-selected="false">
    <span class="steps__tab-label">Payment</span>
  </button>
</nav>
```

```css
.steps {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 8px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 16px;
  background-color: var(--ui-core-base);
}

.steps__tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 12px 24px 12px 28px;
  max-height: 24px;
  border: none;
  background-color: var(--gray-20);
  font-family: 'SmileyFace', Georgia, serif;
  font-weight: 700;
  font-size: 0.9375rem;
  line-height: 1.25;
  color: var(--type-tertiary);
  cursor: not-allowed;
  text-decoration: none;
  white-space: nowrap;
  clip-path: polygon(0% 0%, calc(100% - 14px) 0%, 100% 50%, calc(100% - 14px) 100%, 0% 100%, 14px 50%);
}

.steps__tab[aria-selected="true"] {
  background-color: var(--action-secondary-base);
  color: var(--action-secondary-contrast);
  cursor: pointer;
}

.steps__tab--completed {
  background-color: var(--ui-highlight-base);
  color: var(--action-secondary-base);
  font-weight: 700;
  cursor: pointer;
}
```

### Delivery Calendar (day pills + time slots)

A horizontal scrollable row of day pills, each showing day name, date, and price. Navigation arrow on the right. Below it, stacked time-slot radio cards.

```html
<fieldset data-aods="radio-button-group" style="border:0; padding:0; margin:0;">
  <legend class="visually-hidden">Choose your delivery day</legend>
  <div class="delivery-day-row">
    <div class="delivery-pills">
      <label class="toggle-item" data-aods="radio-button">
        <input type="radio" name="delivery-day" value="thu" checked>
        <div class="toggle-item-body">
          <strong class="toggle-item-line">Thu</strong>
          <span class="toggle-item-line toggle-item-sub">22nd May</span>
          <strong class="toggle-item-line delivery-price">FREE</strong>
        </div>
      </label>
      <!-- more day pills -->
    </div>
    <button class="delivery-nav-btn" aria-label="Next days">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
    </button>
  </div>
</fieldset>
```

```css
.delivery-day-row {
  display: flex;
  align-items: stretch;
  gap: 0.5rem;
}
.delivery-pills {
  display: flex;
  gap: 0.5rem;
  flex: 1;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}
.delivery-pills::-webkit-scrollbar { display: none; }
.delivery-pills .toggle-item {
  flex: 1 0 0;
  min-width: 5.5rem;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0.75rem 0.5rem;
  border-radius: var(--radius-sm);
  scroll-snap-align: start;
}
.delivery-pills .toggle-item input { position: absolute; opacity: 0; width: 0; height: 0; }
.delivery-pills .toggle-item-body { align-items: center; }
.delivery-price {
  font-size: 0.875rem;
  color: var(--type-primary);
  font-family: 'SmileyFace', Georgia, serif;
  font-weight: 700;
}
.delivery-nav-btn {
  display: flex; align-items: center; justify-content: center;
  width: 2.5rem; flex-shrink: 0;
  background: var(--ui-highlight-base);
  border: 1px solid var(--action-secondary-base);
  border-radius: var(--radius-sm);
  color: var(--action-secondary-base);
  cursor: pointer;
  transition: background 150ms;
}
.delivery-nav-btn:hover { background: var(--action-secondary-base); color: #fff; }
.delivery-nav-btn:focus-visible { outline: 3px solid var(--action-secondary-glow); outline-offset: 2px; }
```

### Order Summary (sidebar)

Product card grid + line items + total. Used in checkout and basket sidebars.

```html
<div class="summary-product">
  <img class="summary-product__image" src="…" alt="Product name" width="56" height="56">
  <div class="summary-product__details">
    <span class="summary-product__name">Product full title</span>
    <span class="summary-product__qty">Quantity: 1</span>
  </div>
  <span class="summary-product__price">£589.00</span>
</div>

<div class="summary-lines">
  <div class="summary-line">
    <span class="summary-line__label">Delivery</span>
    <span class="summary-line__value">FREE</span>
  </div>
  <div class="summary-line summary-line--total">
    <span class="summary-line__label">Total</span>
    <span class="summary-line__value">£1,153.00</span>
  </div>
</div>
```

```css
.summary-product {
  display: grid;
  grid-template-columns: 56px 1fr auto;
  gap: 12px;
  align-items: start;
  margin-bottom: 8px;
}
.summary-product__image {
  width: 56px; height: 56px; flex-shrink: 0;
  border-radius: var(--radius-xs);
  object-fit: contain;
  background: var(--gray-10);
}
.summary-product__details {
  display: flex; flex-direction: column; gap: 2px; min-width: 0;
}
.summary-product__name {
  font-family: 'Inter', sans-serif; font-weight: 400;
  font-size: 0.875rem; line-height: 1.4; color: var(--type-primary);
}
.summary-product__price {
  font-family: 'Inter', sans-serif; font-weight: 700;
  font-size: 0.875rem; color: var(--type-primary);
  font-variant-numeric: tabular-nums; text-align: right; white-space: nowrap;
}
.summary-product__qty {
  font-family: 'Inter', sans-serif; font-size: 0.75rem;
  color: var(--type-tertiary); line-height: 1.625;
}

.summary-lines {
  display: flex; flex-direction: column; gap: 8px;
  padding-top: 16px;
  border-top: 1px solid var(--gray-30);
}
.summary-line {
  display: flex; justify-content: space-between; align-items: baseline;
  font-family: 'Inter', sans-serif; font-size: 0.75rem;
  line-height: 1.625; color: var(--type-secondary);
}
.summary-line__value {
  font-variant-numeric: tabular-nums; font-weight: 400; text-align: right;
}
.summary-line--total {
  padding-top: 12px;
  border-top: 1px solid var(--gray-30);
}
.summary-line--total .summary-line__label,
.summary-line--total .summary-line__value {
  font-family: 'SmileyFace', Georgia, serif;
  font-weight: 700; font-size: 1.25rem;
  line-height: 1.25; color: var(--type-primary);
}
```

### Bottom Sheet Modal

A modal that slides up from the bottom on mobile and centres on desktop. Includes scrim backdrop, focus trap, and respects `prefers-reduced-motion`.

```html
<div class="bottom-sheet-scrim" id="bottom-sheet-scrim"></div>
<div class="bottom-sheet" id="bottom-sheet" role="dialog" aria-modal="true" aria-labelledby="bottom-sheet-heading">
  <h2 id="bottom-sheet-heading" class="t-title-lg" style="text-align: center; text-wrap: balance;">Modal heading</h2>
  <p class="t-body" style="margin: 16px 0 24px; text-align: center;">Supporting message</p>
  <button class="btn btn-primary btn-full" data-aods="button">Primary action</button>
  <a href="#" class="t-link" style="display:block; text-align:center; margin-top:16px;">Secondary action</a>
</div>
```

```css
.bottom-sheet-scrim {
  position: fixed; inset: 0;
  background: rgba(1, 22, 48, 0.5);
  z-index: 100; display: none;
}
.bottom-sheet-scrim.is-open { display: block; }

.bottom-sheet {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: var(--ui-core-base);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  padding: 32px 24px; z-index: 101;
  transform: translateY(100%);
  max-height: 80vh; overflow-y: auto;
  pointer-events: none;
}
.bottom-sheet.is-open {
  transform: translateY(0);
  pointer-events: auto;
}

@media (prefers-reduced-motion: no-preference) {
  .bottom-sheet { transition: transform 300ms ease-out; }
}

@media (min-width: 900px) {
  .bottom-sheet {
    max-width: 480px;
    top: 50%; bottom: auto; left: 50%;
    transform: translate(-50%, calc(-50% + 24px));
    opacity: 0;
    border-radius: var(--radius-md);
    max-height: calc(100vh - 48px);
  }
  .bottom-sheet.is-open {
    transform: translate(-50%, -50%);
    opacity: 1;
  }
  @media (prefers-reduced-motion: no-preference) {
    .bottom-sheet { transition: transform 200ms ease-out, opacity 200ms ease-out; }
  }
}
```

**Rules:**
- Scrim uses `shadow-overlay` derived colour at 50% opacity.
- Focus trap required — `Escape` key closes the modal.
- Return focus to the triggering element on close.
- One primary CTA maximum. Secondary action uses `t-link` (not a button).
- On desktop, centres vertically and horizontally with max-width 480px.

---

## Checkout flow rules

- **One step visible at a time.** Use `display: none` / `display: block` toggling via `.step-panel.is-active`.
- **Step tabs are navigable** — completed steps can be clicked to go back. Future steps are disabled.
- **Sidebar is sticky** on desktop (900px+) at `top: 80px` to account for the fixed header.
- **Order summary updates live** — delivery cost and Five Star membership toggle reflect in real-time.
- **Five Star upsell** appears after address confirmation. If declined, a bottom-sheet modal reminds the user before advancing.
- **Payment method selector** uses the toggle-item pattern with custom content (logos, finance details). Only one method can be selected at a time.
- **Form validation** uses the kit's standard field error pattern: `is-error` class + `aria-invalid="true"` + descriptive error message via `aria-describedby`.
