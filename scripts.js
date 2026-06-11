const gridContainer = document.querySelector("#container");
const submitButton = document.querySelector("#submit-button");
const gridInput = document.querySelector("#grid-input");

let mode = "normal";
let gridValue = 16;

document.querySelector("#normal-button").addEventListener("click", () => {
    mode = "normal";
});

document.querySelector("#rainbow-button").addEventListener("click", () => {
    mode = "rainbow";
});

document.querySelector("#opacity-button").addEventListener("click", () => {
    mode = "opacity";
});

document.querySelector("#reset-button").addEventListener("click", () => {
    createSquare(gridValue);
});

function createSquare(gridSize) {

    gridContainer.innerHTML = "";

    const squareSize = 640/gridSize;

    for (let i = 0; i < gridSize * gridSize; i++) {
        const gridSquare = document.createElement("div");

        gridSquare.style.width = squareSize + "px";
        gridSquare.style.height = squareSize + "px";
        
        gridSquare.style.margin = "0px";
        gridSquare.style.padding = "0px";

        gridSquare.classList.add("grid-square");
        gridContainer.appendChild(gridSquare);

        gridSquare.addEventListener("mouseover", () => {
            if (mode === "normal") {
                gridSquare.style.backgroundColor = "#333";
            } else if (mode === "rainbow") {
                const r = Math.floor(Math.random() * 256);
                const g = Math.floor(Math.random() * 256);
                const b = Math.floor(Math.random() * 256);

                gridSquare.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
            } else {
                let currentOpacity = parseFloat(gridSquare.dataset.opacity) || 0;

                currentOpacity = Math.min(currentOpacity + 0.1, 1);

                gridSquare.dataset.opacity = currentOpacity;
                
                gridSquare.style.backgroundColor = "rgba(0,0,0," + currentOpacity + ")";
            }
            
        });
    }
}

createSquare(gridValue);

submitButton.addEventListener("click", () => {

    let newSize = parseInt(gridInput.value);

    gridValue = newSize;
    if (newSize < 2 || newSize > 100 || isNaN(newSize)) {
        alert("Please enter a valid grid size (2-100).");
        gridInput.value = 16;
        return;
    }

    gridContainer.innerHTML = "";

    createSquare(newSize);

});