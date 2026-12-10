let form = document.getElementById("signupForm");
let nameInput = document.getElementById("name");
let codeInput = document.getElementById("code");
let againInput = document.getElementById("again");
let firstInput = document.getElementById("first");
let lastInput = document.getElementById("last");
let mailInput = document.getElementById("mail");
let note = document.getElementById("note");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    note.innerText = "";

    let name = nameInput.value;
    let code = codeInput.value;
    let again = againInput.value;
    let first = firstInput.value.trim();
    let last = lastInput.value.trim();
    let mail = mailInput.value.trim();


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

    if (again == "") {
        note.innerText = "חובה להזין אימות סיסמה";
        return;
    }

    if (again != code) {
        note.innerText = "אימות הסיסמה לא זהה לסיסמה";
        return;
    }

    if (first.length < 2) {
        note.innerText = "שם פרטי חובה ולפחות 2 תווים";
        return;
    }

    if (last.length < 2) {
        note.innerText = "שם משפחה חובה ולפחות 2 תווים";
        return;
    }

    if (mail == "") {
        note.innerText = "חובה להזין דואר אלקטרוני";
        return;
    }

    if (!/^[A-Za-z0-9_@.-]+$/.test(mail)) {
        note.innerText = "דואר אלקטרוני יכול להכיל רק אותיות באנגלית, ספרות, מקף וקו תחתון";
        return;
    }

    if (!mail.includes("@") || !mail.includes(".")) {
        note.innerText = "דואר אלקטרוני חייב להכיל @ ונקודה";
        return;
    }

    if (mail.indexOf("@") != mail.lastIndexOf("@")) {
        note.innerText = "דואר אלקטרוני חייב להכיל @ אחד בלבד";
        return;
    }

    if (mail.indexOf("@") > mail.lastIndexOf(".")) {
        note.innerText = "דואר אלקטרוני חייב להכיל נקודה אחרי ה-@";
        return;
    }

    if (mail.startsWith("@") || mail.endsWith(".") || mail.includes("@.")) {
        note.innerText = "דואר אלקטרוני לא תקין";
        return;
    }

    note.innerText = "נרשמת בהצלחה";
});

function clearNote() {
    note.innerText = "";
}