document.documentElement.classList.add("js");

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const mobileNavigation = window.matchMedia("(max-width: 1100px)");

function setNavigationOpen(isOpen, restoreFocus = false) {
	document.body.classList.toggle("menu-open", isOpen);
	navToggle?.setAttribute("aria-expanded", String(isOpen));
	navToggle?.setAttribute(
		"aria-label",
		isOpen ? "Close navigation" : "Open navigation",
	);
	if (restoreFocus) navToggle?.focus();
}

navToggle?.addEventListener("click", () => {
	setNavigationOpen(!document.body.classList.contains("menu-open"));
});

navLinks?.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", () => setNavigationOpen(false));
});

document.addEventListener("keydown", (event) => {
	if (!document.body.classList.contains("menu-open")) return;
	if (event.key === "Escape") {
		setNavigationOpen(false, true);
		return;
	}
	// The expanded mobile menu covers the page; keep keyboard focus inside it.
	if (event.key === "Tab" && mobileNavigation.matches) {
		const lastLink = navLinks?.querySelector("li:last-child a");
		if (event.shiftKey && document.activeElement === navToggle) {
			event.preventDefault();
			lastLink?.focus();
		} else if (!event.shiftKey && document.activeElement === lastLink) {
			event.preventDefault();
			navToggle?.focus();
		}
	}
});
mobileNavigation.addEventListener("change", () => setNavigationOpen(false));

// Dismiss the expanded menu when clicking outside navigation.
document.addEventListener("pointerdown", (event) => {
	if (document.body.classList.contains("menu-open") && !event.target.closest(".site-nav")) {
		setNavigationOpen(false);
	}
});

document.querySelectorAll("[data-current-year]").forEach((element) => {
	element.textContent = String(new Date().getFullYear());
});
