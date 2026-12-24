Varahaa Boutique & Fancy FRONTEND - CUSTOMER SHOPPING FLOW (PHASE 2)

FILES
- App.jsx: replace src/App.jsx
- App.css: replace src/App.css
- Admin.jsx: replace src/Admin.jsx
- Admin.css: keep your existing src/Admin.css (no changes required in this phase)

INSTALL
1. Open C:\Users\Admin\my-react-app\src
2. Replace App.jsx, App.css and Admin.jsx with the supplied files.
3. Keep Admin.css in the same src folder.
4. Run:
   cd C:\Users\Admin\my-react-app
   npm run dev
5. Test the storefront at http://localhost:5173/
6. Test admin at http://localhost:5173/admin

WHAT IS INCLUDED
- Cart and wishlist saved in localStorage.
- Checkout form with delivery address validation.
- Demo Cash on Delivery selection (no payment is taken).
- Demo order creation and confirmation page.
- Demo order history page at /account/orders.
- Admin catalogue changes are synchronised with the storefront in the same browser.
- Admin seed catalogue now contains all 12 original Varahaa Boutique & Fancy products.
- Customer login/register screen remains UI-only and clearly explains that authentication is deferred until Spring Boot integration.

DEMO ADMIN LOGIN
Email: admin@Varahaa Boutique & Fancy.in
Password: Varahaa Boutique & Fancy@123

IMPORTANT
This is frontend prototype behaviour only. Orders are stored in this browser and are not sent to a server. No payment, email, delivery booking, real customer authentication, or secure admin authorization exists yet. Do not use this as a live store. Browser localStorage can be cleared and has limited capacity, especially for uploaded images.
