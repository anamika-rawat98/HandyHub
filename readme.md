# HandyHub — Home Services Platform

*Find the right help, right when you need it.*

**Status:** In Development | **Architecture:** Microservices

---

## Overview

Have you ever had a leaking tap, a broken light fixture, or an overgrown lawn that you've been meaning to get fixed but didn't know whom to contact?

**HandyHub is here to help!**

HandyHub is a full-stack service discovery platform designed to connect customers with independent service professionals for household, outdoor, seasonal, and automotive needs.

The platform combines traditional search with an AI-assisted conversational experience to simplify finding the right professional.

## Core Features

### Manual Service Discovery

- Search professionals by service type and location.
- Filter results based on budget, task size, ratings, and availability.
- Explore professional profiles and service offerings.

### AI-Assisted Service Discovery

- Describe a household problem using natural language.
- Answer relevant follow-up questions to refine service requirements.
- Receive possible solutions where appropriate.
- Discover suitable professionals based on the conversation.
- Find relevant service providers through semantic vector search.

*These features are currently under development.*

## Service Categories

| Category | Services |
|---|---|
| Home Repair & Maintenance | Plumbing, electrical, door and window repair |
| Lawn & Garden | Lawn mowing, gardening, tree trimming |
| Seasonal Services | Snow removal, driveway salting, leaf removal |
| Cleaning Services | House cleaning, carpet cleaning, window cleaning, garage cleaning |
| Mobile Automotive Services | Seasonal tire change, battery replacement |
| Moving & Assembly | Moving assistance, furniture assembly, junk removal |

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| UI & Styling | Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express.js, TypeScript |
| API Layer | GraphQL, Apollo Server, REST APIs |
| Inter-Service Communication | Axios |
| Database | MongoDB Atlas, Mongoose |
| AI Integration (Planned) | AWS Bedrock, Amazon Nova Lite |
| Embeddings (Planned) | Amazon Titan Text Embeddings V2 |
| Semantic Search (Planned) | MongoDB Vector Search |
| Runtime Validation | Zod |
| API Documentation | Swagger, OpenAPI |
| Testing (Planned) | Jest, Supertest |
| Version Control | Git, GitHub |

## System Architecture

HandyHub follows a microservices architecture with independently structured backend services and a centralized API Gateway.

```mermaid
flowchart TD
    FE["Next.js Frontend"]
    GW["Express API Gateway"]
    PS["Provider Service"]
    AI["AI Service"]
    DB[("MongoDB Atlas")]
    BR["AWS Bedrock - Planned"]

    FE <-->|GraphQL - Planned Integration| GW
    GW <-->|REST / Axios| PS
    GW <-->|REST / Axios| AI
    PS <--> DB
    AI -.-> BR
```

### Service Responsibilities

| Service | Responsibility |
|---|---|
| Frontend | User interface, navigation, search filters, and conversational experience |
| API Gateway | GraphQL operations, request routing, and service orchestration |
| Provider Service | Category management, provider information, search, filtering, and database operations |
| AI Service | Conversational assistance, requirement analysis, and embedding generation |

### Architectural Decisions

- **Microservices:** Separation of business responsibilities into independently maintainable services.
- **GraphQL:** Flexible communication between the frontend and API Gateway.
- **REST APIs:** Lightweight communication between internal backend services.
- **Database ownership:** The Provider Service manages direct MongoDB access.
- **AI isolation:** AI-related operations are separated from traditional provider search.
- **Fail-fast initialization:** The Provider Service starts accepting requests only after establishing a successful database connection.

## Project Structure

```text
handyhub/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── package.json
│
├── backend/
│   ├── api-gateway/
│   │   ├── src/
│   │   │   ├── clients/
│   │   │   ├── graphql/
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── provider-service/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   └── ai-service/
│       ├── src/
│       │   ├── config/
│       │   └── index.ts
│       └── package.json
│
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js v24
- npm
- Git
- MongoDB Atlas account and database cluster
- AWS account with Bedrock access (for planned AI features)

### 1. Clone the Repository

```bash
git clone https://github.com/anamika-rawat98/handyhub.git
cd handyhub
```

### 2. Install Dependencies

Install dependencies independently for the frontend and each backend service.

From the project root:

```bash
npm --prefix frontend install
npm --prefix backend/api-gateway install
npm --prefix backend/provider-service install
npm --prefix backend/ai-service install
```

### 3. Configure Environment Variables

Create a `.env` file in each backend service using its `.env.example` file as a reference.

**API Gateway — `backend/api-gateway/.env`**

```env
PORT=4000
FRONTEND_URL=http://localhost:3000
PROVIDER_SERVICE_URL=http://localhost:4001
AI_SERVICE_URL=http://localhost:4002
```

**Provider Service — `backend/provider-service/.env`**

```env
PORT=4001
MONGODB_URI=your_mongodb_connection_uri
```

**AI Service — `backend/ai-service/.env`**

```env
PORT=4002
```

AWS configuration will be required once the AI integration is implemented.

Never commit environment files containing credentials or sensitive information.

### 4. Generate API Documentation

```bash
npm --prefix backend/provider-service run swagger
npm --prefix backend/ai-service run swagger
```

### 5. Start the Application

Run each command in a separate terminal from the project root.

**Provider Service**

```bash
npm --prefix backend/provider-service run dev
```

**AI Service**

```bash
npm --prefix backend/ai-service run dev
```

**API Gateway**

```bash
npm --prefix backend/api-gateway run dev
```

**Frontend**

```bash
npm --prefix frontend run dev
```

### Local Service URLs

| Application | URL |
|---|---|
| Frontend | http://localhost:3000 |
| API Gateway | http://localhost:4000 |
| Provider Service | http://localhost:4001 |
| AI Service | http://localhost:4002 |

## API Documentation

| Service | Documentation |
|---|---|
| GraphQL API | http://localhost:4000/graphql |
| Provider Service | http://localhost:4001/api/docs |
| AI Service | http://localhost:4002/api/docs |

### Verify Service Connectivity

Execute the following query through the GraphQL endpoint to verify communication between the API Gateway and backend services.

```graphql
query ServiceHealth {
  health {
    service
    status
  }
  providerHealth {
    service
    status
  }
  aiHealth {
    service
    status
  }
}
```

---

## Development Roadmap

### Phase 1 — Project Foundation

- [x] Next.js frontend setup
- [x] Application routing and shared layout
- [x] Tailwind CSS and shadcn/ui configuration
- [x] Express microservices setup
- [x] GraphQL API Gateway
- [x] Inter-service communication using Axios
- [x] Swagger API documentation
- [x] Environment configuration
- [x] MongoDB connection setup

### Phase 2 — Database & Manual Search

- [ ] Category, subcategory, and provider models
- [ ] Database seeding
- [ ] Provider search APIs
- [ ] Search filters and results
- [ ] Provider profiles
- [ ] Frontend GraphQL integration

### Phase 3 — AI Integration

- [ ] AWS Bedrock integration
- [ ] Conversational AI assistant
- [ ] Service requirement identification
- [ ] Structured AI response validation
- [ ] Embedding generation
- [ ] MongoDB Vector Search
- [ ] AI response streaming

### Phase 4 — Testing & Deployment

- [ ] Unit and integration testing
- [ ] Error handling and performance optimization
- [ ] Responsive UI improvements
- [ ] Deployment

## Future Enhancements

- Image-assisted service discovery
- Location-based proximity search
- Customer and provider accounts
- Appointment scheduling
- Real-time messaging
- Home maintenance history

## Disclaimer

HandyHub is a portfolio project under active development. Sample provider listings are intended for demonstration purposes only.

## Author

**Anamika Rawat**  
Full-Stack Software Developer

[GitHub](https://github.com/anamika-rawat98) | [LinkedIn](https://www.linkedin.com/in/anamika-rawat-9732461b8)