# CloudSync – Cloud Resource Management Platform

**Manage. Monitor. Control.**

CloudSync is a MERN stack-based cloud resource management platform designed to manage server records through a centralized dashboard. It provides server management operations, resource utilization summaries, and visual monitoring charts through a clean and user-friendly interface.

---

## 1. Key Features

| Feature | Description |
|---|---|
| Dashboard | Centralized view of cloud server resources and statistics. |
| Add Servers | Register new cloud server records. |
| View Servers | Display all registered servers and their details. |
| Start / Stop | Change the operational status of a server. |
| Delete Servers | Remove server records from the database. |
| CPU Monitoring | Visualize CPU utilization for individual servers. |
| Memory Monitoring | Display memory utilization statistics. |
| Storage Monitoring | Visualize storage utilization. |
| Data Persistence | Store and retrieve server records using MongoDB. |
| Form Validation | Prevent submission of incomplete required fields. |
| Error Handling | Display errors when API operations fail. |

---

## 2. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| Vite | Frontend development and build tool |
| Tailwind CSS | Styling and responsive layouts |
| Axios | Communicating with backend APIs |
| Lucide React | Interface icons |
| Recharts | Resource monitoring charts |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework and REST APIs |
| Mongoose | MongoDB object data modeling |
| MongoDB Atlas | Cloud database |
| Helmet | HTTP security headers |
| Morgan | HTTP request logging |
| Express Rate Limit | API request rate limiting |
| dotenv | Environment variable management |

---

## 3. System Architecture

CloudSync follows a client-server architecture. The React frontend communicates with the Express backend through REST APIs. Mongoose manages database operations with MongoDB Atlas.

```text
       React Frontend
             |
           Axios
             |
       Express REST API
             |
         Controllers
             |
          Mongoose
             |
        MongoDB Atlas
```

### Application Workflow

1. The user interacts with the React dashboard.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controllers.
4. Controllers perform database operations using Mongoose.
5. MongoDB stores and retrieves server records.
6. The backend returns responses to the frontend.
7. React updates the dashboard with the returned data.

---

## 4. Project Structure

```text
CloudSync/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── serverController.js
│   ├── middleware/
│   ├── models/
│   │   └── Server.js
│   ├── routes/
│   │   └── serverRoutes.js
│   ├── utils/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 5. Installation and Setup

### Prerequisites

Make sure the following are installed:

| Requirement | Purpose |
|---|---|
| Node.js | Run the frontend and backend |
| npm | Install project dependencies |
| MongoDB Atlas | Database hosting |
| Git | Version control |

### Step 1: Clone the Repository

```bash
git clone https://github.com/SangwaiAditya/CloudSync.git
cd CloudSync
```

### Step 2: Configure the Backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and configure:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own database connection string.

**Important:** Never commit or share your `.env` file or database credentials.

### Step 3: Start the Backend

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

API health check:

`http://localhost:5000/api/health`

### Step 4: Install and Start the Frontend

Open another terminal and navigate to the client directory:

```bash
cd CloudSync/client
npm install
npm run dev
```

The frontend will run at:

`http://localhost:5173`

---

## 6. REST API Endpoints

The backend exposes the following REST API endpoints:

| HTTP Method | API Endpoint | Description |
|---|---|---|
| GET | `/api/servers` | Retrieve all server records |
| POST | `/api/servers` | Create a new server |
| PUT | `/api/servers/:id` | Update server details |
| DELETE | `/api/servers/:id` | Delete a server |
| PATCH | `/api/servers/:id/start` | Change server status to Running |
| PATCH | `/api/servers/:id/stop` | Change server status to Stopped |
| GET | `/api/health` | Check backend API health |

---

## 7. Monitoring and Resource Utilization

CloudSync provides a dedicated monitoring interface with visual representations of:

| Metric | Description |
|---|---|
| CPU Usage | Displays processor utilization percentage |
| Memory Usage | Displays memory utilization percentage |
| Storage Usage | Displays storage utilization percentage |

Recharts is used to generate graphical representations of resource utilization for individual server records.

**Note:** The current implementation uses simulated demonstration metrics stored in MongoDB. It does not directly provision or collect live monitoring data from AWS, Microsoft Azure, or Google Cloud infrastructure.

---

## 8. Security and Validation

The application incorporates the following basic security and validation mechanisms:

| Mechanism | Implementation |
|---|---|
| Environment Variables | Keeps database configuration outside application source code |
| HTTP Security | Helmet middleware |
| API Rate Limiting | Express Rate Limit |
| Database Validation | Mongoose schema validation |
| Form Validation | Required-field validation on the frontend |
| API Error Handling | Handles failed API requests and displays error messages |
| Request Logging | Morgan middleware |

---

## 9. Development and Testing

The following application workflows have been manually tested:

| Test Case | Expected Result | Status |
|---|---|---|
| Retrieve server records | Existing servers are displayed | Passed |
| Add a server | New server is saved and displayed | Passed |
| Start a server | Status changes to Running | Passed |
| Stop a server | Status changes to Stopped | Passed |
| Delete a server | Server record is removed | Passed |
| Empty server name | Form submission is blocked | Passed |
| Empty region | Form submission is blocked | Passed |
| Database persistence | Saved records remain after browser refresh | Passed |

---

## 10. AI-Assisted Development – Code0

Code0 was used during development to assist with selected coding and development activities.

The following table should document actual Code0 interactions and the independent verification performed:

| No. | Development Activity | How Code0 Helped | Independent Verification | Final Outcome |
|---|---|---|---|---|
| 1 | [Actual activity] | [Assistance received] | [How the suggestion was checked] | [Result] |
| 2 | [Actual activity] | [Assistance received] | [How the suggestion was checked] | [Result] |
| 3 | [Actual activity] | [Assistance received] | [How the suggestion was checked] | [Result] |
| 4 | [Actual activity] | [Assistance received] | [How the suggestion was checked] | [Result] |
| 5 | [Actual activity] | [Assistance received] | [How the suggestion was checked] | [Result] |

AI-assisted suggestions were reviewed and tested before being incorporated into the project.

---

## 11. Future Enhancements

The following improvements can be considered in future versions:

- Integration with actual cloud provider APIs.
- Live infrastructure monitoring.
- User authentication and authorization.
- Historical resource utilization tracking.
- Automated alerts for high resource consumption.
- Advanced server management and reporting.

---

## 12. Author

**Aditya Sangwai**

GitHub: [SangwaiAditya](https://github.com/SangwaiAditya)

**Project Repository:** [CloudSync](https://github.com/SangwaiAditya/CloudSync)

---

*CloudSync – Manage. Monitor. Control.*
