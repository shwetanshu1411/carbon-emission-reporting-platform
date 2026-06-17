# Carbon Emissions Reporting Platform

## Overview

The Carbon Emissions Reporting Platform is a web-based application designed to help organizations track, calculate, and analyze greenhouse gas (GHG) emissions based on the GHG Protocol.

The platform supports:

- Scope 1 Emissions (Direct Emissions)
- Scope 2 Emissions (Indirect Emissions)
- Historical Emission Factor Tracking
- Emission Intensity Analysis
- Emission Hotspot Identification
- Year-over-Year Emissions Reporting
- Audit Logging for Manual Overrides

---

## Architecture

```
Frontend (React + Recharts)
            |
            v
Backend (Express.js)
            |
            v
Prisma ORM
            |
            v
PostgreSQL
```

---

## Technology Stack

### Frontend

- React
- Axios
- Recharts
- CSS

### Backend

- Node.js
- Express.js
- Prisma ORM

### Database

- PostgreSQL

### Deployment

- Docker
- Docker Compose

---

## Database Schema

### EmissionFactor

Stores versioned emission factors.

| Field | Type |
|---------|---------|
| id | Integer |
| activity | String |
| factorValue | Float |
| source | String |
| validFrom | Date |
| validTo | Date |

---

### EmissionRecord

Stores recorded emissions.

| Field | Type |
|---------|---------|
| id | Integer |
| activity | String |
| amount | Float |
| activityDate | Date |
| scope | String |
| calculatedEmission | Float |

---

### AuditLog

Tracks manual overrides.

| Field | Type |
|---------|---------|
| id | Integer |
| oldValue | Float |
| newValue | Float |
| reason | String |

---

### BusinessMetric

Stores production metrics.

| Field | Type |
|---------|---------|
| metricName | String |
| value | Float |
| metricDate | Date |

---

## Core Calculation

GHG emissions are calculated using:

```text
Activity Data × Emission Factor = CO₂e Emissions
```

Example:

```text
100 Liters Diesel × 2.75
= 275 kgCO₂e
```

---

## Historical Accuracy

The platform uses the emission factor that was valid on the activity date.

Example:

| Year | Diesel Factor |
|--------|--------|
| 2023 | 2.68 |
| 2024 | 2.75 |
| 2025 | 2.85 |

A 2023 emission record uses the 2023 factor even if newer factors exist.

---

## Features

### Emission Management

- Create emission records
- Scope 1 and Scope 2 support
- Historical factor selection

### Audit Trail

- Manual emission override
- Audit logging

### Analytics

#### Year-over-Year Emissions

Returns emissions grouped by Scope.

#### Emission Hotspots

Identifies highest emission sources.

#### Emission Intensity

Calculates:

```text
kgCO₂e / Ton Produced
```

#### Monthly Trend

Tracks emissions over time.

---

## API Endpoints

### Emissions

POST

```http
/api/emissions
```

Create emission record.

---

POST

```http
/api/emissions/:id/override
```

Override emission value.

---

### Analytics

GET

```http
/api/analytics/yoy
```

GET

```http
/api/analytics/hotspot
```

GET

```http
/api/analytics/intensity
```

GET

```http
/api/analytics/monthly
```

---

### Business Metrics

POST

```http
/api/business-metrics
```

Create business metric.

---

## Dashboard Visualizations

- KPI Card (Emission Intensity)
- Stacked Bar Chart (YoY Emissions)
- Donut Chart (Emission Hotspots)
- Line Chart (Monthly Trend)

---

## Local Setup

### Backend

```bash
cd backend

npm install

npx prisma migrate dev

node prisma/seed.js

npm run dev
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Docker Setup

Build and run:

```bash
docker-compose up --build
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5001/api/health
```

---

## Future Enhancements

- Scope 3 Emissions
- User Authentication
- Export Reports (PDF/Excel)
- ESG Compliance Dashboard
- Role-Based Access Control

---

## Author

Shwetanshu Kumar

B.Tech CSE
KIIT University