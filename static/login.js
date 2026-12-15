let form = document.getElementById("loginForm");
let nameInput = document.getElementById("name");
let codeInput = document.getElementById("code");

let nameError = document.getElementById("nameError");
let codeError = document.getElementById("codeError");
let note = document.getElementById("note");

function clearAll() {
    if (nameError) nameError.innerText = "";
    if (codeError) codeError.innerText = "";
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

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        clearAll();

        let nErr = getNameError(nameInput.value);
        let cErr = getCodeError(codeInput.value);

        if (nameError) nameError.innerText = nErr;
        if (codeError) codeError.innerText = cErr;

        if (!nErr && !cErr && note) {
            note.innerText = "התחברת בהצלחה";
        }
    });

    form.addEventListener("reset", clearAll);
}