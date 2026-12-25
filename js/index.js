// WRITE YOUR JS CODE HERE
document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. مسارات الصور (عدّل أسماء الملفات حسب مجلد assets/images عندك)
  // ==========================================
  const ASSETS = {
    loadingImg: "./assets/images/loading.jpg",
    astronautImg: "./assets/images/astronaut.jpg",
    planets: {
      mercury: "./assets/images/mercury.jpg",
      venus: "./assets/images/venus.jpg",
      earth: "./assets/images/earth.jpg",
      mars: "./assets/images/mars.jpg",
      jupiter: "./assets/images/jupiter.jpg",
      saturn: "./assets/images/saturn.jpg",
      uranus: "./assets/images/uranus.jpg",
      neptune: "./assets/images/neptune.jpg",
    },
  };

  // بيانات الكواكب الثمانية
  const PLANETS_DATA = [
    {
      id: "mercury",
      name: "Mercury",
      type: "Terrestrial",
      distance: "57.9M km",
      moons: 0,
      dayLength: "58.6 Earth days",
      temp: "167°C",
      image: ASSETS.planets.mercury,
      description: "The smallest planet in our solar system and closest to the Sun.",
    },
    {
      id: "venus",
      name: "Venus",
      type: "Terrestrial",
      distance: "108.2M km",
      moons: 0,
      dayLength: "243 Earth days",
      temp: "464°C",
      image: ASSETS.planets.venus,
      description: "Spins in the opposite direction to most planets with a thick, toxic atmosphere.",
    },
    {
      id: "earth",
      name: "Earth",
      type: "Terrestrial",
      distance: "149.6M km",
      moons: 1,
      dayLength: "24 hours",
      temp: "15°C",
      image: ASSETS.planets.earth,
      description: "Our home planet and the only known world with liquid water on its surface.",
    },
    {
      id: "mars",
      name: "Mars",
      type: "Terrestrial",
      distance: "227.9M km",
      moons: 2,
      dayLength: "24.6 hours",
      temp: "-65°C",
      image: ASSETS.planets.mars,
      description: "The Red Planet, home to Olympus Mons, the largest volcano in the solar system.",
    },
    {
      id: "jupiter",
      name: "Jupiter",
      type: "Gas Giant",
      distance: "778.5M km",
      moons: 95,
      dayLength: "9.9 hours",
      temp: "-110°C",
      image: ASSETS.planets.jupiter,
      description: "The largest planet in our solar system, famous for its Great Red Spot storm.",
    },
    {
      id: "saturn",
      name: "Saturn",
      type: "Gas Giant",
      distance: "1.4B km",
      moons: 146,
      dayLength: "10.7 hours",
      temp: "-140°C",
      image: ASSETS.planets.saturn,
      description: "Adorned with a dazzling system of icy rings made of billions of particles.",
    },
    {
      id: "uranus",
      name: "Uranus",
      type: "Ice Giant",
      distance: "2.9B km",
      moons: 28,
      dayLength: "17.2 hours",
      temp: "-195°C",
      image: ASSETS.planets.uranus,
      description: "An ice giant that rotates at a nearly 90-degree angle from the plane of its orbit.",
    },
    {
      id: "neptune",
      name: "Neptune",
      type: "Ice Giant",
      distance: "4.5B km",
      moons: 16,
      dayLength: "16.1 hours",
      temp: "-200°C",
      image: ASSETS.planets.neptune,
      description: "Dark, cold, and whipped by supersonic winds — the most distant major planet.",
    },
  ];

  // ==========================================
  // 2. التنقل بين الأقسام والقائمة الجانبية (Sidebar)
  // ==========================================
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".app-section");

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("-translate-x-full");
      sidebar.classList.toggle("z-50");
    });
  }

  function switchSection(targetSection) {
    // إظهار السكشن المطلوب وإخفاء الباقي
    sections.forEach((sec) => {
      if (sec.dataset.section === targetSection) {
        sec.classList.remove("hidden");
      } else {
        sec.classList.add("hidden");
      }
    });

    // تحديث ستايل الزرار النشط في القائمة
    navLinks.forEach((link) => {
      if (link.dataset.section === targetSection) {
        link.classList.add("bg-blue-500/10", "text-blue-400");
        link.classList.remove("text-slate-300", "hover:bg-slate-800");
      } else {
        link.classList.remove("bg-blue-500/10", "text-blue-400");
        link.classList.add("text-slate-300", "hover:bg-slate-800");
      }
    });

    // قفل السايدبار في الموبايل بعد الاختيار
    if (window.innerWidth < 1024 && sidebar) {
      sidebar.classList.add("-translate-x-full");
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.dataset.section;
      switchSection(target);
    });
  });

  // ==========================================
  // 3. قسم Today in Space (NASA APOD)
  // ==========================================
  const apodDateText = document.getElementById("apod-date");
  const apodDateInput = document.getElementById("apod-date-input");
  const apodDateSpan = apodDateInput?.parentElement?.querySelector("span");
  const loadDateBtn = document.getElementById("load-date-btn");
  const todayApodBtn = document.getElementById("today-apod-btn");
  const apodImage = document.getElementById("apod-image");
  const apodLoading = document.getElementById("apod-loading");
  const apodTitle = document.getElementById("apod-title");
  const apodDateDetail = document.getElementById("apod-date-detail");
  const apodExplanation = document.getElementById("apod-explanation");
  const apodCopyright = document.getElementById("apod-copyright");
  const apodDateInfo = document.getElementById("apod-date-info");
  const apodMediaType = document.getElementById("apod-media-type");
  const fullResBtn = document.querySelector("#apod-image-container button");

  // ضبط أقصى تاريخ متاح لليوم
  const todayStr = new Date().toISOString().split("T")[0];
  if (apodDateInput) {
    apodDateInput.max = todayStr;
    apodDateInput.value = todayStr;
    if (apodDateSpan) apodDateSpan.textContent = formatReadableDate(todayStr);
  }

  function formatReadableDate(dateString) {
    const date = new Date(dateString + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function setApodLoadingState(isLoading) {
    if (isLoading) {
      apodLoading?.classList.remove("hidden");
      if (apodImage) {
        apodImage.src = ASSETS.loadingImg;
        apodImage.classList.add("opacity-60");
      }
      if (apodDateText) apodDateText.textContent = "Astronomy Picture of the Day - Loading...";
      if (apodTitle) apodTitle.textContent = "Loading...";
      if (apodDateDetail) apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>Loading...`;
      if (apodExplanation) apodExplanation.textContent = "Loading description...";
      if (apodDateInfo) apodDateInfo.textContent = "Loading...";
    } else {
      apodLoading?.classList.add("hidden");
      apodImage?.classList.remove("opacity-60");
    }
  }

  async function fetchAPOD(date = "") {
    setApodLoadingState(true);
    const apiKey = "DEMO_KEY";
    const url = date
      ? `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`
      : `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("NASA API limit or network error");
      const data = await response.json();
      renderAPOD(data);
    } catch (error) {
      // بيانات احتياطية بصورة رائد الفضاء في حال توقف الـ API أو تجاوز حد DEMO_KEY
      renderAPOD({
        title: "Cosmic Horizon Explorer",
        date: date || todayStr,
        explanation:
          "Exploring deep space phenomena and orbital frontiers. Real-time NASA feed temporarily unavailable, displaying cached mission telemetry and visual archive.",
        url: ASSETS.astronautImg,
        hdurl: ASSETS.astronautImg,
        media_type: "image",
        copyright: "COSMOS Archive / NASA",
      });
    } finally {
      setApodLoadingState(false);
    }
  }

  function renderAPOD(data) {
    const formattedDate = formatReadableDate(data.date);
    if (apodDateText) apodDateText.textContent = `Astronomy Picture of the Day - ${formattedDate}`;
    if (apodTitle) apodTitle.textContent = data.title;
    if (apodDateDetail) apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
    if (apodExplanation) apodExplanation.textContent = data.explanation;
    if (apodCopyright) apodCopyright.textContent = data.copyright ? `© ${data.copyright}` : "© NASA/JPL";
    if (apodDateInfo) apodDateInfo.textContent = data.date;
    if (apodMediaType) apodMediaType.textContent = data.media_type === "video" ? "Video" : "Image";

    if (apodImage) {
      apodImage.src = data.media_type === "image" ? data.url : ASSETS.astronautImg;
      apodImage.dataset.hdurl = data.hdurl || data.url;
      apodImage.onerror = () => {
        apodImage.src = ASSETS.astronautImg;
      };
    }
  }

  apodDateInput?.addEventListener("change", (e) => {
    if (apodDateSpan && e.target.value) {
      apodDateSpan.textContent = formatReadableDate(e.target.value);
    }
  });

  loadDateBtn?.addEventListener("click", () => {
    if (apodDateInput?.value) {
      fetchAPOD(apodDateInput.value);
    }
  });

  todayApodBtn?.addEventListener("click", () => {
    if (apodDateInput) {
      apodDateInput.value = todayStr;
      if (apodDateSpan) apodDateSpan.textContent = formatReadableDate(todayStr);
    }
    fetchAPOD();
  });

  // فتح الصورة بالحجم الكامل في نافذة منبثقة
  fullResBtn?.addEventListener("click", () => {
    const imgSrc = apodImage?.dataset.hdurl || apodImage?.src;
    if (!imgSrc) return;

    const modal = document.createElement("div");
    modal.className =
      "fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4";
    modal.innerHTML = `
      <div class="relative max-w-5xl w-full">
        <button class="absolute -top-10 right-0 text-white hover:text-blue-400 text-2xl font-bold">&times; Close</button>
        <img src="${imgSrc}" alt="Full Resolution" class="w-full max-h-[85vh] object-contain rounded-xl border border-slate-700" />
      </div>
    `;
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.tagName === "BUTTON") {
        modal.remove();
      }
    });
    document.body.appendChild(modal);
  });

  // ==========================================
  // 4. قسم Launches (SpaceDevs API + بيانات جاهزة)
  // ==========================================
  const launchesGrid = document.getElementById("launches-grid");
  const launchesCount = document.getElementById("launches-count");
  const launchesCountMobile = document.getElementById("launches-count-mobile");

  const FALLBACK_LAUNCHES = [
    {
      name: "Falcon 9 Block 5 | Starlink Group 12-4",
      provider: "SpaceX",
      rocket: "Falcon 9",
      status: "Go",
      date: "Dec 26, 2026",
      location: "Cape Canaveral, FL",
      image: ASSETS.astronautImg,
    },
    {
      name: "Ariane 62 | Galileo FOC FM25-26",
      provider: "Arianespace",
      rocket: "Ariane 6",
      status: "TBC",
      date: "Dec 29, 2026",
      location: "Kourou, French Guiana",
      image: ASSETS.planets.saturn,
    },
    {
      name: "Electron | Earth Observation Mission",
      provider: "Rocket Lab",
      rocket: "Electron",
      status: "Go",
      date: "Jan 03, 2027",
      location: "Mahia Peninsula, NZ",
      image: ASSETS.planets.earth,
    },
  ];

  async function loadLaunches() {
    if (!launchesGrid) return;

    try {
      const res = await fetch("https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=6");
      if (!res.ok) throw new Error("SpaceDevs API unavailable");
      const data = await res.json();
      const launches = data.results.map((item) => ({
        name: item.name,
        provider: item.launch_service_provider?.name || "Space Agency",
        rocket: item.rocket?.configuration?.name || "Orbital Vehicle",
        status: item.status?.abbrev || "Go",
        date: new Date(item.net).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        location: item.pad?.location?.name || "Launch Complex",
        image: item.image || ASSETS.astronautImg,
      }));
      renderLaunchCards(launches);
    } catch (err) {
      renderLaunchCards(FALLBACK_LAUNCHES);
    }
  }

  function renderLaunchCards(launches) {
    if (!launchesGrid) return;
    if (launchesCount) launchesCount.textContent = `${launches.length} Launches`;
    if (launchesCountMobile) launchesCountMobile.textContent = `${launches.length}`;

    launchesGrid.innerHTML = launches
      .map(
        (launch) => `
      <div class="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all flex flex-col">
        <div class="relative h-48 bg-slate-900 overflow-hidden">
          <img src="${launch.image}" alt="${launch.name}" class="w-full h-full object-cover" onerror="this.src='${ASSETS.astronautImg}'" />
          <span class="absolute top-3 right-3 px-3 py-1 bg-green-500/20 backdrop-blur-md text-green-400 border border-green-500/30 rounded-full text-xs font-semibold">
            ${launch.status}
          </span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <p class="text-xs text-blue-400 font-semibold mb-1">${launch.provider}</p>
            <h4 class="text-lg font-bold mb-3 line-clamp-2">${launch.name}</h4>
            <div class="space-y-2 text-xs text-slate-400 mb-4">
              <p><i class="fas fa-rocket w-4 text-purple-400"></i> ${launch.rocket}</p>
              <p><i class="far fa-calendar w-4 text-blue-400"></i> ${launch.date}</p>
              <p><i class="fas fa-map-marker-alt w-4 text-pink-400"></i> ${launch.location}</p>
            </div>
          </div>
          <div class="flex items-center justify-between pt-3 border-t border-slate-700/70">
            <span class="text-xs text-slate-400">Telemetry Ready</span>
            <button class="fav-launch-btn text-slate-400 hover:text-pink-500 transition-colors">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    // تفعيل أزرار القلب في كروت الإطلاق
    document.querySelectorAll(".fav-launch-btn, #featured-launch .icons button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const icon = btn.querySelector("i");
        if (icon?.classList.contains("fa-heart")) {
          icon.classList.toggle("far");
          icon.classList.toggle("fas");
          icon.classList.toggle("text-pink-500");
        } else if (icon?.classList.contains("fa-bell")) {
          btn.classList.toggle("text-yellow-400");
        }
      });
    });
  }

  // ==========================================
  // 5. إنشاء وتفعيل قسم الكواكب (Planets Section)
  // ==========================================
  function initPlanetsSection() {
    const mainContainer = document.querySelector(".ml-0.lg\\:ml-64");
    if (!mainContainer) return;

    let planetsSection = document.getElementById("planets");
    if (!planetsSection) {
      planetsSection = document.createElement("section");
      planetsSection.id = "planets";
      planetsSection.dataset.section = "planets";
      planetsSection.className = "app-section hidden py-4 lg:py-8 px-4 lg:px-6 bg-slate-900/50 min-h-screen";
      mainContainer.appendChild(planetsSection);
    }

    planetsSection.innerHTML = `
      <div class="max-w-7xl mx-auto">
        <div class="mb-6 md:mb-8">
          <h2 class="text-2xl md:text-3xl font-space font-bold mb-2">Solar System Planets</h2>
          <p class="text-slate-400 text-sm md:text-base">Click on any planet to inspect its orbital & physical telemetry</p>
        </div>

        <!-- كارت تفاصيل الكوكب المختار -->
        <div id="planet-detail-banner" class="bg-slate-800/40 border border-slate-700 rounded-3xl p-6 md:p-8 mb-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div class="flex justify-center">
            <img id="selected-planet-img" src="${PLANETS_DATA[2].image}" alt="${PLANETS_DATA[2].name}" class="w-44 h-44 md:w-56 md:h-56 object-contain rounded-full drop-shadow-[0_0_25px_rgba(59,130,246,0.35)] transition-transform duration-500 hover:scale-105" />
          </div>
          <div class="lg:col-span-2">
            <div class="flex items-center gap-3 mb-2">
              <span id="selected-planet-type" class="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold">${PLANETS_DATA[2].type}</span>
              <span class="text-xs text-slate-400">Solar System Body</span>
            </div>
            <h3 id="selected-planet-name" class="text-3xl font-space font-bold mb-3">${PLANETS_DATA[2].name}</h3>
            <p id="selected-planet-desc" class="text-slate-300 leading-relaxed mb-6">${PLANETS_DATA[2].description}</p>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-700/50">
                <p class="text-xs text-slate-400">Distance from Sun</p>
                <p id="selected-planet-dist" class="font-bold text-blue-400 mt-1">${PLANETS_DATA[2].distance}</p>
              </div>
              <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-700/50">
                <p class="text-xs text-slate-400">Known Moons</p>
                <p id="selected-planet-moons" class="font-bold text-purple-400 mt-1">${PLANETS_DATA[2].moons}</p>
              </div>
              <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-700/50">
                <p class="text-xs text-slate-400">Day Length</p>
                <p id="selected-planet-day" class="font-bold text-emerald-400 mt-1">${PLANETS_DATA[2].dayLength}</p>
              </div>
              <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-700/50">
                <p class="text-xs text-slate-400">Avg Temperature</p>
                <p id="selected-planet-temp" class="font-bold text-amber-400 mt-1">${PLANETS_DATA[2].temp}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- شبكة الكواكب الـ 8 -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          ${PLANETS_DATA.map(
            (planet, idx) => `
            <div data-planet-index="${idx}" class="planet-card cursor-pointer bg-slate-800/40 border ${
              idx === 2 ? "border-blue-500" : "border-slate-700"
            } rounded-2xl p-5 text-center hover:border-blue-400 hover:bg-slate-800/70 transition-all group">
              <div class="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <img src="${planet.image}" alt="${planet.name}" class="w-full h-full object-contain rounded-full group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 class="font-space font-bold text-lg">${planet.name}</h4>
              <p class="text-xs text-slate-400 mt-1">${planet.type}</p>
              <p class="text-xs text-blue-400 mt-2 font-medium">${planet.distance}</p>
            </div>
          `
          ).join("")}
        </div>
      </div>
    `;

    // التفاعل عند الضغط على أي كوكب
    const planetCards = planetsSection.querySelectorAll(".planet-card");
    planetCards.forEach((card) => {
      card.addEventListener("click", () => {
        const index = Number(card.dataset.planetIndex);
        const planet = PLANETS_DATA[index];
        if (!planet) return;

        document.getElementById("selected-p