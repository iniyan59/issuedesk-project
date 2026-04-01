# System Design – IssueDesk

## 1. Project Title
IssueDesk – Web-Based Complaint Tracking System

## 2. System Overview
IssueDesk is a front-end web application developed using HTML, CSS, and JavaScript. It is designed to help users submit, manage, and track complaints or issues in a simple and organized way. The system uses browser LocalStorage to store issue data so that records remain available even after page refresh.

## 3. Design Approach
The project follows a simple client-side architecture:
- HTML is used to create the structure of the web page
- CSS is used to design the user interface and make it visually attractive
- JavaScript is used to handle user interactions, issue management logic, and LocalStorage operations

## 4. System Architecture
The system follows a single-page front-end architecture.

### Components:
- **User Interface Layer**
  - Complaint form
  - Search bar
  - Filter dropdown
  - Issue list/dashboard

- **Logic Layer**
  - Add issue functionality
  - Display issues functionality
  - Search and filter logic
  - Update status logic
  - Delete issue logic

- **Storage Layer**
  - Browser LocalStorage
  - Stores all issue records as JSON data

## 5. Module Description

### 5.1 Input Module
This module collects user input from the complaint form.

**Fields include:**
- Issue Title
- Issue Description
- Issue Category
- Issue Status (default or selected)

### 5.2 Issue Creation Module
This module validates the input fields and creates a new issue object. Each issue is assigned details such as title, description, category, and status before being stored.

### 5.3 Display Module
This module reads all issues from LocalStorage and displays them on the page in card or list format.

### 5.4 Search Module
This module allows users to search for issues by typing keywords in the search bar. Matching issues are displayed dynamically.

### 5.5 Filter Module
This module allows users to filter issues based on status:
- Open
- In Progress
- Resolved

### 5.6 Status Update Module
This module allows the user to change the status of an issue after it is created.

### 5.7 Delete Module
This module allows the user to remove an issue from the system and update LocalStorage accordingly.

### 5.8 Persistence Module
This module saves issue data in LocalStorage so that all issues remain available even after refreshing or reopening the browser.

## 6. Workflow of the System
The basic workflow of the system is:

1. User opens the application in the browser
2. User enters issue details in the form
3. User submits the issue
4. JavaScript validates the input
5. Issue is saved in LocalStorage
6. Issue is displayed on the dashboard
7. User can search, filter, update status, or delete issues
8. Any changes are automatically updated in LocalStorage
9. Data remains available after page refresh

## 7. Data Representation
Each issue is stored as a JavaScript object.

### Example:
```json
{
  "id": 1,
  "title": "Login Problem",
  "description": "Unable to access student portal",
  "category": "Technical",
  "status": "Open"
}