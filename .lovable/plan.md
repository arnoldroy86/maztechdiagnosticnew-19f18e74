Create a dedicated `/contact` route with full contact details and a contact form.

## Plan

1. **Extract shared layout components** from `src/routes/index.tsx`:
   - `src/components/Header.tsx` — sticky header with logo, smart nav (anchors on home, hash-links on other pages), and CTA button
   - `src/components/Footer.tsx` — site footer with links and contact info

2. **Update `src/routes/index.tsx`** — replace inline `Header` and `Footer` with imports from the shared components. Keep all page sections unchanged.

3. **Create `src/routes/contact.tsx`** — new route file containing:
   - Shared `Header` and `Footer`
   - Hero-style heading "Contact Us"
   - Contact detail cards (Phone, Email, Address, WhatsApp)
   - Business hours
   - A functional contact form (Name, Email, Phone, Message) using existing shadcn `Input`, `Textarea`, and `Button` components
   - Embedded Google Maps iframe for Mountain View Mall, Waiyaki Way
   - Consistent styling with the existing design system (brand orange, blue, rounded cards, shadows)

4. **Update `src/routes/__root.tsx`** — add `<Link>` import if needed for navigation.

All navigation will use TanStack Router `Link` for cross-page links and anchor/hash links for same-page sections.
