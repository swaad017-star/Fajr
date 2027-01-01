let language = "ar";
let currentPage = "home";

const defaultData = {
  tasks: [],
  dreams: [],
  achievements: [],
  posts: [],
  profile: { name: "", bio: "" }
};

let data;

try {
  data = JSON.parse(localStorage.getItem("fajrData")) || defaultData;
} catch (error) {
  data = defaultData;
}

function saveData() {
  localStorage.setItem("fajrData", JSON.stringify(data));
}

const words = {
  ar: {
    home: "الرئيسية",
    agenda: "📅 أجندتي",
    dreams: "✨ أحلامي",
    achievements: "🏆 إنجازاتي",
    community: "🌍 المجتمع",
    profile: "👤 ملفي الشخصي",
    hello: "أهلًا بك في مساحتك الخاصة ✨",
    welcome: "كل يوم فرصة جديدة لبداية أجمل.",
    task: "اكتبي المهمة",
    addTask: "إضافة المهمة",
    dream: "ما هو حلمك؟",
    steps: "خطوات تحقيق حلمك",
    addDream: "أضف حلمي",
    achievement: "اكتبي إنجازك",
    details: "احكي لنا عن إنجازك",
    addAchievement: "أضيفي إنجازي",
    post: "اكتبي ما تريدين مشاركته...",
    publish: "نشر",
    name: "اسمك",
    bio: "نبذة عنك",
    save: "حفظ الملف الشخصي",
    delete: "حذف",
    empty: "لا توجد عناصر حتى الآن.",
    study: "الدراسة",
    career: "المهنة",
    travel: "السفر",
    personal: "شخصي",
    taskTitle: "أجندتي",
    dreamTitle: "أحلامي",
    achievementTitle: "إنجازاتي",
    communityTitle: "مجتمع فجر",
    profileTitle: "ملفي الشخصي"
  },
  en: {
    home: "Home",
    agenda: "📅 My Agenda",
    dreams: "✨ My Dreams",
    achievements: "🏆 Achievements",
    community: "🌍 Community",
    profile: "👤 My Profile",
    hello: "Welcome to your space ✨",
    welcome: "Every day is a new chance.",
    task: "Write a task",
    addTask: "Add Task",
    dream: "What is your dream?",
    steps: "Steps to achieve it",
    addDream: "Add Dream",
    achievement: "Write your achievement",
    details: "Tell us about it",
    addAchievement: "Add Achievement",
    post: "Write something to share...",
    publish: "Publish",
    name: "Your name",
    bio: "About you",
    save: "Save Profile",
    delete: "Delete",
    empty: "Nothing here yet.",
    study: "Study",
    career: "Career",
    travel: "Travel",
    personal: "Personal",
    taskTitle: "My Agenda",
    dreamTitle: "My Dreams",
    achievementTitle: "My Achievements",
    communityTitle: "Fajr Community",
    profileTitle: "My Profile"
  }
};

function t(key) {
  return words[language][key];
}

function updateNavigation() {
  document.querySelectorAll("[data-page]").forEach(button => {
    button.textContent = t(button.dataset.page);
  });
  document.getElementById("helloTitle").textContent = t("hello");
  document.getElementById("helloText").textContent = t("welcome");
}

function openSection(section) {
  currentPage = section;
  const page = document.getElementById("pageContent");

  if (section === "home") {
    page.innerHTML = `<h2>${t("hello")}</h2><p class="empty">${t("welcome")}</p>`;
  }

  if (section === "agenda") {
    page.innerHTML = `
      <h3>${t("taskTitle")}</h3>
      <input id="taskName" placeholder="${t("task")}">
      <input id="taskDate" type="date">
      <button id="addTaskBtn">${t("addTask")}</button>
      <div id="taskList"></div>`;
    renderTasks();
    document.getElementById("addTaskBtn").onclick = addTask;
  }

  if (section === "dreams") {
    page.innerHTML = `
      <h3>${t("dreamTitle")}</h3>
      <input id="dreamName" placeholder="${t("dream")}">
      <select id="dreamCategory">
        <option>${t("study")}</option>
        <option>${t("career")}</option>
        <option>${t("travel")}</option>
        <option>${t("personal")}</option>
      </select>
      <textarea id="dreamSteps" placeholder="${t("steps")}"></textarea>
      <button id="addDreamBtn">${t("addDream")}</button>
      <div id="dreamList"></div>`;
    renderDreams();
    document.getElementById("addDreamBtn").onclick = addDream;
  }

  if (section === "achievements") {
    page.innerHTML = `
      <h3>${t("achievementTitle")}</h3>
      <input id="achievementName" placeholder="${t("achievement")}">
      <input id="achievementDate" type="date">
      <textarea id="achievementDetails" placeholder="${t("details")}"></textarea>
      <button id="addAchievementBtn">${t("addAchievement")}</button>
      <div id="achievementList"></div>`;
    renderAchievements();
    document.getElementById("addAchievementBtn").onclick = addAchievement;
  }

  if (section === "community") {
    page.innerHTML = `
      <h3>${t("communityTitle")}</h3>
      <textarea id="postText" placeholder="${t("post")}"></textarea>
      <button id="publishBtn">${t("publish")}</button>
      <div id="postList"></div>`;
    renderPosts();
    document.getElementById("publishBtn").onclick = addPost;
  }

  if (section === "profile") {
    page.innerHTML = `
      <h3>${t("profileTitle")}</h3>
      <input id="profileName" placeholder="${t("name")}">
      <textarea id="profileBio" placeholder="${t("bio")}"></textarea>
      <button id="saveProfileBtn">${t("save")}</button>
      <div id="profileView"></div>`;
    document.getElementById("profileName").value = data.profile.name;
    document.getElementById("profileBio").value = data.profile.bio;
    document.getElementById("saveProfileBtn").onclick = saveProfile;
    renderProfile();
  }
}

document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("welcome").hidden = true;
  document.getElementById("dashboard").hidden = false;
  openSection("home");
});

document.querySelector(".navigation").addEventListener("click", event => {
  const button = event.target.closest("[data-page]");
  if (button) openSection(button.dataset.page);
});

document.getElementById("langBtn").addEventListener("click", () => {
  language = language === "ar" ? "en" : "ar";
  document.body.classList.toggle("english", language === "en");
  document.getElementById("langBtn").textContent =
    language === "ar" ? "English" : "العربية";
  updateNavigation();
  openSection(currentPage);
});

function addTask() {
  const name = document.getElementById("taskName").value.trim();
  const date = document.getElementById("taskDate").value;
  if (!name) return alert(t("task"));
  data.tasks.push({ id: Date.now(), name, date, done: false });
  saveData();
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  if (!data.tasks.length) {
    list.innerHTML = `<p class="empty">${t("empty")}</p>`;
    return;
  }
  data.tasks.forEach(task => {
    const box = document.createElement("div");
    box.className = "item";
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.onchange = () => {
      task.done = checkbox.checked;
      saveData();
      renderTasks();
    };
    const title = document.createElement("span");
    title.textContent = task.name;
    if (task.done) title.style.textDecoration = "line-through";
    label.append(checkbox, title);
    box.append(label);
    const date = document.createElement("p");
    date.textContent = task.date || "";
    box.append(date);
    box.append(makeDeleteButton(() => {
      data.tasks = data.tasks.filter(x => x.id !== task.id);
      saveData();
      renderTasks();
    }));
    list.append(box);
  });
}

function addDream() {
  const name = document.getElementById("dreamName").value.trim();
  const category = document.getElementById("dreamCategory").value;
  const steps = document.getElementById("dreamSteps").value.trim();
  if (!name) return alert(t("dream"));
  data.dreams.push({ id: Date.now(), name, category, steps });
  saveData();
  renderDreams();
}

function renderDreams() {
  const list = document.getElementById("dreamList");
  list.innerHTML = "";
  if (!data.dreams.length) {
    list.innerHTML = `<p class="empty">${t("empty")}</p>`;
    return;
  }
  data.dreams.forEach(dream => {
    const box = document.createElement("div");
    box.className = "item";
    const title = document.createElement("h4");
    title.textContent = dream.name;
    const category = document.createElement("p");
    category.textContent = dream.category;
    const steps = document.createElement("p");
    steps.textContent = dream.steps;
    box.append(title, category, steps);
    box.append(makeDeleteButton(() => {
      data.dreams = data.dreams.filter(x => x.id !== dream.id);
      saveData();
      renderDreams();
    }));
    list.append(box);
  });
}

function addAchievement() {
  const name = document.getElementById("achievementName").value.trim();
  const date = document.getElementById("achievementDate").value;
  const details = document.getElementById("achievementDetails").value.trim();
  if (!name) return alert(t("achievement"));
  data.achievements.push({ id: Date.now(), name, date, details });
  saveData();
  renderAchievements();
}

function renderAchievements() {
  const list = document.getElementById("achievementList");
  list.innerHTML = "";
  if (!data.achievements.length) {
    list.innerHTML = `<p class="empty">${t("empty")}</p>`;
    return;
  }
  data.achievements.forEach(item => {
    const box = document.createElement("div");
    box.className = "item";
    const title = document.createElement("h4");
    title.textContent = "🏆 " + item.name;
    const date = document.createElement("small");
    date.textContent = item.date || "";
    const details = document.createElement("p");
    details.textContent = item.details;
    box.append(title, date, details);
    box.append(makeDeleteButton(() => {
      data.achievements = data.achievements.filter(x => x.id !== item.id);
      saveData();
      renderAchievements();
    }));
    list.append(box);
  });
}

function addPost() {
  const text = document.getElementById("postText").value.trim();
  if (!text) return alert(t("post"));
  data.posts.push({ id: Date.now(), text });
  saveData();
  renderPosts();
}

function renderPosts() {
  const list = document.getElementById("postList");
  list.innerHTML = "";
  if (!data.posts.length) {
    list.innerHTML = `<p class="empty">${t("empty")}</p>`;
    return;
  }
  data.posts.forEach(post => {
    const box = document.createElement("div");
    box.className = "item";
    const content = document.createElement("p");
    content.textContent = post.text;
    box.append(content);
    box.append(makeDeleteButton(() => {
      data.posts = data.posts.filter(x => x.id !== post.id);
      saveData();
      renderPosts();
    }));
    list.append(box);
  });
}

function saveProfile() {
  data.profile.name = document.getElementById("profileName").value.trim();
  data.profile.bio = document.getElementById("profileBio").value.trim();
  saveData();
  renderProfile();
  alert(t("save"));
}

function renderProfile() {
  const view = document.getElementById("profileView");
  view.innerHTML = `
    <div class="item">
      <h4>${data.profile.name || t("profileTitle")}</h4>
      <p>${data.profile.bio}</p>
    </div>`;
}

function makeDeleteButton(callback) {
  const button = document.createElement("button");
  button.textContent = t("delete");
  button.onclick = callback;
  return button;
}

updateNavigation();
