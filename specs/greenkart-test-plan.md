# GreenKart E-Commerce Test Plan

## Application Overview

GreenKart is an e-commerce web application for selling vegetables and fruits online. Users can browse products, search items, add to cart, apply promo codes, and complete checkout with country selection. The platform includes 30 products with quantity management and promotional code discount functionality.

## Test Scenarios

### 1. Product Browsing

**Seed:** `tests/seed.spec.ts`

#### 1.1. Home page loads correctly

**File:** `tests/product-browsing/home-page.spec.ts`

**Steps:**
  1. Navigate to https://rahulshettyacademy.com/seleniumPractise/#/
    - expect: Page loads successfully
    - expect: GreenKart logo visible
    - expect: Search bar present
    - expect: 30 products displayed in grid
  2. Verify product card structure
    - expect: Each product shows image, name, and price
    - expect: Quantity selector buttons present
    - expect: ADD TO CART button visible

#### 1.2. Search finds correct products

**File:** `tests/product-browsing/search.spec.ts`

**Steps:**
  1. Click search box and type tomato
    - expect: Search field updates
    - expect: Only tomato products shown
  2. Clear search
    - expect: All 30 products reappear

#### 1.3. Invalid search shows no results

**File:** `tests/product-browsing/search-empty.spec.ts`

**Steps:**
  1. Search for xyz12345
    - expect: No products displayed

### 2. Shopping Cart

**Seed:** `tests/seed.spec.ts`

#### 2.1. Add item to cart

**File:** `tests/cart/add-item.spec.ts`

**Steps:**
  1. Click ADD TO CART on Brocolli
    - expect: Item added to cart
    - expect: Cart count updated
  2. Click cart icon
    - expect: Cart dropdown opens
    - expect: Brocolli shown with price ₹120

#### 2.2. Remove item from cart

**File:** `tests/cart/remove-item.spec.ts`

**Steps:**
  1. Add product to cart
    - expect: Item in cart
  2. Click × button next to item
    - expect: Item removed from cart

#### 2.3. Proceed to checkout

**File:** `tests/cart/checkout.spec.ts`

**Steps:**
  1. Add Tomato to cart and click PROCEED TO CHECKOUT
    - expect: Cart page loads at #/cart
    - expect: Product table shown
    - expect: Total amount displayed

### 3. Quantity Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Increase quantity

**File:** `tests/quantity/increase.spec.ts`

**Steps:**
  1. Click + button 3 times on a product
    - expect: Quantity increases from 1 to 4

#### 3.2. Decrease quantity

**File:** `tests/quantity/decrease.spec.ts`

**Steps:**
  1. Increase quantity to 3 then click - twice
    - expect: Quantity decreases to 1

#### 3.3. Add with custom quantity

**File:** `tests/quantity/custom.spec.ts`

**Steps:**
  1. Set quantity to 5 and click ADD TO CART
    - expect: Product added with quantity 5
    - expect: cart shows 5x price

### 4. Checkout Process

**Seed:** `tests/seed.spec.ts`

#### 4.1. Apply valid promo code

**File:** `tests/checkout/valid-promo.spec.ts`

**Steps:**
  1. Add Tomato to cart and proceed to checkout
    - expect: Cart page shows total 16
  2. Enter rahulshettyacademy and click Apply
    - expect: Code applied message shown
    - expect: Discount becomes 10%
    - expect: Total After Discount shows 14.4

#### 4.2. Apply invalid promo code

**File:** `tests/checkout/invalid-promo.spec.ts`

**Steps:**
  1. Enter invalid code and click Apply
    - expect: Error or no discount applied

#### 4.3. Complete order with country

**File:** `tests/checkout/country-select.spec.ts`

**Steps:**
  1. Add item and proceed to checkout
    - expect: At cart page
  2. Click Place Order
    - expect: Country selection page appears
  3. Select India, check terms, click Proceed
    - expect: Order processed
    - expect: Page navigates to home

### 5. Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 5.1. High quantity selection

**File:** `tests/edge-cases/high-qty.spec.ts`

**Steps:**
  1. Set quantity to 999
    - expect: Large quantity accepted

#### 5.2. Proceed without country selection

**File:** `tests/edge-cases/no-country.spec.ts`

**Steps:**
  1. Reach country page and click Proceed without selecting
    - expect: Error shown or Proceed disabled

#### 5.3. Proceed without terms agreement

**File:** `tests/edge-cases/no-terms.spec.ts`

**Steps:**
  1. Select country but do not check terms, then click Proceed
    - expect: Error shown or Proceed disabled
