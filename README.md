# QuickBite — College Canteen Pre-Order Website

A responsive front-end prototype for a college canteen pre-order and pickup service.

## Run it
1. Download and extract `QuickBite_College_Canteen.zip`.
2. Open the extracted folder in VS Code.
3. Open `index.html`.
4. Run with the Live Server extension, or open `index.html` directly in a browser.

## Included files
- `index.html` — complete page and modal markup
- `style.css` — responsive visual design
- `script.js` — menu filters, search, cart, quantity controls, pickup checkout, demo order saving and order tracking

## Features in this prototype
- Food menu with categories and search
- Add to cart, update quantities and subtotal
- Pre-order checkout with student details
- Pickup date and time-slot selection
- Demo payment preference selector
- Order ID confirmation and order tracking
- Pickup-counter check-in and handover timer
- 30-minute wait guarantee: over 30 minutes from check-in to handover makes the demo order free (₹0 due)
- Post-order ratings for food quality, freshness and time management
- Responsive mobile navigation
- Demo sign-in preview

## Important limitations
This is a front-end student project prototype. Orders and cart data are stored only in the browser's `localStorage`. There is no live canteen/admin connection, real account authentication, real payment processing, stock management, notifications, or server/database. The 30-minute guarantee and check-in/handover buttons are simulated in the browser and are not tamper-proof. A real deployment must record check-in and handover using trusted server timestamps and staff confirmation, define exclusions for late student arrival or changes, and provide a proper refund/waiver workflow. Do not enter real sensitive student or payment information. For a real campus launch, connect a secure backend and a canteen staff dashboard, verify available pickup capacity, and integrate a compliant payment provider.


### Sign-in options (demo)
- Students sign in with a 10-digit mobile number and Student ID.
- Outside visitors sign in with a 10-digit mobile number and a 6-digit OTP.
- Demo visitor OTP: `123456`. No SMS is sent; real OTP verification requires a secure backend and SMS provider.
