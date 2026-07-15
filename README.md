# AI Health Report Analyzer

AI Health Report Analyzer is a full-stack web application that enables users to upload health-related PDF reports, extract report data, store analysis history, and manage reports through a user-friendly dashboard.

The project is built using React, Spring Boot, MySQL, and Apache PDFBox, providing a complete end-to-end solution for health report management. The application is designed to support AI-powered medical report interpretation and health insights using Google Gemini AI in future versions.

---

## Features

### User Authentication
- User Registration
- User Login
- Secure Authentication
- Logout Functionality

### Dashboard
- Total Uploaded Reports Counter
- Quick Navigation
- Clean and Responsive Interface

### Health Report Upload
- Upload PDF Health Reports
- Extract Text from Reports
- Store Report Information in Database

### Report History
- View Previously Uploaded Reports
- Analysis Preview
- Report Tracking and Management

### Database Integration
- MySQL Database Storage
- Spring Data JPA Integration
- Persistent Report History

---

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Bootstrap 5
- Vite

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- REST APIs

### Database
- MySQL

### PDF Processing
- Apache PDFBox

### Version Control
- Git
- GitHub

---

## Project Architecture

```text
React Frontend
      |
      v
Spring Boot REST APIs
      |
      v
Service Layer
      |
      v
Apache PDFBox
      |
      v
MySQL Database
```

---

## Screenshots

### Login Page

![Login](screenshots/login.png)

### Register Page

![Register](screenshots/register.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Upload Health Report

![Upload](screenshots/upload.png)

### Report History

![History](screenshots/history.png)

---

## Database Schema

### Users Table

| Column Name |
|------------|
| id |
| name |
| email |
| password |

### Reports Table

| Column Name |
|------------|
| id |
| file_name |
| analysis |

---

## API Endpoints

### Authentication APIs

#### Register User

```http
POST /api/auth/register
```

#### Login User

```http
POST /api/auth/login
```

---

### Report APIs

#### Upload Health Report

```http
POST /api/report/upload
```

#### Get Report History

```http
GET /api/report/history
```

---

## Installation and Setup

### Clone Repository

```bash
git clone https://github.com/Saketh2405/AI-Health-Report-Analyzer.git
```

Navigate to project directory:

```bash
cd AI-Health-Report-Analyzer
```

---

## Backend Setup

Navigate to backend folder:

```bash
cd backend
```

Configure your MySQL database credentials inside:

```properties
src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/health_ai
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend will start on:

```text
http://localhost:8081
```

---

## Frontend Setup

Navigate to frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the React application:

```bash
npm run dev
```

Frontend will start on:

```text
http://localhost:5173
```

---

## Project Structure

```text
AI-Health-Report-Analyzer
│
├── backend
│   ├── src
│   │   ├── main
│   │   │   ├── java
│   │   │   │   ├── controller
│   │   │   │   ├── entity
│   │   │   │   ├── repository
│   │   │   │   ├── service
│   │   │   │   └── config
│   │   │   └── resources
│   │   └── test
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   ├── components
│   │   ├── assets
│   │   └── App.jsx
│
├── screenshots
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   ├── upload.png
│   └── history.png
│
├── README.md
└── .gitignore
```

---

## Future Enhancements

- Google Gemini AI Integration
- AI-Powered Health Report Interpretation
- Medical Risk Assessment
- Abnormal Parameter Detection
- Personalized Health Recommendations
- OCR Support for Scanned Reports
- Report Download Functionality
- User-Specific Report Management
- AWS Cloud Deployment
- Advanced Health Analytics Dashboard

---

## Learning Outcomes

This project demonstrates:

- Full Stack Web Development
- React Frontend Development
- Spring Boot Backend Development
- REST API Design
- Database Integration using MySQL
- File Upload Handling
- PDF Processing with Apache PDFBox
- Authentication and Authorization
- MVC Architecture
- Git and GitHub Workflow

---

## Author

**Kamineni Saketh Reddy**

Java Full Stack Developer

GitHub:  
https://github.com/Saketh2405

LinkedIn:  
https://www.linkedin.com/in/saketh-reddy-kamineni/

---

## License

This project is developed for educational, learning, and portfolio purposes.