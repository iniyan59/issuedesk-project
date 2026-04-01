# Requirements Specification – IssueDesk

## 1. Project Title
IssueDesk – Web-Based Complaint Tracking System

## 2. Purpose
The purpose of this project is to develop a simple web-based complaint tracking system where users can submit, view, search, filter, update, and manage complaints efficiently. The project is designed as a beginner-friendly front-end application using HTML, CSS, and JavaScript while following Software Configuration Management (SCM) practices using Git and GitHub.

## 3. Objective
The main objective of this project is to provide a digital platform for tracking issues or complaints in an organized manner. It also demonstrates version control, branching, merging, and release management as part of SCM.

## 4. Scope
This project allows users to:
- Add a new complaint or issue
- View all submitted issues
- Search issues by title or category
- Filter issues based on status
- Update issue status (Open, In Progress, Resolved)
- Delete issues when no longer needed
- Store issue data in browser LocalStorage for persistence

## 5. Functional Requirements
The system must provide the following functionalities:

### 5.1 Add Issue
- User can enter issue title
- User can enter issue description
- User can select issue category
- User can submit the issue using a button

### 5.2 Display Issues
- All created issues should be displayed in a structured list or card format
- Each issue should show title, description, category, and status

### 5.3 Search Issues
- User should be able to search issues by title or keyword

### 5.4 Filter Issues
- User should be able to filter issues based on status:
  - Open
  - In Progress
  - Resolved

### 5.5 Update Issue Status
- User should be able to change the issue status after creation

### 5.6 Delete Issue
- User should be able to remove an issue from the system

### 5.7 Data Persistence
- All issues should remain saved after refreshing the browser using LocalStorage

## 6. Non-Functional Requirements

### 6.1 Usability
- The system should be simple and easy to use for beginners

### 6.2 Performance
- The system should load quickly in a browser without server dependency

### 6.3 Maintainability
- The source code should be modular and easy to update

### 6.4 Reliability
- Data should remain available after page refresh through LocalStorage

### 6.5 Portability
- The project should run on any modern web browser such as Chrome, Edge, or Firefox

## 7. Input
The system takes the following inputs from the user:
- Issue Title
- Issue Description
- Issue Category
- Issue Status (default or selected)

## 8. Output
The system provides the following outputs:
- Displays created issues in a dashboard/list format
- Shows issue details such as title, category, description, and status
- Updates issue list dynamically after add, edit, filter, or delete actions
- Saves issue records locally in browser storage

## 9. Technology Requirements
- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Git
- GitHub
- Visual Studio Code
- Live Server Extension (for local testing)

## 10. Constraints
- This project is a front-end only application
- No database is used
- No backend/server is used
- Data is stored only in browser LocalStorage
- Collaboration is simulated using Git branches

## 11. Expected Outcome
At the end of the project, the system should function as a complete mini complaint tracking application with proper UI and version control history. The project should also demonstrate SCM practices such as repository creation, commits, branching, merging, and release preparation.