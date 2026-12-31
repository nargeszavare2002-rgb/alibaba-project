const header = document.querySelector("header");
let lastScrollY = window.scrollY;
window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  if (currentScrollY > 100 && currentScrollY > lastScrollY) {
    header.classList.add("header-hidden");
  } else {
    header.classList.remove("header-hidden");
  }
  lastScrollY = currentScrollY;
});
const tabs = document.querySelectorAll(".tabs");
const indicator = document.querySelector(".tab-indicator");
const tabsContainer = document.querySelector(".tabs-container");
function moveIndicator(tab) {
  if (!tab || !indicator || !tabsContainer) return;
  const text = tab.querySelector("span:last-child");
  if (!text) return;
  const textRect = text.getBoundingClientRect();
  const containerRect = tabsContainer.getBoundingClientRect();
  const center = textRect.left + textRect.width / 2 - containerRect.left;
  indicator.style.left = `${center - 60}px`;
}
tabs.forEach((tab) => {
  tab.addEventListener("click", (event) => {
    event.preventDefault();
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    moveIndicator(tab);
  });
});
moveIndicator(document.querySelector(".tabs.active"));
window.addEventListener("resize", () => {
  moveIndicator(document.querySelector(".tabs.active"));
});
const menuCloseTimers = new WeakMap();
function openMenu(menu) {
  clearTimeout(menuCloseTimers.get(menu));
  menuCloseTimers.delete(menu);
  menu.classList.remove("hidden", "menu-exit");
}
function closeMenu(menu) {
  if (menu.classList.contains("hidden")) return;
  clearTimeout(menuCloseTimers.get(menu));
  menu.classList.remove("menu-exit");
  void menu.offsetWidth;
  menu.classList.add("menu-exit");
  const timer = setTimeout(() => {
    menu.classList.add("hidden");
    menu.classList.remove("menu-exit");
    menuCloseTimers.delete(menu);
  }, 200);
  menuCloseTimers.set(menu, timer);
}
const tripButton = document.querySelector("#tripTypeButton");
const tripMenu = document.querySelector("#tripTypeMenu");
const tripLabel = document.querySelector("#tripTypeLabel");
const tripOptions = document.querySelectorAll(".trip-option");
tripButton.style.width = `${tripButton.offsetWidth}px`;
let tripRippleTimer;
let tripCloseTimer;
function playTripRipple(event) {
  const rect = tripButton.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  tripButton.style.setProperty("--click-x", `${x}px`);
  tripButton.style.setProperty("--click-y", `${y}px`);
  clearTimeout(tripRippleTimer);
  tripButton.classList.remove("ripple-gray", "ripple-white");
  void tripButton.offsetWidth;
  tripButton.classList.add("ripple-gray", "ripple-white");
  tripRippleTimer = setTimeout(() => {
    tripButton.classList.remove("ripple-gray", "ripple-white");
  }, 520);
}
function openTripMenu() {
  clearTimeout(tripCloseTimer);
  tripMenu.classList.remove("hidden", "menu-closing");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      tripMenu.classList.add("menu-open");
    });
  });
  tripButton.classList.add("active");
}
function closeTripMenu() {
  if (tripMenu.classList.contains("hidden")) return;
  clearTimeout(tripCloseTimer);
  tripMenu.classList.remove("menu-open");
  tripMenu.classList.add("menu-closing");
  tripButton.classList.remove("active");
  tripCloseTimer = setTimeout(() => {
    tripMenu.classList.add("hidden");
    tripMenu.classList.remove("menu-closing");
  }, 200);
}
tripButton.addEventListener("click", (event) => {
  playTripRipple(event);
  if (tripMenu.classList.contains("hidden")) {
    openTripMenu();
  } else {
    closeTripMenu();
  }
});
tripOptions.forEach((option) => {
  option.addEventListener("click", () => {
    tripOptions.forEach((item) => {
      item.classList.remove("active");
    });
    option.classList.add("active");
    tripLabel.textContent = option
      .querySelector("span:last-child")
      .textContent.trim();
    const newWidth = tripLabel.scrollWidth + 60;
    tripButton.style.width = `${newWidth}px`;
    updateReturnDateState();
    closeTripMenu();
    console.log(option.dataset.value);
  });
});
const returnDate = document.querySelector(".return-date");
const returnDateInput = document.querySelector("#returnDate");
function updateReturnDateState() {
  const isOneWay = tripLabel.textContent.trim() === "یک طرفه";
  returnDate.classList.toggle("disabled", isOneWay);
  returnDateInput.disabled = isOneWay;
  if (isOneWay) {
    returnDateInput.value = "";
  }
}
updateReturnDateState();
returnDate.addEventListener("click", () => {
  if (!returnDateInput.disabled) return;
  const roundTripOption = document.querySelector(
    '.trip-option[data-value="roundtrip"]',
  );
  roundTripOption.click();
  returnDateInput.focus();
});
const searchBox = document.querySelector(".search-box");
function scrollToSearchBoxIfNeeded() {
  const boxPosition = searchBox.getBoundingClientRect();
  if (boxPosition.top > 0) {
    window.scrollTo({
      top: window.scrollY + boxPosition.top,
      behavior: "smooth",
    });
  }
}
const cityInputs = document.querySelectorAll(".city-input");
const origin = document.querySelector("#origin");
const destination = document.querySelector("#destination");
let validationAttempted = false;
cityInputs.forEach((group) => {
  const input = group.querySelector("input");
  const menu = group.querySelector(".city-menu");
  const options = group.querySelectorAll(".city-option");
  const scrollArea = menu.querySelector(".city-options");
  input.addEventListener("focus", () => {
    document.querySelectorAll(".city-menu").forEach((item) => {
      if (item !== menu) {
        closeMenu(item);
      }
    });
    openMenu(menu);
    requestAnimationFrame(() => {
      scrollArea.scrollTop = 0;
    });
    scrollToSearchBoxIfNeeded();
  });
  options.forEach((option) => {
    option.addEventListener("click", () => {
      input.value = option.querySelector("span").textContent.trim();
      clearFieldError(input);
      closeMenu(menu);
      scrollArea.scrollTop = 0;
    });
  });
});
const swapButton = document.querySelector("#swapCities");
const swapIcon = document.querySelector("#swapIcon");
let rotation = 0;
let swapGrayTimer;
let swapWhiteTimer;
swapButton.addEventListener("click", (event) => {
  const temp = origin.value;
  origin.value = destination.value;
  destination.value = temp;
  if (validationAttempted) {
    validateRequiredFields();
  }
  rotation += 180;
  swapIcon.style.transform = `rotate(${rotation}deg)`;
  const rect = swapButton.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  swapButton.style.setProperty("--click-x", `${x}px`);
  swapButton.style.setProperty("--click-y", `${y}px`);
  clearTimeout(swapGrayTimer);
  clearTimeout(swapWhiteTimer);
  swapButton.classList.remove("gray-wave", "white-wave");
  void swapButton.offsetWidth;
  swapButton.classList.add("gray-wave");
  swapGrayTimer = setTimeout(() => {
    swapButton.classList.add("white-wave");
  }, 150);
  swapWhiteTimer = setTimeout(() => {
    swapButton.classList.remove("gray-wave", "white-wave");
  }, 700);
});
const dateInputs = document.querySelectorAll(".date-input");
dateInputs.forEach((group) => {
  const input = group.querySelector("input");
  input.addEventListener("focus", () => {
    scrollToSearchBoxIfNeeded();
  });
});
const passengerButton = document.querySelector("#passengerButton");
const passengerMenu = document.querySelector("#passengerMenu");
const passengerLabel = document.querySelector("#passengerLabel");
const passengerCounts = {
  adult: 1,
  child: 0,
  infant: 0,
};
const passengerElements = {
  adult: document.querySelector("#adultCount"),
  child: document.querySelector("#childCount"),
  infant: document.querySelector("#infantCount"),
};
const persianNumber = new Intl.NumberFormat("fa-IR");
function updatePassengerCount() {
  const total =
    passengerCounts.adult + passengerCounts.child + passengerCounts.infant;
  passengerLabel.textContent = `${persianNumber.format(total)} مسافر`;
  Object.keys(passengerCounts).forEach((type) => {
    passengerElements[type].textContent = persianNumber.format(
      passengerCounts[type],
    );
    const minusButton = passengerMenu.querySelector(
      `[data-type="${type}"][data-action="minus"]`,
    );
    minusButton.disabled =
      type === "adult"
        ? passengerCounts[type] <= 1
        : passengerCounts[type] <= 0;
  });
}
passengerButton.addEventListener("click", () => {
  scrollToSearchBoxIfNeeded();
  if (passengerMenu.classList.contains("hidden")) {
    openMenu(passengerMenu);
  } else {
    closeMenu(passengerMenu);
  }
});
passengerMenu.addEventListener("click", (event) => {
  const button = event.target.closest(".counter-btn");
  if (!button) return;
  const rect = button.getBoundingClientRect();
  button.style.setProperty("--click-x", `${event.clientX - rect.left}px`);
  button.style.setProperty("--click-y", `${event.clientY - rect.top}px`);
  button.classList.remove("ripple-gray", "ripple-white");
  void button.offsetWidth;
  button.classList.add("ripple-gray");
  setTimeout(() => {
    button.classList.add("ripple-white");
  }, 150);
  setTimeout(() => {
    button.classList.remove("ripple-gray", "ripple-white");
  }, 500);
  const type = button.dataset.type;
  const action = button.dataset.action;
  if (action === "plus") {
    passengerCounts[type]++;
  } else if (action === "minus") {
    const minimum = type === "adult" ? 1 : 0;
    passengerCounts[type] = Math.max(minimum, passengerCounts[type] - 1);
  }
  updatePassengerCount();
});
updatePassengerCount();
const searchButton = document.querySelector("#searchButton");
const requiredFields = [
  {
    input: origin,
    message: "مبدا را انتخاب کنید",
  },
  {
    input: destination,
    message: "مقصد را انتخاب کنید",
  },
  {
    input: document.querySelector("#departureDate"),
    message: "تاریخ رفت را انتخاب کنید.",
  },
];
const cityBox = document.querySelector(".city-input").parentElement;
function showFieldError(input, message) {
  const wrapper = input.closest(".city-input, .date-input");
  const label = wrapper.querySelector(".floating-label");
  wrapper.classList.add("field-error");
  if (input.id === "origin") {
    cityBox.classList.add("origin-error");
  }
  if (input.id === "destination") {
    cityBox.classList.add("destination-error");
  }
  label.classList.add("!text-red-500");
  input.classList.add("!text-red-500");
  let error = wrapper.querySelector(".field-error-message");
  if (!error) {
    error = document.createElement("span");
    error.className =
      "field-error-message absolute top-full right-3 mt-1 text-[11px] text-red-500 whitespace-nowrap z-20";
    wrapper.appendChild(error);
  }
  error.textContent = message;
  wrapper.classList.add("!border-red-500");
}
function clearFieldError(input) {
  const wrapper = input.closest(".city-input, .date-input");
  const label = wrapper.querySelector(".floating-label");
  const error = wrapper.querySelector(".field-error-message");
  wrapper.classList.remove("field-error");
  label.classList.remove("!text-red-500");
  input.classList.remove("!text-red-500");
  error?.remove();
  wrapper.classList.remove("!border-red-500");
  if (input.id === "origin") {
    cityBox.classList.remove("origin-error");
  }
  if (input.id === "destination") {
    cityBox.classList.remove("destination-error");
  }
}
function validateRequiredFields() {
  let hasError = false;
  requiredFields.forEach(({ input, message }) => {
    if (!input.value.trim()) {
      showFieldError(input, message);
      hasError = true;
    } else {
      clearFieldError(input);
    }
  });
  return !hasError;
}
requiredFields.forEach(({ input }) => {
  ["input", "change"].forEach((eventName) => {
    input.addEventListener(eventName, () => {
      if (input.value.trim()) {
        clearFieldError(input);
      }
    });
  });
});
searchButton.addEventListener("click", (event) => {
  scrollToSearchBoxIfNeeded();
  const rect = searchButton.getBoundingClientRect();
  searchButton.style.setProperty("--click-x", `${event.clientX - rect.left}px`);
  searchButton.style.setProperty("--click-y", `${event.clientY - rect.top}px`);
  searchButton.classList.remove("ripple-gray", "ripple-yellow");
  void searchButton.offsetWidth;
  searchButton.classList.add("ripple-gray");
  setTimeout(() => {
    searchButton.classList.add("ripple-yellow");
  }, 180);
  setTimeout(() => {
    searchButton.classList.remove("ripple-gray", "ripple-yellow");
  }, 550);
  searchButton.classList.remove("search-press");
  void searchButton.offsetWidth;
  searchButton.classList.add("search-press");
  validationAttempted = true;
  const isValid = validateRequiredFields();
  if (!isValid) return;
  console.log("اطلاعات برای جستجو معتبر است");
});
searchButton.addEventListener("animationend", (event) => {
  if (event.animationName === "search-press") {
    searchButton.classList.remove("search-press");
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".trip-dropdown")) {
    closeTripMenu();
  }
  if (!event.target.closest(".city-input")) {
    document.querySelectorAll(".city-menu").forEach((menu) => {
      closeMenu(menu);
    });
  }
  if (!event.target.closest(".passenger-dropdown")) {
    closeMenu(passengerMenu);
  }
});
document
  .querySelectorAll(".menu-item:has(.dropdown-animation)")
  .forEach((item) => {
    item.addEventListener("mouseenter", () => {
      closeTripMenu();
    });
  });
const revealElements = document.querySelectorAll("[data-reveal]");
const revealClasses = {
  up: "translate-y-6",
  right: "translate-x-8",
  scale: "scale-75",
};
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const element = entry.target;
      const animation = element.dataset.reveal;
      const animationClass = revealClasses[animation];
      element.classList.toggle("opacity-0", !entry.isIntersecting);
      if (animationClass) {
        element.classList.toggle(animationClass, !entry.isIntersecting);
      }
    });
  },
  {
    threshold: 0.2,
  },
);
revealElements.forEach((element) => {
  revealObserver.observe(element);
});
const appPhones = document.querySelector("#app-phones");
const backPhone = document.querySelector(".app-phone-back");
const frontPhone = document.querySelector(".app-phone-front");
const phoneAnimationSettings = {
  start: 150,
  duration: 200,
  verticalDistance: 65,
  horizontalDuration: 0.65,
  fadeDistance: 85,
};
const initialBackRect = backPhone.getBoundingClientRect();
const initialFrontRect = frontPhone.getBoundingClientRect();
const hideDistance = initialFrontRect.right - initialBackRect.right;
let ticking = false;
const smooth = (value) => value * value * (3 - 2 * value);
function updatePhonesScroll() {
  const sectionRect = appPhones.getBoundingClientRect();
  const { start, duration } = phoneAnimationSettings;
  const progress = Math.max(
    0,
    Math.min(1, (start - sectionRect.top) / duration),
  );
  const verticalProgress = smooth(progress);
  const verticalMove =
    phoneAnimationSettings.verticalDistance * verticalProgress;
  backPhone.style.setProperty("--scroll-y", `${verticalMove}px`);
  frontPhone.style.setProperty("--scroll-y", `${verticalMove}px`);
  const backProgress = smooth(
    Math.min(progress / phoneAnimationSettings.horizontalDuration, 1),
  );
  const horizontalMove = hideDistance * backProgress;
  backPhone.style.setProperty("--scroll-x", `${horizontalMove}px`);
  const totalDistance = Math.abs(hideDistance);
  const movedDistance = Math.abs(horizontalMove);
  const remainingDistance = totalDistance - movedDistance;
  const fadeProgress = smooth(
    Math.max(
      0,
      Math.min(
        1,
        (phoneAnimationSettings.fadeDistance - remainingDistance) /
          phoneAnimationSettings.fadeDistance,
      ),
    ),
  );
  backPhone.style.setProperty("--scroll-opacity", 1 - fadeProgress);
  ticking = false;
}
function requestPhoneUpdate() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(updatePhonesScroll);
}
window.addEventListener("scroll", requestPhoneUpdate, { passive: true });
window.addEventListener("resize", requestPhoneUpdate);
updatePhonesScroll();
const accordionTriggers = document.querySelectorAll(".accordion-trigger");
accordionTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const panel = document.getElementById(
      trigger.getAttribute("aria-controls"),
    );
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    accordionTriggers.forEach((item) => {
      const itemPanel = document.getElementById(
        item.getAttribute("aria-controls"),
      );
      item.setAttribute("aria-expanded", "false");
      itemPanel.classList.remove("is-open");
      itemPanel.setAttribute("aria-hidden", "true");
    });
    if (!isOpen) {
      trigger.setAttribute("aria-expanded", "true");
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
    }
  });
});
const image = document.querySelector(
  'img[src="./banner/baggage-CmvehPN_.webp"]',
);
if (image) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          image.classList.remove("opacity-0", "translate-y-12");
          image.classList.add("opacity-100", "translate-y-0");
        } else if (entry.boundingClientRect.top > 0) {
          image.classList.remove("opacity-100", "translate-y-0");
          image.classList.add("opacity-0", "translate-y-12");
        }
      });
    },
    {
      threshold: 0.2,
    },
  );
  observer.observe(image);
}
const moreButton = document.querySelector("#footer-more-btn");
const extraLinks = document.querySelector("#footer-extra-links");
const extraContent = document.querySelector("#footer-extra-content");
const moreText = document.querySelector("#footer-more-text");
const moreIcon = document.querySelector("#footer-more-icon");
const airportCollapsed = document.querySelector("#airport-collapsed");
moreButton.addEventListener("click", () => {
  const isExpanded = moreButton.getAttribute("aria-expanded") === "true";
  moreButton.setAttribute("aria-expanded", !isExpanded);
  extraLinks.classList.toggle("max-h-5", isExpanded);
  extraLinks.classList.toggle("max-h-40", !isExpanded);
  extraContent.classList.toggle("max-h-0", isExpanded);
  extraContent.classList.toggle("max-h-40", !isExpanded);
  extraContent.classList.toggle("scale-y-0", isExpanded);
  extraContent.classList.toggle("scale-y-100", !isExpanded);
  extraContent.classList.toggle("opacity-0", isExpanded);
  extraContent.classList.toggle("opacity-100", !isExpanded);
  airportCollapsed.style.display = isExpanded ? "inline-flex" : "none";
  moreText.textContent = isExpanded ? "بیشتر" : "کمتر";
  moreIcon.classList.toggle("rotate-180");
  moreIcon.classList.toggle("-translate-y-1", !isExpanded);
  moreButton.classList.toggle("gap-1", !isExpanded);
});
