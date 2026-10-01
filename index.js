const lerp = (start, end, amount) => {
  return (1 - amount) * start + amount * end;
};

let selected = [];

let numbers = document.querySelectorAll(".number");
numbers.forEach(element => {
    element.style.top = "0px"
    element.addEventListener("click", () => {
        if (selected.includes(element)) return;
        let selectedNumber = parseInt(element.textContent);
        for (let i = 0; i < selected.length; i++) {
            if (selectedNumber < parseInt(selected[i].textContent)) {
                reset_numbers();
                selected = [];
                return;
            }
        }
        selected.push(element);
        move(element, 10)
        if (selected.length >= 7) {
            console.log("win")
            redirect()
        }
    });
});

function reset_numbers() {
    numbers.forEach(element => {
        move(element, 0);
    });
}

let move_time = 0.25
let move_steps = 25
async function move(element, pos) {
    let start = parseFloat(element.style.top);
    if (Math.abs(start - pos) < 0.001) return;
    for (let i = 0; i < move_steps; i++) {
        let elementPos = parseFloat(element.style.top);
        elementPos = lerp(start, pos, (i+1)/move_steps);
        element.style.top = `${elementPos}px`
        await new Promise((resolve) => setTimeout(resolve, (move_time/move_steps)*1000));
    }
}

async function redirect() {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    window.location.href = "wherever"
}