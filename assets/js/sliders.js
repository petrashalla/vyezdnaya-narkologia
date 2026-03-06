document.addEventListener("DOMContentLoaded", function () {
	const isMobile = window.innerWidth <= 768;

	// === Инициализация Swiper для doctors__slider ===
	function initDoctorsSwiper() {
		const sliderContainer = document.querySelector(".doctors__slider");
		if (!sliderContainer) return;

		const cards = Array.from(sliderContainer.querySelectorAll(".doctors__card"));
		// Инициализация Swiper
		new Swiper(sliderContainer, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".doctors__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${cards.length}</span> }`;
				},
			},
			navigation: {
				prevEl: ".doctors__nav-prev",
				nextEl: ".doctors__nav-next",
			},
			breakpoints: {
				1200: {
					slidesPerView: 4,
					spaceBetween: 20,
				},
				1090: {
					slidesPerView: 3.1,
					spaceBetween: 16,
				},
				600: {
					slidesPerView: 2.1,
				},
			},
		});
	}

	function initInfocardsSwiper() {
		const list = document.querySelector(".infocards-grid");
		if (!list) return;

		list.classList.add("swiper", "services__list--mobile");

		const cards = Array.from(list.querySelectorAll(".infocard"));
		if (cards.length === 0) return;

		const wrapper = document.createElement("div");
		wrapper.className = "swiper-wrapper";

		cards.forEach((card) => {
			card.classList.add("swiper-slide");
			card.removeAttribute("style");
			wrapper.appendChild(card);
		});

		list.prepend(wrapper);

		// Инициализация Swiper
		new Swiper(list, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".infocards__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${cards.length}</span> }`;
				},
			},
			navigation: {
				nextEl: ".infocards__arrow-next",
			},
			breakpoints: {
				1300: {
					slidesPerView: 4,
					spaceBetween: 20,
				},
				1090: {
					slidesPerView: 3.1,
					spaceBetween: 20,
				},
				650: {
					slidesPerView: 2.1,
				},
			},
		});
	}

	function initTreatmentSwiper() {
		const list = document.querySelector(".treatment-options__cards");
		if (!list) return;

		const cards = Array.from(list.querySelectorAll(".treatment-card"));
		if (cards.length === 0) return;

		new Swiper(list, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".treatment__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${cards.length}</span> }`;
				},
			},
			navigation: {
				nextEl: ".treatment__arrow-next",
			},
			breakpoints: {
				1300: {
					slidesPerView: 4,
					spaceBetween: 20,
				},
				1024: {
					slidesPerView: 3.1,
					spaceBetween: 16,
				},
				640: {
					slidesPerView: 2.1,
				},
			},
		});
	}

	function initInterSwiper() {
		const list = document.querySelector(".inter__stat");
		if (!list) return;

		const cards = Array.from(list.querySelectorAll(".inter__stat-item"));
		if (cards.length === 0) return;

		new Swiper(list, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".inter__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${cards.length}</span> }`;
				},
			},
			navigation: {
				nextEl: ".inter__arrow-next",
			},
			breakpoints: {
				1024: {
					slidesPerView: 3,
					spaceBetween: 20,
				},
				650: {
					slidesPerView: 2.1,
					spaceBetween: 16,
				},
			},
		});
	}

	function initLicensesSwiper() {
		const list = document.querySelector(".licenses-slider__container");
		if (!list) return;

		const cards = Array.from(list.querySelectorAll(".license-card"));
		if (cards.length === 0) return;

		// Инициализация Swiper
		new Swiper(list, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".licenses__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${cards.length}</span> }`;
				},
			},
			navigation: {
				prevEl: ".licenses__nav-prev",
				nextEl: ".licenses__nav-next",
			},
			breakpoints: {
				1300: {
					slidesPerView: 4,
					spaceBetween: 20,
				},
				1024: {
					slidesPerView: 3.1,
					spaceBetween: 16,
				},
				600: {
					slidesPerView: 2.1,
				},
			},
		});
	}

	function initReviewsSwiper() {
		const list = document.querySelector(".reviews__slider");
		if (!list) return;

		const cards = Array.from(list.querySelectorAll(".reviews__item"));
		if (cards.length === 0) return;

		// Инициализация Swiper
		new Swiper(list, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".reviews__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${cards.length}</span> }`;
				},
			},
			navigation: {
				prevEl: ".reviews__nav-prev",
				nextEl: ".reviews__nav-next",
			},
			breakpoints: {
				1200: {
					slidesPerView: 3,
					spaceBetween: 20,
				},
				600: {
					slidesPerView: 2.1,
					spaceBetween: 16,
				},
			},
		});
	}

	function initVrachiReviewsSwiper() {
		const list = document.querySelector(".vrachi-reviews__slider");
		if (!list) return;

		const cards = Array.from(list.querySelectorAll(".reviews__item"));
		if (cards.length === 0) return;

		// Инициализация Swiper
		new Swiper(list, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".reviews__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${cards.length}</span> }`;
				},
			},
			navigation: {
				prevEl: ".reviews__nav-prev",
				nextEl: ".reviews__nav-next",
			},
			breakpoints: {
				1200: {
					slidesPerView: 2,
					spaceBetween: 20,
				},
				600: {
					slidesPerView: 2.1,
					spaceBetween: 16,
				},
			},
		});
	}

	function initServicesSwiper() {
		const list = document.querySelector(".services__list");
		if (!list) return;

		const cards = Array.from(list.querySelectorAll(".service-card"));
		if (cards.length === 0) return;

		new Swiper(list, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".services__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"> 1 </span> / <span class="${totalClass}"> ${cards.length} </span> }`;
				},
			},
			navigation: {
				nextEl: ".services__arrow-next",
			},
			breakpoints: {
				580: {
					slidesPerView: 2.1,
				},
				900: {
					slidesPerView: 3.1,
					spaceBetween: 16,
				},
				1200: {
					slidesPerView: 4,
					spaceBetween: 20,
				},
			},
		});
	}

	// === Инициализация Swiper для call-process__steps ===
	function initCallProcessSwiper() {
		const stepsContainer = document.querySelector(".call-process__steps");
		if (!stepsContainer) return;

		const steps = Array.from(stepsContainer.querySelectorAll(".call-step"));
		if (steps.length === 0) return;

		new Swiper(stepsContainer, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".call-process__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${steps.length}</span> }`;
				},
			},
			navigation: {
				nextEl: ".call-process__arrow-next",
			},
			breakpoints: {
				580: {
					slidesPerView: 2.1,
					spaceBetween: 16,
				},
				1024: {
					slidesPerView: 3.1,
					spaceBetween: 20,
				},
				1130: {
					slidesPerView: 4,
					spaceBetween: 20,
				},
			},
		});
	}

	function initfeaturesProcessSwiper() {
		const stepsContainer = document.querySelector(".features-process__steps");
		if (!stepsContainer) return;

		const steps = Array.from(stepsContainer.querySelectorAll(".features-step"));
		if (steps.length === 0) return;

		new Swiper(stepsContainer, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".features-process__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${steps.length}</span> }`;
				},
			},
			navigation: {
				nextEl: ".features-process__arrow-next",
			},
			breakpoints: {
				600: {
					slidesPerView: 2.1,
				},
				950: {
					slidesPerView: 3.1,
					spaceBetween: 16,
				},
				1200: {
					slidesPerView: 4,
					spaceBetween: 20,
				},
			},
		});
	}

	function initEquipmentSwiper() {
		const stepsContainer = document.querySelector(".equipment-cards");
		if (!stepsContainer) return;

		const steps = Array.from(stepsContainer.querySelectorAll(".equipment-card"));
		if (steps.length === 0) return;

		new Swiper(stepsContainer, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".equipment__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${steps.length}</span> }`;
				},
			},
			navigation: {
				nextEl: ".equipment__arrow-next",
			},
			breakpoints: {
				600: {
					slidesPerView: 2.1,
				},
				950: {
					slidesPerView: 3.1,
					spaceBetween: 16,
				},
				1200: {
					slidesPerView: 4,
					spaceBetween: 20,
				},
			},
		});
	}

	function initVariantsSwiper() {
		const list = document.querySelector(".variants-options__cards");
		if (!list) return;
		const cards = Array.from(list.querySelectorAll(".variants-card"));
		if (cards.length === 0) return;

		new Swiper(list, {
			spaceBetween: 12,
			slidesPerView: 1.1,
			pagination: {
				el: ".variants__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${cards.length}</span> }`;
				},
			},
			navigation: {
				nextEl: ".variants__arrow-next",
			},
			breakpoints: {
				650: {
					slidesPerView: 2.1,
					spaceBetween: 16,
				},
				1300: {
					slidesPerView: 3,
					spaceBetween: 20,
				},
			},
		});
	}

	function initPricesCardSwiper() {
		const stepsContainer = document.querySelector(".prices-card__steps");
		if (!stepsContainer || stepsContainer.classList.contains("swiper") || typeof Swiper === "undefined") return;
		const steps = Array.from(stepsContainer.querySelectorAll(".prices-card__step"));
		if (steps.length === 0) return;

		stepsContainer.classList.add("swiper", "prices-card__steps--mobile");
		const wrapper = document.createElement("div");
		wrapper.className = "swiper-wrapper";
		steps.forEach((step) => {
			step.classList.add("swiper-slide");
			wrapper.appendChild(step);
		});
		stepsContainer.prepend(wrapper);

		new Swiper(stepsContainer, {
			spaceBetween: 20,
			slidesPerView: 1,
			pagination: {
				el: ".prices-card__pagination",
				type: "fraction",
				renderFraction: (currentClass, totalClass) => {
					return `{ <span class="${currentClass}"></span> / <span class="${totalClass}">${steps.length}</span> }`;
				},
			},
			navigation: {
				nextEl: ".prices-card__arrow-next",
			},
			breakpoints: {
				0: { slidesPerView: 1 },
				580: { slidesPerView: 2, spaceBetween: 20 },
				1024: { slidesPerView: 4, spaceBetween: 20 },
			},
		});
	}

	// === Запуск инициализации только на мобильных устройствах ===
	if (isMobile) {
		initInfocardsSwiper();
	}
	initfeaturesProcessSwiper();
	initInterSwiper();
	initCallProcessSwiper();
	initServicesSwiper();
	initDoctorsSwiper();
	initTreatmentSwiper();
	initLicensesSwiper();
	initReviewsSwiper();
	initEquipmentSwiper();
	initVariantsSwiper();
	initVrachiReviewsSwiper();

	// === Обработка изменения размера окна ===
	let resizeTimer;
	window.addEventListener("resize", function () {
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(() => {
			const isNowMobile = window.innerWidth <= 768;
			if (isNowMobile) {
				//initServicesSwiper();
				initCallProcessSwiper();
				initDoctorsSwiper();
				initInfocardsSwiper();
				//initTreatmentSwiper();
				initInterSwiper();
				initfeaturesProcessSwiper();
				initEquipmentSwiper();
			}
		}, 250); // debounce
	});
});
