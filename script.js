/* Smooth scroll */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

/* Certificates Modal */
const certModal = document.getElementById('modal');
const certImg = document.getElementById('modal-img');
const certClose = document.getElementById('certCloseBtn');

function openModal(imageSrc) {
  if (!certModal) return;
  certImg.src = imageSrc;
  certModal.style.display = 'flex';
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
  if (!certModal) return;
  certModal.style.display = 'none';
  certImg.src = '';
  document.body.style.overflow = ''; // Restore scrolling
}

if (certModal) {
  certModal.addEventListener('click', (e) => {
    if (e.target === certModal) closeModal(); // Click outside image closes
  });
}

if (certClose) {
  certClose.addEventListener('click', closeModal);
}

/* Projects Modal + Tabs + Loader */
const projectModal = document.getElementById('projectModal');
const projCloseBtn = document.getElementById('projCloseBtn');
const descContainer = document.getElementById('description');

function hideSpinner(iframeEl) {
  const loader = iframeEl?.parentElement?.querySelector('.spinner');
  if (loader) loader.style.display = 'none';
}

function setActiveTab(targetId) {
  document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  const tab = document.getElementById(targetId);
  if (tab) tab.style.display = 'block';
  const btn = Array.from(document.querySelectorAll('.tab-btn')).find(
    b => b.textContent.trim().toLowerCase() === targetId.toLowerCase()
  );
  if (btn) btn.classList.add('active');
}

function switchTab(btn, targetId) {
  setActiveTab(targetId);
}

function openProject(projectId) {
  if (!projectModal) return;
  projectModal.style.display = 'flex';
  document.body.style.overflow = 'hidden'; // Prevent background scrolling

  // Project data
  const projects = {
    project1: {
      description: `
        <h3>Project Name: TODO List</h3>
        <p>
          Description: A simple, responsive TODO list application where users can add, mark complete, and remove tasks. Built to demonstrate basic CRUD functionality (Create, Read, Update, Delete) in the browser.
        </p>
        <p><strong>Technologies:</strong> 
          HTML → for the page structure and input form<br>
          CSS → for styling and responsive layout so it works on both desktop and mobile<br>
          JavaScript → for handling task addition, marking as complete, and deletion, all without refreshing the page
        </p>
        <p>Features:
          <ul>
            <li>Add new tasks via an input field.</li>
            <li>Mark tasks as completed (strikethrough or change style).</li>
            <li>Delete tasks individually.</li>
          </ul>
        </p>
        <p><a href="./TO-DO WEDSITE/index.html" target="_blank">Open Full Project</a></p>
        `
    },
    project2: {
      description: `
        <h3>Project Name: NeonGlow Calculator</h3>
        <h3>Key Features</h3>
        <ul>
          <li><strong>Basic operations:</strong> add, subtract, multiply, divide, decimals, percent.</li>
          <li><strong>Keyboard support:</strong> numbers, + - * /, Enter for equals, Backspace for delete, Esc to clear.</li>
          <li><strong>Responsive design:</strong> mobile-first layout that scales to desktop.</li>
          <li><strong>Accessible UI:</strong> proper ARIA roles, focus states, and semantic buttons.</li>
          <li><strong>Clean UX:</strong> clear, backspace, +/- toggle, and memory (M+, M-, MR) — optional.</li>
        </ul>
        <h3>How to Use</h3>
        <ol>
          <li>Click digits or type them on the keyboard to input numbers.</li>
          <li>Use <kbd>+</kbd> <kbd>-</kbd> <kbd>*</kbd> <kbd>/</kbd> for operations.</li>
          <li>Press <kbd>Enter</kbd> or <kbd>=</kbd> to evaluate, <kbd>Backspace</kbd> to delete, and <kbd>Esc</kbd> to clear.</li>
        </ol>
        <h3>Tech Stack</h3>
        <p><strong>HTML</strong> • <strong>CSS</strong> (mobile-first) • <strong>JavaScript</strong></p>
        <p><a href="./Neon Calculator/index.html" target="_blank">Open Full Project</a></p>
         `,
    },
    project3: {
      description: `
        <h3>Project Name: Login Page</h3>
    <h3>Key Features</h3>
    <ul>
      <li><strong>Responsive Design:</strong> Mobile-first layout that adapts to different screen sizes.</li>
      <li><strong>User-friendly UI:</strong> Simple and clean form with input fields for username/email and password.</li>
      <li><strong>Validation:</strong> Basic HTML5 form validation for required fields and proper input format.</li>
      <li><strong>Accessibility:</strong> Semantic HTML, ARIA labels, and focus states for better usability.</li>
      <li><strong>Styling:</strong> Modern CSS with hover effects, focus highlights, and a styled submit button.</li>
    </ul>
    <h3>How to Use</h3>
    <ol>
      <li>Enter your username/email in the first input field.</li>
      <li>Type your password in the password field.</li>
      <li>Click the <strong>Login</strong> button to submit the form.</li>
    </ol>
    <h3>Tech Stack</h3>
    <p><strong>HTML</strong> • <strong>CSS</strong></p>
    <p><a href="./Login Page/index.html" target="_blank">Open Full Project</a></p>
      `,
    }
  };

  const data = projects[projectId];
  if (!data) return;

  // Inject content
  if (descContainer) descContainer.innerHTML = data.description;
  // Reset tabs: default to Description visible
  setActiveTab('description');
}

function closeProject() {
  if (!projectModal) return;
  projectModal.style.display = 'none';
  if (descContainer) descContainer.innerHTML = '';
  document.body.style.overflow = ''; // Restore scrolling
}

if (projCloseBtn) {
  projCloseBtn.addEventListener('click', closeProject);
}

if (projectModal) {
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProject(); // Click outside modal closes
  });
}

/* Close with Esc */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (certModal && certModal.style.display === 'flex') closeModal();
    if (projectModal && projectModal.style.display === 'flex') closeProject();
  }
});

/* Handle touch events for better mobile experience */
document.querySelectorAll('.achieve-box, .project-card').forEach(el => {
  el.addEventListener('touchstart', () => {
    el.style.transform = 'scale(0.95)'; // Slight scale-down effect on touch
  });
  el.addEventListener('touchend', () => {
    el.style.transform = ''; // Reset on touch end //
  });
});

/* ---------- Light/Dark Mode Toggle ---------- */
const modeToggle = document.getElementById("modeToggle");
const modeIcon = modeToggle?.querySelector("i");

function setMode(isDark) {
  console.log("Setting mode to:", isDark ? "dark" : "light");
  document.body.classList.toggle("dark-mode", isDark);
  document.body.classList.toggle("light-mode", !isDark);

  if (modeIcon) {
      console.log("Toggling icon to:", isDark ? "fa-moon" : "fa-sun");
      modeIcon.classList.remove("fa-sun", "fa-moon"); // dark mode → moon
      modeIcon.classList.add(isDark ? "fa-moon" : "fa-sun"); // light mode → sun
    }

  localStorage.setItem("theme", isDark ? "dark" : "light");
}

if (modeToggle) {
  modeToggle.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");
    setMode(isDark);
  });
}

// Load saved mode
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  setMode(savedTheme === "dark");
} else {
  setMode(false); // default light mode
}

