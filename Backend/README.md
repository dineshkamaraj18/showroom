# Bike & Showroom Backend (Express + Mongoose)

## Setup

```bash
cd Backend
npm install
```

Create/Update `.env`:

- `PORT`
- `MONGODB_URI`

## Run

```bash
npm run dev
```

Server: `http://localhost:5000`

## Endpoints

### Bikes
- `GET /api/bikes`
- `GET /api/bikes/:id`
- `POST /api/bikes`
- `PUT /api/bikes/:id`
- `DELETE /api/bikes/:id`

Example payload:

```json
{
  "name": "Speedster",
  "brand": "Yamaha",
  "price": 999,
  "showroomId": "PUT_SHOWROOM_OBJECTID_HERE"
}
```

### Showrooms
- `GET /api/showrooms`
- `GET /api/showrooms/:id`
- `POST /api/showrooms`
- `PUT /api/showrooms/:id`
- `DELETE /api/showrooms/:id`

Example payload:

```json
{
  "name": "Downtown Showroom",
  "location": "Bengaluru"
}
```

