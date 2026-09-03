# Azure Pricing Calculator — Minimal MVP

This file contains copy-ready entries and recommended SKUs you can add to the Azure Pricing Calculator (https://azure.microsoft.com/pricing/calculator/). Pick your region (I used **West US** as examples).

---

## How to use
1. Open the Azure Pricing Calculator.  
2. Search and add each service below.  
3. For each service, set the exact fields listed under the service heading.  
4. Review totals at the bottom of the calculator.

---

## Copy-ready entries (set these fields in the calculator)

### 1) Azure Database for PostgreSQL - Flexible Server (PostGIS)
- Region: West US
- Deployment option / Plan: General Purpose (or Burstable/Basic if available for cheaper dev)
- vCores: 1
- Storage: 20 GB (SSD)
- Backup retention: 7 days
- High availability: No (single zone)
- Notes: PostGIS is an extension enabled on the DB (no separate SKU)

### 2) Azure Container Apps — Frontend (Next.js)
- Region: West US
- Compute: 0.5 vCPU, 1 GB RAM (consumption/scale-to-zero)
- Instances: consumption (min 0 when idle if region supports)

### 3) Azure Container Apps — API (ASP.NET Core)
- Region: West US
- Compute: 0.5 vCPU, 1 GB RAM
- Instances: consumption (scale-to-zero)

> Note: Add two Container Apps entries or duplicate the app entry and name them `web` and `api`.

### 4) Azure Container Registry (ACR)
- SKU: Basic
- Storage: 10 GB
- Region: West US

### 5) Storage Account (Blob) — Backups & artifacts
- Account Type: Storage (General purpose v2)
- Redundancy: LRS
- Access tier: Hot
- Storage size: 50 GB

### 6) Application Insights
- Region: West US
- Data ingestion: 2 GB / month (sample heavily during dev)
- Retention: 30 days (reduce for dev if needed)

### 7) Log Analytics (Azure Monitor workspace)
- Data ingestion: 2 GB / month (aligned with App Insights)
- Retention: 30 days

### 8) Key Vault
- SKU: Standard
- Small number of secret operations (default)

### 9) Networking / Egress
- Outbound data transfer: 100 GB / month (adjust per expected traffic)

### 10) DNS / Domain (optional)
- External domain cost not in Azure Calculator (approx $10–15/yr)

### 11) Transactional email (external provider)
- Provider: SendGrid / Mailgun / SES — add separately (example: SendGrid Essentials ~$10/mo)

---

## Minimal Azure SKU quick list (for fast copy)
- PostgreSQL Flexible Server — General Purpose — 1 vCore — 20 GB storage — 7 day backup — West US
- Container Apps (web) — 0.5 vCPU / 1 GB RAM — consumption — West US
- Container Apps (api) — 0.5 vCPU / 1 GB RAM — consumption — West US
- Azure Container Registry — Basic — 10 GB — West US
- Storage Account (Blob) — Standard LRS — 50 GB — West US
- Application Insights — 2 GB ingestion / 30 day retention — West US
- Log Analytics — 2 GB ingestion / 30 day retention — West US
- Key Vault — Standard — West US
- Egress Bandwidth — 100 GB / month — West US
- SendGrid (transactional email) — Essentials plan (~$10/mo) — external

---

## Estimated monthly cost (West US, minimal dev)
- PostgreSQL Flexible Server (1 vCore, 20 GB): ~$20–40 / month
- Container Apps (2 apps, consumption, low): ~$10–30 / month total
- ACR + Storage: ~$5–10 / month
- App Insights + Log Analytics (sampled): ~$5–20 / month
- Key Vault: <$5 / month
- Bandwidth (100 GB): ~$8–15 / month
- SendGrid: ~$10 / month

**Estimated total (minimal dev): ~ $60–130 / month**

## Small production baseline (ballpark)
- PostgreSQL (2 vCore, 100–200 GB storage): ~$150–400 / month
- Container Apps (higher baseline / traffic): ~$50–150 / month
- Observability and backups: $50+ / month

**Estimated total (small production): ~ $200–600 / month**

---

## Cost reduction suggestions while building
- Use Vercel (free/hobby) for Next.js frontend and only host API+DB on Azure.  
- Use Supabase for an integrated Postgres+auth POC (lower admin overhead).  
- Run Postgres locally or in a dev container until staging is needed.  
- Sample telemetry and shorten retention in dev.  
- Tear down non-production resources when not in use.

---

## If you want me to do this for you
- I can generate a CSV-style list of the exact SKU rows for a mid-tier production config (2 vCore DB, 200 GB) you can paste into a spreadsheet before adding to the Calculator.
- Or I can prepare a Bicep template for the infrastructure items above.


*File created for easy copy-paste into the Azure Pricing Calculator.*
