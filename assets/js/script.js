// Fancybox.bind("[data-fancybox]", {
// 	// Your custom options
// });

let scrollWidthFunc = () => {
	let scrollWidth = window.innerWidth - document.body.clientWidth;
	document.querySelector("html").style.paddingRight = scrollWidth + "px";
	document.querySelector("header").style.paddingRight = scrollWidth + "px";
};

document.addEventListener("DOMContentLoaded", function () {
	// === Header Dropdown ===
	const dropdown = document.getElementById("headerDropdown");
	const triggers = document.querySelectorAll("[data-dropdown-trigger]");
	const cats = document.querySelectorAll(".header__dropdown-cat");
	const services = document.querySelectorAll(".header__dropdown-services");

	// Функция открытия основного дропдауна
	function openDropdown(panelId) {
		if (!dropdown) return;
		dropdown.classList.add("is-open");

		document.querySelectorAll(".header__dropdown-panel").forEach((p) => {
			p.classList.toggle("is-active", p.dataset.dropdownPanel === panelId);
		});

		triggers.forEach((t) => {
			const isActive = t.dataset.dropdownTrigger === panelId;
			t.classList.toggle("is-dropdown-open", isActive);
			t.classList.toggle("header__nav-link--active", isActive);

			const dropdownMenu = t.closest(".header__nav-item")?.querySelector(".header__dropdown");
			if (dropdownMenu) dropdownMenu.classList.toggle("is-open", isActive);
		});

		if (panelId === "uslugi") {
			switchCategory("alkogolizm");
		}
	}

	// Функция закрытия всего дропдауна
	function closeDropdown() {
		if (!dropdown) return;
		dropdown.classList.remove("is-open");
		document.querySelectorAll(".header__dropdown-panel").forEach((p) => {
			p.classList.remove("is-active");
		});
		triggers.forEach((t) => {
			t.classList.remove("is-dropdown-open", "header__nav-link--active");
		});
		document.querySelectorAll(".header__nav-item .header__dropdown").forEach((menu) => {
			menu.classList.remove("is-open");
		});
		resetCategories();
	}

	// Сброс категорий
	function resetCategories() {
		cats.forEach((c) => c.classList.remove("header__dropdown-cat--active"));
		services.forEach((s) => s.classList.remove("is-active"));
	}

	// Переключение категории
	function switchCategory(catId) {
		cats.forEach((c) => {
			c.classList.toggle("header__dropdown-cat--active", c.dataset.dropdownCat === catId);
		});
		services.forEach((s) => {
			s.classList.toggle("is-active", s.dataset.dropdownServices === catId);
		});
	}

	if (!dropdown || !triggers.length) return;

	//  ДЕСКТОП (наведение)
	if (window.innerWidth > 1023) {
		triggers.forEach((trigger) => {
			const navItem = trigger.closest(".header__nav-item");
			trigger.addEventListener("mouseenter", () => {
				openDropdown(trigger.dataset.dropdownTrigger);
			});
			if (navItem) {
				const dropdownMenu = navItem.querySelector(".header__dropdown");
				if (dropdownMenu) {
					dropdownMenu.addEventListener("mouseenter", () => {
						openDropdown(trigger.dataset.dropdownTrigger);
					});
				}
			}
		});

		cats.forEach((cat) => {
			cat.addEventListener("mouseenter", () => {
				switchCategory(cat.dataset.dropdownCat);
			});
		});

		dropdown.addEventListener("mouseleave", closeDropdown);
	}

	//  МОБИЛКА (клик)
	if (window.innerWidth <= 1023) {
		triggers.forEach((trigger) => {
			trigger.addEventListener("click", (e) => {
				e.stopPropagation();
				const panelId = trigger.dataset.dropdownTrigger;
				const currentPanel = dropdown.querySelector(".header__dropdown-panel.is-active");
				const currentId = currentPanel?.dataset.dropdownPanel;
				if (dropdown.classList.contains("is-open") && currentId === panelId) {
					closeDropdown();
				} else {
					openDropdown(panelId);
				}
			});
		});

		cats.forEach((cat) => {
			cat.addEventListener("click", (e) => {
				e.stopPropagation();
				switchCategory(cat.dataset.dropdownCat);
			});
		});
	}

	// Клик вне меню
	document.addEventListener("click", (e) => {
		if (!dropdown.classList.contains("is-open")) return;
		const isClickInside = dropdown.contains(e.target) || e.target.closest("[data-dropdown-trigger]");
		if (!isClickInside) {
			closeDropdown();
		}
	});

	// Предотвращаем закрытие при клике внутри дропдауна
	dropdown.addEventListener("click", (e) => {
		e.stopPropagation();
	});

	// Обновляем порядок элементов
	cats.forEach((el, i) => (el.style.order = i * 2 + 1));
	services.forEach((el, i) => (el.style.order = (i + 1) * 2));

	// === End Header Dropdown ===

	// Popup
	function popupClose(popupActive) {
		popupActive.classList.remove("open");
		setTimeout(() => {
			popupActive.classList.contains("open") || popupActive.classList.remove("active");
		}, 400);
		document.body.classList.remove("lock");
		document.querySelector("html").style.paddingRight = 0;
		document.querySelector("html").classList.remove("lock");
		document.querySelector("header").removeAttribute("style");
	}
	const popupOpenBtns = document.querySelectorAll(".popup-btn");
	const popups = document.querySelectorAll(".popup");
	const closePopupBtns = document.querySelectorAll(".close-popup");
	closePopupBtns.forEach(function (el) {
		el.addEventListener("click", function (e) {
			popupClose(e.target.closest(".popup"));
		});
	});
	if (popups.length > 0) {
		popups.forEach(function (popup) {
			popupClose(popup);
			popup.addEventListener("click", function (e) {
				if (!e.target.closest(".popup__content")) {
					popupClose(e.target.closest(".popup"));
				}
			});
		});
	}
	popupOpenBtns.forEach(function (el) {
		el.addEventListener("click", function (e) {
			e.preventDefault();
			const path = e.currentTarget.dataset.path;
			const currentPopup = document.querySelector(`[data-target="${path}"]`);
			if (currentPopup) {
				currentPopup.classList.add("active");
				setTimeout(() => {
					currentPopup.classList.add("open");
				}, 10);
				if (currentPopup.getAttribute("data-target") == "popup-change") {
					let currentItem = el.closest(".change-item");
					let originalTop = currentPopup.querySelector(".original-title");
					let title = currentItem.querySelector(".change-title");
					let subtitle = currentItem.querySelector(".change-subtitle");
					let newTitle = "";
					if (title && subtitle) {
						newTitle = title.innerHTML + " " + subtitle.innerHTML;
					} else if (title) {
						newTitle = title.innerHTML;
					} else if (subtitle) {
						newTitle = subtitle.innerHTML;
					}
					if (el.classList.contains("change-doctor")) {
						newTitle = "Записаться на приём к врачу: " + newTitle;
					}
					originalTop.innerHTML = newTitle;
				}
				scrollWidthFunc();
				document.querySelector("html").classList.add("lock");
			}
		});
	});

	// faq
	const faqMainItems = document.querySelectorAll(".faq-main-item");
	faqMainItems.forEach((item) => {
		const question = item.querySelector(".faq-main-item__question");
		question.addEventListener("click", () => {
			item.classList.toggle("faq-main-item--active");
		});
	});

	// Переключение мобильного меню
	const menuToggle = document.getElementById("menuToggle");
	const mobileMenu = document.getElementById("mobileMenu");

	menuToggle.addEventListener("click", () => {
		mobileMenu.classList.toggle("active");
		menuToggle.classList.toggle("active");
		document.body.classList.toggle("burger-lock");
	});

	// Смена фона шапки при скролле
	const header = document.getElementById("header");
	//const hero = document.querySelector(".hero");
	function changeColorHeader() {
		//if (window.scrollY > hero.offsetHeight / 2) {
		if (window.scrollY > 110) {
			header.classList.add("header--light");
		} else {
			header.classList.remove("header--light");
		}
	}
	changeColorHeader();
	window.addEventListener("scroll", () => {
		changeColorHeader();
	});

	/* фильтрация карточек */
	document.querySelectorAll(".filter").forEach((filterBlock) => {
		const filterButtons = filterBlock.querySelectorAll(".filter-btn");
		const filterCards = filterBlock.querySelectorAll(".filter-card");

		filterButtons.forEach((button) => {
			button.addEventListener("click", () => {
				const filterId = button.dataset.id;

				filterCards.forEach((card) => {
					const isMatch = filterId === "all" || card.dataset.id === filterId;

					if (isMatch) {
						card.classList.remove("hidden");
					} else {
						card.classList.add("hidden");
					}
				});

				filterButtons.forEach((btn) => btn.classList.remove("active"));
				button.classList.add("active");
			});
		});
	});
	/* end фильтрация карточек */

	/*  btn more  */
	const moreBtns = document.querySelectorAll(".btn-more");
	moreBtns.forEach((moreBtn) => {
		if (moreBtn) {
			const moreContent = moreBtn.previousElementSibling;

			if (moreContent.scrollHeight <= moreContent.clientHeight) {
				moreBtn.style.display = "none";
			} else {
				const textBtn = moreBtn.innerHTML;
				moreBtn.addEventListener("click", function () {
					const heightMoreContent = moreContent.style.maxHeight;
					this.classList.toggle("active");

					if (moreContent.style.maxHeight) {
						moreContent.style.maxHeight = null;
						this.textContent = textBtn;
					} else {
						moreContent.style.maxHeight = moreContent.scrollHeight + "px";
						this.textContent = "Свернуть";
					}
				});
			}
		}
	});
	/*  end btn more  */

	/* yandex map */
	const map = document.querySelectorAll("#map");
	if (map.length > 0) {
		function onEntryMap(e) {
			e.forEach((e) => {
				e.isIntersecting && loadMap() && initMap();
			});
		}
		let options = {
				threshold: [0.5],
			},
			observer = new IntersectionObserver(onEntryMap, options);
		for (let e of map) observer.observe(e);
	}
	function loadMap() {
		if (!document.querySelector('[src="https://api-maps.yandex.ru/2.1/?lang=ru_RU"]')) {
			const script = document.createElement("script");
			script.type = "text/javascript";
			script.src = "https://api-maps.yandex.ru/2.1/?lang=ru_RU";
			script.onload = initMap;
			document.head.appendChild(script);
		}
	}
	function initMap() {
		ymaps.ready(function () {
			const myMap = new ymaps.Map("map", {
				//center: [<?= $current_catalogue['Coordinates'] ?>],
				center: [55.76246375386513, 37.607933426608554],
				zoom: 15,
				controls: [],
			});
			const myPlacemark = new ymaps.Placemark(
				//  [<?= $current_catalogue['Coordinates'] ?>],
				//  {
				//    hintContent: 'г. <?= $current_catalogue['Catalogue_Name'] ?>, <?= $current_catalogue['address'] ?>]',
				//   balloonContent: 'г. <?= $current_catalogue['Catalogue_Name'] ?>, <?= $current_catalogue['address'] ?>'
				//  },
				[55.76246375386513, 37.607933426608554],
				{
					hintContent: "г. Москва, Тверская ул., 15",
					balloonContent: "г. Москва, Тверская ул., 15",
				},
			);
			myMap.geoObjects.add(myPlacemark);
			myMap.behaviors.disable(["scrollZoom"]);
		});
	}
	/* end yandex map */

	/* navigation */

	const articleNavigation = document.querySelector(".navigation");
	if (articleNavigation) {
		const jsScrollBlockList = document.querySelectorAll(".text-block h1, .text-block h2, .text-block h3, .text-block h4");

		if (jsScrollBlockList.length > 0) {
			for (let i = 0; i < jsScrollBlockList.length; i += 1) {
				const jsScrollBlock = jsScrollBlockList[i];
				const titleBlock = jsScrollBlock.textContent;
				const articleNavigationList = document.querySelector(".navigation__list");
				const articleNavigationItem = document.createElement("li");
				const articleNavigationLink = document.createElement("a");
				if (jsScrollBlock.tagName == "H1") {
					articleNavigationItem.classList.add("nav-title-h1");
				}
				articleNavigationItem.classList.add("navigation__item");
				if (jsScrollBlock.tagName == "H2") {
					articleNavigationItem.classList.add("nav-title-h2");
				} else if (jsScrollBlock.tagName == "H3") {
					articleNavigationItem.classList.add("nav-title-h3");
				} else if (jsScrollBlock.tagName == "H4") {
					articleNavigationItem.classList.add("nav-title-h4");
				} else if (jsScrollBlock.tagName == "H5") {
					articleNavigationItem.classList.add("nav-title-h5");
				} else if (jsScrollBlock.tagName == "H6") {
					articleNavigationItem.classList.add("nav-title-h6");
				}
				articleNavigationLink.classList.add("navigation__link");
				jsScrollBlock.setAttribute("id", `${i}`);
				articleNavigationLink.setAttribute("href", `$${i}`);
				articleNavigationLink.textContent = " " + titleBlock;
				articleNavigationItem.append(articleNavigationLink);
				articleNavigationList.append(articleNavigationItem);
			}
			document.querySelectorAll('a[href^="$"').forEach((link) => {
				link.addEventListener("click", function (e) {
					e.preventDefault();
					let href = this.getAttribute("href").substring(1);
					const scrollTarget = document.getElementById(href);
					const topOffset = 280;
					const elementPosition = scrollTarget.getBoundingClientRect().top;
					const offsetPosition = elementPosition - topOffset;
					window.scrollBy({
						top: offsetPosition,
						behavior: "smooth",
					});
				});
			});
		} else {
			if (articleNavigation.querySelector(".navigation")) {
				articleNavigation.querySelector(".navigation").remove();
			}
		}
	}
	/* end navigation */

	/* Звездочки Поставить оценку на странице врача */
	(function () {
		var form = document.querySelector(".doctor-review-form__form");
		if (!form) return;
		var stars = form.querySelectorAll(".doctor-review-form__star");
		var ratingInput = form.querySelector(".doctor-review-form__rating-value");
		function setRating(value) {
			ratingInput.value = value;
			stars.forEach(function (star) {
				var v = parseInt(star.getAttribute("data-value"), 10);
				star.classList.toggle("filled", v <= value);
			});
		}
		stars.forEach(function (star) {
			star.addEventListener("click", function () {
				setRating(parseInt(this.getAttribute("data-value"), 10));
			});
			star.addEventListener("mouseenter", function () {
				var v = parseInt(this.getAttribute("data-value"), 10);
				stars.forEach(function (s) {
					var sv = parseInt(s.getAttribute("data-value"), 10);
					s.classList.toggle("active", sv <= v);
				});
			});
			star.addEventListener("mouseleave", function () {
				stars.forEach(function (s) {
					s.classList.remove("active");
				});
			});
		});
	})();
	/* end Звездочки Поставить оценку на странице врача */

	/* Калькулятор — селектор/экспандер */
	const calcSelects = document.querySelectorAll(".calc-select");
	calcSelects?.forEach((calcSelect) => {
		const calcTrigger = calcSelect.querySelector(".calc-select__trigger");
		const calcValue = calcSelect.querySelector(".calc-select__value");
		const calcOptions = calcSelect.querySelectorAll(".calc-select__dropdown li");

		if (calcTrigger && calcValue) {
			calcTrigger.addEventListener("click", (e) => {
				e.stopPropagation();
				const isOpen = calcSelect.hasAttribute("data-open");
				if (isOpen) {
					calcSelect.removeAttribute("data-open");
					calcTrigger.setAttribute("aria-expanded", "false");
				} else {
					calcSelect.setAttribute("data-open", "");
					calcTrigger.setAttribute("aria-expanded", "true");
				}
			});

			calcOptions.forEach((opt) => {
				opt.addEventListener("click", (e) => {
					e.stopPropagation();
					calcValue.textContent = opt.textContent;
					calcOptions.forEach((o) => o.removeAttribute("aria-selected"));
					opt.setAttribute("aria-selected", "true");
					calcSelect.removeAttribute("data-open");
					calcTrigger.setAttribute("aria-expanded", "false");
					updateCalc();
				});
			});

			document.addEventListener("click", (e) => {
				if (!calcSelect.contains(e.target)) {
					calcSelect.removeAttribute("data-open");
					calcTrigger.setAttribute("aria-expanded", "false");
				}
			});
		}
	});

	/* Калькулятор — продолжительность */
	const durationInput = document.querySelector(".calc-duration__input");
	const durationUp = document.querySelector(".calc-duration__btn--up");
	const durationDown = document.querySelector(".calc-duration__btn--down");

	if (durationInput && durationUp && durationDown) {
		durationUp.addEventListener("click", () => {
			let durationInputValue = durationInput.value ? durationInput.value : 0;
			const v = Math.min(365, parseInt(durationInputValue, 10) + 1);
			durationInput.value = v;
			updateCalc();
		});
		durationDown.addEventListener("click", () => {
			let durationInputValue = durationInput.value ? durationInput.value : 0;
			const v = Math.max(1, parseInt(durationInputValue, 10) - 1);
			durationInput.value = v;
			updateCalc();
		});
		durationInput.addEventListener("change", updateCalc);
	}

	/* Калькулятор — расчёт */
	const servicePrices = {
		alcoholism: 8000,
		zapoy: 500,
		rehab: 15000,
	};

	const serviceNames = {
		alcoholism: "Лечение алкоголизма",
		zapoy: "Вывод из запоя",
		rehab: "Реабилитация",
	};

	const optionNames = {
		psychologist: "Консультация психолога",
		dropper: "Вторая капельница",
		transport: "Транспортировка в клинику",
		ecg: "ЭКГ и мониторинг",
	};

	function formatPrice(n) {
		return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " P";
	}

	function updateCalc() {
		const selectedOpt = document.querySelector('.calc-select__dropdown li[aria-selected="true"]') || document.querySelector('.calc-select__dropdown li[data-value="zapoy"]');
		const serviceKey = selectedOpt ? selectedOpt.getAttribute("data-value") : "zapoy";
		const days = parseInt(durationInput?.value || 12, 10) || 12;

		let basePrice = 0;
		if (serviceKey === "zapoy") {
			basePrice = servicePrices.zapoy * days;
		} else {
			basePrice = servicePrices[serviceKey] || servicePrices.zapoy * days;
		}

		const items = [{ name: serviceNames[serviceKey] || "Вывод из запоя", price: basePrice }];
		const checkboxes = document.querySelectorAll(".calc-option__input:checked");
		checkboxes.forEach((cb) => {
			const opt = cb.getAttribute("data-option");
			const price = parseInt(cb.getAttribute("data-price"), 10) || 0;
			if (opt && optionNames[opt]) {
				items.push({ name: optionNames[opt], price });
			}
		});

		const total = items.reduce((s, i) => s + i.price, 0);

		const body = document.getElementById("calcDetailsBody");
		const totalEl = document.getElementById("calcTotal");
		const resultEl = document.getElementById("calcResultSum");

		if (body) {
			body.innerHTML = items.map((i) => `<div class="calc-details__item"><span>${i.name}</span><span>${formatPrice(i.price)}</span></div>`).join("");
		}
		if (totalEl) totalEl.textContent = formatPrice(total);
		if (resultEl) resultEl.textContent = formatPrice(total);
	}

	document.querySelectorAll(".calc-option__input")?.forEach((cb) => {
		cb.addEventListener("change", updateCalc);
	});

	const zapoyOpt = document.querySelector('.calc-select__dropdown li[data-value="zapoy"]');
	if (zapoyOpt) zapoyOpt.setAttribute("aria-selected", "true");
	updateCalc();
});
