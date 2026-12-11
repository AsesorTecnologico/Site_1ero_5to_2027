const form = document.getElementById('editor-form');
const gradeSelect = document.getElementById('edit-grade');
const tomoSelect = document.getElementById('edit-tomo');
const courseSelect = document.getElementById('edit-course');
const urlInput = document.getElementById('edit-url');
const status = document.getElementById('editor-status');

const drafts = {};
for (const grade of grades) {
    drafts[grade.id] = {};
    const gradeCourses = courses.filter(course => course.availableGrades.includes(grade.id));
    for (const course of gradeCourses) {
        drafts[grade.id][course.id] = {};
        for (const tomo of tomos) {
            drafts[grade.id][course.id][tomo.id] = getConfiguredMaterialUrl(materiales2027, grade.id, course.id, tomo.id);
        }
    }
}

let dirty = false;
window.addEventListener('beforeunload', event => {
    if (dirty) {
        event.preventDefault();
        event.returnValue = '';
    }
});

function setOptions(select, choices) {
    select.replaceChildren(...choices.map(choice => new Option(choice.name, choice.id)));
}

function renderUrl() {
    urlInput.value = drafts[gradeSelect.value][courseSelect.value][tomoSelect.value] ?? '';
}

function updateGrade() {
    setOptions(courseSelect, courses.filter(course => course.availableGrades.includes(gradeSelect.value)));
    renderUrl();
}

setOptions(gradeSelect, grades);
setOptions(tomoSelect, tomos);
gradeSelect.addEventListener('change', updateGrade);
tomoSelect.addEventListener('change', renderUrl);
courseSelect.addEventListener('change', renderUrl);
updateGrade();

urlInput.addEventListener('input', () => {
    drafts[gradeSelect.value][courseSelect.value][tomoSelect.value] = urlInput.value;
    dirty = true;
    status.textContent = 'Descarga la configuración para conservar los cambios.';
});

form.addEventListener('submit', event => {
    event.preventDefault();
    const configuration = {};
    for (const [grade, courseEntries] of Object.entries(drafts)) {
        configuration[grade] = {};
        for (const [courseId, volumes] of Object.entries(courseEntries)) {
            const configuredVolumes = configuration[grade][courseId] = {};
            for (const [tomo, value] of Object.entries(volumes)) {
                const url = secureMaterialUrl(value);
                if (value.trim() && !url) {
                    gradeSelect.value = grade;
                    tomoSelect.value = tomo;
                    updateGrade();
                    courseSelect.value = courseId;
                    renderUrl();
                    status.textContent = 'Escribe un enlace válido que empiece con https://.';
                    urlInput.focus();
                    return;
                }
                configuredVolumes[tomo] = url;
            }
        }
    }

    const code = `const materiales2027 = ${JSON.stringify(configuration, null, 4)};\n`;
    const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'materiales-2027.js';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    dirty = false;
    status.textContent = 'Configuración generada. Reemplaza el archivo del portal con la descarga.';
});
