const input = document.getElementById("input");
const buttons = {
    b0: "0", b1: "1", b2: "2", b3: "3", b4: "4",
    b5: "5", b6: "6", b7: "7", b8: "8", b9: "9",
    sum: "+", min: "-", mult: "×", div: "÷", res: "=", clear: "C"
};

Object.keys(buttons).forEach(id => {
    const button = document.getElementById(id);
    button.addEventListener("click", () => {
        const value = buttons[id];
        if (value === "C") {
            input.value = "";
        } else if (value === "=") {
            try {
                const result = eval(input.value.replace("×", "*").replace("÷", "/"));
                input.value = Number.isFinite(result) ? result : "Error";
            } catch {
                input.value = "Error";
            }
        } else {
            input.value += value;
        }
    });
});