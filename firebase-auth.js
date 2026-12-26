import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
	getAuth,
	setPersistence,
	browserLocalPersistence,
	sendSignInLinkToEmail,
	isSignInWithEmailLink,
	signInWithEmailLink,
	RecaptchaVerifier,
	signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { SITE_CONFIG } from "./site-config.js";

const EMAIL_STORAGE_KEY = "cs:pending-email";

// TODO: Replace all placeholder values with your Firebase project config.
// You can find this in Firebase Console -> Project Settings -> General -> Your apps.
const firebaseConfig = {
	apiKey: "YOUR_API_KEY",
	authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
	projectId: "YOUR_PROJECT_ID",
	storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
	messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
	appId: "YOUR_APP_ID"
};

let auth = null;
let recaptchaVerifier = null;
let confirmationResult = null;

const emailForm = document.getElementById("email-link-form");
const emailInput = document.getElementById("client-email");
const sendLinkButton = document.getElementById("send-link-btn");

const phoneInput = document.getElementById("client-phone");
const otpInput = document.getElementById("otp-code");
const sendOtpButton = document.getElementById("send-otp-btn");
const verifyOtpButton = document.getElementById("verify-otp-btn");

const authStatus = document.getElementById("auth-status");
const openClientLogin = document.getElementById("open-client-login");
const closeClientLogin = document.querySelector("#client-login-modal [data-close-modal='true']");
const clientLoginModal = document.getElementById("client-login-modal");

function safeLocalStorageSet(key, value) {
	try {
		window.localStorage.setItem(key, value);
	} catch {
		// Ignore storage access failures in restricted browser modes.
	}
}

function safeLocalStorageGet(key) {
	try {
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

function safeLocalStorageRemove(key) {
	try {
		window.localStorage.removeItem(key);
	} catch {
		// Ignore storage access failures in restricted browser modes.
	}
}

function setStatus(message, kind = "info") {
	if (!authStatus) {
		return;
	}

	authStatus.textContent = message;
	authStatus.style.color = kind === "error" ? "var(--danger)" : "var(--ok)";
}

function looksLikePlaceholder(value) {
	return typeof value === "string" && value.startsWith("YOUR_");
}

function hasValidFirebaseConfig() {
	const requiredKeys = [
		"apiKey",
		"authDomain",
		"projectId",
		"appId"
	];

	return requiredKeys.every((key) => {
		const value = firebaseConfig[key];
		return typeof value === "string" && value.trim() !== "" && !looksLikePlaceholder(value);
	});
}

function getEmailActionCodeSettings() {
	const redirectUrl = SITE_CONFIG.siteUrl.endsWith("/")
		? SITE_CONFIG.siteUrl
		: `${SITE_CONFIG.siteUrl}/`;

	return {
		url: redirectUrl,
		handleCodeInApp: true
	};
}

function mapFirebaseError(error) {
	const code = error?.code || "";
	if (code.includes("auth/invalid-email")) {
		return "Please enter a valid email address.";
	}
	if (code.includes("auth/unauthorized-domain")) {
		return "This domain is not authorized. Add your .in domain in Firebase Authentication -> Authorized Domains.";
	}
	if (code.includes("auth/invalid-phone-number")) {
		return "Please enter a valid phone number in +91XXXXXXXXXX format.";
	}
	if (code.includes("auth/invalid-verification-code")) {
		return "Invalid OTP code. Please check and try again.";
	}
	if (code.includes("auth/code-expired")) {
		return "OTP expired. Request a new OTP and try again.";
	}
	if (code.includes("auth/too-many-requests")) {
		return "Too many attempts. Please wait and try again.";
	}
	if (code.includes("auth/missing-phone-number")) {
		return "Phone number is required to send OTP.";
	}
	return error?.message || "Authentication failed. Please try again.";
}

function disableAuthUi(disabled) {
	if (emailInput) {
		emailInput.disabled = disabled;
	}
	if (sendLinkButton) {
		sendLinkButton.disabled = disabled;
	}
	if (phoneInput) {
		phoneInput.disabled = disabled;
	}
	if (otpInput) {
		otpInput.disabled = disabled;
	}
	if (sendOtpButton) {
		sendOtpButton.disabled = disabled;
	}
	if (verifyOtpButton) {
		verifyOtpButton.disabled = disabled;
	}
}

async function ensureRecaptchaVerifier() {
	if (!auth) {
		throw new Error("Auth is not initialized.");
	}

	if (recaptchaVerifier) {
		return recaptchaVerifier;
	}

	recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
		size: "normal"
	});

	await recaptchaVerifier.render();
	return recaptchaVerifier;
}

function resetRecaptchaVerifier() {
	if (recaptchaVerifier) {
		recaptchaVerifier.clear();
		recaptchaVerifier = null;
	}
}

async function handleEmailLinkSend(event) {
	event.preventDefault();
	if (!auth || !emailInput) {
		return;
	}

	const email = emailInput.value.trim();
	if (!email) {
		setStatus("Email is required.", "error");
		return;
	}

	setStatus("Sending secure sign-in link...");

	try {
		const actionCodeSettings = getEmailActionCodeSettings();
		await sendSignInLinkToEmail(auth, email, actionCodeSettings);
		safeLocalStorageSet(EMAIL_STORAGE_KEY, email);
		setStatus("Login link sent. Please check your email inbox and spam folder.");
		emailForm?.reset();
	} catch (error) {
		setStatus(mapFirebaseError(error), "error");
	}
}

async function completeEmailLinkSignInIfNeeded() {
	if (!auth) {
		return;
	}

	const currentUrl = window.location.href;
	if (!isSignInWithEmailLink(auth, currentUrl)) {
		return;
	}

	const storedEmail = safeLocalStorageGet(EMAIL_STORAGE_KEY);
	const email = storedEmail || window.prompt("Confirm your email to complete sign-in:") || "";

	if (!email) {
		setStatus("Email confirmation was cancelled.", "error");
		return;
	}

	setStatus("Completing sign-in...");

	try {
		await signInWithEmailLink(auth, email, currentUrl);
		safeLocalStorageRemove(EMAIL_STORAGE_KEY);
		setStatus("Signed in successfully with Email Magic Link.");

		const cleanUrl = new URL(window.location.href);
		["apiKey", "mode", "oobCode", "lang", "continueUrl"].forEach((key) => cleanUrl.searchParams.delete(key));
		window.history.replaceState({}, "", `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
	} catch (error) {
		setStatus(mapFirebaseError(error), "error");
	}
}

async function handleSendOtp() {
	if (!auth || !phoneInput) {
		return;
	}

	const phoneNumber = phoneInput.value.trim();
	if (!phoneNumber) {
		setStatus("Phone number is required.", "error");
		return;
	}

	setStatus("Sending OTP...");

	try {
		const verifier = await ensureRecaptchaVerifier();
		confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, verifier);
		setStatus("OTP sent successfully. Enter the code to continue.");
	} catch (error) {
		setStatus(mapFirebaseError(error), "error");
		resetRecaptchaVerifier();
	}
}

async function handleVerifyOtp() {
	const otpCode = otpInput?.value.trim() || "";

	if (!confirmationResult) {
		setStatus("Please send OTP first.", "error");
		return;
	}

	if (!otpCode) {
		setStatus("OTP code is required.", "error");
		return;
	}

	setStatus("Verifying OTP...");

	try {
		await confirmationResult.confirm(otpCode);
		setStatus("Phone verification completed successfully.");
		confirmationResult = null;
		if (otpInput) {
			otpInput.value = "";
		}
	} catch (error) {
		setStatus(mapFirebaseError(error), "error");
	}
}

function setupEventListeners() {
	emailForm?.addEventListener("submit", handleEmailLinkSend);
	sendOtpButton?.addEventListener("click", handleSendOtp);
	verifyOtpButton?.addEventListener("click", handleVerifyOtp);
}

function setupModalHooks() {
	window.clientLoginAuth = {
		open() {
			openClientLogin?.click();
		},
		close() {
			closeClientLogin?.click();
		},
		setStatus
	};
}

async function initAuth() {
	setupModalHooks();

	if (!clientLoginModal) {
		return;
	}

	if (!hasValidFirebaseConfig()) {
		disableAuthUi(true);
		setStatus("Add your Firebase config in firebase-auth.js to enable login.", "error");
		return;
	}

	try {
		const app = initializeApp(firebaseConfig);
		auth = getAuth(app);
		await setPersistence(auth, browserLocalPersistence);
		setupEventListeners();
		await completeEmailLinkSignInIfNeeded();
	} catch (error) {
		disableAuthUi(true);
		setStatus(mapFirebaseError(error), "error");
	}
}

initAuth();
