# Inventory & Sales Quotation Management System

<p align="center">
  <img src="https://img.shields.io/badge/ASP.NET_Core-8-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" alt="ASP.NET Core 8"/>
  <img src="https://img.shields.io/badge/C%23-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" alt="C#"/>
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/SQL_Server-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white" alt="SQL Server"/>
</p>

A full-stack business application for managing customers, products, sales quotations, discounts, approvals, and dashboard analytics.

<p align="center">
  <img src="https://img.shields.io/badge/Backend-ASP.NET_Core_8_Web_API-512BD4?style=flat-square" alt="Backend"/>
  <img src="https://img.shields.io/badge/ORM-EF_Core_8-512BD4?style=flat-square" alt="EF Core"/>
  <img src="https://img.shields.io/badge/Auth-JWT-000000?style=flat-square" alt="JWT"/>
  <img src="https://img.shields.io/badge/Docs-Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black" alt="Swagger"/>
</p>

## Features

- **JWT authentication** with role-based access (`Manager`, `SalesRep`, `Customer`)
- **Customer management** with contact and address details
- **Product catalog** with pricing and stock information
- **Sales quotations** with line items, tax, and totals
- **Discount rules** — percentage or fixed amount, with order-value and date constraints
- **Approval workflow** — request, approve, or reject quotations with remarks
- **Status history** for a full audit trail of every quotation
- **Analytics dashboard** with KPIs and charts
- **Swagger / OpenAPI** documentation for the API
- Layered backend architecture: controllers → services → repositories with DTOs

## Architecture

```mermaid
flowchart LR
    A[React 19 SPA] -->|JWT| B[ASP.NET Core 8 Web API]
    B --> C[Services]
    C --> D[Repositories]
    D --> E[(SQL Server)]
```

```text
backend/
├── Controllers/   # API endpoints (auth, customers, products, quotations, users, dashboard)
├── Services/      # business logic
├── Repositories/  # data access
├── DTOs/          # request/response contracts
├── Models/        # EF Core entities
└── Data/          # ApplicationDbContext

frontend/
├── src/pages/     # dashboard, customers, products, quotations, users, profile
├── src/api/       # API client
└── src/context/   # authentication context
```

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend | ASP.NET Core 8, C#, EF Core 8, SQL Server |
| Auth | JWT Bearer, BCrypt password hashing |
| API docs | Swagger / OpenAPI |
| Frontend | React 19, React Router 7, Recharts |
| Tooling | .NET 8 SDK, Node.js 18+ |

## Getting Started

### Prerequisites

- .NET 8 SDK
- SQL Server (LocalDB, Express, or a full instance)
- Node.js 18+
- `dotnet-ef` tool: `dotnet tool install --global dotnet-ef`

### 1. Backend

Update `backend/appsettings.json` with your database and JWT settings:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=InventoryDb;Trusted_Connection=True;TrustServerCertificate=True"
  },
  "Jwt": {
    "Key": "your-strong-secret-key",
    "Issuer": "your-issuer",
    "Audience": "your-audience"
  }
}
```

Create the initial migration (none are committed in this repository), apply it, and start the API:

```bash
cd backend
dotnet ef migrations add InitialCreate   # first time only
dotnet ef database update
dotnet run
```

Swagger UI is available at the URL shown in `backend/Properties/launchSettings.json` (typically `https://localhost:7xxx/swagger`).

> On first run the API seeds a Manager and a SalesRep account for testing (see `Program.cs`). Change those passwords before deploying.

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

The frontend runs at [http://localhost:3000](http://localhost:3000). The API base URL is configured in `frontend/src/api/api.js` (default: `http://localhost:5273/api`).

## Roles

| Role | Access |
| --- | --- |
| `Manager` | Dashboard, customers, products, quotations, discounts, approvals, users |
| `SalesRep` | Dashboard, customers, products, quotations |
| `Customer` | Own quotations and profile |

## Notes

This project was built as a full-stack exercise in enterprise application structure: clean separation of concerns, DTO-based contracts, JWT authorization, and a relational data model with an approval workflow.
