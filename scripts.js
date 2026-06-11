const gridContainer = document.querySelector("#container");
const submitButton = document.querySelector("#submit-button");
const gridInput = document.querySelector("#grid-input");

function createSquare(gridSize) {

    gridContainer.innerHTML = "";

    const squareSize = 560.0 / gridSize;

    for (let i = 0; i < gridSize * gridSize; i++) {
        const gridSquare = document.createElement("div");

        gridSquare.style.width = squareSize + "px";
        gridSquare.style.height = squareSize + "px";
        gridSquare.style.border = "1px solid black";
        gridSquare.style.margin = "0px";
        gridSquare.style.padding = "0px";

        gridSquare.classList.add("grid-square");
        gridContainer.appendChild(gridSquare);

        gridSquare.addEventListener("mouseover", () => {
            gridSquare.style.backgroundColor = "#333";
        });
    }
}

createSquare(16);

submitButton.addEventListener("click", () => {

    let newSize = parseInt(gridInput.value);

    if (newSize < 2 || newSize > 100 || isNaN(newSize)) {
        alert("Please enter a valid grid size (2-100).");
        gridInput.value = 16;
        return;
    }

    gridContainer.innerHTML = "";

    createSquare(newSize);

});