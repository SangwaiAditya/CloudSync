

\# CloudSync – Cloud Resource Management Platform



CloudSync is a MERN stack-based cloud resource management platform that allows users to manage server resources through a centralized dashboard.



It provides server management operations, resource utilization summaries, and visual monitoring charts.



\## Features



\- Centralized cloud resource dashboard

\- Add and register cloud server records

\- View all registered servers

\- Start and stop server status

\- Delete server records

\- CPU utilization visualization

\- Memory utilization visualization

\- Storage utilization visualization

\- MongoDB database integration

\- Form validation and API error handling

\- Responsive dashboard interface



\## Technology Stack



\### Frontend

\- React.js

\- Vite

\- Tailwind CSS

\- Axios

\- Lucide React

\- Recharts



\### Backend

\- Node.js

\- Express.js

\- Mongoose

\- MongoDB Atlas

\- Helmet

\- Morgan

\- Express Rate Limit



\## System Architecture



```text

&#x20;         React Frontend

&#x20;               |

&#x20;            Axios

&#x20;               |

&#x20;         Express REST API

&#x20;               |

&#x20;         Controllers

&#x20;               |

&#x20;          Mongoose

&#x20;               |

&#x20;          MongoDB Atlas

```



\## Project Structure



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

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── utils/

│   ├── server.js

│   └── package.json

│

├── .gitignore

└── README.md

```



\## Installation and Setup



\### Prerequisites



\- Node.js and npm

\- MongoDB Atlas account

\- Git



\### 1. Clone the repository



```bash

git clone https://github.com/SangwaiAditya/CloudSync.git

cd CloudSync

```



\### 2. Configure the backend



```bash

cd server

npm install

```



Create a `.env` file inside the server folder:



```env

PORT=5000

CLIENT\_URL=http://localhost:5173

MONGO\_URI=your\_mongodb\_connection\_string

```



Replace the MongoDB URI with your own connection string.



\### 3. Start the backend



```bash

npm run dev

```



Backend runs at:



http://localhost:5000



\### 4. Configure and start the frontend



Open another terminal:



```bash

cd CloudSync/client

npm install

npm run dev

```



Frontend runs at:



http://localhost:5173



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/servers | Fetch all servers |

| POST | /api/servers | Create a server |

| PUT | /api/servers/:id | Update server details |

| DELETE | /api/servers/:id | Delete a server |

| PATCH | /api/servers/:id/start | Start a server |

| PATCH | /api/servers/:id/stop | Stop a server |

| GET | /api/health | API health check |



\## Monitoring



CloudSync displays CPU, memory and storage utilization through Recharts.



\*\*Note:\*\* Resource metrics are simulated demonstration values stored in MongoDB. The application does not currently provision or monitor real AWS, Azure or Google Cloud infrastructure.



\## Security and Validation



\- Environment variables are used for database configuration.

\- Helmet provides HTTP security headers.

\- Express Rate Limit limits API request frequency.

\- Mongoose schema validation checks server data.

\- Required frontend fields prevent incomplete submissions.



\## Development and Testing



The following application workflows have been manually tested:



\- Creating server records

\- Retrieving saved server records

\- Starting and stopping server status

\- Deleting server records

\- Required-field form validation

\- Checking database persistence after refreshing the browser



\## AI-Assisted Development – Code0



Document actual Code0 usage below:



| Activity | How Code0 helped | Independent verification | Outcome |

|---|---|---|---|

| 1. | \[Fill in actual activity] | \[What you checked] | \[Result] |

| 2. | \[Fill in actual activity] | \[What you checked] | \[Result] |

| 3. | \[Fill in actual activity] | \[What you checked] | \[Result] |



AI-assisted code was reviewed, tested and understood before integration.



\## Future Enhancements



\- Integration with real cloud provider APIs

\- Live infrastructure monitoring

\- User authentication and role-based access

\- Historical resource utilization

\- Alerts for high resource utilization



\## Author



\*\*Aditya Sangwai\*\*



GitHub: https://github.com/SangwaiAditya



\---



CloudSync – Manage. Monitor. Control.



