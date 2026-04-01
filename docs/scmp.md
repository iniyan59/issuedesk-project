# Software Configuration Management Plan (SCMP) – IssueDesk

## 1. Project Title
IssueDesk – Web-Based Complaint Tracking System

## 2. Purpose of SCMP
The purpose of this Software Configuration Management Plan (SCMP) is to define how the IssueDesk project is managed, version controlled, maintained, and tracked during development. This plan ensures that all project files, changes, and releases are properly controlled using Git and GitHub.

## 3. SCM Objectives
The objectives of SCM in this project are:
- To maintain version history of all project files
- To track changes made during development
- To organize source code, documentation, and test files as configuration items
- To manage multiple branches for different features
- To merge completed features into the main branch safely
- To maintain a stable final release for submission

## 4. SCM Tools Used
The following tools are used in this project:
- **Git** – for version control
- **GitHub** – for remote repository hosting and backup
- **Visual Studio Code** – for editing source code and documentation
- **Live Server** – for local testing of the web project

## 5. Configuration Items (CIs)
The project configuration items are grouped as follows:

### 5.1 Source Code Files
- `src/index.html`
- `src/style.css`
- `src/script.js`

### 5.2 Documentation Files
- `docs/requirements.md`
- `docs/design.md`
- `docs/scmp.md`
- `README.md`

### 5.3 Test Files
- `test/test-cases.md`

### 5.4 Supporting Files
- `.gitignore`
- `screenshots/` (UI and Git workflow evidence)

## 6. Repository Structure
The project repository is organized as follows:

IssueDesk/
├── src/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── docs/
│   ├── requirements.md
│   ├── design.md
│   └── scmp.md
├── test/
│   └── test-cases.md
├── screenshots/
├── README.md
└── .gitignore

## 7. Version Control Strategy
The project uses Git for version control. All files are tracked from project initialization to final release. Every meaningful change is committed with a clear and descriptive commit message.

### Git initialization:
- Repository initialized using `git init`
- Files added using `git add .`
- Changes saved using `git commit`

## 8. Branching Strategy
A feature-based branching strategy is used in this project.

### Branches used:
- **main** – stable production-ready branch
- **feature-ui** – for user interface improvements
- **feature-search** – for search and filter functionality
- **feature-status** – for issue status management and resolution tracking

### Branching process:
1. Create a new feature branch from main
2. Develop the feature independently
3. Commit changes with proper messages
4. Switch back to main
5. Merge the feature branch into main
6. Resolve conflicts if any

This approach simulates team collaboration and modular development.

## 9. Commit Management
Commits are made after completing logical units of work. Each commit message clearly describes the change.

### Example commit messages:
- `Initial project structure and IssueDesk source files added`
- `Add complaint submission form in HTML`
- `Style dashboard and form with responsive CSS`
- `Implement issue creation and LocalStorage support`
- `Add search and filter functionality`
- `Implement issue status update and delete actions`
- `Add documentation and test case files`

## 10. Change Control Process
The change control process used in this project is:

1. Identify a required change or new feature
2. Create a dedicated branch for that change
3. Implement and test the change locally
4. Commit the change with a meaningful message
5. Merge the change into the main branch after verification
6. Update documentation if needed

This ensures that changes are controlled and traceable.

## 11. Build and Release Management
Since this is a front-end project, the build process is simple and does not require compilation.

### Build method:
- Open `src/index.html` using Live Server or a web browser

### Release versions:
- **Version 0.1** – Initial project structure created
- **Version 0.5** – Basic issue submission and display implemented
- **Version 0.8** – Search, filter, and status update features added
- **Version 1.0** – Final stable release with documentation and test cases

The final submission version is **Version 1.0**.

## 12. Backup and Recovery
The project is backed up in two ways:
- **Local repository** on the developer’s system
- **Remote repository** on GitHub

If local files are lost or corrupted, the project can be recovered by cloning the GitHub repository.

## 13. Access Control
This project is developed as a student-level individual SCM project. Collaboration is simulated through multiple feature branches. Access to the remote repository is controlled by the GitHub account owner.

## 14. Status Accounting
Status accounting is maintained using:
- Git commit history
- Branch history
- Merge records
- GitHub repository timeline

This allows tracking of what changes were made, when they were made, and which branch they came from.

## 15. Audit and Verification
To verify the correctness of configuration management:
- All project files are checked into Git
- Commit history is reviewed
- Branch creation and merge operations are verified
- Final version is tested in browser
- Documentation and test files are confirmed present

## 16. Risk Management
Possible risks and mitigation strategies:

### Risk 1: File deletion or corruption
- **Mitigation:** Use Git commits and GitHub backup

### Risk 2: Merge conflicts
- **Mitigation:** Use separate feature branches and merge carefully

### Risk 3: Incorrect file version
- **Mitigation:** Maintain clear commit messages and version history

### Risk 4: Local browser storage loss
- **Mitigation:** Demonstrate functionality clearly and use screenshots for evidence

## 17. Final Outcome
The IssueDesk project demonstrates practical Software Configuration Management by applying version control, branching, merging, documentation, configuration item tracking, release planning, and GitHub backup. It is suitable as a beginner-to-moderate level academic SCM project.

## 18. Conclusion
This SCMP provides a structured approach for managing the IssueDesk project from development to final release. By using Git and GitHub, the project maintains traceability, control, and professionalism, making it a strong example of Software Configuration Management in a small web application.