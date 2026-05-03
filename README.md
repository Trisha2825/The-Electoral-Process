# Indian Election Education Assistant

The **Indian Election Education Assistant** is an interactive, mobile-first web application designed to educate users about the Indian electoral process. It provides an engaging and structured learning experience to help citizens understand how elections work, from the constitutional framework to the final counting of votes.

## 🚀 Features

*   **Interactive Timeline:** A visually rich, chronological guide through the stages of the Indian election process (Notification, Nomination, Campaigning, Polling, and Results).
*   **Educational Flashcards:** 3D interactive flashcards to learn and memorize key election terminology (e.g., EVM, VVPAT, Model Code of Conduct, ECI).
*   **Knowledge Quizzes:** Interactive quizzes to test the user's understanding of the election process, complete with immediate feedback and scoring.
*   **AI Chat Assistant:** An integrated chat interface (UI prepared for backend integration) to answer specific questions about the electoral system.
*   **Modern UI/UX:** Built with a premium, responsive design featuring glassmorphism, dynamic animations, and a polished dark-themed color palette.

## 🛠️ Technology Stack

*   **Frontend:** React 19, Vite
*   **Styling:** Custom CSS (Vanilla CSS with CSS Variables for theming, Flexbox/Grid for layout)
*   **Icons:** Lucide React
*   **Deployment:** Docker, Nginx, Google Cloud Run

## 📐 Architecture & User Flow

### High-Level Architecture

```mermaid
graph TD
    Client[Client Browser / Mobile Device] -->|HTTPS Requests| CloudRun[Google Cloud Run]
    CloudRun -->|Serves Static Files| Nginx[Nginx Web Server]
    Nginx -->|React App| Frontend[Frontend SPA]
    
    subgraph Frontend [React Application]
        App[App.jsx - Main Container]
        Timeline[Timeline Component]
        Flashcards[Flashcards Component]
        Quiz[Quiz Component]
        Chat[Chat Component]
        
        App --> Timeline
        App --> Flashcards
        App --> Quiz
        App --> Chat
        
        Data[(electionData.js)] -.-> Timeline
        Data -.-> Flashcards
        Data -.-> Quiz
    end
```

### Component Interaction Flow

```mermaid
sequenceDiagram
    participant User
    participant App as Main Application
    participant State as Application State (Active Tab)
    participant Component as Active Component (Timeline/Quiz/etc.)
    
    User->>App: Opens Application
    App->>State: Initialize (Default: Timeline)
    State-->>App: Render Active Component
    App->>Component: Mount & Render Data
    
    User->>App: Clicks Navigation Button (e.g., Quiz)
    App->>State: Update Active Tab
    State-->>App: Trigger Re-render
    App->>Component: Mount New Component
    Component->>User: Displays Interactive Content
```

## 💻 Getting Started

### Prerequisites
*   Node.js (v20 or higher recommended)
*   npm or yarn

### Installation & Local Development

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Trisha2825/The-Electoral-Process.git
    cd The-Electoral-Process
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## 🐳 Docker Deployment

The project includes a multi-stage `Dockerfile` configured for production deployment using Nginx.

```bash
# Build the Docker image
docker build -t election-guide-app .

# Run the container locally
docker run -p 8080:8080 election-guide-app
```

## ☁️ Cloud Run Deployment

The application is pre-configured to be deployed on Google Cloud Run. 

```bash
gcloud run deploy election-guide-app --source . --region us-central1 --allow-unauthenticated
```
