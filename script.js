// Los botones se crean una sola vez para mantener el foco al seleccionarlos.
const years = [
    { id: '2026', name: 'Año 2026', icon: 'fas fa-calendar' },
    { id: '2027', name: 'Año 2027', icon: 'fas fa-calendar' }
];
let currentYear = years[0];
let currentGrade = null;
let currentTomo = null;

const tomoSelector = document.getElementById('tomo-selector');
const backToTomos = document.getElementById('back-to-tomos');
const coursesContainer = document.getElementById('courses-container');
const currentSelector = document.getElementById('current-selector');
const coursesStatus = document.getElementById('courses-status');

function createSelector(containerId, options, buttonClass, selectOption) {
    const container = document.getElementById(containerId);
    const buttons = options.map(option => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `selector-btn ${buttonClass}`;
        button.dataset.id = option.id;
        button.innerHTML = `<i class="${option.icon}" aria-hidden="true"></i><span>${option.name}</span>`;
        button.addEventListener('click', () => {
            selectOption(option);
            render();
        });
        container.appendChild(button);
        return button;
    });

    return selected => {
        for (const button of buttons) {
            const active = button.dataset.id === selected?.id;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        }
    };
}

function getMaterialUrl(course, tomo) {
    const configuration = currentYear.id === '2027' ? materiales2027 : materiales2026;
    return getConfiguredMaterialUrl(configuration, currentGrade.id, course.id, tomo.id);
}

const markYear = createSelector('year-buttons', years, 'year-btn', year => {
    if (currentYear === year) return;
    currentYear = year;
    currentTomo = null;
});
const markGrade = createSelector('grade-buttons', grades, 'grade-btn', grade => {
    if (currentGrade === grade) return;
    currentGrade = grade;
    currentTomo = null;
});

const tomoButtons = new Map();
for (const tomo of tomos) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tomo-tile';
    button.innerHTML = `
        <span class="course-icon"><i class="${tomo.icon}" aria-hidden="true"></i></span>
        <span>${tomo.name}</span>
        <i class="fas fa-chevron-right tomo-arrow" aria-hidden="true"></i>
    `;
    button.addEventListener('click', () => {
        currentTomo = tomo;
        render();
        currentSelector.focus();
    });
    tomoButtons.set(tomo.id, button);
    tomoSelector.appendChild(button);
}

backToTomos.addEventListener('click', () => {
    const previousTomo = currentTomo;
    currentTomo = null;
    render();
    tomoButtons.get(previousTomo?.id)?.focus();
});

function createCourseAccess(course, url) {
    const access = document.createElement(url ? 'a' : 'button');
    access.className = 'drive-link';
    if (url) {
        access.href = url;
        access.target = '_blank';
        access.rel = 'noopener noreferrer';
    } else {
        access.type = 'button';
        access.disabled = true;
    }
    access.setAttribute('aria-label', `Acceder al material de ${course.name}`);
    access.innerHTML = '<i class="fab fa-google-drive" aria-hidden="true"></i>Acceder al material';
    return access;
}

function createCourseCard(course, url) {
    const card = document.createElement('article');
    const areaColor = areaColors[course.area];
    card.className = 'course-card';
    card.style.setProperty('--area-color', areaColor);
    card.innerHTML = `
        <div class="course-logo">
            <span class="course-icon"><i class="${course.icon}" aria-hidden="true"></i></span>
            <span class="area-badge">${areaNames[course.area]}</span>
        </div>
        <div class="course-content">
            <h3>${course.name}</h3>
            <p>${course.description}</p>
            <div class="course-materials"></div>
        </div>
    `;

    card.querySelector('.course-materials').appendChild(createCourseAccess(course, url));
    return card;
}

function render() {
    markYear(currentYear);
    markGrade(currentGrade);

    const selection = [currentYear, currentGrade, currentTomo].filter(Boolean);
    currentSelector.textContent = selection.map(option => option.name).join(' · ');
    tomoSelector.hidden = !currentGrade || Boolean(currentTomo);
    backToTomos.hidden = !currentTomo;
    coursesContainer.hidden = true;
    coursesContainer.replaceChildren();

    if (!currentTomo) {
        coursesStatus.textContent = currentGrade ? 'Selecciona un tomo.' : 'Selecciona un grado para ver sus tomos.';
        return;
    }

    let visibleCourses = 0;
    for (const course of courses) {
        if (!course.availableGrades.includes(currentGrade.id)) continue;
        const url = getMaterialUrl(course, currentTomo);
        if (!url && currentYear.id === '2026') continue;
        coursesContainer.appendChild(createCourseCard(course, url));
        visibleCourses++;
    }

    coursesContainer.hidden = visibleCourses === 0;
    coursesStatus.textContent = visibleCourses
        ? `${visibleCourses} ${visibleCourses === 1 ? 'curso' : 'cursos'}`
        : 'No hay materiales cargados para este tomo.';
}

render();
