// @ts-check

/*!
 * Mayterial Me Swift (v1.0)
 * Created by Maylan @ frizzy-cmd on GitHub
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Keep this header and attribution intact when copying or modifying.
 */

document.addEventListener("DOMContentLoaded", function () {
	var body = document.body;
	var themeSheet = /** @type {HTMLLinkElement | null} */ (document.getElementById("themeSheet"));
	var themeSelect = /** @type {HTMLSelectElement | null} */ (document.getElementById("themeSelect"));
	var btnContrast = /** @type {HTMLButtonElement | null} */ (document.getElementById("contrastBtn"));
	var btnInvert = /** @type {HTMLButtonElement | null} */ (document.getElementById("invertBtn"));
	var btnWidth = /** @type {HTMLButtonElement | null} */ (document.getElementById("widthBtn"));
	var btnCompact = /** @type {HTMLButtonElement | null} */ (document.getElementById("compactBtn"));
	var copyCssBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("copyCssBtn"));
	var resetBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("resetBtn"));
	var sizeRange = /** @type {HTMLInputElement | null} */ (document.getElementById("sizeRange"));
	var lhRange = /** @type {HTMLInputElement | null} */ (document.getElementById("lhRange"));
	var sizeVal = document.getElementById("sizeVal");
	var lhVal = document.getElementById("lhVal");
	var readout = document.getElementById("cssReadout");
	var visitedLink = /** @type {HTMLAnchorElement | null} */ (document.getElementById("visitedLink"));

	var openModalBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("openModalBtn"));
	var closeModalBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("closeModalBtn"));
	var confirmModalBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("confirmModalBtn"));
	var demoModal = /** @type {HTMLDialogElement | null} */ (document.getElementById("demoModal"));

	var storageKey = "mms_theme_sheet";

	/**
	 * @param {string} href
	 */
	function applyTheme(href) {
		if (!href) href = "css/styles.css";
		if (themeSheet) {
			themeSheet.href = href;
		}
		if (themeSelect && themeSelect.value !== href) {
			themeSelect.value = href;
		}
		try {
			localStorage.setItem(storageKey, href);
		} catch (e) {}
		syncState();
	}

	function getReadoutLines() {
		var fs = sizeRange ? sizeRange.value + "px" : "18px";
		var lh = lhRange ? lhRange.value : "1.65";
		var maxW = body.classList.contains("wide-layout") ? "960px" : "68ch";
		var activeTheme = themeSheet ? themeSheet.getAttribute("href") || "css/styles.css" : "css/styles.css";

		return [
			"theme: " + activeTheme + ";",
			"--fs: " + fs + ";",
			"--lh: " + lh + ";",
			"--max-w: " + maxW + ";",
			"high-contrast: " + body.classList.contains("high-contrast") + ";",
			"inverted: " + body.classList.contains("inverted") + ";",
			"compact-ui: " + body.classList.contains("compact-ui") + ";"
		];
	}

	function syncState() {
		var fs = sizeRange ? sizeRange.value + "px" : "18px";
		var lh = lhRange ? lhRange.value : "1.65";

		document.documentElement.style.setProperty("--fs", fs);
		document.documentElement.style.setProperty("--lh", lh);

		if (sizeVal) sizeVal.textContent = fs;
		if (lhVal) lhVal.textContent = lh;

		if (btnContrast) btnContrast.classList.toggle("is-on", body.classList.contains("high-contrast"));
		if (btnInvert) btnInvert.classList.toggle("is-on", body.classList.contains("inverted"));
		if (btnWidth) btnWidth.classList.toggle("is-on", body.classList.contains("wide-layout"));
		if (btnCompact) btnCompact.classList.toggle("is-on", body.classList.contains("compact-ui"));

		if (readout) {
			readout.textContent = getReadoutLines().join("\n");
		}
	}

	/**
	 * @param {HTMLButtonElement | null} btn
	 * @param {string} className
	 */
	function hookToggle(btn, className) {
		if (!btn) return;
		btn.addEventListener("click", function () {
			body.classList.toggle(className);
			syncState();
		});
	}

	// tab switching
	var tabBtns = document.querySelectorAll(".tab-btn");
	var tabPanels = document.querySelectorAll(".tabpanel");

	/**
	 * @param {HTMLButtonElement} activeBtn
	 */
	function selectTab(activeBtn) {
		var targetId = activeBtn.getAttribute("data-tab");
		for (var j = 0; j < tabBtns.length; j++) {
			tabBtns[j].setAttribute("aria-selected", tabBtns[j] === activeBtn ? "true" : "false");
		}
		for (var k = 0; k < tabPanels.length; k++) {
			var panel = /** @type {HTMLElement} */ (tabPanels[k]);
			panel.hidden = panel.id !== targetId;
		}
	}

	for (var i = 0; i < tabBtns.length; i++) {
		var tBtn = /** @type {HTMLButtonElement} */ (tabBtns[i]);
		tBtn.addEventListener("click", function (ev) {
			var cur = /** @type {HTMLButtonElement} */ (ev.currentTarget);
			if (cur) selectTab(cur);
		});
	}

	// modal controls
	if (openModalBtn && demoModal) {
		var oBtn = openModalBtn;
		var dlgOpen = demoModal;
		oBtn.addEventListener("click", function () {
			if (typeof dlgOpen.showModal === "function") {
				dlgOpen.showModal();
			}
		});
	}

	if (closeModalBtn && demoModal) {
		var xBtn = closeModalBtn;
		var dlgClose = demoModal;
		xBtn.addEventListener("click", function () {
			dlgClose.close();
		});
	}

	if (confirmModalBtn && demoModal) {
		var okBtn = confirmModalBtn;
		var dlgOk = demoModal;
		okBtn.addEventListener("click", function () {
			dlgOk.close();
		});
	}

	if (themeSelect) {
		themeSelect.addEventListener("change", function () {
			if (!themeSelect) return;
			applyTheme(themeSelect.value);
		});
	}

	hookToggle(btnContrast, "high-contrast");
	hookToggle(btnInvert, "inverted");
	hookToggle(btnWidth, "wide-layout");
	hookToggle(btnCompact, "compact-ui");

	if (sizeRange) sizeRange.addEventListener("input", syncState);
	if (lhRange) lhRange.addEventListener("input", syncState);

	if (visitedLink) {
		var vLink = visitedLink;
		vLink.addEventListener("click", function () {
			vLink.style.color = "var(--visited)";
		});
	}

	if (copyCssBtn) {
		var cBtn = copyCssBtn;
		cBtn.addEventListener("click", function () {
			var text = getReadoutLines().join("\n");
			if (navigator.clipboard && navigator.clipboard.writeText) {
				navigator.clipboard.writeText(text).catch(function () {});
			}
			cBtn.textContent = "Copied!";
			window.setTimeout(function () {
				cBtn.textContent = "Copy vars";
			}, 1200);
		});
	}

	if (resetBtn) {
		resetBtn.addEventListener("click", function () {
			body.classList.remove("high-contrast", "inverted", "wide-layout", "compact-ui");
			document.documentElement.style.removeProperty("--fs");
			document.documentElement.style.removeProperty("--lh");
			if (sizeRange) sizeRange.value = "18";
			if (lhRange) lhRange.value = "1.65";
			applyTheme("css/styles.css");
		});
	}

	var saved = "";
	try {
		saved = localStorage.getItem(storageKey) || "";
	} catch (e) {}

	if (saved) {
		applyTheme(saved);
	} else {
		syncState();
	}
});