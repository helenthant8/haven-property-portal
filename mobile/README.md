# Haven mobile app

Haven is a native iOS and Android property browsing app built with Expo SDK 58, React Native, TypeScript, and Expo Router. It uses the existing Express API; it does not add another backend.

## Run locally

Use Node.js 22.13 or newer and install the dependencies from this folder:

```sh
npm install
npx expo start
```

Set `EXPO_PUBLIC_API_BASE_URL` in a `.env` file to the API URL reachable from the device, including `/api/v1`. For an iOS simulator or Android emulator, use `http://localhost:4000/api/v1` or the emulator's host alias as appropriate. A physical phone must use the computer's LAN IP, for example `http://192.168.1.20:4000/api/v1`; the phone and development computer must be on the same network. The backend must be running and reachable on port 4000. Android builds may require HTTPS or an explicit development-only cleartext network configuration when using a local HTTP API.

The app sends API requests with credentials enabled and relies on the API's existing HTTP-only session cookie for sign-in. For production, configure the API and app to use HTTPS. The backend's CORS setting is for browsers; native app requests are not subject to browser CORS enforcement.

## App areas

- Browse published listings with Buy/Rent, city, property type, price, bedroom, and sort filters.
- Open listing details and call the owner using the provided phone number.
- Sign in or create a Guest or Owner account; manage Guest favorites.
- Owners can review their listings and create, edit, publish, or save drafts.
- Admins can review the portal summary and archive or restore listings.

Seed inventory is local demonstration data, not verified real-world property inventory. Local demo accounts and password are listed in `../backend/README.md`.
