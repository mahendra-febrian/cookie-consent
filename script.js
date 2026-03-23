const cookieConsent = document.getElementById("cookie-consent");
const cookieConsentCloseBtn = document.getElementById("cookie-consent-close-btn");
const cookieConsentConfirmtBtn = document.getElementById("cookie-consent-confirm-btn"); 

if (localStorage.getItem("cookieConsent")) {
    cookieConsent.style.display = "none";
} else {
    cookieConsentCloseBtn.addEventListener("click", (event) => {
        cookieConsent.style.display = "none";
    })

    cookieConsentConfirmtBtn.addEventListener("click", (event) => {
        localStorage.setItem("cookieConsent", "true");
        cookieConsent.style.display = "none";
    })
}