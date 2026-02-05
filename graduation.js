// JavaScript for Graduation page
const levelKey = "grad";

// DOM references
const streamGroup = document.getElementById("stream-group");
const infoSection = document.getElementById("info-section");
const infoContent = document.getElementById("info-content");
const coursesSection = document.getElementById("courses-section");
const coursesContent = document.getElementById("courses-content");
const roadmapSection = document.getElementById("roadmap-section");
const roadmapContent = document.getElementById("roadmap-content");

let selectedStream = null;

function clearSelection(groupElement) {
  groupElement.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.remove("selected");
  });
}

function renderStreams() {
  const level = DATA.levels[levelKey];
  if (!level) return;

  streamGroup.innerHTML = "";
  Object.entries(level.streams).forEach(([key, stream]) => {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.textContent = stream.label;
    btn.dataset.streamKey = key;
    streamGroup.appendChild(btn);
  });
}

function renderInfo(streamKey) {
  const level = DATA.levels[levelKey];
  if (!level) return;
  const stream = level.streams[streamKey];
  if (!stream) return;

  const who = stream.who || stream.info?.who || [];
  const subjectsRequired = stream.subjectsRequired || stream.info?.subjectsRequired || [];
  const careers = stream.careers || stream.info?.careers || [];

  infoContent.innerHTML = "";

  const whoBlock = document.createElement("div");
  whoBlock.className = "info-block";
  whoBlock.innerHTML = `<div class="info-block-title">Who should choose this path?</div>`;
  const whoList = document.createElement("ul");
  whoList.className = "info-list";
  who.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    whoList.appendChild(li);
  });
  whoBlock.appendChild(whoList);

  const subBlock = document.createElement("div");
  subBlock.className = "info-block";
  subBlock.innerHTML = `<div class="info-block-title">Typical subjects required</div>`;
  const subList = document.createElement("ul");
  subList.className = "info-list";
  subjectsRequired.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    subList.appendChild(li);
  });
  subBlock.appendChild(subList);

  const carBlock = document.createElement("div");
  carBlock.className = "info-block";
  carBlock.innerHTML = `<div class="info-block-title">Career possibilities</div>`;
  const carList = document.createElement("ul");
  carList.className = "info-list";
  careers.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    carList.appendChild(li);
  });
  carBlock.appendChild(carList);

  infoContent.appendChild(whoBlock);
  infoContent.appendChild(subBlock);
  infoContent.appendChild(carBlock);

  infoSection.classList.remove("hidden");
}

function renderCourses(streamKey) {
  const level = DATA.levels[levelKey];
  if (!level) return;
  const stream = level.streams[streamKey];
  if (!stream || !stream.courses) {
    coursesSection.classList.add("hidden");
    return;
  }

  coursesContent.innerHTML = "";

  stream.courses.forEach((group) => {
    const wrapper = document.createElement("div");
    wrapper.className = "courses-category";
    const title = document.createElement("div");
    title.className = "courses-category-title";
    title.textContent = group.category;
    const grid = document.createElement("div");
    grid.className = "course-tag-grid";
    group.items.forEach((course) => {
      const tag = document.createElement("span");
      tag.className = "course-tag";
      tag.textContent = course;
      grid.appendChild(tag);
    });
    wrapper.appendChild(title);
    wrapper.appendChild(grid);
    coursesContent.appendChild(wrapper);
  });

  coursesSection.classList.remove("hidden");
}

function renderRoadmap(streamKey) {
  const level = DATA.levels[levelKey];
  if (!level) return;
  const stream = level.streams[streamKey];
  if (!stream) return;

  const roadmap = stream.roadmap || [];
  const futureScope = stream.futureScope || [];

  roadmapContent.innerHTML = "";

  if (roadmap.length) {
    const block = document.createElement("div");
    block.className = "info-block";
    block.innerHTML = `<div class="info-block-title">Skill roadmap</div>`;
    const list = document.createElement("ul");
    list.className = "roadmap-steps";
    roadmap.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      list.appendChild(li);
    });
    block.appendChild(list);
    roadmapContent.appendChild(block);
  }

  if (futureScope.length) {
    const block = document.createElement("div");
    block.className = "info-block";
    block.innerHTML = `<div class="info-block-title">Future scope & opportunities</div>`;
    const list = document.createElement("ul");
    list.className = "roadmap-steps";
    futureScope.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    block.appendChild(list);
    roadmapContent.appendChild(block);
  }

  if (!roadmap.length && !futureScope.length) {
    roadmapContent.innerHTML =
      '<p class="muted">Select an option to see roadmap and future scope.</p>';
  }

  roadmapSection.classList.remove("hidden");
}

// Initialize streams on page load
renderStreams();

// Event listener
streamGroup.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;

  const streamKey = btn.dataset.streamKey;
  selectedStream = streamKey;

  clearSelection(streamGroup);
  btn.classList.add("selected");

  renderInfo(streamKey);
  renderCourses(streamKey);
  renderRoadmap(streamKey);
});
