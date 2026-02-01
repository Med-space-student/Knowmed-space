/* --- DATA STRUCTURE --- */
const curriculum = {
    common: ['Anatomy', 'Biochemistry', 'Cytology', 'Biophysics', 'Chemistry', 'Biostatistics'],
    s1: ['Histology', 'Physiology'],
    s2: ['Embryology', 'SSH']
};

const anatomySubsections = ['Osteology', 'Arthrology', 'Myology', 'Angiology', 'Neurology'];
const chemistrySubsections = ['General Chemistry', 'Organic Chemistry'];
const pastExamPromos = ['Oran Promo 2025', 'Oran Promo 2024', 'Oran Promo 2023'];

/* --- STATE MANAGEMENT --- */
let state = {
    year: null,
    semester: null, // 1 or 2
    category: null, // 'pdf', 'explain', 'summary', 'exams', 'tests', 'todo'
    subject: null
};

/* --- DOM ELEMENTS --- */
const navLinks = document.querySelector('.mobile-nav');
const hamburger = document.getElementById('hamburger');

// Sections
const sections = {
    hero: document.getElementById('hero'),
    semesters: document.getElementById('semesters'),
    dashboard: document.getElementById('dashboard'),
    subjects: document.getElementById('subjects'),
    subContent: document.getElementById('sub-content'),
    todo: document.getElementById('todo-section')
};

/* --- NAVIGATION LOGIC --- */

// Toggle Hamburger
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Simple hamburger animation toggle
    const spans = hamburger.querySelectorAll('span');
    if(navLinks.classList.contains('active')){
        spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
        spans[1].style.opacity = "0";
        spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
    } else {
        spans[0].style.transform = "none";
        spans[1].style.opacity = "1";
        spans[2].style.transform = "none";
    }
});

// Close mobile menu on click
function closeMenu() {
    navLinks.classList.remove('active');
}

// Utility: Hide all sections and show target
function showSection(sectionId) {
    Object.values(sections).forEach(sec => sec.classList.add('hidden'));
    sections[sectionId].classList.remove('hidden');
    window.scrollTo(0,0);
    closeMenu();
}

function goHome() {
    state = { year: null, semester: null, category: null, subject: null };
    showSection('hero');
}

/* --- FLOW FUNCTIONS --- */

function selectYear(year) {
    state.year = year;
    showSection('semesters');
}

function selectSemester(sem) {
    state.semester = sem;
    const title = document.getElementById('dashboard-title');
    title.innerText = `Semester ${sem} Dashboard`;
    showSection('dashboard');
}

function selectCategory(cat) {
    state.category = cat;
    
    // Logic branching based on category
    if (cat === 'tests') {
        // Requirement: Online Tests -> Anatomy -> Subsections
        // For simplicity in this requirement, we show subjects first
        renderSubjects();
        showSection('subjects');
    } 
    else if (cat === 'exams') {
        renderSubjects();
        showSection('subjects');
    }
    else {
        // PDF, Explaining, Summaries
        renderSubjects();
        showSection('subjects');
    }
}

function renderSubjects() {
    const grid = document.getElementById('subjects-grid');
    grid.innerHTML = ''; // Clear previous

    // Merge common subjects + semester specific subjects
    const semSpecific = state.semester === 1 ? curriculum.s1 : curriculum.s2;
    const allSubjects = [...curriculum.common, ...semSpecific];

    allSubjects.forEach(subject => {
        const card = document.createElement('div');
        card.className = 'card action-card';
        card.innerHTML = `<h3>${subject}</h3>`;
        card.onclick = () => selectSubject(subject);
        grid.appendChild(card);
    });
}

function selectSubject(subject) {
    state.subject = subject;
    renderSubContent(subject);
    showSection('sub-content');
}

function renderSubContent(subject) {
    const grid = document.getElementById('sub-content-grid');
    const title = document.getElementById('sub-content-title');
    grid.innerHTML = '';

    // Logic for what to display based on Category AND Subject
    
    // 1. PAST EXAMS LOGIC
    if (state.category === 'exams') {
        title.innerText = `${subject} - Past Exams`;
        pastExamPromos.forEach(promo => {
            createListCard(grid, promo, 'fas fa-file-alt');
        });
        return;
    }

    // 2. ONLINE TESTS LOGIC (Specific Anatomy Requirement)
    if (state.category === 'tests') {
        if (subject === 'Anatomy') {
            title.innerText = 'Anatomy Online Tests';
            anatomySubsections.forEach(sub => {
                createListCard(grid, `${sub} Test`, 'fas fa-vial');
            });
        } else {
            // Fallback for other subjects
            title.innerText = `${subject} Tests`;
            createListCard(grid, 'General Test 1', 'fas fa-laptop-medical');
            createListCard(grid, 'General Test 2', 'fas fa-laptop-medical');
        }
        return;
    }

    // 3. STANDARD CONTENT (PDF/Explain/Summary)
    
    // Handle Subsections (Anatomy & Chemistry)
    if (subject === 'Anatomy') {
        title.innerText = `${subject} - ${getCategoryName()}`;
        anatomySubsections.forEach(sub => {
            createListCard(grid, sub, getCategoryIcon());
        });
    } 
    else if (subject === 'Chemistry') {
        title.innerText = `${subject} - ${getCategoryName()}`;
        chemistrySubsections.forEach(sub => {
            createListCard(grid, sub, getCategoryIcon());
        });
    } 
    else {
        // Generic content for other subjects
        title.innerText = `${subject} - ${getCategoryName()}`;
        createListCard(grid, 'Chapter 1', getCategoryIcon());
        createListCard(grid, 'Chapter 2', getCategoryIcon());
        createListCard(grid, 'Chapter 3', getCategoryIcon());
    }
}

// Helper to create the visual list items
function createListCard(container, text, iconClass) {
    const div = document.createElement('div');
    div.className = 'card';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.gap = '15px';
    div.style.cursor = 'pointer';
    div.style.textAlign = 'left';
    
    div.innerHTML = `
        <i class="${iconClass}" style="color: var(--primary-blue); font-size: 1.5rem;"></i>
        <span style="font-weight: 600; font-size: 1.1rem;">${text}</span>
    `;
    
    // Add hover effect via JS or rely on CSS class
    div.onmouseover = () => div.style.borderColor = 'var(--primary-blue)';
    div.onmouseout = () => div.style.borderColor = '#eee';
    
    container.appendChild(div);
}

function getCategoryName() {
    if(state.category === 'pdf') return 'PDF Lessons';
    if(state.category === 'explain') return 'Explanations';
    if(state.category === 'summary') return 'Summaries';
    return 'Content';
}

function getCategoryIcon() {
    if(state.category === 'pdf') return 'fas fa-file-pdf';
    if(state.category === 'explain') return 'fas fa-video';
    if(state.category === 'summary') return 'fas fa-pen-fancy';
    return 'fas fa-file';
}

/* --- TO-DO LIST LOGIC --- */

function openToDo() {
    state.category = 'todo';
    const title = document.getElementById('todo-title');
    title.innerText = `To-Do List (Semester ${state.semester})`;
    renderTodos();
    showSection('todo');
}

function getLocalStorageKey() {
    return `knowmed_todo_s${state.semester}`;
}

function getTodos() {
    const key = getLocalStorageKey();
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveTodos(todos) {
    localStorage.setItem(getLocalStorageKey(), JSON.stringify(todos));
}

function renderTodos() {
    const list = document.getElementById('todo-list');
    list.innerHTML = '';
    const todos = getTodos();

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span onclick="toggleTodo(${index})" style="cursor:pointer; flex:1;">${todo.text}</span>
            <button class="delete-btn" onclick="deleteTodo(${index})"><i class="fas fa-trash"></i></button>
        `;
        list.appendChild(li);
    });
}

function addTodo() {
    const input = document.getElementById('todo-input');
    const text = input.value.trim();
    if (!text) return;

    const todos = getTodos();
    todos.push({ text: text, completed: false });
    saveTodos(todos);
    input.value = '';
    renderTodos();
}

function deleteTodo(index) {
    const todos = getTodos();
    todos.splice(index, 1);
    saveTodos(todos);
    renderTodos();
}

function toggleTodo(index) {
    const todos = getTodos();
    todos[index].completed = !todos[index].completed;
    saveTodos(todos);
    renderTodos();
}