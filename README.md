# ELA Conciergerie (frontend)

Next.js App Router — plateforme premium multiservice connectée à l’API WordPress Multiservice.

## Démarrage

```bash
cd web
cp .env.example .env.local
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## Notes

- Les catalogues basculent sur des **données de démonstration** (badge visible) si l’API est vide ou indisponible.
- Une réservation n’est jamais affichée comme confirmée sans succès `POST /bookings`.
- CORS : whitelister `http://localhost:3000` dans **Multiservice → Paramètres** (WordPress).
