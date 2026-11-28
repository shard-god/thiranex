// Vanilla JavaScript implementation of the Student Assignment Manager prototype
// ------------------------------------------------------------
// State
let assignments = [
  { id: 1, title: "Quiz 3", subject: "CS", description: "", due: "2026-05-10", status: "Pending" },
  { id: 2, title: "Essay", subject: "Psychology", description: "", due: "2026-05-12", status: "Pending" },
  { id: 3, title: "Lab Report", subject: "Math", description: "", due: "2026-05-14", status: "Completed" }
];
let currentScreen = "login"; // login | dashboard | list | details | add | calendar | profile
let selectedAssignment = null;

// ------------------------------------------------------------
// Helper utilities
function $id(id) { return document.getElementById(id); }
function clearRoot() { $id("root").innerHTML = ""; }
function createEl(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "className") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2).toLowerCase(), v);
    else el.setAttribute(k, v);
  }
  children.forEach(c => {
    if (c == null) return; // skip null/undefined
    if (Array.isArray(c)) {
      c.forEach(item => {
        if (item == null) return;
        if (typeof item === "string" || typeof item === "number") {
          el.appendChild(document.createTextNode(item.toString()));
        } else if (item instanceof Node) {
          el.appendChild(item);
        }
      });
    } else if (typeof c === "string" || typeof c === "number") {
      el.appendChild(document.createTextNode(c.toString()));
    } else if (c instanceof Node) {
      el.appendChild(c);
    }
  });
  return el;
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toISOString().split('T')[0];
}

// ------------------------------------------------------------
// Screens
function renderLogin() {
  const email = createEl("input", { type: "email", placeholder: "Email", className: "input" });
  const password = createEl("input", { type: "password", placeholder: "Password", className: "input" });
  const btn = createEl("button", { className: "primary", onClick: () => { navigate("dashboard"); } }, "Login");
  const container = createEl("div", { className: "login-screen" },
    createEl("h2", {}, "Student Assignment Manager"),
    email, password, btn
  );
  $id("root").appendChild(container);
}

function renderDashboard() {
  const total = assignments.length;
  const pending = assignments.filter(a=>a.status==='Pending').length;
  const completed = assignments.filter(a=>a.status==='Completed').length;
  const upcoming = [...assignments].sort((a,b)=>new Date(a.due)-new Date(b.due)).slice(0,3);

  const header = createEl("div", { className: "header" },
    createEl("span", {}, "Student Assignment Manager"),
    createEl("span", {}, "Hi, Riya!")
  );
  const metrics = createEl("div", { style: "display:flex;justify-content:space-between;margin-top:12px" },
    createEl("div", { className: "card", style: "flex:1;margin-right:4px" },
      createEl("div", { className: "title" }, "Total"),
      createEl("div", {}, total)
    ),
    createEl("div", { className: "card", style: "flex:1;margin:0 4px" },
      createEl("div", { className: "title" }, "Pending"),
      createEl("div", {}, pending)
    ),
    createEl("div", { className: "card", style: "flex:1;margin-left:4px" },
      createEl("div", { className: "title" }, "Completed"),
      createEl("div", {}, completed)
    )
  );
  const upcomingDiv = createEl("div", { style: "margin-top:16px" },
    createEl("h3", {}, "Upcoming Deadlines"),
    ...upcoming.map(a =>
      createEl("div", { className: "card", onClick: () => { selectedAssignment = a; navigate('details'); }, style: "cursor:pointer" },
        createEl("div", { className: "title" }, a.title),
        createEl("div", {}, `${a.subject} – ${a.due}`)
      )
    )
  );

  const root = $id("root");
  root.appendChild(header);
  root.appendChild(metrics);
  root.appendChild(upcomingDiv);
  renderBottomNav("dashboard");
}

function renderList() {
  const container = createEl("div", {},
    createEl("h2", {}, "Assignment List"),
    createEl("input", { type: "text", placeholder: "Search...", className: "input", onInput: (e) => { renderListFiltered(e.target.value); } })
  );
  $id("root").appendChild(container);
  renderAssignmentCards(assignments);
  renderBottomNav("list");
}

function renderListFiltered(term) {
  const filtered = assignments.filter(a => a.title.toLowerCase().includes(term.toLowerCase()) || a.subject.toLowerCase().includes(term.toLowerCase()));
  const listDiv = $id("listDiv");
  if (listDiv) listDiv.remove();
  const newDiv = createEl("div", { id: "listDiv" }, ...filtered.map(a =>
    createEl("div", { className: "card", onClick: () => { selectedAssignment = a; navigate('details'); }, style: "cursor:pointer" },
      createEl("div", { className: "title" }, a.title),
      createEl("div", {}, `${a.subject} – ${a.due}`),
      createEl("div", {}, a.status)
    )));
  $id("root").appendChild(newDiv);
}

function renderAssignmentCards(list) {
  const listDiv = createEl("div", { id: "listDiv" }, ...list.map(a =>
    createEl("div", { className: "card", onClick: () => { selectedAssignment = a; navigate('details'); }, style: "cursor:pointer" },
      createEl("div", { className: "title" }, a.title),
      createEl("div", {}, `${a.subject} – ${a.due}`),
      createEl("div", {}, a.status)
    )));
  $id("root").appendChild(listDiv);
  // Add button (FAB style)
  const fab = createEl("button", { className: "fab", onClick: () => navigate('add') }, "+");
  $id("root").appendChild(fab);
}

function renderAdd() {
  const title = createEl("input", { type: "text", placeholder: "Title", className: "input" });
  const subject = createEl("input", { type: "text", placeholder: "Subject", className: "input" });
  const due = createEl("input", { type: "date", className: "input" });
  const desc = createEl("textarea", { placeholder: "Description", className: "input" });
  const status = createEl("select", { className: "input" },
    createEl("option", { value: "Pending" }, "Pending"),
    createEl("option", { value: "Completed" }, "Completed")
  );
  const saveBtn = createEl("button", { className: "primary", onClick: () => {
    if (!title.value || !subject.value || !due.value) {
      alert("All required fields must be filled.");
      return;
    }
    const newAssign = { id: Date.now(), title: title.value, subject: subject.value, description: desc.value, due: due.value, status: status.value };
    assignments.push(newAssign);
    navigate('list');
  } }, "Save");
  const cancelBtn = createEl("button", { onClick: () => navigate('list') }, "Cancel");
  const container = createEl("div", {},
    createEl("h2", {}, "Add Assignment"),
    title, subject, due, desc, status, saveBtn, cancelBtn
  );
  $id("root").appendChild(container);
  renderBottomNav("add");
}

function renderDetails() {
  if (!selectedAssignment) { navigate('list'); return; }
  const a = selectedAssignment;
  const container = createEl("div", {},
    createEl("h2", {}, a.title),
    createEl("div", {}, `Subject: ${a.subject}`),
    createEl("div", {}, `Due: ${a.due}`),
    createEl("div", {}, `Status: ${a.status}`),
    createEl("div", {}, `Description: ${a.description}`),
    createEl("button", { onClick: () => {
      a.status = a.status === 'Pending' ? 'Completed' : 'Pending';
      navigate('details');
    } }, a.status === 'Pending' ? 'Mark Completed' : 'Mark Pending'),
    createEl("button", { onClick: () => navigate('list') }, "Back")
  );
  $id("root").appendChild(container);
  renderBottomNav("details");
}

function renderCalendar() {
  // Very simple month view: list assignments grouped by date
  const container = createEl("div", {},
    createEl("h2", {}, "Calendar"),
    ...[...new Set(assignments.map(a=>a.due))].sort().map(date =>
      createEl("div", { className: "card" },
        createEl("div", { className: "title" }, date),
        ...assignments.filter(a=>a.due===date).map(a =>
          createEl("div", { onClick:()=>{selectedAssignment=a;navigate('details');}, style:"cursor:pointer" }, `${a.title} (${a.subject})`)
        )
      )
    )
  );
  $id("root").appendChild(container);
  renderBottomNav("calendar");
}

function renderProfile() {
  const container = createEl("div", {},
    createEl("h2", {}, "Profile"),
    createEl("div", {}, "Name: Riya Patel"),
    createEl("div", {}, "Email: r.patel@example.com"),
    createEl("div", {}, "Course: B.Sc. Computer Science"),
    createEl("button", { onClick: () => navigate('login') }, "Logout")
  );
  $id("root").appendChild(container);
  renderBottomNav("profile");
}

function renderBottomNav(active) {
  const nav = createEl("div", { className: "bottom-nav" },
    createEl("button", { onClick: () => navigate('dashboard'), className: active==='dashboard'?'active':'' }, "Home"),
    createEl("button", { onClick: () => navigate('list'), className: active==='list'?'active':'' }, "List"),
    createEl("button", { onClick: () => navigate('add'), className: active==='add'?'active':'' }, "Add"),
    createEl("button", { onClick: () => navigate('calendar'), className: active==='calendar'?'active':'' }, "Calendar"),
    createEl("button", { onClick: () => navigate('profile'), className: active==='profile'?'active':'' }, "Profile")
  );
  $id("root").appendChild(nav);
}

function navigate(screen) {
  currentScreen = screen;
  clearRoot();
  switch(screen) {
    case 'login': renderLogin(); break;
    case 'dashboard': renderDashboard(); break;
    case 'list': renderList(); break;
    case 'details': renderDetails(); break;
    case 'add': renderAdd(); break;
    case 'calendar': renderCalendar(); break;
    case 'profile': renderProfile(); break;
    default: renderLogin();
  }
}

// Initial render
document.addEventListener('DOMContentLoaded', () => navigate('login'));
