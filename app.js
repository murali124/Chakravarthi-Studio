import { SITE_CONFIG } from "./site-config.js";

const LANGUAGE_KEY = "cs:language";

const COPY = {
	ta: {
		skipLink: "முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்",
		navPortfolio: "கேலரி",
		nav01: "திருமணம்",
		nav02: "குடும்ப நிகழ்ச்சிகள்",
		nav03: "ஸ்டுடியோ/பிரிண்ட்/ஜெராக்ஸ்",
		nav04: "இ-சேவை மையம்",
		navContact: "தொடர்பு",
		clientLogin: "வாடிக்கையாளர் உள்நுழைவு",
		menuOpen: "மெனு",
		menuClose: "மூடு",
		heroTitle: "ஒரே நம்பகமான பிராண்டில் 2 தனித்த சேவை பிரிவுகள்",
		heroSubtitle: "புகைப்பட சேவைகளும் தமிழ்நாடு இ-சேவை சேவைகளும் தனித்த செயல்முறைகளில் வழங்கப்படுகின்றன.",
		heroTrackPhoto: "புகைப்பட சேவைகள்",
		heroTrackEsevai: "தமிழ்நாடு இ-சேவை சேவைகள்",
		heroIconSubtitle: "Photography Wing . e-Sevai Wing",
		ctaBook: "படப்பிடிப்பை பதிவு செய்யுங்கள்",
		ctaWhatsapp: "வாட்ஸ்அப் விசாரணை",
		portfolioTitle: "போர்ட்ஃபோலியோ கேலரி",
		portfolioSubtitle: "திருமணம், குடும்ப நிகழ்ச்சிகள், கோவில் திருவிழாக்கள் மற்றும் ஸ்டுடியோ பிரேம்கள்.",
		filterAll: "அனைத்தும்",
		filterWeddings: "திருமணம்",
		filterFamily: "குடும்பம்",
		filterTemple: "கோவில்",
		filterStudio: "ஸ்டுடியோ/பிரேம்",
		galleryWedding: "திருமண சிறப்புகள்",
		galleryFamily: "குடும்ப நிகழ்ச்சிகள்",
		galleryTemple: "கோவில் திருவிழா",
		galleryStudio: "ஸ்டுடியோ மற்றும் பிரேம்கள்",
		services01: "01 | திருமண புகைப்படம் & வீடியோ (Wedding Photography & Video)",
		services02: "02 | குடும்ப சுப நிகழ்ச்சிகள் & கோவில் திருவிழாக்கள்",
		services03: "03 | ஸ்டுடியோ, பிரிண்ட் & ஜெராக்ஸ் சேவைகள்",
		services04: "04 | தமிழ்நாடு இ-சேவை மையம் (Tamil Nadu e-Sevai Services)",
		disclaimer: "குறிப்பு: அரசு விண்ணப்பங்கள் அனைத்தும் அங்கீகரிக்கப்பட்ட தமிழ்நாடு இ-சேவை போர்டல்கள் மூலம் மட்டுமே செயலாக்கப்படுகின்றன.",
		quickWhatsapp: "வாட்ஸ்அப் ஆவண பட்டியல்",
		quickCall: "ஆவண பட்டியலுக்கு அழைக்கவும்",
		contactTitle: "தொடர்பு",
		contactSubtitle: "புகைப்பட பதிவு, ஆவண பட்டியல் விசாரணை மற்றும் சேவை விவரங்களுக்கு கால் அல்லது வாட்ஸ்அப் மூலம் தொடர்பு கொள்ளலாம்.",
		contactCallPrefix: "அழைக்கவும்",
		contactWhatsapp: "வாட்ஸ்அப் மூலம் செய்தி அனுப்புங்கள்",
		lightboxClose: "மூடு",
		loginTitle: "வாடிக்கையாளர் உள்நுழைவு",
		loginSubtitle: "Email Magic Link அல்லது Phone OTP ஐ பயன்படுத்தவும்.",
		emailLinkTitle: "Email Magic Link",
		emailLabel: "மின்னஞ்சல்",
		sendLink: "உள்நுழைவு லிங்க் அனுப்பு",
		phoneOtpTitle: "Phone OTP",
		phoneLabel: "தொலைபேசி எண்",
		sendOtp: "OTP அனுப்பு",
		otpLabel: "OTP குறியீடு",
		verifyOtp: "OTP சரிபார்",
		authNote: "டெவலப்பர் குறிப்பு: Firebase Authentication இல் Authorized Domains பகுதியில் உங்கள் டொமைனை சேர்த்து firebase-auth.js கோப்பில் firebaseConfig ஐ சேர்க்கவும்."
		,
		ariaWhatsapp: "வாட்ஸ்அப் விசாரணை திறக்க",
		ariaFilterAll: "அனைத்து கேலரி படங்களையும் காட்டு",
		ariaFilterWeddings: "திருமண கேலரி படங்களை காட்டு",
		ariaFilterFamily: "குடும்ப நிகழ்ச்சி கேலரி படங்களை காட்டு",
		ariaFilterTemple: "கோவில் திருவிழா கேலரி படங்களை காட்டு",
		ariaFilterStudio: "ஸ்டுடியோ மற்றும் பிரேம் கேலரி படங்களை காட்டு",
		ariaLightboxClose: "பட முன்னோட்டத்தை மூடு"
	},
	en: {
		skipLink: "Skip to content",
		navPortfolio: "Gallery",
		nav01: "Weddings",
		nav02: "Family Events",
		nav03: "Studio/Print/Xerox",
		nav04: "e-Sevai Centre",
		navContact: "Contact",
		clientLogin: "Client Login",
		menuOpen: "Menu",
		menuClose: "Close",
		heroTitle: "Two dedicated service wings under one trusted brand",
		heroSubtitle: "Photography services and Tamil Nadu e-Sevai services are handled as separate tracks.",
		heroTrackPhoto: "Photography Services",
		heroTrackEsevai: "Tamil Nadu e-Sevai Services",
		heroIconSubtitle: "Photography Wing . e-Sevai Wing",
		ctaBook: "Book a Shoot",
		ctaWhatsapp: "WhatsApp Inquiry",
		portfolioTitle: "Portfolio Gallery",
		portfolioSubtitle: "Weddings, family events, temple festivals, and studio frames.",
		filterAll: "All",
		filterWeddings: "Weddings",
		filterFamily: "Family Events",
		filterTemple: "Temple Festivals",
		filterStudio: "Studio/Frames",
		galleryWedding: "Wedding Highlights",
		galleryFamily: "Family Events",
		galleryTemple: "Temple Festivals",
		galleryStudio: "Studio and Frames",
		services01: "01 | Wedding Photography & Video",
		services02: "02 | Family Functions & Temple Festivals",
		services03: "03 | Studio, Print & Xerox Services",
		services04: "04 | Tamil Nadu e-Sevai Services",
		disclaimer: "Note: Official government applications are processed only through authorized Tamil Nadu e-Sevai portals.",
		quickWhatsapp: "WhatsApp Checklist",
		quickCall: "Call for Checklist",
		contactTitle: "Contact",
		contactSubtitle: "Bookings, document checklist inquiries, and service details are available on call or WhatsApp.",
		contactCallPrefix: "Call",
		contactWhatsapp: "Message on WhatsApp",
		lightboxClose: "Close",
		loginTitle: "Client Login",
		loginSubtitle: "Use Email Magic Link or Phone OTP.",
		emailLinkTitle: "Email Magic Link",
		emailLabel: "Email",
		sendLink: "Send Login Link",
		phoneOtpTitle: "Phone OTP",
		phoneLabel: "Phone Number",
		sendOtp: "Send OTP",
		otpLabel: "OTP Code",
		verifyOtp: "Verify OTP",
		authNote: "Developer Note: Add your domain in Firebase Authentication - Authorized Domains and paste your firebaseConfig in firebase-auth.js.",
		ariaWhatsapp: "Open WhatsApp inquiry",
		ariaFilterAll: "Show all gallery items",
		ariaFilterWeddings: "Show wedding gallery items",
		ariaFilterFamily: "Show family event gallery items",
		ariaFilterTemple: "Show temple festival gallery items",
		ariaFilterStudio: "Show studio and frame gallery items",
		ariaLightboxClose: "Close image preview"
	}
};

const textBindings = {
	"skip-link": "skipLink",
	"nav-link-portfolio": "navPortfolio",
	"nav-link-01": "nav01",
	"nav-link-02": "nav02",
	"nav-link-03": "nav03",
	"nav-link-04": "nav04",
	"nav-link-contact": "navContact",
	"open-client-login": "clientLogin",
	"hero-title": "heroTitle",
	"hero-subtitle": "heroSubtitle",
	"hero-track-photo": "heroTrackPhoto",
	"hero-track-esevai": "heroTrackEsevai",
	"hero-icon-subtitle": "heroIconSubtitle",
	"cta-book": "ctaBook",
	"cta-whatsapp": "ctaWhatsapp",
	"portfolio-title": "portfolioTitle",
	"portfolio-subtitle": "portfolioSubtitle",
	"filter-all": "filterAll",
	"filter-weddings": "filterWeddings",
	"filter-family": "filterFamily",
	"filter-temple": "filterTemple",
	"filter-studio": "filterStudio",
	"gallery-label-wedding": "galleryWedding",
	"gallery-label-family": "galleryFamily",
	"gallery-label-temple": "galleryTemple",
	"gallery-label-studio": "galleryStudio",
	"services-01-title": "services01",
	"services-02-title": "services02",
	"services-03-title": "services03",
	"services-04-title": "services04",
	"section4-disclaimer": "disclaimer",
	"quick-whatsapp-btn": "quickWhatsapp",
	"quick-call-btn": "quickCall",
	"contact-title": "contactTitle",
	"contact-subtitle": "contactSubtitle",
	"contact-call-prefix": "contactCallPrefix",
	"contact-whatsapp-btn": "contactWhatsapp",
	"lightbox-close": "lightboxClose",
	"client-login-title": "loginTitle",
	"client-login-subtitle": "loginSubtitle",
	"email-link-title": "emailLinkTitle",
	"email-label": "emailLabel",
	"send-link-btn": "sendLink",
	"phone-otp-title": "phoneOtpTitle",
	"phone-label": "phoneLabel",
	"send-otp-btn": "sendOtp",
	"otp-label": "otpLabel",
	"verify-otp-btn": "verifyOtp",
	"auth-note": "authNote"
};

const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");

const clientLoginModal = document.getElementById("client-login-modal");
const openClientLogin = document.getElementById("open-client-login");

const siteNav = document.getElementById("site-nav");
const headerActions = document.querySelector(".header-actions");

let navToggleButton = null;
let currentLanguage = SITE_CONFIG.defaultLanguage;
let previousFocus = null;
let previousModalFocus = null;
let lightboxIndex = -1;

const BASE_REQUIRED_IDS = [
	"site-nav",
	"floating-whatsapp"
];

const GALLERY_REQUIRED_IDS = [
	"gallery-grid",
	"lightbox",
	"lightbox-image"
];

const AUTH_REQUIRED_IDS = [
	"client-login-modal",
	"email-link-form",
	"phone-otp-form",
	"send-otp-btn",
	"verify-otp-btn",
	"auth-status"
];

function safeLocalStorageGet(key) {
	try {
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

function safeLocalStorageSet(key, value) {
	try {
		window.localStorage.setItem(key, value);
	} catch {
		// Ignore storage access failures in private mode or restricted contexts.
	}
}

function setNodeText(id, value) {
	const node = document.getElementById(id);
	if (node) {
		node.textContent = value;
	}
}

function isSupportedLanguage(lang) {
	return SITE_CONFIG.supportedLanguages.includes(lang);
}

function getCopy(lang) {
	return COPY[lang] || COPY[SITE_CONFIG.defaultLanguage] || COPY.ta;
}

function isMobileViewport() {
	return window.matchMedia("(max-width: 699px)").matches;
}

function normalizedSiteUrl() {
	return SITE_CONFIG.siteUrl.endsWith("/")
		? SITE_CONFIG.siteUrl
		: `${SITE_CONFIG.siteUrl}/`;
}

function enforceActionLinksFromConfig() {
	const siteUrl = normalizedSiteUrl();
	const whatsappLink = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
	const phoneLink = `tel:${SITE_CONFIG.phoneE164}`;

	document.querySelectorAll("[data-bind='site-url']").forEach((el) => {
		if (el.tagName === "A") {
			el.setAttribute("href", siteUrl);
		}
	});

	document.querySelectorAll("[data-bind='whatsapp-link']").forEach((el) => {
		if (el.tagName === "A") {
			el.setAttribute("href", whatsappLink);
		}
	});

	document.querySelectorAll("[data-bind='phone-link']").forEach((el) => {
		if (el.tagName === "A") {
			el.setAttribute("href", phoneLink);
		}
	});

	document.querySelectorAll("[data-bind='phone-display']").forEach((el) => {
		el.textContent = SITE_CONFIG.phoneDisplay;
	});
}

function updateAriaLabels(copy) {
	const ctaWhatsapp = document.getElementById("cta-whatsapp");
	const floatingWhatsapp = document.getElementById("floating-whatsapp");
	const filterAll = document.getElementById("filter-all");
	const filterWeddings = document.getElementById("filter-weddings");
	const filterFamily = document.getElementById("filter-family");
	const filterTemple = document.getElementById("filter-temple");
	const filterStudio = document.getElementById("filter-studio");
	const lightboxCloseButton = document.getElementById("lightbox-close");

	if (ctaWhatsapp) {
		ctaWhatsapp.setAttribute("aria-label", copy.ariaWhatsapp);
	}
	if (floatingWhatsapp) {
		floatingWhatsapp.setAttribute("aria-label", copy.ariaWhatsapp);
	}
	if (filterAll) {
		filterAll.setAttribute("aria-label", copy.ariaFilterAll);
	}
	if (filterWeddings) {
		filterWeddings.setAttribute("aria-label", copy.ariaFilterWeddings);
	}
	if (filterFamily) {
		filterFamily.setAttribute("aria-label", copy.ariaFilterFamily);
	}
	if (filterTemple) {
		filterTemple.setAttribute("aria-label", copy.ariaFilterTemple);
	}
	if (filterStudio) {
		filterStudio.setAttribute("aria-label", copy.ariaFilterStudio);
	}
	if (lightboxCloseButton) {
		lightboxCloseButton.setAttribute("aria-label", copy.ariaLightboxClose);
	}
}

function runIntegrationChecks() {
	const requiredIds = [...BASE_REQUIRED_IDS];
	if (document.getElementById("gallery-grid")) {
		requiredIds.push(...GALLERY_REQUIRED_IDS);
	}
	if (document.getElementById("client-login-modal")) {
		requiredIds.push(...AUTH_REQUIRED_IDS);
	}

	const missingIds = requiredIds.filter((id) => !document.getElementById(id));
	if (missingIds.length > 0) {
		console.warn("[Phase6] Missing required element IDs:", missingIds);
	}

	const expectedWhatsapp = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
	const invalidWhatsappLinks = Array.from(document.querySelectorAll("a[data-bind='whatsapp-link']"))
		.filter((a) => a.getAttribute("href") !== expectedWhatsapp)
		.map((a) => a.id || a.className || "unnamed-link");

	if (invalidWhatsappLinks.length > 0) {
		console.warn("[Phase6] WhatsApp links were inconsistent before normalization:", invalidWhatsappLinks);
	}

	const expectedPhone = `tel:${SITE_CONFIG.phoneE164}`;
	const invalidPhoneLinks = Array.from(document.querySelectorAll("a[data-bind='phone-link']"))
		.filter((a) => a.getAttribute("href") !== expectedPhone)
		.map((a) => a.id || a.className || "unnamed-link");

	if (invalidPhoneLinks.length > 0) {
		console.warn("[Phase6] Phone links were inconsistent before normalization:", invalidPhoneLinks);
	}
}

function updateNavToggleLabel() {
	if (!navToggleButton) {
		return;
	}
	const copy = getCopy(currentLanguage);
	const expanded = navToggleButton.getAttribute("aria-expanded") === "true";
	navToggleButton.textContent = expanded ? copy.menuClose : copy.menuOpen;
}

function applyLanguage(lang) {
	if (!isSupportedLanguage(lang)) {
		return;
	}

	const copy = getCopy(lang);
	currentLanguage = lang;
	document.documentElement.lang = lang;

	Object.entries(textBindings).forEach(([id, key]) => {
		if (copy[key]) {
			setNodeText(id, copy[key]);
		}
	});

	enforceActionLinksFromConfig();
	updateAriaLabels(copy);

	langButtons.forEach((button) => {
		const active = button.dataset.lang === lang;
		button.classList.toggle("is-active", active);
		button.setAttribute("aria-pressed", String(active));
	});

	updateNavToggleLabel();
	safeLocalStorageSet(LANGUAGE_KEY, lang);
}

function setupLanguageToggle() {
	const storedLanguage = safeLocalStorageGet(LANGUAGE_KEY);
	const languageToUse = isSupportedLanguage(storedLanguage)
		? storedLanguage
		: SITE_CONFIG.defaultLanguage;

	langButtons.forEach((button) => {
		button.addEventListener("click", () => {
			const { lang } = button.dataset;
			if (lang) {
				applyLanguage(lang);
			}
		});
	});

	applyLanguage(languageToUse);
}

function applyFilter(filterKey) {
	filterButtons.forEach((button) => {
		const active = button.dataset.filter === filterKey;
		button.classList.toggle("is-active", active);
		button.setAttribute("aria-pressed", String(active));
	});

	galleryItems.forEach((item) => {
		const category = item.dataset.category;
		const visible = filterKey === "all" || category === filterKey;
		item.hidden = !visible;
	});
}

function setupGalleryFilters() {
	if (!filterButtons.length || !galleryItems.length) {
		return;
	}

	filterButtons.forEach((button) => {
		button.addEventListener("click", () => {
			const filter = button.dataset.filter || "all";
			applyFilter(filter);
		});
	});

	applyFilter("all");
}

function openLightboxByIndex(index) {
	if (!lightbox || !lightboxImage || !lightboxClose || !galleryCards[index]) {
		return;
	}

	const image = galleryCards[index].querySelector("img");
	if (!image) {
		return;
	}

	previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
	lightboxIndex = index;
	lightboxImage.src = image.currentSrc || image.src;
	lightboxImage.alt = image.alt || "Gallery image";
	lightbox.hidden = false;
	lightbox.setAttribute("aria-hidden", "false");
	document.body.style.overflow = "hidden";
	lightboxClose.focus();
}

function closeLightbox() {
	if (!lightbox || !lightboxImage) {
		return;
	}

	lightbox.hidden = true;
	lightbox.setAttribute("aria-hidden", "true");
	lightboxImage.removeAttribute("src");
	document.body.style.overflow = "";
	lightboxIndex = -1;

	if (previousFocus) {
		previousFocus.focus();
	}
}

function setupLightbox() {
	if (!lightbox || !lightboxImage || !lightboxClose || !galleryCards.length) {
		return;
	}

	galleryCards.forEach((card, index) => {
		card.addEventListener("click", () => openLightboxByIndex(index));
	});

	lightboxClose.addEventListener("click", closeLightbox);

	lightbox.addEventListener("click", (event) => {
		if (event.target === lightbox) {
			closeLightbox();
		}
	});
}

function openLoginModal() {
	if (!clientLoginModal) {
		return;
	}

	previousModalFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
	clientLoginModal.hidden = false;
	document.body.style.overflow = "hidden";

	const firstField = document.getElementById("client-email");
	if (firstField) {
		firstField.focus();
	}
}

function closeLoginModal() {
	if (!clientLoginModal) {
		return;
	}

	clientLoginModal.hidden = true;
	document.body.style.overflow = "";

	if (previousModalFocus) {
		previousModalFocus.focus();
	}
}

function setupLoginModal() {
	if (!clientLoginModal || !openClientLogin) {
		return;
	}

	openClientLogin.addEventListener("click", openLoginModal);

	clientLoginModal.querySelectorAll("[data-close-modal='true']").forEach((node) => {
		node.addEventListener("click", closeLoginModal);
	});
}

function syncNavStateOnViewport() {
	if (!siteNav || !navToggleButton) {
		return;
	}

	if (isMobileViewport()) {
		const expanded = navToggleButton.getAttribute("aria-expanded") === "true";
		siteNav.hidden = !expanded;
		siteNav.setAttribute("aria-hidden", String(!expanded));
	} else {
		siteNav.hidden = false;
		siteNav.removeAttribute("aria-hidden");
		navToggleButton.setAttribute("aria-expanded", "false");
	}

	updateNavToggleLabel();
}

function setupMobileNavigation() {
	if (!siteNav || !headerActions) {
		return;
	}

	navToggleButton = document.createElement("button");
	navToggleButton.type = "button";
	navToggleButton.id = "mobile-nav-toggle";
	navToggleButton.className = "btn btn-outline nav-toggle";
	navToggleButton.setAttribute("aria-controls", "site-nav");
	navToggleButton.setAttribute("aria-expanded", "false");

	headerActions.insertBefore(navToggleButton, headerActions.firstChild);

	navToggleButton.addEventListener("click", () => {
		const currentlyExpanded = navToggleButton.getAttribute("aria-expanded") === "true";
		navToggleButton.setAttribute("aria-expanded", String(!currentlyExpanded));
		syncNavStateOnViewport();
	});

	siteNav.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => {
			if (!isMobileViewport() || !navToggleButton) {
				return;
			}
			navToggleButton.setAttribute("aria-expanded", "false");
			syncNavStateOnViewport();
		});
	});

	window.addEventListener("resize", syncNavStateOnViewport);
	syncNavStateOnViewport();
}

function setupGlobalKeyboardShortcuts() {
	document.addEventListener("keydown", (event) => {
		const isLightboxOpen = lightbox && !lightbox.hidden;
		const isModalOpen = clientLoginModal && !clientLoginModal.hidden;

		if (event.key === "Escape") {
			if (isLightboxOpen) {
				closeLightbox();
			}
			if (isModalOpen) {
				closeLoginModal();
			}
			return;
		}

		if (!isLightboxOpen) {
			return;
		}

		if (event.key === "ArrowRight") {
			event.preventDefault();
			const next = (lightboxIndex + 1) % galleryCards.length;
			openLightboxByIndex(next);
		}

		if (event.key === "ArrowLeft") {
			event.preventDefault();
			const prev = (lightboxIndex - 1 + galleryCards.length) % galleryCards.length;
			openLightboxByIndex(prev);
		}
	});
}

setupMobileNavigation();
setupLanguageToggle();
setupGalleryFilters();
setupLightbox();
setupLoginModal();
setupGlobalKeyboardShortcuts();
runIntegrationChecks();
