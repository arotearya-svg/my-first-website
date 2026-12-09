
"use strict";

/* WEBSITE SETTINGS */

const CONFIG = {
  whatsappNumber: "917058718733",

  images: {
    b3: "assets/b3.jpg",
    award2: "assets/award2.jpg",
    founder: "assets/founder.jpg",
    b1: "assets/b1.jpg",
    b2: "assets/b2.jpg",
    h1: "assets/h1.jpg",
    h2: "assets/h2.jpg",
    e1: "assets/e1.jpg",
    e2: "assets/e2.jpg",
    hs1: "assets/hs1.jpg",
    hs2: "assets/hs2.jpg",
    award: "assets/award.jpg",
    course: "assets/course.jpg"
  },

  services: [
    ["Bridal Makeup", "b1"],
    ["Engagement Makeup", "e2"],
    ["Party Makeup", "b2"],
    ["Haldi Makeup", "h1"],
    ["Hairstyling & Draping", "hs2"]
  ],

  prices: [
    ["HD Makeup", 6000],
    ["Waterproof Makeup", 5000],
    ["Touch Up", 2000],
    ["Airbrush Makeup", 10000],
    ["Glass Finish Look", 8000]
  ],

  packageIncludes:
    "Packages include: 1 Makeup, 1 Hairstyle, 1 Draping, Lashes, Lenses, Real Flowers for Hairstyles and Hair Extensions where applicable.",

  bridalPackages: [
    [2100, ["Bleach", "Facial", "Body Wax", "Eyebrows", "Upper Lips", "Face Wax"]],
    [3100, ["Bleach", "Hydra Facial", "Body Bleach", "Body Wax", "Eyebrows", "Upper Lips", "Face Wax"]],
    [4100, ["Bleach", "Hydra Facial", "Body Bleach", "Body Wax", "Body Polishing", "Manicure", "Pedicure", "Eyebrows", "Upper Lips", "Face Wax"]]
  ],

  courses: [
    [
      "Basic Beauty Course",
      "3 Months",
      15000,
      "Threading, Waxing, Bleach, Basic Facial, Body Bleach, Body Wax, Basic Makeup, Hairstyles, Haircuts, Colour Application, Mehndi, Manicure, Pedicure, Hair Wash, Temporary Hair Ironing, Curls and Saree Draping."
    ],
    [
      "Professional Diploma Course",
      "1 Year",
      35000,
      "Skin Treatments, Advanced Facial, Hair Treatments, Hair Colour, Professional Makeup, Bridal Makeup, HD Makeup, Airbrush Makeup, Party Makeup, Hairstyling, Professional Draping."
    ],
    [
      "Government-Recognized Beauty Parlour Course",
      "30 Days",
      3000,
      "Eyebrows, Facial, Bleach, Hair Style, Hair Cut, Mehndi, Saree Draping and more. Free Gift: ₹1,000 worth of course materials."
    ],
    [
      "Basic Makeup Course",
      "20 Days",
      5000,
      "Makeup (5 types), Hairstyles (10) and Saree Draping (5). Daily timing 12 to 3."
    ]
  ],

  galleryCategories: [
    "All",
    "Bridal Makeup",
    "Maharashtrian Bridal Look",
    "Engagement Makeup",
    "Party Makeup",
    "Haldi Makeup",
    "Hairstyling",
    "Model Work"
  ],

  gallery: [
    ["Maharashtrian Bridal Look", "b3", ["Bridal Makeup"]],
    ["Maharashtrian Bridal Look", "b1", ["Bridal Makeup"]],
    ["Haldi Makeup", "h1", ["Haldi Makeup"]],
    ["Haldi Makeup", "h2", ["Haldi Makeup"]],
    ["Party Makeup", "b2", ["Party Makeup"]],
    ["Engagement Makeup", "e1", ["Engagement Makeup", "Party Makeup"]],
    ["Engagement Makeup", "e2", ["Engagement Makeup", "Party Makeup"]],
    ["Hairstyling", "hs1", ["Hairstyling"]],
    ["Hairstyling", "hs2", ["Hairstyling"]],
    ["Model Work", "award2", ["Model Work"]]
  ],

  credentials: [
    ["Best Makeup Artist Award", "award"],
    ["Award Felicitation", "award2"],
    ["Makeup Training Course", "course"]
  ]
};

/* HELPER FUNCTIONS */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const money = amount =>
  "₹" + Number(amount).toLocaleString("en-IN");

const imageFor = key =>
  CONFIG.images[key] || "";

const waLink = message =>
  `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

/* SERVICE CARDS */

function makeButtonLink(label, enquiry) {
  return `
    <a class="button button-gold"
       href="#contact"
       data-enquiry="${enquiry}">
       ${label} ↗
    </a>
  `;
}

function renderServices() {
  $("#serviceGrid").innerHTML =
    CONFIG.services.map(([name, key]) => `
      <article class="service-card tilt-card reveal">

        <img class="service-image"
             src="${imageFor(key)}"
             alt="${name}"
             loading="lazy">

        <h3>${name}</h3>

        ${makeButtonLink("Enquire now", name)}

      </article>
    `).join("");
}

/* PRICE CARDS */

function renderPrices() {
  $("#priceGrid").innerHTML =
    CONFIG.prices.map(([name, price]) => `
      <article class="price-card tilt-card reveal">

        <h3>${name}</h3>

        <div class="price-value">
          ${money(price)}
        </div>

        ${makeButtonLink("Enquire", name)}

      </article>
    `).join("");

  $("#includedNote").textContent =
    CONFIG.packageIncludes;
}

/* BRIDAL PACKAGES */

function renderBridal() {
  $("#bridalGrid").innerHTML =
    CONFIG.bridalPackages.map(([price, items], index) => `
      <article class="bridal-card tilt-card reveal">

        <p class="package-label">
          Pre-wedding care · Package ${index + 1}
        </p>

        <div class="price-value">
          ${money(price)}
        </div>

        <ul>
          ${items.map(item => `<li>${item}</li>`).join("")}
        </ul>

        ${makeButtonLink(
          "Choose package",
          `Bridal Package ${index + 1}`
        )}

      </article>
    `).join("");
}

/* ACADEMY COURSES */

function renderCourses() {
  $("#courseGrid").innerHTML =
    CONFIG.courses.map(([name, duration, price, details]) => `
      <article class="course-card tilt-card reveal">

        <p class="course-duration">${duration}</p>

        <h3>${name}</h3>

        <div class="price-value">
          ${money(price)}
        </div>

        <p>${details}</p>

        ${makeButtonLink(
          "Enquire about course",
          `Course: ${name}`
        )}

      </article>
    `).join("");
}

/* GALLERY */

function renderGallery(category = "All") {

  const items = CONFIG.gallery.filter(item =>
    category === "All" || item[2].includes(category)
  );

  $("#galleryGrid").innerHTML =
    items.map(([caption, key]) => `
      <button class="gallery-item reveal"
              type="button"
              data-image="${imageFor(key)}">

        <img src="${imageFor(key)}"
             alt="${caption}"
             loading="lazy">

        <span class="gallery-caption">
          ${caption}
        </span>

      </button>
    `).join("");

  observeReveals();
}

/* ACHIEVEMENTS */

function renderCredentials() {
  $("#credentialGrid").innerHTML =
    CONFIG.credentials.map(([title, key]) => `
      <article class="credential-card reveal">

        <h3>${title}</h3>

        <img class="credential-image"
             src="${imageFor(key)}"
             alt="${title}"
             loading="lazy">

      </article>
    `).join("");
}

/* ENQUIRY DROPDOWN */

function populateServiceSelect() {

  const options = [
    ...CONFIG.services.map(item => item[0]),
    ...CONFIG.prices.map(item => item[0]),
    ...CONFIG.bridalPackages.map(
      (_, index) => `Bridal Package ${index + 1}`
    ),
    ...CONFIG.courses.map(
      item => `Course: ${item[0]}`
    )
  ];

  $("#serviceSelect").insertAdjacentHTML(
    "beforeend",
    options.map(item =>
      `<option value="${item}">${item}</option>`
    ).join("")
  );
}

/* GALLERY FILTERS */

function setupFilters() {

  $("#galleryFilters").innerHTML =
    CONFIG.galleryCategories.map((category, index) => `
      <button type="button"
              class="filter-button ${index === 0 ? "active" : ""}"
              data-category="${category}">
        ${category}
      </button>
    `).join("");

  $("#galleryFilters").addEventListener("click", event => {

    const button = event.target.closest("[data-category]");

    if (!button) return;

    $("#galleryFilters")
      .querySelectorAll("button")
      .forEach(item => item.classList.remove("active"));

    button.classList.add("active");

    renderGallery(button.dataset.category);
  });
}

/* WHATSAPP ENQUIRY FORM */

function setupEnquiryForm() {

  $("#enquiryForm").addEventListener("submit", event => {

    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const name = $("#customerName").value.trim();
    const phone = $("#customerPhone").value.trim();
    const service = $("#serviceSelect").value;

    const date =
      $("#eventDate").value || "Not specified";

    const message =
      $("#customerMessage").value.trim() ||
      "No additional message.";

    if (!/^[+()0-9\s-]{7,15}$/.test(phone)) {

      $("#formStatus").textContent =
        "Please enter a valid phone number.";

      $("#customerPhone").focus();

      return;
    }

    const enquiry = [
      "Hello Crystal Makeup Studio & Academy! ✨",
      "",
      "I would like to make an enquiry.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Preferred date: ${date}`,
      `Message: ${message}`,
      "",
      "Please share the details. Thank you!"
    ].join("\n");

    $("#formStatus").textContent =
      "Opening WhatsApp. Please review and press Send.";

    window.open(
      waLink(enquiry),
      "_blank",
      "noopener,noreferrer"
    );

  });
}

/* WHATSAPP SHORTCUTS */

function setupEnquiryShortcuts() {

  document.addEventListener("click", event => {

    const link = event.target.closest("[data-enquiry]");

    if (!link) return;

    const requested = link.dataset.enquiry;

    const select = $("#serviceSelect");

    const match = [...select.options].find(
      option => option.value === requested
    );

    if (match) {
      select.value = requested;
    }

  });

  $("#floatingWhatsApp").href = waLink(
    "Hello Crystal Makeup Studio & Academy! I would like to make an enquiry."
  );
}

/* MOBILE NAVIGATION */

function setupMobileNav() {

  const toggle = $("#menuToggle");
  const nav = $("#mainNav");

  toggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    toggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });

  nav.addEventListener("click", event => {

    if (event.target.closest("a")) {

      nav.classList.remove("open");

      toggle.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  });
}

/* GALLERY LIGHTBOX */

function setupGalleryLightbox() {

  const lightbox = $("#lightbox");
  const image = $("#lightboxImage");

  $("#galleryGrid").addEventListener("click", event => {

    const item = event.target.closest("[data-image]");

    if (!item) return;

    image.src = item.dataset.image;

    lightbox.classList.add("open");

    document.body.classList.add("no-scroll");

  });

  const close = () => {

    lightbox.classList.remove("open");

    document.body.classList.remove("no-scroll");

    image.src = "";

  };

  $("#lightboxClose").addEventListener("click", close);

  lightbox.addEventListener("click", event => {

    if (event.target === lightbox) close();

  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") close();

  });
}

/* SCROLL ANIMATIONS */

let revealObserver;

function observeReveals() {

  if (!("IntersectionObserver" in window)) {

    document.querySelectorAll(".reveal")
      .forEach(el => el.classList.add("visible"));

    return;
  }

  if (!revealObserver) {

    revealObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          revealObserver.unobserve(entry.target);

        }

      });

    }, { threshold: 0.12 });

  }

  document.querySelectorAll(".reveal:not(.visible)")
    .forEach(el => revealObserver.observe(el));
}

/* 3D TILT EFFECT */

function setupTiltCards() {

  if (
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  document.querySelectorAll(".tilt-card").forEach(card => {

    card.addEventListener("pointermove", event => {

      const rect = card.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;

      const y = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform =
        `perspective(900px) rotateY(${x * 7}deg)
         rotateX(${-y * 7}deg) translateY(-3px)`;

    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });

  });
}

/* THREE.JS 3D MAKEUP BRUSH */

function setupThreeHero() {

  const canvas = $("#heroCanvas");

  if (!window.THREE || !canvas) return;

  try {

    const THREE = window.THREE;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.7)
    );

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      48, 1, 0.1, 100
    );

    camera.position.set(0, 0, 9);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));

    const light = new THREE.PointLight(
      0xffdfa0, 2.2, 40
    );

    light.position.set(4, 5, 7);

    scene.add(light);

    const gold = new THREE.MeshStandardMaterial({
      color: 0xd8b46a,
      metalness: 0.86,
      roughness: 0.24
    });

    const rose = new THREE.MeshStandardMaterial({
      color: 0xe0a99a,
      metalness: 0.55,
      roughness: 0.35
    });

    const cream = new THREE.MeshStandardMaterial({
      color: 0xf3dfa4,
      roughness: 0.4
    });

    const brush = new THREE.Group();

    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.19, 2.9, 32),
      gold
    );

    handle.position.y = -0.8;

    const ferrule = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.16, 0.65, 32),
      rose
    );

    ferrule.position.y = 0.95;

    const bristles = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 1.05, 32),
      cream
    );

    bristles.position.y = 1.72;

    brush.add(handle, ferrule, bristles);

    brush.position.set(3.1, -0.2, -0.4);

    brush.rotation.z = -0.35;

    scene.add(brush);

    /* Floating golden particles */

    const particles = new THREE.Group();

    for (let i = 0; i < 34; i++) {

      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(
          Math.random() * 0.035 + 0.012,
          8,
          8
        ),
        i % 3 ? gold : cream
      );

      dot.position.set(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 4
      );

      dot.userData = {
        phase: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.6,
        baseY: dot.position.y
      };

      particles.add(dot);

    }

    scene.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    let frameId;

    const onPointer = event => {

      pointerX =
        (event.clientX / window.innerWidth - 0.5) * 0.8;

      pointerY =
        (event.clientY / window.innerHeight - 0.5) * 0.45;

    };

    window.addEventListener(
      "pointermove",
      onPointer,
      { passive: true }
    );

    function resize() {

      const width = canvas.clientWidth || window.innerWidth;

      const height = canvas.clientHeight || window.innerHeight;

      renderer.setSize(width, height, false);

      camera.aspect = width / height;

      camera.updateProjectionMatrix();

      brush.visible = window.innerWidth > 650;

    }

    resize();

    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();

    function animate() {

      frameId = requestAnimationFrame(animate);

      const t = clock.getElapsedTime();

      brush.rotation.y = t * 0.35;

      brush.position.y =
        -0.2 + Math.sin(t * 0.8) * 0.18;

      brush.rotation.x =
        Math.sin(t * 0.45) * 0.08;

      particles.children.forEach(dot => {

        dot.position.y =
          dot.userData.baseY +
          Math.sin(
            t * dot.userData.speed + dot.userData.phase
          ) * 0.18;

        dot.rotation.y += 0.003;

      });

      camera.position.x +=
        (pointerX - camera.position.x) * 0.025;

      camera.position.y +=
        (-pointerY - camera.position.y) * 0.025;

      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

    }

    if (!window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) {

      animate();

    } else {

      renderer.render(scene, camera);

    }

    window.addEventListener("pagehide", () => {

      cancelAnimationFrame(frameId);

      window.removeEventListener(
        "pointermove",
        onPointer
      );

      renderer.dispose();

    }, { once: true });

  } catch (error) {

    console.warn(
      "3D effect could not start.",
      error
    );

  }
}

/* START WEBSITE */

function init() {

  renderServices();

  renderPrices();

  renderBridal();

  renderCourses();

  renderGallery();

  renderCredentials();

  populateServiceSelect();

  setupFilters();

  setupEnquiryForm();

  setupEnquiryShortcuts();

  setupMobileNav();

  setupGalleryLightbox();

  observeReveals();

  setupTiltCards();

  setupThreeHero();

  $("#year").textContent =
    new Date().getFullYear();

  window.addEventListener("load", () => {

    setTimeout(() => {
      $("#loader").classList.add("hidden");
    }, 450);

  }, { once: true });

  setTimeout(() => {
    $("#loader").classList.add("hidden");
  }, 1800);

}

document.addEventListener("DOMContentLoaded", init);
