console.log("JS connected!");

const projects = [
  {
    id: 1,
    title: "Дерев'яний кухоль",
    category: "Вироби з дерева",
    materials: "клен, шовковиця, дуб, ясен",
    image: "wooden mug.jpg",
    alt: "Дерев'яний кухоль з різних порід деревини"
  },
  {
    id: 2,
    title: "Шліфувальний блок",
    category: "Вироби з дерева",
    materials: "сосна",
    image: "sanding_block.jpg",
    alt: "Дерев'яний шліфувальний блок із наждачним папером"
  },
  {
    id: 3,
    title: "Підставка для вазонів",
    category: "Вироби з металу",
    materials: "сталевий дріт",
    image: "plant_stand.jpeg",
    alt: "Трирівнева підставка для вазонів зі сталевого дроту"
  }
];

function createProjectCard(project) {
  return `
    <article class="project-card">
      <img src="${project.image}" alt="${project.alt}">
      <span class="project-category">${project.category}</span>
      <h3>${project.title}</h3>
      <p>Матеріали: ${project.materials}</p>
    </article>
  `;
}

console.log(createProjectCard(projects[0]));

const container = document.querySelector('#projects-container');
const searchInput = document.querySelector('#search-input');
const categoryFilter = document.querySelector('#category-filter');

function renderProjects(list) {
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = '<p class="empty">Нічого не знайдено</p>';
    return;
  }

  container.innerHTML = list
    .map(project => createProjectCard(project))
    .join('');
}

function filterProjects() {
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const selectedCategory = categoryFilter ? categoryFilter.value : "all";

  const filtered = projects.filter(project => {
    const matchesCategory =
      selectedCategory === "all" || project.category === selectedCategory;

    const matchesQuery =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.materials.toLowerCase().includes(query) ||
      project.category.toLowerCase().includes(query);

    return matchesCategory && matchesQuery;
  });

  renderProjects(filtered);
}

renderProjects(projects);

// Пошук і фільтрація проєктів
if (searchInput) {
  searchInput.addEventListener('input', filterProjects);
}

if (categoryFilter) {
  categoryFilter.addEventListener('change', filterProjects);
}

// Перемикач теми
const themeBtn = document.querySelector('#theme-toggle');
const bodyElement = document.body;

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    bodyElement.classList.toggle('dark-theme');
  });
}

// Модальне вікно
const openBtn = document.querySelector('#open-modal');
const closeBtn = document.querySelector('#close-modal');
const modal = document.querySelector('#modal');

if (openBtn && closeBtn && modal) {
  openBtn.addEventListener('click', () => {
    modal.classList.add('is-open');
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('is-open');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      modal.classList.remove('is-open');
    }
  });
}

// Валідація форми
const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#user-name');

if (form && nameInput) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (nameInput.value.trim().length < 2) {
      alert("Ім'я має містити щонайменше 2 символи");
    } else {
      alert("Форму відправлено!");
    }
  });
}