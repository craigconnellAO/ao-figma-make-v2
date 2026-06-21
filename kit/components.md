# AO Component Blueprints

> Authoritative HTML + CSS for every AO component. Use these verbatim — class names match Strata and the production `@ao/components` library. Every component root carries a `data-aods="component-name"` attribute for engineering parity.

The CSS in this file assumes the variables from [`tokens.md`](./tokens.md) and the typography setup from [`typography.md`](./typography.md) are already in the document's `:root`.

Components, in order:

1. [Button](#1--button)
2. [Field, Label, Input, InputMessage](#2--field-label-input-inputmessage)
3. [Select](#3--select)
4. [Textarea](#4--textarea)
5. [Checkbox / Radio (toggle items)](#5--checkbox--radio-toggle-items)
6. [Tag](#6--tag)
7. [Notice (info / success / warning / error)](#7--notice)
8. [Card](#8--card)
9. [Breadcrumb](#9--breadcrumb)
10. [Tabs](#10--tabs)
11. [Accordion](#11--accordion)
12. [Quantity stepper](#12--quantity-stepper)
13. [Loading spinner](#13--loading-spinner)
14. [Nav](#14--nav)
15. [Footer](#15--footer)

---

## 1 · Button

8px radius, SmileyFace Bold label, 1px border. The `primary` variant is reserved for the **one** main CTA per visual section.

**Variants:** `primary` (green) · `secondary` (blue, outlined) · `tertiary` (neutral outline) · `white` (on dark surfaces) · `dark` (alternative primary on light surfaces) · `inactive` (auto-applied when disabled).

**Sizes:** default · `btn-lg` · `btn-sm` · `btn-icon` (square, icon only) · `btn-full` (100% width).

### HTML

```html
<button class="btn btn-primary" data-aods="button">Add to basket</button>
<button class="btn btn-secondary" data-aods="button">View details</button>
<button class="btn btn-tertiary" data-aods="button">Compare</button>
<button class="btn btn-dark" data-aods="button">Sign in</button>
<button class="btn btn-white" data-aods="button">Continue on dark</button>
<button class="btn btn-inactive" data-aods="button" disabled>Out of stock</button>

<!-- Sizes -->
<button class="btn btn-primary btn-lg" data-aods="button">Add to basket</button>
<button class="btn btn-primary btn-full" data-aods="button">Checkout</button>
<button class="btn btn-tertiary btn-icon" data-aods="button" aria-label="Close"><i class="ico ico-close"></i></button>
```

### CSS

```css
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
  padding: 0.875rem 1.5rem; border-radius: var(--radius-sm);
  font-family: 'SmileyFace', Georgia, serif; font-weight: 700; font-size: 1rem; line-height: 1;
  border: 1px solid transparent; cursor: pointer; white-space: nowrap; text-decoration: none;
  transition: background 150ms, color 150ms, border-color 150ms, box-shadow 150ms, transform 150ms;
}
.btn:focus-visible { outline: 3px solid var(--action-secondary-glow); outline-offset: 2px; }
@media (prefers-reduced-motion: no-preference) {
  .btn:active:not(:disabled):not(.is-disabled) { transform: translateY(1px); box-shadow: var(--shadow); }
}

/* Primary */
.btn-primary   { background: var(--action-primary-base); color: var(--action-primary-contrast); border-color: var(--action-primary-base); }
.btn-primary:hover:not(:disabled):not(.is-disabled)   { background: var(--action-primary-hover); border-color: var(--action-primary-hover); }
.btn-primary:active:not(:disabled):not(.is-disabled)   { background: var(--action-primary-active); border-color: var(--action-primary-active); }
.btn-primary:disabled,
.btn-primary.is-disabled { background: var(--gray-30); color: var(--gray-70); border-color: var(--gray-30); cursor: not-allowed; transform: none; }
.btn-primary.is-loading { opacity: 0.7; pointer-events: none; }
.btn-primary.is-error { background: var(--ui-error-accent); border-color: var(--ui-error-accent); color: var(--action-primary-contrast); }
.btn-primary.is-success { background: var(--ui-success-accent); border-color: var(--ui-success-accent); color: var(--action-primary-contrast); }

/* Secondary: transparent default, Action Main (blue) border + text, Action Hover bg on hover */
.btn-secondary { background: transparent; color: var(--action-secondary-base); border-color: var(--action-secondary-base); }
.btn-secondary:hover:not(:disabled):not(.is-disabled) { background: var(--ui-highlight-base); border-color: var(--action-secondary-hover); color: var(--action-secondary-hover); }
.btn-secondary:active:not(:disabled):not(.is-disabled) { background: var(--ui-highlight-base); border-color: var(--action-secondary-active); color: var(--action-secondary-active); }
.btn-secondary:disabled,
.btn-secondary.is-disabled { background: var(--gray-30); color: var(--gray-70); border-color: var(--gray-30); cursor: not-allowed; transform: none; }
.btn-secondary.is-loading { opacity: 0.7; pointer-events: none; }

/* Tertiary: transparent default, Action Hover bg on hover (not green) */
.btn-tertiary  { background: transparent; color: var(--type-secondary); border-color: var(--gray-40); }
.btn-tertiary:hover:not(:disabled):not(.is-disabled)  { background: var(--gray-20); border-color: var(--gray-50); }
.btn-tertiary:active:not(:disabled):not(.is-disabled)  { background: var(--gray-30); border-color: var(--gray-60); }
.btn-tertiary:disabled,
.btn-tertiary.is-disabled { background: var(--gray-30); color: var(--gray-70); border-color: var(--gray-30); cursor: not-allowed; transform: none; }
.btn-tertiary.is-loading { opacity: 0.7; pointer-events: none; }

.btn-white     { background: var(--action-light-base); color: var(--action-light-contrast); border-color: var(--action-light-base); }
.btn-white:hover     { background: var(--gray-20); border-color: var(--gray-20); }

.btn-dark      { background: var(--action-dark-base); color: var(--action-dark-contrast); border-color: var(--action-dark-base); }
.btn-dark:hover      { background: var(--action-secondary-hover); border-color: var(--action-secondary-hover); }

.btn-inactive  { background: var(--gray-30); color: var(--gray-70); border-color: var(--gray-30); cursor: not-allowed; }

.btn-lg   { padding: 1.125rem 2rem; font-size: 1.0625rem; }
.btn-sm   { padding: 0.6875rem 1rem; font-size: 0.875rem; }
.btn-icon { padding: 0.6875rem; }
.btn-full { width: 100%; }
```

### Rules

- One `btn-primary` per visual section.
- Verb-first labels: "Add to basket", "View details", "Save changes".
- Icon-only buttons require `aria-label`.
- Always use `<button>` for actions, `<a class="btn">` only for navigation. Polymorphic substitution is fine but the visual must stay identical.

---

## 2 · Field, Label, Input, InputMessage

The accessibility-wired form pattern. Always wrap an input in a `.field` so the label, input, and message are vertically aligned and screen-reader-linked.

### HTML

```html
<div class="field" data-aods="field">
  <label class="field-label" for="email">Email address</label>
  <input class="field-input" id="email" type="email" placeholder="you@example.com">
  <p class="field-msg is-helper">We'll send delivery updates to this address.</p>
</div>

<!-- Error state -->
<div class="field" data-aods="field">
  <label class="field-label" for="phone">Phone number</label>
  <input class="field-input is-error" id="phone" type="tel" aria-invalid="true" aria-describedby="phone-msg">
  <p class="field-msg is-error" id="phone-msg">Enter a valid UK mobile or landline number.</p>
</div>

<!-- Success state -->
<div class="field" data-aods="field">
  <label class="field-label" for="email2">Email address</label>
  <input class="field-input is-success" id="email2" type="email" value="craig@example.com">
  <p class="field-msg is-success">✓ Valid email address.</p>
</div>

<!-- Required -->
<label class="field-label field-label-required" for="postcode">Postcode</label>
```

### CSS

```css
.field { display: flex; flex-direction: column; gap: 0.25rem; }
.field-label { font-size: 0.875rem; font-weight: 400; color: var(--type-secondary); }
.field-label-required::after { content: ' *'; color: var(--ui-error-accent); }

.field-input {
  height: 48px;
  padding: 0 0.875rem;
  border: 1px solid var(--gray-50); border-radius: var(--radius-sm);
  font-family: 'Inter', sans-serif; font-size: 0.875rem; color: var(--type-secondary);
  background: var(--ui-core-base); outline: none; width: 100%;
  transition: border-color 150ms, box-shadow 150ms;
}
.field-input::placeholder { color: var(--gray-60); }
.field-input:focus-visible { border-color: var(--action-secondary-base); box-shadow: 0 0 0 3px rgba(5,100,194,0.15); }
.field-input:disabled { background: var(--gray-10); color: var(--gray-70); cursor: not-allowed; border-color: var(--gray-30); }

.field-input.is-error     { border-color: var(--ui-error-accent);     background: var(--ui-error-base); }
.field-input.is-success   { border-color: var(--ui-success-accent);   background: var(--ui-success-base); }
.field-input.is-highlight { border-color: var(--ui-highlight-accent); background: var(--ui-highlight-base); }

.field-msg { font-size: 0.8125rem; }
.field-msg.is-error     { color: var(--ui-error-contrast); }
.field-msg.is-success   { color: var(--ui-success-contrast); }
.field-msg.is-highlight { color: var(--ui-highlight-contrast); }
.field-msg.is-helper    { color: var(--type-tertiary); }
```

### Rules

- `aria-invalid="true"` on error inputs. `aria-describedby` linking to the `.field-msg`'s `id`.
- Visible label always. Placeholder is **not** a label.
- Error messages start with a verb or describe the fix: "Enter a valid UK postcode" — not "Invalid postcode."

---

## 3 · Select

Native `<select>` with a custom chevron overlay. Inherits the Input styles.

### HTML

```html
<div class="field" data-aods="field">
  <label class="field-label" for="delivery">Delivery option</label>
  <div class="field-select-wrap">
    <select class="field-input" id="delivery">
      <option value="">Choose delivery option</option>
      <option value="standard">Standard (3–5 days)</option>
      <option value="express">Express (next day)</option>
    </select>
  </div>
</div>
```

### CSS

```css
.field-select-wrap { position: relative; }
.field-select-wrap::after {
  content: ''; pointer-events: none;
  position: absolute; right: 0.75rem; top: 50%; transform: translateY(-50%);
  width: 0; height: 0;
  border-left: 5px solid transparent; border-right: 5px solid transparent;
  border-top: 6px solid var(--gray-70);
}
select.field-input { appearance: none; padding-right: 2.5rem; }
```

---

## 4 · Textarea

Inherits all Input states. Use for multi-line input.

```html
<div class="field" data-aods="field">
  <label class="field-label" for="notes">Delivery notes</label>
  <textarea class="field-input" id="notes" rows="4" placeholder="Additional instructions for the driver"></textarea>
</div>
```

---

## 5 · Checkbox / Radio (toggle items)

Card-style selection controls — generous tap target, blue selection theme, supports rich multi-line content. Use `RadioButtonGroup` for single-choice and `CheckboxGroup` for multi-choice.

**Naming:** matches AO Storybook — `data-aods="radio-button-group"` / `data-aods="radio-button"` (and `checkbox-group` / `checkbox`). The Figma Make output **must** use these names so prototypes wire up correctly.

**Variants:** default (square card) · `pill` (rounded card) · `inline` (horizontal row) · `full-width` (children stretch).
**States:** default · `:hover` · `:focus-visible` · `:checked` (selected) · `:disabled` (unavailable).

### HTML — stacked (default)

```html
<fieldset data-aods="radio-button-group">
  <legend class="field-label" style="margin-bottom:0.5rem;">Delivery options</legend>
  <div class="toggle-group">
    <label class="toggle-item" data-aods="radio-button">
      <input type="radio" name="delivery" value="next" checked>
      <div class="toggle-item-body">
        <div class="toggle-item-label">Next day — Free</div>
        <div class="toggle-item-sub">Order before midnight</div>
      </div>
    </label>
    <label class="toggle-item" data-aods="radio-button">
      <input type="radio" name="delivery" value="named">
      <div class="toggle-item-body">
        <div class="toggle-item-label">Named day</div>
        <div class="toggle-item-sub">Choose your slot — £5.99</div>
      </div>
    </label>
    <label class="toggle-item is-disabled" data-aods="radio-button">
      <input type="radio" name="delivery" value="sat" disabled>
      <div class="toggle-item-body">
        <div class="toggle-item-label">Saturday</div>
        <div class="toggle-item-sub toggle-item-sub--xs">Unavailable</div>
      </div>
    </label>
  </div>
</fieldset>
```

### HTML — inline pill row (with 3-line content)

Use when the user is picking from a small set of equal-weight, scannable options (e.g. day picker, size picker, slot picker).

```html
<fieldset data-aods="radio-button-group" class="toggle-group toggle-group--inline toggle-group--pill toggle-group--full">
  <legend class="visually-hidden">Choose a delivery day</legend>
  <label class="toggle-item" data-aods="radio-button">
    <input type="radio" name="day" value="sun" checked>
    <div class="toggle-item-body">
      <strong class="toggle-item-line">Sun</strong>
      <span   class="toggle-item-line toggle-item-sub">12th Oct</span>
      <strong class="toggle-item-line">£5.00</strong>
    </div>
  </label>
  <label class="toggle-item" data-aods="radio-button">
    <input type="radio" name="day" value="mon">
    <div class="toggle-item-body">
      <strong class="toggle-item-line">Mon</strong>
      <span   class="toggle-item-line toggle-item-sub">11th Oct</span>
      <strong class="toggle-item-line">Free</strong>
    </div>
  </label>
  <label class="toggle-item is-disabled" data-aods="radio-button">
    <input type="radio" name="day" value="tue" disabled>
    <div class="toggle-item-body">
      <strong class="toggle-item-line">Tues</strong>
      <span   class="toggle-item-line toggle-item-sub">13th Oct</span>
      <span   class="toggle-item-line toggle-item-sub--xs">Unavailable</span>
    </div>
  </label>
  <label class="toggle-item" data-aods="radio-button">
    <input type="radio" name="day" value="wed">
    <div class="toggle-item-body">
      <strong class="toggle-item-line">Wed</strong>
      <span   class="toggle-item-line toggle-item-sub">14th Oct</span>
      <strong class="toggle-item-line">Free</strong>
    </div>
  </label>
</fieldset>
```

### HTML — checkbox group

```html
<div class="toggle-group" data-aods="checkbox-group">
  <label class="toggle-item" data-aods="checkbox">
    <input type="checkbox" value="warranty" checked>
    <div class="toggle-item-body">
      <div class="toggle-item-label">3-year AO guarantee</div>
      <div class="toggle-item-sub">Extend your cover — from £29</div>
    </div>
  </label>
</div>
```

### HTML — recommended / highlighted card

The selected/recommended plan pattern. **Blue theme — never green.** Green is reserved for the primary CTA below it.

```html
<label class="toggle-item toggle-item--highlight" data-aods="radio-button" aria-current="true">
  <input type="radio" name="plan" value="25gb" checked class="visually-hidden">
  <span class="tag tag-recommended">Recommended</span>
  <div class="toggle-item-body">
    <div class="toggle-item-head">
      <strong class="toggle-item-title">25GB</strong>
      <strong class="toggle-item-price">£12<span class="toggle-item-price-unit">/month</span></strong>
    </div>
    <p class="toggle-item-desc">Plenty of data for streaming, social and everyday browsing.</p>
    <ul class="toggle-item-features">
      <li>UK 5G coverage included</li>
      <li>30-day rolling, cancel any time</li>
      <li>Roaming in 40+ EU countries</li>
    </ul>
  </div>
</label>
```

### CSS

```css
/* Group layouts */
.toggle-group               { display: flex; flex-direction: column; gap: 0.5rem; border: 0; padding: 0; margin: 0; }
.toggle-group--inline       { flex-direction: row; flex-wrap: wrap; }
.toggle-group--inline > .toggle-item { flex: 1 1 0; min-width: 0; }
.toggle-group--full         { width: 100%; }

/* Item — default (square card) */
.toggle-item {
  position: relative;
  display: flex; align-items: flex-start; gap: 0.75rem;
  padding: 1rem 1.125rem; border-radius: var(--radius-sm);
  border: 1px solid var(--gray-50); background: var(--ui-core-base); cursor: pointer;
  transition: border-color 150ms, background 150ms, box-shadow 150ms;
}
.toggle-group--pill .toggle-item { border-radius: var(--radius-md); padding: 1rem 1.25rem; }

/* Input — custom radio/checkbox styling (blue selection theme) */
.toggle-item input {
  appearance: none; -webkit-appearance: none;
  width: 20px; height: 20px; flex-shrink: 0; margin-top: 1px;
  border: 2px solid var(--gray-50); background: var(--ui-core-base); cursor: pointer;
  transition: border-color 150ms, background 150ms;
}
.toggle-item input[type="radio"] { border-radius: 50%; }
.toggle-item input[type="checkbox"] { border-radius: var(--radius-xs); }
.toggle-item input:checked {
  border-color: var(--action-secondary-base); background: var(--action-secondary-base);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M6.5 11.5L3 8l1-1 2.5 2.5 5-5 1 1z' fill='white'/%3E%3C/svg%3E");
  background-size: 14px; background-position: center; background-repeat: no-repeat;
}
.toggle-item input[type="radio"]:checked {
  background-image: none;
  box-shadow: inset 0 0 0 4px var(--ui-core-base);
}
.toggle-item input:focus-visible {
  box-shadow: 0 0 0 3px rgba(5,100,194,0.15);
  border-color: var(--action-secondary-base);
  outline: none;
}

/* Body */
.toggle-item-body  { display: flex; flex-direction: column; gap: 0.125rem; min-width: 0; flex: 1; }
.toggle-item-line  { display: block; }
.toggle-item-label { font-size: 0.9375rem; font-weight: 700; color: var(--type-secondary); }
.toggle-item-sub      { font-size: 0.8125rem; color: var(--type-tertiary); }
.toggle-item-sub--xs  { font-size: 0.75rem;   color: var(--type-tertiary); }

/* States */
.toggle-item:hover                { border-color: var(--gray-60); background: var(--gray-10); }
.toggle-item:has(:focus-visible)  { outline: 0; box-shadow: 0 0 0 4px var(--action-secondary-glow); border-color: var(--action-secondary-base); }
.toggle-item:has(:checked) {
  border-color: var(--action-secondary-base);
  background: color-mix(in srgb, var(--action-secondary-base) 8%, white);
}
.toggle-item:has(:checked) .toggle-item-label,
.toggle-item:has(:checked) .toggle-item-line { color: var(--type-primary); }

.toggle-item.is-disabled,
.toggle-item:has(:disabled) {
  background: var(--gray-20); border-color: var(--gray-30);
  cursor: not-allowed; color: var(--gray-90);
}
.toggle-item.is-disabled .toggle-item-label { color: var(--gray-90); }

/* Highlighted / recommended card (blue — never green) */
.toggle-item--highlight {
  border-width: 2px;
  border-color: var(--action-secondary-base);
  background: color-mix(in srgb, var(--action-secondary-base) 6%, white);
  border-radius: var(--radius-md);
  padding: 1rem 1.125rem 1.125rem;
}
.toggle-item--highlight .tag-recommended {
  position: absolute; top: -0.625rem; left: 1rem;
  background: var(--action-secondary-base); color: var(--action-secondary-contrast);
  border-color: var(--action-secondary-base);
}
.toggle-item-head { display: flex; justify-content: space-between; align-items: baseline; }
.toggle-item-title { font-size: 1.25rem; color: var(--type-primary); }
.toggle-item-price { font-size: 1.25rem; color: var(--type-primary); }
.toggle-item-price-unit { font-size: 0.875rem; color: var(--type-tertiary); font-weight: 400; }
.toggle-item-desc { font-size: 0.9375rem; color: var(--type-secondary); margin: 0.5rem 0; }
.toggle-item-features { margin: 0.5rem 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 0.25rem; }
.toggle-item-features li::before { content: "✓ "; color: var(--action-secondary-base); font-weight: 700; }

/* Visually hidden legend (for inline groups where the legend would crowd the layout) */
.visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
```

### Rules

- Groups use `<fieldset>` + `<legend>` for screen-reader grouping. Use `.visually-hidden` on the legend when an inline pill row would crowd it visually.
- Selection theme is **blue** (`action-secondary`). Never green — green is reserved for the primary CTA in the same view.
- Sub-label is optional but encouraged for radio groups with price, duration, or availability variants.
- Disabled options stay visible (greyed) so users understand *why* something isn't pickable — don't hide them. Show an `Unavailable` sub-line in `toggle-item-sub--xs`.
- For the inline row variant, use `flex: 1 1 0` so columns stay equal width even with different content lengths.
- The "recommended" / highlighted card is just a `.toggle-item--highlight` modifier — same component, not a separate one. The tag overhangs the top-left corner.
- `data-aods` attributes are required (`radio-button-group`, `radio-button`, `checkbox-group`, `checkbox`) so AO prototype tooling and Code Connect can map back to the real component.

---

## 6 · Tag

Pill badges for status, categories, labels.

**Variants (always `ui-*` semantic):** `core` · `neutral` · `highlight` · `success` · `warning` · `error` · `dark`.
**Sizes:** default · `tag-lg`.

### HTML

```html
<span class="tag tag-success" data-aods="tag">In stock</span>
<span class="tag tag-highlight" data-aods="tag">New</span>
<span class="tag tag-warning" data-aods="tag">Limited stock</span>
<span class="tag tag-error" data-aods="tag">Out of stock</span>
<span class="tag tag-neutral tag-lg" data-aods="tag">Energy A+++</span>
```

### CSS

```css
.tag {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.2rem 0.625rem; border-radius: var(--radius-2xl);
  font-size: 0.75rem; font-weight: 500; line-height: 1.4; border: 1px solid transparent;
}
.tag-success   { background: var(--ui-success-base);   color: var(--ui-success-contrast);   border-color: var(--ui-success-accent); }
.tag-highlight { background: var(--ui-highlight-base); color: var(--ui-highlight-contrast); border-color: var(--ui-highlight-accent); }
.tag-neutral   { background: var(--ui-neutral-base);   color: var(--type-secondary);        border-color: var(--gray-40); }
.tag-warning   { background: var(--ui-warning-base);   color: var(--ui-warning-contrast);   border-color: var(--ui-warning-accent); }
.tag-error     { background: var(--ui-error-base);     color: var(--ui-error-contrast);     border-color: var(--ui-error-accent); }
.tag-dark      { background: var(--type-primary);      color: #fff;                         border-color: var(--type-primary); }
.tag-lg { padding: 0.35rem 0.875rem; font-size: 0.875rem; }
```

### Rules

- Stick to `ui-*` semantic groups. No arbitrary colours.
- `tag-warning` is for caution states only — never decoration.
- One tag style per concept. Don't mix variants in a single list (e.g. don't use `success` and `highlight` on adjacent product tiles unless they communicate genuinely different states).

---

## 7 · Notice

Inline feedback banners in four variants: info, success (confirmation), warning, error. Stacked layout with bold title on its own line, supporting body text below, and an optional action link. Icon top-aligned with the text block. Sits in-flow, smaller than a Card.

### HTML

```html
<!-- Basic (no link) -->
<div class="notice notice-info" role="note" data-aods="notice">
  <i class="ico ico-info notice-icon" aria-hidden="true"></i>
  <div class="notice-content">
    <strong class="notice-title">Info alert</strong>
    <span class="notice-body">Some warm copy to complement it</span>
  </div>
</div>

<div class="notice notice-warning" role="note" data-aods="notice">
  <i class="ico ico-info notice-icon" aria-hidden="true"></i>
  <div class="notice-content">
    <strong class="notice-title">Warning alert</strong>
    <span class="notice-body">Some warm copy to complement it</span>
  </div>
</div>

<div class="notice notice-success" role="status" data-aods="notice">
  <i class="ico ico-tick-circle notice-icon" aria-hidden="true"></i>
  <div class="notice-content">
    <strong class="notice-title">Confirmation alert</strong>
    <span class="notice-body">Some warm copy to complement it</span>
  </div>
</div>

<div class="notice notice-error" role="alert" data-aods="notice">
  <i class="ico ico-cancel-circle notice-icon" aria-hidden="true"></i>
  <div class="notice-content">
    <strong class="notice-title">Error alert</strong>
    <span class="notice-body">Some warm copy to complement it</span>
  </div>
</div>

<!-- With action link -->
<div class="notice notice-info" role="note" data-aods="notice">
  <i class="ico ico-info notice-icon" aria-hidden="true"></i>
  <div class="notice-content">
    <strong class="notice-title">Info alert</strong>
    <span class="notice-body">Some warm copy to complement it</span>
    <a href="#" class="notice-link">Call to action</a>
  </div>
</div>
```

### CSS

```css
.notice {
  display: flex; gap: 0.5rem; align-items: flex-start;
  padding: 0.75rem; border-radius: var(--radius-sm);
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem; line-height: 1.625;
}
.notice-icon { flex-shrink: 0; width: 1.5rem; height: 1.5rem; font-size: 1.5rem; line-height: 1; }
.notice-content { display: flex; flex-direction: column; align-items: flex-start; flex: 1; min-width: 0; }
.notice-title { font-weight: 700; color: var(--type-primary); display: block; }
.notice-body  { font-weight: 400; color: var(--type-tertiary); display: block; }
.notice-link  { font-weight: 700; color: var(--action-secondary-base); text-decoration: none; padding-top: 2px; }
.notice-link:hover { text-decoration: underline; }

.notice-info      { background: var(--ui-highlight-base); }
.notice-info .notice-icon { color: var(--action-secondary-base); }

.notice-warning   { background: var(--notice-warning-bg, #ffe3c2); }
.notice-warning .notice-icon { color: var(--ui-warning-accent); }

.notice-success   { background: var(--notice-success-bg, #befcc8); }
.notice-success .notice-icon { color: var(--action-primary-base); }

.notice-error     { background: var(--notice-error-bg, #ffd8d2); }
.notice-error .notice-icon { color: var(--ui-error-accent); }
```

### Tokens (add to `:root`)

```css
--notice-warning-bg: #ffe3c2;
--notice-success-bg: #befcc8;
--notice-error-bg: #ffd8d2;
```

> Info uses the existing `--ui-highlight-base` (#edf2ff). The other three variants use purpose-built notice surface tokens because the production component backgrounds are more saturated than the generic `ui-*-base` surfaces.

### Icons per variant

| Variant | Icon class | Colour token |
|---------|-----------|--------------|
| `notice-info` | `ico-info` | `--action-secondary-base` (blue) |
| `notice-warning` | `ico-info` | `--ui-warning-accent` (orange) |
| `notice-success` | `ico-tick-circle` | `--action-primary-base` (green) |
| `notice-error` | `ico-cancel-circle` | `--ui-error-accent` (red) |

### Rules

- `role="alert"` for errors (assertive announcement). `role="status"` for confirmations. `role="note"` for everything else.
- Layout is stacked: **title** on line 1, body on line 2, optional link on line 3.
- Icons are top-aligned with the text block (flex-start), not vertically centred.
- Icon size is 24×24px. All icons use filled circle variants.
- The action link uses `--action-secondary-base` (blue) with bold weight. It appears only when a CTA is needed.
- Keep notices to one or two sentences max. If you need more, use a Card.
- Warning uses the same `ico-info` icon as info — just in orange.

---

## 8 · Card

The default surface. 16px radius, 1px border, 24px padding. Use `card-raised` for elevated surfaces (sticky panels, dropdowns).

### HTML

```html
<div class="card" data-aods="card">
  <h3 class="t-title">Card title</h3>
  <p class="t-body">Card body text.</p>
</div>

<!-- Raised -->
<div class="card card-raised" data-aods="card">…</div>

<!-- State variants -->
<div class="card card-success" data-aods="card">Payment confirmed.</div>
<div class="card card-highlight" data-aods="card">Recommended option.</div>
<div class="card card-error" data-aods="card">Card declined.</div>

<!-- With a divider -->
<div class="card" data-aods="card">
  <h3 class="t-title">Order summary</h3>
  <div class="card-divider"></div>
  <p class="t-body">Subtotal · £499.00</p>
</div>
```

### CSS

```css
.card {
  background: var(--ui-core-base); border: 1px solid var(--gray-40);
  border-radius: var(--radius-md); padding: 1.5rem;
}
.card-raised    { box-shadow: var(--shadow-md); }
.card-success   { background: var(--ui-success-base);   border-color: var(--ui-success-accent); }
.card-highlight { background: var(--ui-highlight-base); border-color: var(--ui-highlight-accent); }
.card-error     { background: var(--ui-error-base);     border-color: var(--ui-error-accent); }
.card-divider   { height: 1px; background: var(--gray-30); margin: 1rem -1.5rem; }
```

### Rules

- 24px padding default; reduce to 16px on mobile only when space is tight.
- Don't nest cards more than one level deep.

---

## 9 · Breadcrumb

```html
<nav aria-label="Breadcrumb" data-aods="breadcrumb">
  <ol class="crumb">
    <li><a href="/">Home</a><span class="crumb-sep" aria-hidden="true">›</span></li>
    <li><a href="/appliances">Appliances</a><span class="crumb-sep" aria-hidden="true">›</span></li>
    <li><span aria-current="page">Washing machines</span></li>
  </ol>
</nav>
```

```css
.crumb { display: flex; gap: 0.375rem; align-items: center; list-style: none; }
.crumb li { display: flex; align-items: center; gap: 0.375rem; }
.crumb a { color: var(--action-secondary-base); text-decoration: none; font-size: 0.8125rem; font-weight: 700; }
.crumb a:hover { text-decoration: underline; }
.crumb span { font-size: 0.8125rem; color: var(--type-tertiary); }
.crumb-sep { color: var(--gray-60); font-size: 0.75rem; }
```

Rules: last item is `aria-current="page"` and not a link. Separators are decorative (`aria-hidden`).

---

## 10 · Tabs

Limit to 2–7 tabs. Use accordion pattern on narrow screens.

```html
<div data-aods="tabs">
  <div class="tab-list" role="tablist">
    <button class="tab-item active" role="tab" aria-selected="true">Description</button>
    <button class="tab-item" role="tab" aria-selected="false">Specifications</button>
    <button class="tab-item" role="tab" aria-selected="false">Reviews</button>
  </div>
  <div class="tab-panel" role="tabpanel">…</div>
</div>
```

```css
.tab-list { display: flex; border-bottom: 1px solid var(--gray-40); gap: 0; }
.tab-item {
  padding: 1rem; font-size: 1rem;
  color: var(--type-primary); cursor: pointer; border: none; background: transparent;
  font-family: 'SmileyFace', Georgia, serif; font-weight: 700;
  border-bottom: 3px solid transparent;
  margin-bottom: -1px; transition: color 150ms, border-color 150ms;
}
.tab-item:hover { color: var(--type-primary); border-bottom-color: var(--gray-40); }
.tab-item.active { color: var(--type-primary); border-bottom-color: var(--action-secondary-base); }
.tab-item:focus-visible { outline: 3px solid var(--action-secondary-glow); outline-offset: 2px; }
```

---

## 11 · Accordion

Progressive disclosure for FAQ, product details, supplementary content. Not for primary navigation.

```html
<div class="accordion" data-aods="accordion">
  <div class="accordion-item">
    <button class="accordion-header" aria-expanded="true" aria-controls="acc-1">
      <span>Delivery information</span>
      <i class="ico ico-chevron-down accordion-chevron" aria-hidden="true"></i>
    </button>
    <div id="acc-1" class="accordion-body">We deliver within 2–3 working days.</div>
  </div>
  <div class="accordion-item">
    <button class="accordion-header" aria-expanded="false" aria-controls="acc-2">
      <span>Returns policy</span>
      <i class="ico ico-chevron-down accordion-chevron" aria-hidden="true"></i>
    </button>
    <div id="acc-2" class="accordion-body" hidden>Return within 30 days.</div>
  </div>
</div>
```

```css
.accordion { overflow: hidden; }
.accordion-item { border-bottom: 1px solid var(--gray-40); }
.accordion-item:last-child { border-bottom: none; }
.accordion-header {
  display: flex; align-items: center; justify-content: space-between;
  width: 100%; padding: 1rem; background: var(--ui-core-base); border: none; cursor: pointer;
  font-family: 'SmileyFace', Georgia, serif; font-size: 1rem; font-weight: 700; color: var(--type-primary);
  text-align: left; transition: background 150ms;
}
.accordion-header:hover,
.accordion-header[aria-expanded="true"] { background: var(--gray-10); }
.accordion-chevron { color: var(--gray-70); transition: transform 200ms; }
.accordion-header[aria-expanded="true"] .accordion-chevron { transform: rotate(180deg); }
.accordion-body[hidden] { display: none; }
```

---

## 12 · Quantity stepper

```html
<div class="qty-control" data-aods="quantity">
  <button class="qty-btn" aria-label="Decrease">−</button>
  <span class="qty-val">1</span>
  <button class="qty-btn" aria-label="Increase">+</button>
</div>
```

```css
.qty-control {
  display: inline-flex; align-items: stretch;
  border: 1px solid var(--gray-40); border-radius: var(--radius-sm); overflow: hidden;
}
.qty-btn {
  width: 40px; height: 40px; background: var(--gray-10); border: none;
  font-size: 1.25rem; color: var(--type-secondary); cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background 150ms;
}
.qty-btn:hover { background: var(--gray-20); }
.qty-val {
  width: 48px; text-align: center; font-size: 1rem; font-weight: 500;
  line-height: 40px; color: var(--type-primary);
  border-left: 1px solid var(--gray-40); border-right: 1px solid var(--gray-40);
}
```

---

## 13 · Loading spinner

```html
<div class="spinner" role="status" aria-live="polite" data-aods="loading-spinner">
  <span class="sr-only">Loading…</span>
</div>

<!-- Small -->
<div class="spinner spinner-sm" role="status"></div>

<!-- On dark background -->
<div class="spinner spinner-white" role="status"></div>
```

```css
@keyframes spin { to { transform: rotate(360deg); } }
.spinner {
  display: inline-block; width: 32px; height: 32px;
  border: 3px solid var(--brand-primary-light);
  border-top-color: var(--action-primary-base);
  border-radius: 50%; animation: spin 0.75s linear infinite;
}
.spinner-sm    { width: 20px; height: 20px; border-width: 2px; }
.spinner-white { border-color: rgba(255,255,255,0.3); border-top-color: #fff; }
```

Rule: show after a 300ms delay; under 300ms, show nothing. For waits over 2s, use a skeleton screen.

---

---

## 14 · Nav (Header)

White header with AO logo, icon navigation, search bar, and a green accent bar. Two main variants: the **Core Site Header** (used on browse/product/account pages) and the **Checkout Header** (used on checkout/basket flows). The core header is fully responsive — simplified icon bar + search row on mobile, full nav + search + categories on desktop.

**Variants:** `core` (full site header — mobile + desktop) · `checkout` (simplified, logo + phone info center + help/basket icons) · `basket` (simplified, logo + account + help + basket)

**When to use which:**
- PDP, category, search, account, homepage → **Core Site Header**
- Checkout, payment, order confirmation → **Checkout Header**
- Basket page → **Basket Header** (same as checkout but adds Account icon)

### HTML — Core Site Header (Mobile)

```html
<header data-aods="nav">
  <nav class="nav-mobile">
    <a href="/" class="nav-logo" aria-label="AO Home">
      <i class="ico ico-ao-logo" aria-hidden="true"></i>
    </a>
    <button class="nav-icon" aria-label="Menu">
      <i class="ico ico-menu nav-icon-img" aria-hidden="true"></i>
      <span class="nav-icon-label">Menu</span>
    </button>
    <div class="nav-mobile-spacer"></div>
    <a href="/account" class="nav-icon">
      <i class="ico ico-account nav-icon-img" aria-hidden="true"></i>
      <span class="nav-icon-label">Sign In</span>
    </a>
    <a href="/basket" class="nav-icon nav-icon--badge" data-count="2" aria-label="Basket, 2 items">
      <i class="ico ico-basket nav-icon-img" aria-hidden="true"></i>
      <span class="nav-icon-label">Basket</span>
    </a>
  </nav>
  <div class="nav-search--mobile">
    <input class="nav-search-input" type="search" placeholder="Search products, brands or advice">
    <button class="nav-search-btn" aria-label="Search"><i class="ico ico-search" aria-hidden="true"></i></button>
  </div>
  <div class="nav-accent"></div>
  <div class="nav-proposition">
    <span class="nav-proposition-item"><i class="ico ico-five-star-membership" aria-hidden="true"></i> Join AO Five Star Membership and save</span>
  </div>
</header>
```

### HTML — Core Site Header (Desktop)

```html
<header data-aods="nav">
  <div class="nav-desktop">
    <div class="nav-desktop-top">
      <a href="/" class="nav-logo" aria-label="AO Home">
        <i class="ico ico-ao-logo" aria-hidden="true"></i>
      </a>
      <div class="nav-search">
        <input class="nav-search-input" type="search" placeholder="Search products, brands or advice">
        <button class="nav-search-btn"><i class="ico ico-search" aria-hidden="true"></i> Let's Go!</button>
      </div>
      <div class="nav-desktop-icons">
        <a href="/track" class="nav-icon"><i class="ico ico-track nav-icon-img" aria-hidden="true"></i><span class="nav-icon-label">Track Order</span></a>
        <a href="/account" class="nav-icon"><i class="ico ico-account nav-icon-img" aria-hidden="true"></i><span class="nav-icon-label">Sign In</span></a>
        <a href="/basket" class="nav-icon nav-icon--badge" data-count="2" aria-label="Basket, 2 items"><i class="ico ico-basket nav-icon-img" aria-hidden="true"></i><span class="nav-icon-label">Basket</span></a>
      </div>
    </div>
    <nav class="nav-categories">
      <a href="/appliances">Appliances</a>
      <a href="/tv">TV &amp; Audio</a>
      <a href="/computing">Computing &amp; Gaming</a>
      <a href="/mobile">Mobile Phones</a>
      <a href="/smart-tech">Smart Tech</a>
      <a href="/floorcare">Floorcare</a>
      <a href="/deals" class="nav-categories-deals">Deals</a>
      <a href="/summer-of-football" class="nav-categories-promo">Summer of Football</a>
      <a href="/membership">AO Membership</a>
      <a href="/help" class="nav-categories-help">Help &amp; Advice</a>
    </nav>
  </div>
  <div class="nav-accent"></div>
  <div class="nav-proposition">
    <span class="nav-proposition-item"><i class="ico ico-price-match-gbp" aria-hidden="true"></i> Price Match Guarantee</span>
    <span class="nav-proposition-item"><i class="ico ico-next-day-delivery" aria-hidden="true"></i> Next day delivery, 7 days a week</span>
    <span class="nav-proposition-item"><i class="ico ico-five-star-approved" aria-hidden="true"></i> Rated Excellent</span>
    <span class="nav-proposition-item"><i class="ico ico-five-star-membership" aria-hidden="true"></i> Join AO Five Star Membership and save</span>
    <span class="nav-proposition-item"><i class="ico ico-finance-gbp" aria-hidden="true"></i> Pay with AO Finance</span>
  </div>
</header>
```

> **Note:** Mobile and desktop headers are both present in a single `<header data-aods="nav">` element. The CSS responsive rules show/hide the appropriate sections. See the full responsive pattern below.

### HTML — Checkout Header

```html
<header data-aods="nav">
  <nav class="nav-mobile nav-checkout">
    <a href="/" class="nav-logo" aria-label="AO Home">
      <i class="ico ico-ao-logo" aria-hidden="true"></i>
    </a>
    <div class="nav-checkout-center">
      <p class="nav-checkout-phone"><strong>0161 470 1600</strong> Open weekdays <strong>8am - 7pm</strong> (sales open at 8:30am), weekends <strong>8am - 5pm</strong></p>
      <p class="nav-checkout-sub">We're here to help. Calls charged at standard rate, even on mobile</p>
    </div>
    <div class="nav-checkout-icons">
      <a href="/help" class="nav-icon nav-checkout-help" aria-label="Help">
        <i class="ico ico-call nav-icon-img" aria-hidden="true"></i>
        <span class="nav-icon-label">Help</span>
      </a>
      <a href="/basket" class="nav-icon nav-icon--badge" aria-label="Basket, 1 item" data-count="1">
        <i class="ico ico-basket nav-icon-img" aria-hidden="true"></i>
        <span class="nav-icon-label">Basket</span>
      </a>
    </div>
  </nav>
  <div class="nav-accent"></div>
</header>
```

> **Responsive behaviour:** `.nav-checkout-center` is hidden on mobile (`display: none`) and shown from `sm` (544px) upward. The Help icon (`.nav-checkout-help`) is shown on mobile and hidden on desktop (where the phone number replaces it).

### HTML — Basket (simplified)

```html
<header data-aods="nav">
  <nav class="nav-mobile nav-checkout">
    <a href="/" class="nav-logo" aria-label="AO Home">
      <i class="ico ico-ao-logo" aria-hidden="true"></i>
    </a>
    <div class="nav-checkout-icons">
      <a href="/account" class="nav-icon">
        <i class="ico ico-account nav-icon-img" aria-hidden="true"></i>
        <span class="nav-icon-label">Account</span>
      </a>
      <a href="/help" class="nav-icon">
        <i class="ico ico-call nav-icon-img" aria-hidden="true"></i>
        <span class="nav-icon-label">Help</span>
      </a>
      <a href="/basket" class="nav-icon">
        <i class="ico ico-basket nav-icon-img" aria-hidden="true"></i>
        <span class="nav-icon-label">Basket</span>
      </a>
    </div>
  </nav>
  <div class="nav-accent"></div>
</header>
```

### CSS

```css
/* Nav — Header */
[data-aods="nav"] { position: sticky; top: 0; z-index: 20; background: var(--ui-core-base); }

/* Mobile nav */
.nav-mobile {
  max-width: 1200px; margin: 0 auto;
  background: var(--ui-core-base);
  display: flex; align-items: center; gap: 0.75rem;
  padding: 0.75rem 1rem;
}
.nav-mobile-spacer { flex: 1; }

/* Mobile search row */
.nav-search--mobile {
  display: flex; padding: 0 1rem 0.75rem; background: #fff;
}
.nav-search--mobile .nav-search-input {
  flex: 1; padding: 0 1rem; height: 44px;
  border: 1px solid var(--gray-40); border-right: none;
  border-radius: var(--radius-md) 0 0 var(--radius-md);
  font-family: 'Inter', sans-serif; font-size: 0.875rem;
  color: var(--type-secondary); outline: none;
}
.nav-search--mobile .nav-search-input::placeholder { color: var(--gray-60); }
.nav-search--mobile .nav-search-btn {
  padding: 0 1.25rem; height: 44px;
  background: var(--action-primary-base); border: none;
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 1.25rem;
}

/* Desktop nav */
.nav-desktop { background: #fff; }
.nav-desktop-top {
  display: flex; align-items: center;
  padding: 0.75rem 2rem; gap: 2rem;
}
.nav-desktop-top .nav-logo { flex-shrink: 0; }
.nav-desktop-top .nav-logo .ico { font-size: 3.5rem; color: var(--brand-primary-base); }
.nav-desktop-top .nav-search {
  flex: 1; max-width: 520px; margin: 0 auto; display: flex;
}
.nav-desktop-top .nav-search-input {
  flex: 1; padding: 0 1rem; height: 44px;
  border: 1px solid var(--gray-40); border-right: none;
  border-radius: var(--radius-md) 0 0 var(--radius-md);
  font-family: 'Inter', sans-serif; font-size: 0.875rem;
  color: var(--type-secondary); outline: none;
  transition: border-color 150ms;
}
.nav-desktop-top .nav-search-input:focus { border-color: var(--brand-primary-base); }
.nav-desktop-top .nav-search-input::placeholder { color: var(--gray-60); }
.nav-desktop-top .nav-search-btn {
  padding: 0 1.25rem; height: 44px;
  background: var(--action-primary-base); border: none;
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.375rem;
  font-family: 'SmileyFace', Georgia, serif; font-weight: 700;
  font-size: 0.875rem; color: #fff; white-space: nowrap;
}
.nav-desktop-top .nav-search-btn .ico { font-size: 1rem; }
.nav-desktop-icons { display: flex; gap: 1.75rem; flex-shrink: 0; align-items: flex-start; }

/* Nav icons (shared) */
.nav-icon {
  position: relative;
  display: flex; flex-direction: column; align-items: center;
  text-decoration: none; cursor: pointer; background: none; border: none;
  gap: 0.125rem;
}
.nav-icon:focus-visible {
  outline: 3px solid var(--action-secondary-glow); outline-offset: 2px;
  border-radius: var(--radius-sm);
}
.nav-icon-img { font-size: 1.75rem; color: var(--type-primary); }
.nav-icon-label {
  font-family: 'Inter', sans-serif; font-size: 0.6875rem; font-weight: 400;
  color: var(--type-primary); line-height: 1.25;
}

/* Badge (red notification dot with count) */
.nav-icon--badge::after {
  content: attr(data-count);
  position: absolute; top: -4px; right: -6px;
  min-width: 18px; height: 18px; padding: 0 4px;
  border-radius: 50%; background: #cf1a30; color: #fff;
  font-family: 'Inter', sans-serif; font-size: 0.6875rem; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
}

/* Desktop icon labels — Inter (not SmileyFace, to stay above 14px minimum) */
@media (min-width: 991px) {
  .nav-icon-label { font-size: 0.8125rem; }
}

/* Logo */
.nav-logo { display: flex; align-items: center; text-decoration: none; flex-shrink: 0; }
.nav-logo .ico { font-size: 3rem; color: var(--brand-primary-base); }
.nav-logo:focus-visible {
  outline: 3px solid var(--action-secondary-glow); outline-offset: 2px;
  border-radius: var(--radius-sm);
}

/* Categories bar */
.nav-categories {
  display: flex; align-items: center; gap: 1.75rem;
  padding: 0.625rem 2rem;
  font-family: 'SmileyFace', Georgia, serif; font-weight: 700; font-size: 0.875rem;
}
.nav-categories a { color: var(--type-primary); text-decoration: none; white-space: nowrap; }
.nav-categories a:hover { text-decoration: underline; }
.nav-categories-deals { color: #cf1a30; }
.nav-categories-promo { color: #cf1a30; }
.nav-categories-help { margin-left: auto; }

/* Checkout / Basket variant */
.nav-checkout { justify-content: space-between; }
.nav-checkout-center {
  flex: 1; text-align: center;
  font-family: 'Inter', sans-serif; line-height: 1.4;
  display: none;
}
@media (min-width: 544px) {
  .nav-checkout-center { display: block; }
  .nav-checkout-icons .nav-checkout-help { display: none; }
}
.nav-checkout-phone { font-size: 0.8125rem; color: var(--type-primary); margin: 0; }
.nav-checkout-sub { font-size: 0.75rem; color: var(--type-tertiary); margin: 2px 0 0; }
.nav-checkout-icons { display: flex; gap: 1.5rem; }

/* Green accent bar */
.nav-accent { height: 4px; background: var(--brand-primary-base); }

/* Proposition bar */
.nav-proposition {
  background: var(--gray-10);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0.75rem 2rem;
  border-top: 1px solid var(--gray-30);
}
.nav-proposition-item {
  display: inline-flex; align-items: center; gap: 0.5rem;
  font-family: 'Inter', sans-serif; font-size: 0.875rem; color: var(--type-tertiary);
  white-space: nowrap;
}
.nav-proposition-item .ico { font-size: 1.25rem; }

/* Responsive — show/hide mobile vs desktop */
@media (max-width: 990px) {
  .nav-desktop { display: none; }
  .nav-proposition-item:not(:first-child) { display: none; }
}
@media (min-width: 991px) {
  .nav-mobile { display: none; }
  .nav-search--mobile { display: none; }
}
```

### Rules

**Core Site Header:**
- Mobile: Logo (top-left, 3rem) + Menu icon + spacer + Sign In + Basket (with badge). Search bar as a separate full-width row below.
- Desktop: Logo (left, 3.5rem) + Search bar (flexible width, max 520px, gray-40 border, `var(--radius-md)` corners) + Track Order / Sign In / Basket icons right-aligned.
- Search button: green `action-primary-base` bg, "Let's Go!" text + search icon on desktop. Icon-only on mobile.
- Categories row: SmileyFace Bold 14px. "Deals" and promos = red `#cf1a30`. "Help & Advice" pushed right with `margin-left: auto`.
- Green accent bar (4px, `brand-primary-base`) separates header from proposition bar.
- Basket icon has red notification badge via `.nav-icon--badge` + `data-count` attribute.
- Proposition bar: `gray-10` bg, Inter 14px, each item prefixed with a Strata icon. Mobile shows one item; desktop shows all 5 with `justify-content: space-between`.
- Icon labels: Inter 11px (mobile), Inter 13px (desktop). Never SmileyFace — it would violate the 14px minimum.
- All interactive elements have `:focus-visible` outlines using `action-secondary-glow`.
- Header is `position: sticky; top: 0` with `z-index: 20`.

**Checkout Header:**
- Simplified: Logo (left) + phone info (center, hidden on mobile) + Help icon + Basket icon (right).
- `.nav-checkout-center` contains phone number and hours. Hidden below 544px; the Help icon is shown instead.
- At 544px+, center phone info is visible and the Help icon hides (redundant).
- No search bar, no categories, no proposition bar — checkout should feel focused and distraction-free.
- Green accent bar still present (brand continuity).

**Basket Header:**
- Same as checkout but adds an Account icon between Logo and Help.

---


Two-tone dark footer with link columns and legal copy.

### HTML

```html
<footer class="footer" data-aods="footer">
  <div class="footer-links">
    <div class="footer-col">
      <a href="#">Contact us</a>
      <a href="#">Help & advice</a>
      <a href="#">About us</a>
      <a href="#">Privacy</a>
      <a href="#">Cookies</a>
    </div>
    <div class="footer-col">
      <a href="#">Our services</a>
      <a href="#">Track your order</a>
      <a href="#">My account</a>
      <a href="#">AO Care</a>
    </div>
  </div>
  <div class="footer-secondary">
    <div class="footer-col">
      <a href="#">Terms & Conditions</a>
      <a href="#">Careers</a>
      <a href="#">AO Life</a>
    </div>
    <div class="footer-col">
      <a href="#">Modern Slavery Statement</a>
      <a href="#">Affiliates</a>
      <a href="#">Partners</a>
    </div>
  </div>
  <div class="footer-legal">
    <p>ao.com is operated by AO Retail Limited, registered in England with company number 03914998 whose registered office is at 5a, The Parklands, Lostock, Bolton, BL6 4SD.</p>
    <p>The goods you buy from this site will be purchased from AO Retail Limited.</p>
    <p>Credit is provided by NewDay Ltd. AO Retail Limited acts as a credit broker for NewDay Ltd on an exclusive basis and is not a lender. Subject to status. Terms apply.</p>
  </div>
</footer>
```

### CSS

```css
.footer { width: 100%; }
.footer-links {
  background: var(--gray-90);
  display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;
  padding: 1.5rem 1rem;
}
.footer-col {
  display: flex; flex-direction: column; gap: 1.5rem;
}
.footer-links a {
  font-family: 'SmileyFace', Georgia, serif; font-weight: 700;
  font-size: 0.875rem; color: #fff; text-decoration: none; line-height: 1.25;
}
.footer-links a:hover { text-decoration: underline; }

.footer-secondary {
  background: var(--gray-100);
  display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;
  padding: 1.5rem 1rem 1rem;
}
.footer-secondary a {
  font-family: 'Inter', sans-serif; font-size: 0.875rem;
  color: #fff; text-decoration: none; line-height: 1.625;
}
.footer-secondary a:hover { text-decoration: underline; }

.footer-legal {
  background: var(--gray-100);
  padding: 1rem;
  text-align: center;
}
.footer-legal p {
  font-family: 'Inter', sans-serif; font-size: 0.75rem;
  color: var(--gray-50); line-height: 1.625;
  margin: 0 0 1rem;
}

@media (min-width: 990px) {
  .footer-links { padding: 1rem 8.5rem; display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap; }
  .footer-links .footer-col { flex-direction: row; gap: 2rem; }
  .footer-secondary { padding: 1.5rem 8.5rem; display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap; }
  .footer-secondary .footer-col { flex-direction: row; gap: 2rem; }
  .footer-legal { padding: 1rem 9rem 2rem; }
}
```

### Rules

- Footer link section uses SmileyFace Bold 14px (like category nav)
- Secondary links use Inter Regular 14px
- Legal copy uses Inter Regular 12px in gray-50
- Two background tones: gray-90 for primary links, gray-100 for secondary + legal
- Mobile: 2 columns. Desktop: 4 columns with wider padding
- `data-aods="footer"` on the root element
