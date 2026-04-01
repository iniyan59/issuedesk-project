# Test Cases – IssueDesk

## 1. Project Title
IssueDesk – Web-Based Complaint Tracking System

## 2. Purpose
The purpose of this document is to define and verify the functional test cases for the IssueDesk application. These test cases ensure that the system works correctly and that all major features are functioning as expected.

## 3. Test Environment
- Browser: Google Chrome / Microsoft Edge / Mozilla Firefox
- Platform: Windows
- Editor: Visual Studio Code
- Local Testing Tool: Live Server

## 4. Test Cases

| Test Case ID | Test Scenario | Input | Expected Output | Result |
|-------------|---------------|-------|-----------------|--------|
| TC-01 | Open application in browser | Open `src/index.html` using Live Server | Application loads successfully and homepage is displayed | Pass |
| TC-02 | Add a new issue with valid data | Enter title, description, category and click Add Issue | New issue is created and displayed in issue list | Pass |
| TC-03 | Add issue with empty fields | Leave one or more fields empty and click Add Issue | Validation message or prevention of submission | Pass |
| TC-04 | Display saved issues after refresh | Refresh the browser after adding issues | Previously added issues remain visible due to LocalStorage | Pass |
| TC-05 | Search issue by title | Enter keyword in search bar | Matching issues are displayed | Pass |
| TC-06 | Filter issues by status | Select a status from filter dropdown | Only issues with selected status are shown | Pass |
| TC-07 | Update issue status | Click status change button or dropdown | Issue status changes (e.g., Open → Resolved) | Pass |
| TC-08 | Delete issue | Click delete button on an issue | Selected issue is removed from UI and LocalStorage | Pass |
| TC-09 | Multiple issues management | Add more than one issue | All issues are displayed correctly without overlap | Pass |
| TC-10 | UI responsiveness | Open in browser and resize window | Layout remains readable and properly aligned | Pass |

## 5. Summary
All major functional features of the IssueDesk application were tested successfully. The application is able to create, display, search, filter, update, and delete issues correctly. Data persistence through LocalStorage was also verified.

## 6. Conclusion
The test results confirm that the IssueDesk system is functioning correctly and is ready for demonstration and academic submission.