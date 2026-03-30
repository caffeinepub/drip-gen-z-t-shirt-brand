# DRIP - Gen-Z T-shirt Brand E-Commerce

## Current State
New project. Empty backend and minimal frontend scaffold.

## Requested Changes (Diff)

### Add
- Full e-commerce website for a trendy Indian Gen-Z T-shirt brand
- Hero banner with catchy tagline and T-shirt mockup visuals
- Sections: Trending Now, Best Sellers, Limited Drops
- Product grid (Instagram-style) with hover effects and pricing
- Product detail page: image gallery with zoom, size selector, Add to Cart / Buy Now CTA
- Trust elements: customer reviews, star ratings, delivery badges
- Sticky navigation bar with search and cart icon
- Search bar and category filters
- Footer with social links (Instagram, Twitter, WhatsApp) and newsletter signup
- Cart sidebar/modal
- Mobile-first responsive design
- Smooth scroll and animations

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan

### Backend
- Product catalog: id, name, category, price (INR), originalPrice, images[], sizes[], badge (trending/bestseller/limited), rating, reviewCount, stock
- Categories: All, Oversized, Graphic Tees, Solid, Hoodies
- Cart: add/remove/update quantity per session (in-memory or stable var map per principal)
- Reviews: per product review list
- Newsletter: store email subscriptions
- Search: query products by name/tag

### Frontend
- App.tsx: routing between Home and Product detail
- Navbar: sticky, logo, nav links, search icon, cart badge
- HeroSection: full-viewport banner, bold tagline, CTA button, T-shirt image
- ProductCard: image, hover zoom overlay, name, price, badge pill, rating stars, add to cart
- ProductGrid: masonry/grid layout, filter tabs
- Sections: TrendingNow, BestSellers, LimitedDrops — each a horizontal scroll or grid of ProductCards
- ProductDetail: image carousel with zoom, size chips, qty selector, Add to Cart + Buy Now buttons, reviews section
- CartSidebar: slide-in panel, item list, subtotal, checkout CTA
- TrustBar: fast delivery, easy returns, 100% cotton badges
- Footer: brand tagline, social icons, newsletter form
- Animations: fade-in on scroll, hover scale transforms, smooth transitions
