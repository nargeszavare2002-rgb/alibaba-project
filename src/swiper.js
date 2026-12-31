const servicesSwiper = new Swiper(".services-swiper", {
  slidesPerView: 11.9,
  spaceBetween: 0,
  slidesOffsetAfter: 0,
  direction: "horizontal",
  loop: false,
  grabCursor: false,
  freeMode: {
    enabled: true,
    momentum: true,
    momentumRatio: 1,
    momentumVelocityRatio: 1,
  },
});
const servicesContainer = document.querySelector(".services-swiper");
const prevBtn = servicesContainer.querySelector(".services-prev");
const nextBtn = servicesContainer.querySelector(".services-next");
const serviceCards = document.querySelectorAll(".service-icon-card");
serviceCards.forEach((card) => {
  card.addEventListener("pointerenter", () => {
    card.classList.add("is-hovered");
  });
  card.addEventListener("pointermove", (event) => {
    const { left, top } = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${event.clientX - left}px`);
    card.style.setProperty("--mouse-y", `${event.clientY - top}px`);
  });
  card.addEventListener("pointerleave", () => {
    card.classList.remove("is-hovered");
  });
});
function getCurrentSlideIndex() {
  const currentPosition = Math.abs(servicesSwiper.getTranslate());
  const index = servicesSwiper.slidesGrid.findIndex(
    (position) => position >= currentPosition,
  );
  return index === -1 ? servicesSwiper.slides.length - 1 : index;
}
function navigateServices(direction) {
  const currentIndex = getCurrentSlideIndex();
  const lastIndex = servicesSwiper.slides.length - 1;
  const targetIndex =
    direction === "next"
      ? Math.max(currentIndex - 3, 0)
      : Math.min(currentIndex + 3, lastIndex);
  servicesSwiper.slideTo(targetIndex, 400);
}
prevBtn.addEventListener("click", () => {
  navigateServices("prev");
});
nextBtn.addEventListener("click", () => {
  navigateServices("next");
});
function updateServicesArrows() {
  const { isBeginning, isEnd } = servicesSwiper;
  nextBtn.style.visibility = isBeginning ? "hidden" : "visible";
  prevBtn.style.visibility = isEnd ? "hidden" : "visible";
  servicesContainer.classList.toggle("at-beginning", isBeginning);
  servicesContainer.classList.toggle("at-end", isEnd);
}
servicesSwiper.on("slideChange", updateServicesArrows);
servicesSwiper.on("setTranslate", updateServicesArrows);
servicesSwiper.on("transitionEnd", updateServicesArrows);
servicesSwiper.on("touchEnd", updateServicesArrows);
updateServicesArrows();
const navigationButtons = [prevBtn, nextBtn];
navigationButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const { top, width, height } = button.getBoundingClientRect();
    const y = event.clientY - top;
    const radius = Math.max(
      Math.hypot(width, y),
      Math.hypot(width, height - y),
    );
    button.style.setProperty("--ripple-y", `${y}px`);
    button.style.setProperty("--ripple-size", `${radius * 2}px`);
    button.classList.remove("ripple");
    void button.offsetWidth;
    button.classList.add("ripple");
  });
  button.addEventListener("animationend", (event) => {
    if (event.animationName === "button-ripple") {
      button.classList.remove("ripple");
    }
  });
});
const promoSwiper = new Swiper(".promo-swiper", {
  slidesPerView: "auto",
  slidesPerGroup: 1,
  spaceBetween: 32,
  loop: true,
  grabCursor: true,
  touchEventsTarget: "container",
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".promo-pagination",
    clickable: true,
  },
});
