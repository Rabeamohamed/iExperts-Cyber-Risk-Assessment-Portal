# iExperts Cyber Risk Assessment Portal

A full-stack web application built with Angular and .NET 8 that enables organizations to request cybersecurity assessments through a modern, responsive landing page and allows consultants to manage incoming assessment requests through an admin dashboard.

The project was designed to simulate a real business feature that could be integrated into the iExperts Consulting website.

---

# Project Overview

Organizations often require cybersecurity consulting services such as:

* ISO 27001 Implementation
* Risk Assessment
* Compliance Readiness
* Security Governance
* Audit Preparation
* Security Awareness

This platform allows potential clients to submit assessment requests while providing consultants with a centralized dashboard to review, manage, and track request statuses.

---

# Architecture

The backend follows Clean Architecture principles to ensure maintainability and separation of concerns.

```text
Backend

iExperts.API
│
├── Controllers
├── Dependency Injection
├── Swagger
└── Program.cs

iExperts.Application
│
├── DTOs
├── Interfaces
├── Services
└── Mapping

iExperts.Domain
│
├── Entities
├── Enums
└── BaseEntity

iExperts.Infrastructure
│
├── Data
├── Repositories
├── Entity Configurations
└── Migrations
```

### Application Flow

```text
Angular Client
      │
      ▼
ASP.NET Core API
      │
      ▼
Application Layer
      │
      ▼
Infrastructure Layer
      │
      ▼
SQL Server
```

---

# Tech Stack

## Backend

* ASP.NET Core Web API (.NET 8)
* Entity Framework Core
* SQL Server
* Clean Architecture
* Repository Pattern
* AutoMapper
* Swagger 

## Frontend

* Angular 21
* TypeScript
* Bootstrap 5
* Reactive Forms
* RxJS
* Angular Router

---

# Frontend Highlights

* Responsive Landing Page
* Standalone Angular Components
* Reactive Forms
* Custom Validation
* API Integration via HttpClient
* Reusable UI Components
* Admin Dashboard
* Responsive Bootstrap Layout

---

# Features

## Landing Page

* Cybersecurity-focused Hero Section
* Services Showcase
* Why Choose Us Section
* Assessment Process Timeline
* Client Testimonials
* Fully Responsive Design

### Available Services

* ISO 27001 Consulting
* Risk Assessment
* Compliance Readiness
* Security Governance
* Audit Preparation
* Security Awareness

---

## Assessment Request Form

### Form Fields

* Full Name
* Company Name
* Business Email
* Phone Number
* Industry
* Company Size
* Required Service
* Message

### Validation

* Required Fields
* Email Validation
* Phone Validation
* Maximum Length Validation
* Real-Time Error Messages

### Submission

Assessment requests are submitted through the API and stored in SQL Server.

---

## Admin Dashboard

### Features

* View All Requests
* View Request Details
* Filter Requests by Status
* Update Request Status
* Delete Requests
* Dashboard Statistics

---

# API Endpoints

| Method | Endpoint                            |
| ------ | ----------------------------------- |
| GET    | /api/assessmentrequests             |
| GET    | /api/assessmentrequests/{id}        |
| POST   | /api/assessmentrequests             |
| PUT    | /api/assessmentrequests/{id}/status |
| DELETE | /api/assessmentrequests/{id}        |

---

# Running the Project

## Backend

1. Open `src/Backend/iExperts.sln`
2. Update the connection string in `appsettings.json`

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=.;Database=iExpertsDB;Trusted_Connection=True;TrustServerCertificate=True"
}
```

3. Open Package Manager Console
4. Set the Default Project to `iExperts.Infrastructure`
5. Run:

```powershell
Update-Database
```

6. Start the API

```powershell
F5
```

### API

```text
https://localhost:7054
```

### Swagger

```text
https://localhost:7054/swagger
```

---

## Frontend

Navigate to:

```bash
src/Frontend/iexperts-frontend
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
ng serve
```

Application URL:

```text
http://localhost:4200
```

---

# Screenshots

## Landing Page

<p align="center">
  <img src="assets/screenshots/Landing Page.png" width="900">
</p>

## Assessment Request Form

<p align="center">
  <img src="assets/screenshots/Request form.png" width="900">
</p>

## Admin Dashboard

<p align="center">
  <img src="assets/screenshots/Admin Dashboard.png" width="900">
</p>

## Swagger Documentation

<p align="center">
  <img src="assets/screenshots/Swagger Documentation.png" width="900">
</p>

---

# Project Goals

This project demonstrates:

* Full-Stack Development Skills
* Angular Application Development
* ASP.NET Core Web API Development
* Clean Architecture Principles
* Database Design
* RESTful API Design
* Responsive UI Development
* Software Engineering Best Practices

---

# Author

**Rabie Mohamed**

GitHub: https://github.com/Rabeamohamed

LinkedIn: https://www.linkedin.com/in/rabie-mohamed-893a85234/
