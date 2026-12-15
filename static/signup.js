let form = document.getElementById("signupForm");
let nameInput = document.getElementById("name");
let codeInput = document.getElementById("code");
let againInput = document.getElementById("again");
let firstInput = document.getElementById("first");
let lastInput = document.getElementById("last");
let mailInput = document.getElementById("mail");

let nameError = document.getElementById("nameError");
let codeError = document.getElementById("codeError");
let againError = document.getElementById("againError");
let firstError = document.getElementById("firstError");
let lastError = document.getElementById("lastError");
let mailError = document.getElementById("mailError");
let note = document.getElementById("note");

function clearAll() {
    if (nameError) nameError.innerText = "";
    if (codeError) codeError.innerText = "";
    if (againError) againError.innerText = "";
    if (firstError) firstError.innerText = "";
    if (lastError) lastError.innerText = "";
    if (mailError) mailError.innerText = "";
    if (note) note.innerText = "";
}

function getNameError(name) {
    if (name == "") return "חובה להזין שם משתמש";
    if (name.length < 4) return "שם משתמש חייב להכיל לפחות 4 תווים";
    if (!/^[A-Za-z0-9]+$/.test(name)) {
        return "שם משתמש יכול להכיל רק אותיות באנגלית ומספרים, בלי רווחים";
    }
    return "";
}

function getCodeError(code) {
    if (code == "") return "חובה להזין סיסמה";
    if (code.length < 6 || code.length > 12) {
        return "סיסמה חייבת להכיל בין 6 ל-12 תווים";
    }
    if (!/^[\x21-\x7E]+$/.test(code)) {
        return "סיסמה יכולה להכיל רק אותיות באנגלית, מספרים ותווים מיוחדים, בלי רווחים";
    }
    if (!/[A-Z]/.test(code)) return "סיסמה חייבת להכיל אות גדולה אחת לפחות";
    if (!/[0-9]/.test(code)) return "סיסמה חייבת להכיל ספרה אחת לפחות";
    if (!/[^A-Za-z0-9]/.test(code)) return "סיסמה חייבת להכיל תו מיוחד אחד לפחות";
    return "";
}

function getAgainError(code, again) {
    if (again == "") return "חובה להזין אימות סיסמה";
    if (again != code) return "אימות הסיסמה לא זהה לסיסמה";
    return "";
}

function getFirstError(first) {
    if (first.length < 2) return "שם פרטי חובה ולפחות 2 תווים";
    return "";
}

function getLastError(last) {
    if (last.length < 2) return "שם משפחה חובה ולפחות 2 תווים";
    return "";
}

function getMailError(mail) {
    if (mail == "") return "חובה להזין דואר אלקטרוני";
    if (!/^[A-Za-z0-9_@.-]+$/.test(mail)) {
        return "דואר אלקטרוני יכול להכיל רק אותיות באנגלית, ספרות, מקף וקו תחתון";
    }
    if (!mail.includes("@") || !mail.includes(".")) {
        return "דואר אלקטרוני חייב להכיל @ ונקודה";
    }
    if (mail.indexOf("@") != mail.lastIndexOf("@")) {
        return "דואר אלקטרוני חייב להכיל @ אחד בלבד";
    }
    if (
        mail.startsWith(".") ||
        mail.endsWith(".") ||
        mail.startsWith("@") ||
        mail.includes("..") ||
        mail.includes("@.")
    ) {
        return "דואר אלקטרוני לא תקין";
    }
    let atIndex = mail.indexOf("@");
    let lastDotIndex = mail.lastIndexOf(".");
    if (lastDotIndex < atIndex || lastDotIndex == mail.length - 1) {
        return "דואר אלקטרוני חייב להכיל נקודה אחרי ה-@";
    }
    return "";
}

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        clearAll();

        let name = nameInput.value;
        let code = codeInput.value;
        let again = againInput.value;
        let first = firstInput.value.trim();
        let last = lastInput.value.trim();
        let mail = mailInput.value.trim();

        let nErr = getNameError(name);
        let cErr = getCodeError(code);
        let aErr = getAgainError(code, again);
        let fErr = getFirstError(first);
        let lErr = getLastError(last);
        let mErr = getMailError(mail);

        if (nameError) nameError.innerText = nErr;
        if (codeError) codeError.innerText = cErr;
        if (againError) againError.innerText = aErr;
        if (firstError) firstError.innerText = fErr;
        if (lastError) lastError.innerText = lErr;
        if (mailError) mailError.innerText = mErr;

        if (!nErr && !cErr && !aErr && !fErr && !lErr && !mErr && note) {
            note.innerText = "נרשמת בהצלחה";
        }
    });

    form.addEventListener("reset", clearAll);
}