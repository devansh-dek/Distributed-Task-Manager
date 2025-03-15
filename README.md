# 🚀 Distributed Task Manager

<img src="./assets/design.png" >

A scalable and distributed task manager built with **Node.js, Express, MongoDB, Kafka, and Kubernetes**. This project handles task execution with a worker-based architecture and event-driven messaging.

---

## 🛠 Tech Stack

| Component           | Technology        | Description |
|---------------------|------------------|-------------|
| **Backend**        | Node.js + Express | REST API for task management |
| **Database**       | MongoDB           | Stores tasks and execution details |
| **Queue System**   | Kafka             | Manages task distribution across workers |
| **Worker Management** | Kubernetes (K8s) | Orchestrates worker instances |
| **Monitoring**     | Prometheus + Grafana | Tracks worker health and task execution |
| **Logging**        | ELK Stack         | Centralized logging |
| **Containerization** | Docker           | Manages services as containers |
| **Service Communication** | REST API | Communicates between microservices |

---

## 📁 Folder Structure

```
/task-manager
├── /apps
│   ├── /api-service         # Handles API requests
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── index.ts
│   │   ├── server.ts
│   │   ├── config.ts
│   ├── /worker-service      # Worker logic (fetch, process tasks)
│   │   ├── consumers/       # Kafka consumers
│   │   ├── processors/      # Task processing logic
│   │   ├── handlers/        # Task retry & failure handling
│   │   ├── index.ts
│   │   ├── config.ts
│   ├── /scheduler-service   # Periodic task execution
│   │   ├── jobs/            # Scheduled jobs
│   │   ├── index.ts
│   ├── /queue-service       # Kafka/RabbitMQ abstraction
│   │   ├── producers/
│   │   ├── consumers/
│   │   ├── index.ts
│   │   ├── config.ts
│   │   ├── retry-strategies.ts
│
├── /config                  # Global configurations
│   ├── default.ts
│   ├── production.ts
│   ├── development.ts
│
├── /deployments             # K8s YAML files for deployments
│   ├── api-service.yaml
│   ├── worker-service.yaml
│   ├── kafka-cluster.yaml
│
├── /scripts                 # Automation scripts
│   ├── setup.sh
│   ├── deploy.sh
│
├── /tests                   # Unit & integration tests
│   ├── api/
│   ├── worker/
│   ├── queue/
│
├── .env                     # Environment variables
├── docker-compose.yml        # Local dev environment
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── README.md                 # Documentation
```

---

## 🔄 Flow of Code Execution

1. **Task Submission** → API Service receives a task submission request (POST `/tasks`).
2. **Queue Processing** → API Service publishes the task to Kafka.
3. **Worker Execution** → Workers consume tasks from Kafka and process them.
4. **Task Completion & Storage** → Worker updates MongoDB with task results.
5. **Monitoring & Logging** → Prometheus collects worker metrics, and logs are stored in ELK.
6. **Retries & Failure Handling** → If a task fails, it is retried based on an exponential backoff strategy. Persistent failures go to the Dead Letter Queue (DLQ).
7. **Scaling & Auto-recovery** → Kubernetes scales worker pods dynamically.

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository
```sh
git clone https://github.com/vr-varad/task-manager.git
cd task-manager
```

### 2️⃣ Install Dependencies
```sh
pnpm install
```

### 3️⃣ Start Kafka (Docker-based setup)
```sh
docker-compose up -d
```

### 4️⃣ Start Services
#### Start API Service:
```sh
pnpm run start:api
```
#### Start Worker Service:
```sh
pnpm run start:worker
```
#### Start Scheduler Service:
```sh
pnpm run start:scheduler
```

### 5️⃣ Deploy with Kubernetes
```sh
kubectl apply -f deployments/
```

