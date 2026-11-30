const eventsData = [
  {
    id: 1,
    title: "Студенческий хакатон CodeFest",
    category: "Наука",
    date: "05.12.2026, 10:00",
    location: "Главный корпус, ауд. 305",
    description: "Командная разработка прототипов веб-сервисов за 24 часа."
  },
  {
    id: 2,
    title: "Открытая лекция «ИИ в науке»",
    category: "Наука",
    date: "08.12.2026, 16:30",
    location: "Актовый зал № 2",
    description: "Разбор современных нейросетей для анализа учебных данных."
  },
  {
    id: 3,
    title: "Турнир по настольному теннису",
    category: "Спорт",
    date: "10.12.2026, 18:00",
    location: "Спорткомплекс, зал Б",
    description: "Личное первенство среди студентов всех факультетов."
  },
  {
    id: 4,
    title: "Вечер акустической музыки",
    category: "Творчество",
    date: "12.12.2026, 19:00",
    location: "Студенческий коворкинг",
    description: "Выступления университетских групп и открытый микрофон."
  },
  {
    id: 5,
    title: "Кубок вуза по киберспорту",
    category: "Спорт",
    date: "15.12.2026, 17:00",
    location: "Компьютерный класс 102",
    description: "Командные соревнования по дисциплине CS2, вход свободный."
  },
  {
    id: 6,
    title: "Мастер-класс по фотосъемке",
    category: "Творчество",
    date: "18.12.2026, 15:00",
    location: "Медиацентр, каб. 14",
    description: "Основы композиции и работа со студийным светом для новичков."
  }
];

const eventsGrid = document.getElementById("events-grid");
const eventsCounter = document.getElementById("events-counter");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const resetBtn = document.getElementById("reset-btn");

let currentCategory = "Все";
let currentSearch = "";

function getBadgeClass(category) {
  if (category === "Наука") return "badge-science";
  if (category === "Спорт") return "badge-sport";
  return "badge-art";
}

function renderEvents() {
  if (!eventsGrid) return;

  const query = currentSearch.toLowerCase();

  const filtered = eventsData.filter((item) => {
    const matchesCategory = currentCategory === "Все" || item.category === currentCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  eventsCounter.textContent = `Найдено мероприятий: ${filtered.length}`;

  if (filtered.length === 0) {
    eventsGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  eventsGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="event-card">
        <div>
          <span class="badge ${getBadgeClass(item.category)}">${item.category}</span>
        </div>
        <h3>${item.title}</h3>
        <div class="event-meta">
          <div>📅 ${item.date}</div>
          <div>📍 ${item.location}</div>
        </div>
        <p>${item.description}</p>
      </article>
    `
    )
    .join("");
}

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    currentSearch = event.target.value.trim();
    renderEvents();
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderEvents();
  });
});

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    currentCategory = "Все";
    currentSearch = "";
    searchInput.value = "";
    filterButtons.forEach((b) => {
      b.classList.toggle("active", b.dataset.category === "Все");
    });
    renderEvents();
  });
}

renderEvents();
