
# UI / UX Specifications

## Public Pages  
- Homepage: hero banner, categories (Men/Women), sleeve types filters.  
- Category page: list products filtered by category + sleeve type dropdown.  
- Product detail page: images carousel, title, price, description, add to cart button.  
- Cart page: list items, quantity control, total price, checkout button.  
- Checkout page: form for user details (if not logged in), payment button (redirect to SSLCOMMERZ).  
- User profile/orders: view list of orders, status.

## Admin Pages  
- Dashboard: summary (products count, orders pending).  
- Products management: list, add/edit/delete product.  
- Orders management: list orders with status, update status.  
- Users management (optional): list users.

## Components  
- Navbar with login/user menu, admin link (if role=ADMIN).  
- Footer.  
- ProductCard, CategoryFilter, SleeveTypeFilter, CartItem, etc.

## Responsive Behaviour  
- Mobile: sidebar for filters, grid layout two columns.  
- Desktop: filters sidebar always visible, grid three or four columns.
