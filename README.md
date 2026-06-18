# Carbon Emissions Reporting Platform

## Overview

The Carbon Emissions Reporting Platform is a full-stack ESG (Environmental, Social, and Governance) reporting solution designed to help organizations track, calculate, analyze, and visualize greenhouse gas (GHG) emissions.

The platform follows the Greenhouse Gas (GHG) Protocol and supports Scope 1 (Direct Emissions) and Scope 2 (Indirect Energy Emissions). It provides historical emission factor management, audit logging, advanced analytics, and interactive dashboards for sustainability reporting.

This project was developed as part of the Data Developer Intern assignment for Exascale Deeptech & AI Pvt. Ltd.

---

## Features

### Emission Management

* Record Scope 1 emissions (fuel consumption, material usage, etc.)
* Record Scope 2 emissions (electricity consumption)
* Automatic emission calculation using emission factors
* Historical factor selection based on activity date
* Manual emission overrides

### Audit & Compliance

* Complete audit trail for overridden records
* Historical accuracy through versioned emission factors
* Traceability of emission calculations

### Advanced Analytics

* Year-over-Year (YoY) Emissions Comparison
* Emission Intensity Calculation
* Emission Hotspot Analysis
* Monthly Emissions Trend
* Quarterly Emissions Analysis
* Plant-wise Emissions Reporting

### Dashboard

* KPI Cards
* Stacked Bar Charts
* Donut/Pie Charts
* Trend Analysis Charts
* Interactive ESG Dashboard

### Containerization

* Dockerized frontend
* Dockerized backend
* PostgreSQL database container
* Docker Compose orchestration

---

## Technology Stack

### Frontend

* React.js
* Axios
* Recharts
* CSS

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL

### ORM

* Prisma ORM

### Containerization

* Docker
* Docker Compose

---

## System Architecture

```text
React Dashboard
       |
       v
Express REST API
       |
       v
Prisma ORM
       |
       v
PostgreSQL Database
       |
       v
GHG Dataset (Excel)
```

---

## Database Schema

### EmissionFactor

Stores versioned emission factors.

| Field       | Description      |
| ----------- | ---------------- |
| activity    | Activity name    |
| factorValue | Emission factor  |
| source      | Source of factor |
| validFrom   | Start date       |
| validTo     | End date         |

---

### EmissionRecord

Stores all emission calculations.

| Field              | Description          |
| ------------------ | -------------------- |
| activity           | Activity name        |
| amount             | Activity quantity    |
| scope              | Scope1 / Scope2      |
| calculatedEmission | Calculated emissions |
| location           | Plant location       |
| quarter            | Reporting quarter    |

---

### AuditLog

Tracks all manual overrides.

| Field    | Description             |
| -------- | ----------------------- |
| recordId | Linked record           |
| oldValue | Previous emission value |
| newValue | Updated emission value  |
| reason   | Override reason         |

---

### BusinessMetric

Stores business KPIs used for intensity calculations.

| Field      | Description    |
| ---------- | -------------- |
| metricName | KPI name       |
| value      | KPI value      |
| metricDate | Reporting date |

---

## Emission Calculation Logic

The platform calculates emissions using:

```text
Activity Data × Emission Factor = GHG Emissions
```

Example:

```text
100 Liters Diesel × 2.75 kgCO₂e/Liter
= 275 kgCO₂e
```

---

## Historical Accuracy

The system automatically selects the emission factor valid during the activity period.

Example:

| Year | Diesel Factor |
| ---- | ------------- |
| 2023 | 2.68          |
| 2024 | 2.75          |
| 2025 | 2.80          |
| 2026 | 2.85          |

A 2024 activity will always use the 2024 factor, even if newer factors exist.

---

## Analytics APIs

### YoY Emissions

```http
GET /api/analytics/yoy
```

Returns total Scope 1 and Scope 2 emissions for current and previous years.

---

### Emission Hotspots

```http
GET /api/analytics/hotspot
```

Returns emission breakdown by source.

---

### Emission Intensity

```http
GET /api/analytics/intensity
```

Returns:

```text
kgCO₂e per Ton Produced
```

---

### Monthly Emissions

```http
GET /api/analytics/monthly
```

Returns monthly emission trends.

---

### Quarterly Emissions

```http
GET /api/analytics/quarterly
```

Returns quarterly emission totals.

---

### Plant Emissions

```http
GET /api/analytics/plant
```

Returns plant-wise emission breakdown.

---

## Dataset

The platform uses the provided:

```text
GHG Sheet.xlsx
```

containing:

* Scope 1 Emissions
* Scope 2 Emissions
* Scope 3 Emissions (not implemented)
* Emission Factors
* Plant Information
* Quarterly Reporting Data

Imported Records:

* Scope 1 Records: 123
* Scope 2 Records: 18

---

## Running Locally

### Backend

```bash
cd backend
npm install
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

### Database Migration

```bash
npx prisma migrate dev
```

---

### Seed Data

```bash
node prisma/seed.js
```

---

## Docker Setup

Build and start all services:

```bash
docker compose up --build
```

Services:

| Service    | URL                   |
| ---------- | --------------------- |
| Frontend   | http://localhost:5173 |
| Backend    | http://localhost:5001 |
| PostgreSQL | localhost:5432        |

---

## Project Structure

```text
carbon-emissions-platform
│
├── frontend
│   ├── src
│   ├── charts
│   ├── components
│   └── pages
│
├── backend
│   ├── prisma
│   ├── src
│   │   ├── controllers
│   │   ├── routes
│   │   └── server.js
│
├── docker-compose.yml
└── README.md
```

---

## Future Enhancements

* Scope 3 Emissions Support
* User Authentication & Roles
* Automated ESG Report Generation
* CSV/Excel Export
* Sustainability Benchmarking
* Predictive Emission Forecasting

---

## Author

Shwetanshu Kumar

B.Tech – Computer Science & System Engineering

KIIT University, Bhubaneswar

---

## Assignment Submission

Submitted as part of the Data Developer Intern hiring process for:

Exascale Deeptech & AI Pvt. Ltd.
