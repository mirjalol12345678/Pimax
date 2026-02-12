const loader = document.getElementById("loader");
const progressBar = document.getElementById("progress");
const navbar = document.querySelector(".navbar");
const sections = [...document.querySelectorAll("main section")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const revealItems = [...document.querySelectorAll(".reveal")];
const backToTop = document.getElementById("back-to-top");
const burger = document.getElementById("burger");
const navMenu = document.getElementById("nav-links");
const typingEl = document.querySelector(".typing");
const cards = [...document.querySelectorAll(".card")];
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const closeModal = document.getElementById("close-modal");
const textNodes = [...document.querySelectorAll("[data-i18n]")];
const ariaNodes = [...document.querySelectorAll("[data-i18n-aria]")];
const languageButtons = [...document.querySelectorAll(".lang-btn")];
const metaDescription = document.querySelector('meta[name="description"]');
const heroPhoto = document.getElementById("hero-photo");
const photoFallback = document.getElementById("photo-fallback");

let typingTimer = null;

const i18n = {
    uz: {
        metaTitle: "Pimax",
        metaDescription: "Mirjalol Obidjonov - IT dasturchi va video maker portfoliosi.",
        menuAria: "Menyu",
        backTopAria: "Tepaga qaytish",
        modalCloseAria: "Yopish",
        navAbout: "Men haqimda",
        navSkills: "Sohalar",
        navProjects: "Loyihalarim",
        navContact: "Bog'lanish",
        heroBadge: "Raqamli ijod va dasturlash",
        heroTitle: "Mirjalol Obidjonov",
        heroLead: "Men zamonaviy veb interfeyslar, premium animatsiyalar va kreativ video uslubini birlashtirib kuchli natija beradigan loyihalar yarataman.",
        heroBtnProjects: "Loyihalarni ko'rish",
        heroBtnContact: "Bog'lanish",
        heroTelegram: "Telegram: @obidjonovww",
        skillsTitle: "Biladigan sohalarim",
        skillCodeTitle: "IT dasturlash",
        skillCodeDesc: "Frontend, interaktiv UI, tezkor ishlash va zamonaviy web yechimlar yaratish.",
        skillCodeChip: "Web yechimlar",
        skillVideoTitle: "Video makerlik",
        skillVideoDesc: "Montaj, motion va storytelling orqali kontentga premium uslub berish.",
        skillVideoChip: "Motion dizayn",
        projectsTitle: "Loyihalarim",
        projectShopTitle: "Onlayn do'kon",
        projectShopTag: "Savdo platformasi",
        projectShopDesc: "Onlayn savdo uchun qulay va tezkor tizim. Premium mahsulot ko'rsatish, ishonchli checkout va mobilga mos tajriba.",
        projectGameTitle: "Avtomobil o'yini",
        projectGameTag: "Interaktiv o'yin interfeysi",
        projectGameDesc: "Dinamik animatsiyalar, kuchli effektlar va foydalanuvchiga qiziqarli o'yin tajribasi beradigan loyiha.",
        projectTradeTitle: "Trading platforma",
        projectTradeTag: "Moliyaviy panel",
        projectTradeDesc: "Real-time ko'rsatkichlar va aniq boshqaruvga ega zamonaviy trading interfeysi loyihasi.",
        contactTitle: "Bog'lanish",
        contactLead: "Hamkorlik, buyurtma yoki savollar uchun to'g'ridan to'g'ri aloqaga chiqing.",
        contactTelegramTitle: "Telegram orqali yozing",
        contactPhoneTitle: "Telefon orqali bog'laning",
        contactCardTelegramDesc: "Tezkor javob uchun eng qulay kanal",
        contactCardPhoneDesc: "Qo'ng'iroq uchun faol raqam",
        footerText: "Mirjalol Obidjonov (c) 2026. Barcha huquqlar himoyalangan.",
        footerTelegram: "Telegram",
        footerCall: "Qo'ng'iroq qilish"
    },
    en: {
        metaTitle: "Pimax",
        metaDescription: "Portfolio of Mirjalol Obidjonov - IT developer and video maker.",
        menuAria: "Menu",
        backTopAria: "Back to top",
        modalCloseAria: "Close",
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navContact: "Contact",
        heroBadge: "Digital creativity and development",
        heroTitle: "Mirjalol Obidjonov",
        heroLead: "I combine modern web interfaces, premium animations and creative video style to build powerful projects.",
        heroBtnProjects: "View Projects",
        heroBtnContact: "Contact",
        heroTelegram: "Telegram: @obidjonovww",
        skillsTitle: "My skill areas",
        skillCodeTitle: "IT development",
        skillCodeDesc: "Building frontend interfaces with interactive UI, speed and modern web architecture.",
        skillCodeChip: "Web solutions",
        skillVideoTitle: "Video production",
        skillVideoDesc: "Editing, motion and storytelling to deliver a premium visual identity.",
        skillVideoChip: "Motion design",
        projectsTitle: "My projects",
        projectShopTitle: "Online store",
        projectShopTag: "Commerce platform",
        projectShopDesc: "A fast and user-friendly e-commerce system with premium product presentation and smooth checkout.",
        projectGameTitle: "Car game",
        projectGameTag: "Interactive game UI",
        projectGameDesc: "A project focused on dynamic animation, strong visual effects and engaging gameplay feel.",
        projectTradeTitle: "Trading platform",
        projectTradeTag: "Financial dashboard",
        projectTradeDesc: "Modern trading interface with real-time metrics and high-clarity management panels.",
        contactTitle: "Contact",
        contactLead: "Reach out directly for collaboration, freelance requests or project discussions.",
        contactTelegramTitle: "Message via Telegram",
        contactPhoneTitle: "Call by phone",
        contactCardTelegramDesc: "Best channel for quick response",
        contactCardPhoneDesc: "Active number for direct calls",
        footerText: "Mirjalol Obidjonov (c) 2026. All rights reserved.",
        footerTelegram: "Telegram",
        footerCall: "Call now"
    },
    ru: {
        metaTitle: "Pimax",
        metaDescription: "Портфолио Миржалола Обиджонова - IT разработчика и видеомейкера.",
        menuAria: "Меню",
        backTopAria: "Наверх",
        modalCloseAria: "Закрыть",
        navAbout: "Обо мне",
        navSkills: "Навыки",
        navProjects: "Проекты",
        navContact: "Контакты",
        heroBadge: "Цифровое творчество и разработка",
        heroTitle: "Mirjalol Obidjonov",
        heroLead: "Я объединяю современные веб-интерфейсы, премиум анимации и креативный видео стиль для сильных проектов.",
        heroBtnProjects: "Смотреть проекты",
        heroBtnContact: "Связаться",
        heroTelegram: "Telegram: @obidjonovww",
        skillsTitle: "Мои направления",
        skillCodeTitle: "IT разработка",
        skillCodeDesc: "Создание интерактивных frontend интерфейсов с высокой скоростью и современной архитектурой.",
        skillCodeChip: "Веб решения",
        skillVideoTitle: "Видео продакшн",
        skillVideoDesc: "Монтаж, motion и storytelling для премиального визуального стиля.",
        skillVideoChip: "Motion дизайн",
        projectsTitle: "Мои проекты",
        projectShopTitle: "Онлайн магазин",
        projectShopTag: "Торговая платформа",
        projectShopDesc: "Удобная и быстрая e-commerce система с премиальной подачей товаров и плавным оформлением заказа.",
        projectGameTitle: "Авто игра",
        projectGameTag: "Интерактивный игровой UI",
        projectGameDesc: "Проект с динамичной анимацией, мощными эффектами и захватывающим игровым ощущением.",
        projectTradeTitle: "Trading платформа",
        projectTradeTag: "Финансовая панель",
        projectTradeDesc: "Современный интерфейс трейдинга с real-time метриками и понятной системой управления.",
        contactTitle: "Контакты",
        contactLead: "Для сотрудничества, заказов и обсуждения проектов свяжитесь со мной напрямую.",
        contactTelegramTitle: "Написать в Telegram",
        contactPhoneTitle: "Позвонить по телефону",
        contactCardTelegramDesc: "Самый быстрый канал для ответа",
        contactCardPhoneDesc: "Активный номер для звонков",
        footerText: "Mirjalol Obidjonov (c) 2026. Все права защищены.",
        footerTelegram: "Telegram",
        footerCall: "Позвонить"
    }
};

function typeHero(text) {
    if (!typingEl) return;
    clearInterval(typingTimer);
    typingEl.textContent = "";
    let index = 0;

    typingTimer = setInterval(() => {
        typingEl.textContent += text[index] || "";
        index += 1;
        if (index >= text.length) clearInterval(typingTimer);
    }, 34);
}

function applyLanguage(lang) {
    const t = i18n[lang] || i18n.uz;

    document.documentElement.lang = lang;
    document.title = t.metaTitle;
    if (metaDescription) metaDescription.setAttribute("content", t.metaDescription);

    textNodes.forEach((node) => {
        const key = node.dataset.i18n;
        if (t[key]) node.textContent = t[key];
    });

    ariaNodes.forEach((node) => {
        const key = node.dataset.i18nAria;
        if (t[key]) node.setAttribute("aria-label", t[key]);
    });

    cards.forEach((card) => {
        const titleKey = card.dataset.titleKey;
        const descKey = card.dataset.descKey;
        card.dataset.title = t[titleKey] || "Loyiha";
        card.dataset.desc = t[descKey] || "Batafsil ma'lumot tez orada.";
    });

    languageButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    localStorage.setItem("portfolio_lang", lang);
    typeHero(t.heroTitle);
}

function initLanguage() {
    const savedLang = localStorage.getItem("portfolio_lang");
    const lang = i18n[savedLang] ? savedLang : "uz";
    applyLanguage(lang);
}

languageButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("hide"), 1100);
    initLanguage();
});

function updateScrollUI() {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;

    navbar.classList.toggle("shrink", scrollTop > 45);
    backToTop.classList.toggle("show", scrollTop > 460);

    let currentId = "";
    sections.forEach((section) => {
        if (window.pageYOffset >= section.offsetTop - 220) currentId = section.id;
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
}

window.addEventListener("scroll", updateScrollUI);
updateScrollUI();

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        });
    },
    { threshold: 0.18 }
);

revealItems.forEach((el, index) => {
    el.style.transitionDelay = `${Math.min(index * 0.05, 0.42)}s`;
    observer.observe(el);
});

burger.addEventListener("click", () => navMenu.classList.toggle("active"));
navLinks.forEach((link) => {
    link.addEventListener("click", () => navMenu.classList.remove("active"));
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * 12;
        const rotateX = ((y / rect.height) - 0.5) * -11;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });

    card.addEventListener("click", () => {
        modalTitle.textContent = card.dataset.title || "Loyiha";
        modalDesc.textContent = card.dataset.desc || "Batafsil ma'lumot tez orada.";
        modal.classList.add("show");
        document.body.classList.add("modal-open");
    });
});

function hideModal() {
    modal.classList.remove("show");
    document.body.classList.remove("modal-open");
}

closeModal.addEventListener("click", hideModal);
modal.addEventListener("click", (event) => {
    if (event.target === modal) hideModal();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("show")) hideModal();
});

if (heroPhoto) {
    heroPhoto.addEventListener("error", () => {
        heroPhoto.style.display = "none";
        photoFallback.classList.add("show");
    });

    heroPhoto.addEventListener("load", () => {
        photoFallback.classList.remove("show");
        heroPhoto.style.display = "block";
    });

    if (heroPhoto.complete && heroPhoto.naturalWidth === 0) {
        heroPhoto.style.display = "none";
        photoFallback.classList.add("show");
    }
}

function createSparkle(x, y) {
    const dot = document.createElement("span");
    dot.className = "sparkle";
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.background = `hsl(${Math.random() * 90 + 160} 100% 70%)`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
}

if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
        if (Math.random() > 0.9) createSparkle(event.clientX, event.clientY);
    });
}

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];
let pointer = { x: null, y: null };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
}

function initParticles() {
    const amount = window.innerWidth < 768 ? 36 : 78;
    particles = Array.from({ length: amount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.72,
        vy: (Math.random() - 0.5) * 0.72,
        r: Math.random() * 1.8 + 0.8
    }));
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("mousemove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
});

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x <= 0 || particle.x >= canvas.width) particle.vx *= -1;
        if (particle.y <= 0 || particle.y >= canvas.height) particle.vy *= -1;

        const pointerDistance = pointer.x === null
            ? 9999
            : Math.hypot(pointer.x - particle.x, pointer.y - particle.y);

        if (pointerDistance < 120) {
            const force = (120 - pointerDistance) / 120;
            particle.x -= (pointer.x - particle.x) * force * 0.015;
            particle.y -= (pointer.y - particle.y) * force * 0.015;
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(143, 241, 255, 0.9)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
            const particle2 = particles[j];
            const dist = Math.hypot(particle.x - particle2.x, particle.y - particle2.y);
            if (dist < 95) {
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(particle2.x, particle2.y);
                ctx.strokeStyle = `rgba(143, 241, 255, ${0.12 - dist / 900})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    });

    requestAnimationFrame(animateParticles);
}

resizeCanvas();
animateParticles();
