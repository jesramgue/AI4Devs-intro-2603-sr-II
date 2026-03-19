document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("input_A");
    const button = document.getElementById("button_A");
    const output = document.getElementById("output_A");

    function updateButtonState() {
        if (input.value.length > 3) {
            button.disabled = false;
        } else {
            button.disabled = true;
        }
    }

    function reverseString(str) {
        return str.split("").reverse().join("");
    }

    input.addEventListener("input", updateButtonState);

    button.addEventListener("click", function () {
        const reversed = reverseString(input.value);
        output.textContent = "Output: " + reversed;
    });
});
