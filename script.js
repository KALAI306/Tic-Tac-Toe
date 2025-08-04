// Select all elements with class "button" (the tic-tac-toe cells)
let boxes = document.querySelectorAll(".button");

// Select the message container for displaying winner/draw messages
let msgContainer = document.querySelector(".msg-container");

// Select the paragraph inside the message container to show the message
let msg = document.querySelector("#msg");

// Select the "Restart Game" button by its ID
let resetBtn = document.querySelector("#reset-btn");

// Select the "New Game" button by its ID
let newGameBtn = document.querySelector("#new-btn");

// Boolean to track whose turn it is: true for "O", false for "X"
let turnO = true;

// Counter to track the number of moves played
let count = 0;

// All possible winning patterns (rows, columns, diagonals)
const winPatterns = [ 
    [0, 1, 2], // top row
    [0, 3, 6], // left column
    [0, 4, 8], // diagonal from top-left
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [2, 4, 6], // diagonal from top-right
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
];

// Function to reset the game to its initial state
const resetGame = () => {
    turnO = true; // Set turn to "O"
    count = 0; // Reset move counter
    enableBoxes(); // Enable all boxes and clear their content
    msgContainer.classList.add('hide'); // Hide the message container
}

// Add click event listeners to each box (cell)
boxes.forEach(
    (box) => {
        box.addEventListener("click", () => {
            // If the box is already filled, do nothing
            if (box.textContent !== "") return;
            // Set the box text to "O" or "X" depending on the turn
            box.textContent = turnO ? "O" : "X";
            // Switch turn
            turnO = !turnO;
            // Disable the box so it can't be clicked again
            box.disabled = true;
            // Increment move counter
            count++;

            // Check if there is a winner after this move
            let isWinner = checkWinner();
            // If all 9 moves are played and no winner, it's a draw
            if (count === 9 && !isWinner) {
                gameDraw();
            }
        })
    }
)

// Function to handle a draw situation
const gameDraw = () => {
    msg.innerText = "Game was a Draw."; // Show draw message
    msgContainer.classList.remove("hide"); // Show the message container
    disableBoxes(); // Disable all boxes
};

// Function to check if there is a winner
const checkWinner = () => {
    // Loop through all winning patterns
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern; // Get the indices for this pattern
        let val1 = boxes[a].textContent;
        let val2 = boxes[b].textContent;
        let val3 = boxes[c].textContent;

        // If all three boxes are filled and have the same value, we have a winner
        if (val1 && val1 == val2 && val2 == val3) {
            showWinner(val1); // Show the winner
            return true; // Return true to indicate a winner
        }
    }
    return false; // No winner found
}

// Function to display the winner message and disable the board
const showWinner = (winner) => {
    msg.innerText = `Congratulations! The winner is ${winner}!`; // Show winner message
    msgContainer.classList.remove("hide"); // Show the message container
    disableBoxes(); // Disable all boxes
}

// Function to disable all boxes (no more moves allowed)
let disableBoxes = () => {
    boxes.forEach(box => box.disabled = true);
};

// Function to enable all boxes and clear their content (for new/restart game)
function enableBoxes() {
    boxes.forEach(box => {
        box.disabled = false;
        box.textContent = "";
    });
}

// Add event listeners to the reset and new game buttons
resetBtn.addEventListener("click", resetGame)
newGameBtn.addEventListener("click", resetGame);