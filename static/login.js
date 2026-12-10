let form = document.getElementById("loginForm");
let nameInput = document.getElementById("name");
let codeInput = document.getElementById("code");
let note = document.getElementById("note");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    note.innerText = "";

    let name = nameInput.value;
    let code = codeInput.value;

    if (name == "") {
        note.innerText = "חובה להזין שם משתמש";
        return;
    }

    if (name.length < 4) {
        note.innerText = "שם משתמש חייב להכיל לפחות 4 תווים";
        return;
    }

    if (!/^[A-Za-z0-9]+$/.test(name)) {
        note.innerText = "שם משתמש יכול להכיל רק אותיות באנגלית ומספרים, בלי רווחים";
        return;
    }

    if (code == "") {
        note.innerText = "חובה להזין סיסמה";
        return;
    }

    if (code.length < 6 || code.length > 12) {
        note.innerText = "סיסמה חייבת להכיל בין 6 ל-12 תווים";
        return;
    }

    if (!/^[\x21-\x7E]+$/.test(code)) {
        note.innerText = "סיסמה יכולה להכיל רק אותיות באנגלית, מספרים ותווים מיוחדים, בלי רווחים";
        return;
    }

    if (!/[A-Z]/.test(code)) {
        note.innerText = "סיסמה חייבת להכיל אות גדולה אחת לפחות";
        return;
    }

    if (!/[0-9]/.test(code)) {
        note.innerText = "סיסמה חייבת להכיל ספרה אחת לפחות";
        return;
    }

    if (!/[^A-Za-z0-9]/.test(code)) {
        note.innerText = "סיסמה חייבת להכיל תו מיוחד אחד לפחות";
        return;
    }

    note.innerText = "התחברת בהצלחה";
});

function clearNote() {
    note.innerText = "";
}