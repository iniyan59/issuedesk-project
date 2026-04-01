const issueForm = document.getElementById("issueForm");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const categoryInput = document.getElementById("category");
const priorityInput = document.getElementById("priority");

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const priorityFilter = document.getElementById("priorityFilter");

const issuesList = document.getElementById("issuesList");
const clearAllBtn = document.getElementById("clearAllBtn");

const totalCount = document.getElementById("totalCount");
const openCount = document.getElementById("openCount");
const progressCount = document.getElementById("progressCount");
const resolvedCount = document.getElementById("resolvedCount");

let issues = JSON.parse(localStorage.getItem("issues")) || [];

// Save to localStorage
function saveIssues() {
  localStorage.setItem("issues", JSON.stringify(issues));
}

// Generate unique ID
function generateId() {
  return Date.now();
}

// Add Issue
issueForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const category = categoryInput.value;
  const priority = priorityInput.value;

  if (!title || !description || !category || !priority) {
    alert("Please fill in all fields.");
    return;
  }

  const newIssue = {
    id: generateId(),
    title,
    description,
    category,
    priority,
    status: "Open"
  };

  issues.unshift(newIssue);
  saveIssues();
  renderIssues();
  updateSummary();

  issueForm.reset();
});

// Render Issues
function renderIssues() {
  const searchText = searchInput.value.toLowerCase();
  const selectedStatus = statusFilter.value;
  const selectedPriority = priorityFilter.value;

  const filteredIssues = issues.filter(issue => {
    const matchesSearch =
      issue.title.toLowerCase().includes(searchText) ||
      issue.description.toLowerCase().includes(searchText);

    const matchesStatus =
      selectedStatus === "All" || issue.status === selectedStatus;

    const matchesPriority =
      selectedPriority === "All" || issue.priority === selectedPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  if (filteredIssues.length === 0) {
    issuesList.innerHTML = `<div class="empty-state">No issues found.</div>`;
    return;
  }

  issuesList.innerHTML = filteredIssues.map(issue => `
    <div class="issue-card">
      <div class="issue-top">
        <div class="issue-title">${issue.title}</div>
      </div>

      <div class="issue-desc">${issue.description}</div>

      <div class="badges">
        <span class="badge category-badge">${issue.category}</span>
        <span class="badge ${getPriorityClass(issue.priority)}">${issue.priority}</span>
        <span class="badge ${getStatusClass(issue.status)}">${issue.status}</span>
      </div>

      <div class="issue-actions">
        ${issue.status === "Open" ? `<button class="action-btn progress-btn" onclick="updateStatus(${issue.id}, 'In Progress')">Mark In Progress</button>` : ""}
        ${issue.status !== "Resolved" ? `<button class="action-btn resolve-btn" onclick="updateStatus(${issue.id}, 'Resolved')">Mark Resolved</button>` : ""}
        <button class="action-btn delete-btn" onclick="deleteIssue(${issue.id})">Delete</button>
      </div>
    </div>
  `).join("");
}

// Update Status
function updateStatus(id, newStatus) {
  issues = issues.map(issue =>
    issue.id === id ? { ...issue, status: newStatus } : issue
  );
  saveIssues();
  renderIssues();
  updateSummary();
}

// Delete Issue
function deleteIssue(id) {
  const confirmDelete = confirm("Are you sure you want to delete this issue?");
  if (!confirmDelete) return;

  issues = issues.filter(issue => issue.id !== id);
  saveIssues();
  renderIssues();
  updateSummary();
}

// Clear All
clearAllBtn.addEventListener("click", function () {
  if (issues.length === 0) {
    alert("No issues to clear.");
    return;
  }

  const confirmClear = confirm("Are you sure you want to delete all issues?");
  if (!confirmClear) return;

  issues = [];
  saveIssues();
  renderIssues();
  updateSummary();
});

// Update Summary
function updateSummary() {
  totalCount.textContent = issues.length;
  openCount.textContent = issues.filter(issue => issue.status === "Open").length;
  progressCount.textContent = issues.filter(issue => issue.status === "In Progress").length;
  resolvedCount.textContent = issues.filter(issue => issue.status === "Resolved").length;
}

// Priority Class
function getPriorityClass(priority) {
  if (priority === "Low") return "priority-low";
  if (priority === "Medium") return "priority-medium";
  if (priority === "High") return "priority-high";
  return "";
}

// Status Class
function getStatusClass(status) {
  if (status === "Open") return "status-open";
  if (status === "In Progress") return "status-progress";
  if (status === "Resolved") return "status-resolved";
  return "";
}

// Search + Filters
searchInput.addEventListener("input", renderIssues);
statusFilter.addEventListener("change", renderIssues);
priorityFilter.addEventListener("change", renderIssues);

// Initial Load
renderIssues();
updateSummary();