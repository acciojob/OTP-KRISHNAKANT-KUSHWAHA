const codes = document.querySelectorAll(".code");

codes[0].focus();

codes.forEach((code) => {

    code.addEventListener("input", () => {

        if (code.value !== "") {

            const next = code.nextElementSibling;

            if (next) {
                next.focus();
            }

        }

    });

    code.addEventListener("keydown", (e) => {

        if (e.key === "Backspace" && code.value === "") {

            const prev = code.previousElementSibling;

            if (prev) {
                prev.value = "";
                prev.focus();
            }

        }

    });

});