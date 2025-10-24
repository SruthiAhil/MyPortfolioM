# Portfolio Website Project

## Project Overview

This project is a **personal portfolio website** that allows users to manage and display their professional information dynamically. Users can log in, update their profile, and publish a live portfolio website.

**Key Features:**

- User authentication via login page
- Dashboard to enter and manage details like:

  - About Me
  - Experiences
  - Projects
  - Skills

- Portfolio website dynamically fetches data from the database after submission
- Docker Compose used for containerized multi-service setup

## Tech Stack

| Component                   | Technology                                  |
| --------------------------- | ------------------------------------------- |
| Frontend                    | React.js                                    |
| Backend (Login & Portfolio) | .NET                                        |
| Backend (Dashboard)         | Node.js                                     |
| Containerization            | Docker & Docker Compose                     |
| Database                    | [Your DB here, e.g., SQL Server or MongoDB] |

## Project Structure

```
root/
├─ MyPortfolio/          # .NET backend for login page & portfolio website
├─ PortfolioNode/        # Node.js backend for dashboard
├─ ReactProject1/        # React frontend
├─ ReactProject2/        # React frontend (if multiple frontends)
└─ docker-compose.yml    # Docker Compose setup for all services
```

## Workflow

1. User navigates to the **Login Page**.
2. After successful login, user is redirected to the **Dashboard**.
3. On the dashboard, user enters all necessary details:

   - About Me
   - Experiences
   - Projects
   - Skills

4. Click **Submit**.
5. User is redirected to the **Portfolio Website**, which dynamically fetches all data from the database and displays the portfolio.

## Running the Project

### Using Docker Compose

Ensure Docker and Docker Compose are installed.

1. Navigate to the root folder:

```bash
cd /path/to/root
```

2. Build and start all services:

```bash
docker-compose up --build
```

3. Access the applications:

- **Login Page**: `http://localhost:PORT`
- **Dashboard**: `http://localhost:PORT`
- **Portfolio Website**: `http://localhost:PORT`

_(Replace `PORT` with actual ports defined in your `docker-compose.yml`.)_

## Future Enhancements

- Add user profile pictures and video
- Auto fill the details when the user login again to change the details and save it again
- Add deployment scripts for production
- Improve UI/UX with animations and better responsiveness
