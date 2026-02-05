// Core data model for levels, streams and courses

const DATA = {
  levels: {
    "10": {
      label: "Class 10",
      streams: {
        science_pcm: {
          label: "Science (PCM)",
          who: [
            "Students who enjoy Mathematics and Physics.",
            "Interested in Engineering, Technology, Data, or Physical Sciences.",
          ],
          subjectsRequired: [
            "Physics",
            "Chemistry",
            "Mathematics",
            "English (and one additional language/subject as per board)",
          ],
          careers: [
            "Engineering (B.Tech, BE)",
            "Data Science / AI / Machine Learning",
            "Architecture",
            "Defence services (Technical entries)",
            "Research in Physical Sciences",
          ],
          roadmap: [
            "Strengthen basics in Math and Science (esp. Algebra, Trigonometry, Mechanics).",
            "Develop problem solving skills via Olympiads, quizzes and coding platforms.",
            "Explore technology: basic programming (Python / C++), robotics, DIY electronics.",
            "Research engineering branches and future tech areas before Class 12.",
          ],
        },
        science_pcb: {
          label: "Science (PCB)",
          who: [
            "Students interested in Biology, human body, plants, animals and life sciences.",
            "Curious about healthcare, medicine, research, or allied health fields.",
          ],
          subjectsRequired: [
            "Physics",
            "Chemistry",
            "Biology",
            "English (and one additional language/subject as per board)",
          ],
          careers: [
            "Doctor (MBBS, BDS, AYUSH etc.)",
            "Nursing, Physiotherapy, Optometry",
            "Biotechnology, Microbiology, Genetics",
            "Pharmacy, Veterinary Science",
            "Public Health and Medical Research",
          ],
          roadmap: [
            "Build strong concepts in Biology and Chemistry.",
            "Improve diagram-making and answer-writing skills.",
            "Read about healthcare careers, specializations and entrance exams.",
            "Consider volunteering or observing in hospitals/clinics if possible.",
          ],
        },
        commerce: {
          label: "Commerce",
          who: [
            "Students who like numbers, business, finance or economics.",
            "Interested in careers like CA, banking, management, entrepreneurship.",
          ],
          subjectsRequired: [
            "Accountancy",
            "Business Studies",
            "Economics",
            "Mathematics (optional/strongly recommended)",
            "English",
          ],
          careers: [
            "Chartered Accountant, Company Secretary, Cost Accountant",
            "Investment Banking, Finance, Stock Markets",
            "Business Management, Marketing, HR",
            "Entrepreneurship and Startups",
          ],
          roadmap: [
            "Focus on building numerical ability and logical reasoning.",
            "Start understanding basics of money, budgeting, and business models.",
            "Explore stock markets, business news and case studies.",
            "Research professional courses like CA, CS, CMA, MBA pathways.",
          ],
        },
        arts: {
          label: "Arts / Humanities",
          who: [
            "Students interested in history, politics, languages, psychology, sociology or arts.",
            "Those who enjoy reading, writing, creative expression and understanding society.",
          ],
          subjectsRequired: [
            "Any combination of: History, Political Science, Sociology, Psychology, Economics, Geography, Fine Arts, Languages.",
          ],
          careers: [
            "Civil Services (IAS/IPS etc.)",
            "Law, Journalism & Media",
            "Design, Fine Arts, Performing Arts",
            "Teaching, Social Work, NGOs, Research",
          ],
          roadmap: [
            "Develop reading habit (newspapers, non-fiction, literature).",
            "Participate in debates, writing, theatre or creative clubs.",
            "Study basic economics, politics and social issues around you.",
            "Explore long-term paths like UPSC, law, design, media, etc.",
          ],
        },
      },
    },
    "12": {
      label: "Class 12",
      streams: {
        arts_12: {
          label: "Arts / Humanities (12th)",
          info: {
            who: [
              "Students who completed Class 12 with humanities/arts subjects.",
              "Interested in creativity, social sciences, communication, culture, or public service.",
            ],
            subjectsRequired: [
              "Class 12 in any Arts/Humanities combination (History, Political Science, Sociology, Psychology, Economics, Fine Arts, etc.).",
            ],
            careers: [
              "Civil services, Journalism, Design, Fine Arts, Social Work, Education, Media & Communication.",
            ],
          },
          courses: [
            {
              category: "Bachelor of Arts (B.A)",
              items: [
                "English Literature",
                "History",
                "Political Science",
                "Sociology",
                "Psychology",
                "Economics",
                "Fine Arts",
                "Performing Arts (Theatre, Dance, Music)",
              ],
            },
            {
              category: "Bachelor of Fine Arts (BFA)",
              items: ["Painting", "Sculpture", "Applied Arts", "Photography", "Visual Communication"],
            },
            {
              category: "Bachelor of Design (B.Des)",
              items: [
                "Fashion Design",
                "Graphic Design",
                "Industrial Design",
                "Interior Design",
                "Product Design",
                "Communication Design",
                "Animation",
                "Multimedia Design",
              ],
            },
            {
              category: "Media, Management & Others",
              items: [
                "Bachelor of Journalism and Mass Communication (BJMC)",
                "Bachelor of Hotel Management (BHM)",
                "Bachelor of Business Administration (BBA)",
                "Bachelor of Social Work (BSW)",
                "Bachelor of Event Management",
                "Bachelor of Tourism Studies",
                "Bachelor of Performing Arts (BPA)",
                "Bachelor of Film and Television Production",
                "Bachelor of Public Relations and Corporate Communication",
              ],
            },
          ],
          roadmap: [
            "Identify whether you lean towards creative arts, communication/media, or social sciences.",
            "Build a portfolio: writing samples, design work, performances, or projects depending on your interest.",
            "Learn digital skills: content creation, basic design tools, social media management, video editing, etc.",
            "Research entrance exams and top colleges for BA, BFA, B.Des, BJMC etc.",
          ],
          futureScope: [
            "High demand for skilled communicators, designers, psychologists, social workers and policy experts.",
            "Opportunities in government, NGOs, corporates, media houses, startups and international organizations.",
          ],
        },
        science_12: {
          label: "Science (12th)",
          info: {
            who: [
              "Students who completed Class 12 with Physics, Chemistry, Maths and/or Biology.",
              "Interested in Engineering, Medicine, Research, or Technology-driven careers.",
            ],
            subjectsRequired: [
              "PCM or PCB or PCMB in Class 12, as per chosen course requirements.",
            ],
            careers: [
              "Engineer, Doctor, Research Scientist, Data Scientist, Biotechnologist, Environmental Scientist, etc.",
            ],
          },
          courses: [
            {
              category: "Bachelor of Science (B.Sc)",
              items: [
                "Physics",
                "Chemistry",
                "Mathematics",
                "Biology",
                "Zoology",
                "Botany",
                "Environmental Science",
                "Biotechnology",
                "Microbiology",
                "Geology",
                "Statistics",
                "Computer Science",
              ],
            },
            {
              category: "Bachelor of Technology (B.Tech)",
              items: [
                "Mechanical Engineering",
                "Electrical Engineering",
                "Civil Engineering",
                "Computer Science Engineering",
                "Electronics and Communication Engineering",
                "Chemical Engineering",
                "Aerospace Engineering",
                "Artificial Intelligence and Data Science",
                "Agricultural Engineering",
                "Environmental Engineering",
                "Automobile Engineering",
                "Petroleum Engineering",
                "Bio-Technology",
                "Aeronautical Engineering",
              ],
            },
            {
              category: "Medical & Allied Health",
              items: [
                "Bachelor of Medicine and Bachelor of Surgery (MBBS)",
                "Bachelor of Dental Surgery (BDS)",
                "Bachelor of Pharmacy (B.Pharm)",
                "Bachelor of Veterinary Science and Animal Husbandry (BVSc & AH)",
                "Bachelor of Science in Nursing (B.Sc Nursing)",
                "Bachelor of Ayurvedic Medicine and Surgery (BAMS)",
                "Bachelor of Physiotherapy (BPT)",
                "Bachelor of Optometry (B.Optom)",
              ],
            },
            {
              category: "Specialised Sciences & Technology",
              items: [
                "Bachelor of Science in Agriculture (B.Sc Agriculture)",
                "Bachelor of Forensic Science (B.Sc Forensic Science)",
                "Bachelor of Environmental Science (B.Sc Environmental Science)",
                "Bachelor of Science in Biotechnology (B.Sc Biotechnology)",
                "Bachelor of Science in Food Technology (B.Sc Food Technology)",
                "Bachelor of Computer Application (BCA)",
              ],
            },
          ],
          roadmap: [
            "Decide between core science, engineering, medical, or computer/IT oriented paths.",
            "Prepare strategically for entrance exams (JEE, NEET, CUET, state-level, private universities).",
            "Work on foundational skills in programming, data handling and scientific thinking.",
            "Build small projects or research mini-projects relevant to your chosen area.",
          ],
          futureScope: [
            "Growing demand in technology, healthcare, environmental sustainability and data-driven fields.",
            "Opportunities for higher studies (M.Sc, M.Tech, MD, PhD) and global careers.",
          ],
        },
        commerce_12: {
          label: "Commerce (12th)",
          info: {
            who: [
              "Students who completed Class 12 with Commerce stream.",
              "Interested in finance, accounting, business, economics, entrepreneurship or analytics.",
            ],
            subjectsRequired: [
              "Class 12 with Commerce subjects (Accounts, Business Studies, Economics, Mathematics/Informatic Practices).",
            ],
            careers: [
              "Chartered Accountant, Company Secretary, Banker, Financial Analyst, Business Manager, Marketing Professional, Entrepreneur.",
            ],
          },
          courses: [
            {
              category: "Core Commerce & Finance",
              items: [
                "B.Com",
                "Chartered Accountancy (CA)",
                "Company Secretary (CS)",
                "Economics (Honours)",
                "Banking and Fintech",
                "Actuarial Science",
                "Business Studies (various specialisations)",
              ],
            },
            {
              category: "Applied & Vocational",
              items: [
                "Fashion Design",
                "Digital Marketing",
                "Aviation Management",
              ],
            },
          ],
          roadmap: [
            "Strengthen your base in Accounts, Economics, Mathematics and logical reasoning.",
            "Understand career paths like CA, CS, CMA, MBA, and banking exams.",
            "Practice real-world skills: using spreadsheets, basic financial analysis, reading business news.",
            "Explore internships or part-time projects in startups, family business, or NGOs.",
          ],
          futureScope: [
            "Commerce graduates are needed in every industry: banking, IT, consulting, FMCG, government, startups and more.",
            "High growth potential in finance, fintech, analytics and management roles.",
          ],
        },
      },
    },
    grad: {
      label: "Graduation",
      streams: {
        after_grad: {
          label: "After Graduation",
          info: {
            who: [
              "Students who have completed or are in final year of a Bachelor's degree (BA/BSc/BCom/BTech etc.).",
              "Looking for higher studies (PG) or professional expansion.",
            ],
            subjectsRequired: [
              "Relevant undergraduate degree; specific eligibility depends on chosen PG program.",
            ],
            careers: [
              "Subject expert, researcher, specialist professional, manager, academic, or domain consultant.",
            ],
          },
          courses: [
            {
              category: "Postgraduate Degrees",
              items: [
                "M.Sc",
                "M.Sc Life Sciences",
                "M.Sc Physics",
                "M.Sc Mathematics",
                "M.Sc Forensic Science",
                "M.Tech",
                "MCA",
                "MBA",
                "MA",
                "M.Com",
                "MFC (Master of Finance & Control)",
                "MFA",
                "MSW",
              ],
            },
            {
              category: "Diplomas & Professional Programs",
              items: [
                "PGDM",
                "PGD (various specialisations)",
                "B.Ed (for teaching, after graduation)",
              ],
            },
          ],
          roadmap: [
            "Clarify whether you want to go for academic depth (M.Sc/MA/M.Tech) or management/professional routes (MBA/PGDM/MCA).",
            "Assess your strengths, interests and work experience (if any) before selecting specialisation.",
            "Prepare for relevant entrance exams: GATE, CAT, CUET-PG, university-specific tests, etc.",
            "Build a strong CV: internships, projects, online certifications, and demonstrable skills.",
          ],
          futureScope: [
            "Postgraduate degrees open doors to higher-level roles, research positions, international opportunities and teaching.",
            "Specialised skills make you more competitive in industry and academia.",
          ],
        },
      },
    },
  },
};

// DOM references
const eduLevelGroup = document.getElementById("edu-level-group");
const streamSection = document.getElementById("stream-section");
const streamHint = document.getElementById("stream-hint");
const streamGroup = document.getElementById("stream-group");
const infoSection = document.getElementById("info-section");
const infoContent = document.getElementById("info-content");
const coursesSection = document.getElementById("courses-section");
const coursesContent = document.getElementById("courses-content");
const roadmapSection = document.getElementById("roadmap-section");
const roadmapContent = document.getElementById("roadmap-content");

let selectedLevel = null;
let selectedStream = null;

function clearSelection(groupElement) {
  groupElement.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.remove("selected");
  });
}

function renderStreams(levelKey) {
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

  streamHint.textContent =
    levelKey === "10"
      ? "Select the stream you are considering after Class 10."
      : levelKey === "12"
      ? "Select your Class 12 background."
      : "Select that you are planning after graduation.";

  streamSection.classList.remove("hidden");
}

function renderInfo(levelKey, streamKey) {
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

function renderCourses(levelKey, streamKey) {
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

function renderRoadmap(levelKey, streamKey) {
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

// Event listeners
eduLevelGroup.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;

  const levelKey = btn.dataset.level;
  selectedLevel = levelKey;
  selectedStream = null;

  clearSelection(eduLevelGroup);
  btn.classList.add("selected");

  // Reset dependent sections
  streamGroup.innerHTML = "";
  infoContent.innerHTML = "";
  coursesContent.innerHTML = "";
  roadmapContent.innerHTML = "";
  infoSection.classList.add("hidden");
  coursesSection.classList.add("hidden");
  roadmapSection.classList.add("hidden");

  renderStreams(levelKey);
});

streamGroup.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn || !selectedLevel) return;

  const streamKey = btn.dataset.streamKey;
  selectedStream = streamKey;

  clearSelection(streamGroup);
  btn.classList.add("selected");

  renderInfo(selectedLevel, streamKey);
  renderCourses(selectedLevel, streamKey);
  renderRoadmap(selectedLevel, streamKey);
});

