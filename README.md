# SupplyIQ — Real-Time Supplier Reliability Intelligence Platform

![AWS](https://img.shields.io/badge/AWS-Serverless-orange?logo=amazon-aws) ![CDK](https://img.shields.io/badge/IaC-AWS%20CDK%20TypeScript-blue) ![Node.js](https://img.shields.io/badge/Runtime-Node.js%2018-green) ![React](https://img.shields.io/badge/Frontend-React-cyan) ![Region](https://img.shields.io/badge/Region-ap--south--1%20Mumbai-yellow) ![Cost](https://img.shields.io/badge/Cost-%241--3%20Total-brightgreen)

---

## 🔗 Live Links

| | Link |
|---|---|
| 🌐 **Live Dashboard** | http://supplyiq-frontend-751667630711.s3-website.ap-south-1.amazonaws.com |
| 📦 **GitHub Repo** | https://github.com/MH469Arya/supplyiq-aws |

---

## 🏆 Overview

SupplyIQ is a real-time supplier reliability scoring platform built entirely on AWS serverless architecture. Every supplier action — delivery, invoice, quality report, or communication — streams in as an event and triggers an automatic score recalculation within **2 seconds**. At-risk suppliers are flagged before failures happen, not after.

Companies today score suppliers using monthly spreadsheets and gut feel. By the time a supplier is flagged as unreliable, the damage has already happened. SupplyIQ solves this with event-driven, real-time intelligence.

| | |
|---|---|
| **Region** | ap-south-1 (Mumbai) |
| **Architecture** | 100% Serverless — zero servers to manage |
| **Total Cost** | ~$1–3 (stays within free tier at demo scale) |
| **Deployment** | AWS CDK (TypeScript) — `cdk deploy` |
| **Runtime** | Node.js 18 |
| **Frontend** | React hosted on S3 Static Website |

---

## 📸 Application Screenshots

### Dashboard — Live Metrics
![Dashboard](docs/screenshots/dashboard.png)

### Signal Breakdown — Per Supplier
![Signal Breakdown](docs/screenshots/signal-breakdown.png)

### Suppliers Table
![Suppliers](docs/screenshots/suppliers.png)

### Send Event — Test Pipeline
![Send Event](docs/screenshots/send-event.png)

### Alert Email — Real SNS Notification
![Alert Email](docs/screenshots/alert-email.png)

---

## 🖥️ AWS Console Screenshots

### DynamoDB — All 4 Tables
![DynamoDB Tables](docs/screenshots/console-dynamodb-tables.png)

### DynamoDB — Live Supplier Scores
![DynamoDB Scores](docs/screenshots/console-dynamodb-scores.png)

### Lambda — All 4 Functions
![Lambda Functions](docs/screenshots/console-lambda-functions.png)

### Lambda — Score Engine Monitoring
![Lambda Monitor](docs/screenshots/console-lambda-monitor.png)

### API Gateway — All Routes
![API Gateway](docs/screenshots/console-apigateway.png)

### CloudWatch — Live Dashboard
![CloudWatch](docs/screenshots/console-cloudwatch.png)

### DynamoDB — Audit Trail
![Audit Table](docs/screenshots/console-audit-table.png)

### S3 — Both Buckets
![S3 Buckets](docs/screenshots/console-s3-buckets.png)

### Athena — SQL Query Results
![Athena](docs/screenshots/console-athena-query.png)

---

## 🏗️ Architecture

![Architecture Diagram](docs/architecture.png)

```
Supplier Events / Demo Simulator
│
▼
API Gateway (supplyiq-api)
│
▼
λ Event Ingestion ──────────────────────────────────┐
│                                                    │
▼                                                    ▼
DynamoDB (supplyiq-events)              DynamoDB (supplyiq-suppliers)
│
Streams
▼
λ Score Engine
│
▼
DynamoDB (supplyiq-scores)
│
Streams
▼
λ Anomaly Detector
│                    │
▼                    ▼
DynamoDB (supplyiq-audit)    SNS → SES (Email Alert)

EventBridge (1hr) → λ Data Exporter → S3 → Athena → Glue

React Dashboard → S3 Static Website Hosting
```

---

## ✨ Features

- ⚡ **Real-time scoring** — supplier score updates within 2 seconds of any event
- 📊 **5-signal weighted algorithm** — on-time delivery, quality, invoice, response, trend
- 🚨 **4 anomaly detection rules** — automated email alerts on risk detection
- 📋 **Full audit trail** — every alert logged to DynamoDB with alertId + timestamp
- 🔍 **SQL analytics** — Athena queries on historical S3 data
- 🎮 **Event simulator** — seed data, live stream, score report modes
- 💻 **React dashboard** — 4 pages: Dashboard, Suppliers, Signal Breakdown, Send Event
- 🏗️ **Infrastructure as Code** — entire AWS stack deployed via CDK TypeScript

---

## 🛠️ Tech Stack

| Layer | Service | Purpose |
|---|---|---|
| API | Amazon API Gateway | REST endpoints — 5 routes |
| Compute | AWS Lambda × 4 (Node.js 18) | Event processing, scoring, alerts, export |
| Database | Amazon DynamoDB × 4 | Real-time data storage |
| Streaming | DynamoDB Streams | Event-driven Lambda triggers |
| Alerting | Amazon SNS + SES | Automated email notifications |
| Scheduling | Amazon EventBridge | Hourly data export trigger |
| Analytics | S3 + Athena + Glue Data Catalog | SQL queries on historical data |
| Frontend | React + S3 Static | Dashboard UI |
| IaC | AWS CDK (TypeScript) | Infrastructure as code |
| IAM | IAM Roles + Policies | Least privilege access |

---

## 📊 Scoring Algorithm

Each supplier gets a **composite score (0–100)** recalculated automatically on every new event:

| Signal | Weight | How it's measured |
|---|---|---|
| On-Time Delivery Rate | **35%** | % of deliveries marked `onTime: true` |
| Quality Pass Rate | **25%** | % of quality reports marked `passed: true` |
| Invoice Accuracy | **20%** | % of invoices marked `accurate: true` |
| Score Trend (7-day) | **10%** | Last 7 days vs prior 7 days delivery rate |
| Communication Response | **10%** | % of comms `respondedWithin24h: true` |

| Score Range | Risk Level | Meaning |
|---|---|---|
| ≥ 80 | 🟢 STABLE | Reliable supplier |
| 60–79 | 🟡 WATCH | Monitor closely |
| < 60 | 🔴 AT_RISK | Immediate action required |

---

## 🚨 Anomaly Detection Rules

| Rule | Trigger Condition | Severity | Action |
|---|---|---|---|
| CRITICAL_SCORE | Score drops below 40 | 🔴 CRITICAL | SNS + Audit log |
| RAPID_DECLINE | Score drops 15+ points in one update | 🟠 HIGH | SNS + Audit log |
| WATCH_THRESHOLD | Supplier moves from STABLE → WATCH/AT_RISK | 🟡 MEDIUM | SNS + Audit log |
| DELIVERY_SIGNAL_DROP | On-time delivery signal drops 20+ points | 🟡 MEDIUM | SNS + Audit log |

---

## 🚀 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/event` | Ingest a supplier event |
| `POST` | `/supplier` | Register a new supplier |
| `GET` | `/suppliers` | List all suppliers with live scores |
| `GET` | `/supplier/{id}` | Full supplier profile + score |
| `GET` | `/supplier/{id}/score` | Live score only |

### Event Types & Required Payload Fields

| Event Type | Required Fields |
|---|---|
| `DELIVERY` | `onTime` (boolean), `orderId` (string) |
| `INVOICE` | `accurate` (boolean), `invoiceId` (string), `amount` (number) |
| `QUALITY_REPORT` | `passed` (boolean), `batchId` (string) |
| `COMMUNICATION` | `respondedWithin24h` (boolean), `subject` (string) |

### Example API Calls

```bash
# Register a supplier
curl -X POST <API_URL>/supplier \
  -H "Content-Type: application/json" \
  -d '{"supplierId":"nexora-001","name":"Nexora Components","category":"Electronics","country":"India"}'

# Send a delivery event
curl -X POST <API_URL>/event \
  -H "Content-Type: application/json" \
  -d '{"supplierId":"nexora-001","eventType":"DELIVERY","payload":{"onTime":true,"orderId":"PO-1001"}}'

# Get live score
curl <API_URL>/supplier/nexora-001/score

# List all suppliers
curl <API_URL>/suppliers
```

## 🎮 Event Simulator

```bash
cd simulator

# Seed all 5 suppliers with historical data (run this first)
node simulate.js seed

# Run live event stream
node simulate.js live 60       # runs for 60 seconds
node simulate.js live 120      # runs for 120 seconds

# Print current scores for all 5 suppliers
node simulate.js scores
```

## Supplier Modes

| Supplier | Mode | Expected Behavior |
|---|---|---|
| Nexora Components | stable | Score stays 80–100 |
| BridgeMetal Industries | stable | Score stays 80–100 |
| Veloria Logistics | degrading | Score drops, triggers alerts |
| ClearGreen Packaging | recovery | Score climbs back up |
| Tekford Assemblies | degrading | Score drops critical, email fires |

## 🗄️ DynamoDB Tables

| Table | Partition Key | Sort Key | Streams | Purpose |
|---|---|---|---|---|
| supplyiq-events | supplierId | timestamp | ✅ ON | All supplier events |
| supplyiq-scores | supplierId | — | ✅ ON | Live computed scores |
| supplyiq-suppliers | supplierId | — | ❌ | Supplier master records |
| supplyiq-audit | alertId | timestamp | ❌ | Alert history |

## 📁 Project Structure

```
supplyiq-aws/
├── backend/
│   ├── lib/
│   │   └── supplyiq-stack.ts          # CDK stack — all AWS infrastructure
│   └── lambda/
│       ├── eventIngestion/            # Validates + stores supplier events
│       ├── scoreEngine/               # Weighted scoring algorithm
│       ├── anomalyDetector/           # Risk detection + SNS alerts
│       └── dataExporter/             # DynamoDB → S3 → Athena setup
├── frontend/                          # React dashboard
│   └── src/
│       ├── components/
│       │   ├── Dashboard.js
│       │   ├── Suppliers.js
│       │   ├── SignalBreakdown.js
│       │   ├── SendEvent.js
│       │   └── Sidebar.js
│       └── api.js
├── simulator/
│   └── simulate.js
├── docs/
│   ├── architecture.png
│   └── screenshots/
└── README.md
```

## 🚀 Deploy from Scratch

```bash
# 1. Clone the repo
git clone https://github.com/MH469Arya/supplyiq-aws.git
cd supplyiq-aws/backend

# 2. Install dependencies
npm install

# 3. Bootstrap CDK (one time per AWS account)
npx cdk bootstrap

# 4. Deploy all infrastructure
npx cdk deploy

# 5. Seed demo data
cd ../simulator
node simulate.js seed
```

## 💰 Cost Breakdown

| Service | Free Tier Limit | Cost |
|---|---|---|
| Lambda | 1M requests/month | $0 |
| API Gateway | 1M requests/month | $0 |
| DynamoDB | 25GB + 200M requests | $0 |
| DynamoDB Streams | Free with DynamoDB | $0 |
| SNS + SES | 62K emails/month | $0 |
| EventBridge | 1M events/month | $0 |
| S3 + Athena | 5GB free | ~$0–1 |
| **Total** | | **~$1–3** |

## 👨‍💻 Author

**Arya** — AWS Developer
🐙 GitHub: [@MH469Arya](https://github.com/MH469Arya)
🌏 Deployed on AWS ap-south-1 (Mumbai)

---

> SupplyIQ — Because supplier failures shouldn't be surprises.
