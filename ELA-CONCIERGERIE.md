# API ELA Conciergerie — contrat Next.js

Base : `/wp-json/multiservice/v1`

## Enveloppe

Succès :
```json
{
  "success": true,
  "data": {},
  "meta": { "brand_id": 1, "request_id": "..." },
  "error": null
}
```

Erreur : `success: false`, `data: null`, `error: { code, message, details }`.

## Catalogue

| Route | Format `data` |
|--------|----------------|
| `GET /cars`, `/cars/{id}` | Champs ELA (`price_per_day`, `image_url`, `gallery[]`, …) |
| `GET /villas`, `/villas/{id}` | `location` type « Almadies, Dakar » |
| `GET /events`, `/events/{id}` | `price_from`, `includes[]` |
| `GET /transfers`, `/transfers/{id}` | Aéroport = **Diamniadio (AIBD)** |
| `GET /news` | `{ items, categories }` ou `?format=array` |
| `GET /news/{slug}` | Article + `body[]` |
| `GET /projects`, `/projects/{slug}` | Portfolio + `body[]` |

## Images

Chaque champ image / galerie accepte **URL string** ou **objet média** `{ source_url, url, guid }`. Mélange autorisé dans `gallery[]`.

## Pas d’endpoint accueil

Hero, destinations, témoignages = **frontend uniquement**.

## CORS

Multiservice → Paramètres : `http://localhost:3000` + domaine prod.

Devise / fuseau : **XOF**, **Africa/Dakar** (réglages core).