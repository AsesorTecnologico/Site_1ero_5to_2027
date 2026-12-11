// Catálogo de cursos y grados en los que se imparten
const courses = [
    // Ciencias Sociales
    { id: 1, name: "Economía", description: "Sistemas económicos, oferta y demanda, mercado y finanzas.", icon: "fas fa-chart-line", area: "sociales", availableGrades: ["3ro", "4to", "5to"]},
    { id: 2, name: "Geografía", description: "Relieve, clima, recursos naturales y cartografía.", icon: "fas fa-globe-americas", area: "sociales", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"]},
    { id: 3, name: "Historia del Perú", description: "Culturas preincas, imperio inca, conquista y república.", icon: "fas fa-landmark", area: "sociales", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"]},
    { id: 4, name: "Historia Universal", description: "Edades históricas, guerras mundiales y civilizaciones antiguas.", icon: "fas fa-monument", area: "sociales", availableGrades: ["3ro", "4to", "5to"] },
    { id: 5, name: "Psicología", description: "Procesos mentales, emociones, desarrollo humano y conducta.", icon: "fas fa-brain", area: "sociales", availableGrades: ["3ro", "4to", "5to"]},
    { id: 6, name: "Valores", description: "Ética, moral, formación ciudadana y convivencia.", icon: "fas fa-heart", area: "sociales", availableGrades: ["1ro", "2do"]},
    // Comunicación
    { id: 7, name: "Fortaleciendo mi Fe", description: "Formación espiritual y valores cristianos.", icon: "fas fa-church", area: "comunicacion", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    { id: 8, name: "Lenguaje", description: "Gramática, comunicación, comprensión lectora y redacción.", icon: "fas fa-spell-check", area: "comunicacion", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    { id: 9, name: "Literatura", description: "Géneros literarios, autores, obras y análisis textual.", icon: "fas fa-book-open", area: "comunicacion", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    { id: 10, name: "Razonamiento Verbal", description: "Sinónimos, antónimos, analogías verbales y comprensión.", icon: "fas fa-comment-alt", area: "comunicacion" , availableGrades: ["1ro", "2do", "3ro", "4to", "5to"]},
    { id: 23, name: "Razonamiento Verbal 2", description: "Sinónimos, antónimos, analogías verbales y comprensión.", icon: "fas fa-comment-alt", area: "comunicacion" , availableGrades: ["1ro", "2do", "3ro", "4to", "5to"]},
    { id: 11, name: "Teatro", description: "Expresión corporal, actuación, obras teatrales y creatividad.", icon: "fas fa-mask", area: "comunicacion" , availableGrades: ["1ro", "2do"]},
    { id: 12, name: "Tutoría", description: "Orientación personal, desarrollo de habilidades socioemocionales.", icon: "fas fa-hand-holding-heart", area: "comunicacion", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    // Ciencia y Tecnología
    { id: 13, name: "Biología", description: "Células, seres vivos, ecosistemas y anatomía humana.", icon: "fas fa-dna", area: "ciencia", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    { id: 14, name: "Física", description: "Movimiento, fuerzas, energía, ondas y electricidad.", icon: "fas fa-atom", area: "ciencia", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    { id: 15, name: "Química", description: "Elementos, compuestos, reacciones y tabla periódica.", icon: "fas fa-flask", area: "ciencia", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    // Matemática
    { id: 16, name: "Álgebra Sesión 1", description: "Expresiones algebraicas, ecuaciones, funciones y polinomios.", icon: "fas fa-square-root-alt", area: "matematica", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    { id: 22, name: "Álgebra Sesión 2", description: "Expresiones algebraicas, ecuaciones, funciones y polinomios.", icon: "fas fa-square-root-alt", area: "matematica", availableGrades: ["2do"] },
    { id: 17, name: "Aritmética Sesión 1", description: "Números, operaciones básicas, fracciones, decimales y más.", icon: "fas fa-calculator", area: "matematica", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    { id: 21, name: "Aritmética Sesión 2", description: "Números, operaciones básicas, fracciones, decimales y más.", icon: "fas fa-shapes", area: "matematica", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    { id: 18, name: "Geometría", description: "Figuras geométricas, medición, propiedades y transformaciones.", icon: "fas fa-draw-polygon", area: "matematica", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    { id: 19, name: "Razonamiento Matemático", description: "Problemas lógicos, secuencias, analogías y patrones.", icon: "fas fa-puzzle-piece", area: "matematica", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] },
    { id: 20, name: "Trigonometría", description: "Triángulos, funciones trigonométricas, identidades y aplicaciones.", icon: "fas fa-shapes", area: "matematica", availableGrades: ["1ro", "2do", "3ro", "4to", "5to"] }
];

// Colores por área (para el borde)
const areaColors = {
    sociales: "#e9c46a",
    comunicacion: "#f4a261",
    ciencia: "#2a9d8f",
    matematica: "#e76f51"
};

// Nombres de áreas para mostrar en badge
const areaNames = {
    sociales: "Ciencias Sociales",
    comunicacion: "Comunicación",
    ciencia: "Ciencia y Tecnología",
    matematica: "Matemática"
};

// Grados (1ro a 5to)
const grades = [
    { id: "1ro", name: "1.º de Secundaria", icon: "fas fa-star" },
    { id: "2do", name: "2.º de Secundaria", icon: "fas fa-star" },
    { id: "3ro", name: "3.º de Secundaria", icon: "fas fa-star" },
    { id: "4to", name: "4.º de Secundaria", icon: "fas fa-star" },
    { id: "5to", name: "5.º de Secundaria", icon: "fas fa-star" }
];

// Tomos I al VIII
const tomos = [
    { id: "tomo-i", name: "Tomo I", icon: "fas fa-book" },
    { id: "tomo-ii", name: "Tomo II", icon: "fas fa-book" },
    { id: "tomo-iii", name: "Tomo III", icon: "fas fa-book" },
    { id: "tomo-iv", name: "Tomo IV", icon: "fas fa-book" },
    { id: "tomo-v", name: "Tomo V", icon: "fas fa-book" },
    { id: "tomo-vi", name: "Tomo VI", icon: "fas fa-book" },
    { id: "tomo-vii", name: "Tomo VII", icon: "fas fa-book" },
    { id: "tomo-viii", name: "Tomo VIII", icon: "fas fa-book" }
];

function secureMaterialUrl(value) {
    if (typeof value !== 'string') return '';
    const url = value.trim();
    try {
        return new URL(url).protocol === 'https:' ? url : '';
    } catch {
        return '';
    }
}

function getConfiguredMaterialUrl(configuration, grade, courseId, tomo) {
    const gradeEntries = configuration[grade];
    const entry = gradeEntries?.[courseId]?.[tomo] ?? gradeEntries?.[tomo]?.[courseId];
    // Las configuraciones previas podían guardar varios recursos por curso.
    if (Array.isArray(entry)) {
        return entry.map(material => secureMaterialUrl(material?.url)).find(Boolean) ?? '';
    }
    return secureMaterialUrl(entry);
}
