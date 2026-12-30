console.log("JS connected!");

const projects = [
  {
    id: 1,
    title: "Дерев'яний кухоль",
    materials: "клен, шовковиця, дуб, ясен",
    image: "wooden mug.jpg",
    alt: "Дерев'яний кухоль з різних порід деревини"
  },
  {
    id: 2,
    title: "Шліфувальний блок",
    materials: "сосна",
    image: "sanding_block.jpg",
    alt: "Дерев'яний шліфувальний блок із наждачним папером"
  },
  {
    id: 3,
    title: "Підставка для вазонів",
    materials: "сталевий дріт",
    image: "plant_stand.jpeg",
    alt: "Трирівнева підставка для вазонів зі сталевого дроту"
  }
];

function createProjectCard(project) {
  return `
    <article class="project-card">
      <img src="${project.image}" alt="${project.alt}">
      <h3>${project.title}</h3>
      <p>Матеріали: ${project.materials}</p>
    </article>
  `;
}

console.log(createProjectCard(projects[0]));

const container = document.querySelector('#projects-container');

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

renderProjects(projects);

// Пошук проєктів
const searchInput = document.querySelector('#search-input');

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const value = searchInput.value.trim().toLowerCase();

    const filtered = projects.filter(project =>
      project.title.toLowerCase().includes(value) ||
      project.materials.toLowerCase().includes(value)
    );

    renderProjects(filtered);
  });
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