const gameState = { isGameOver: false, XWon: false, OWon: false, draw: false };

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

function isAllSame(board, first, second, third) {
    return (
        board[first] !== null &&
        board[first] === board[second] &&
        board[second] === board[third]
    );
}

const checkWinner = function (board) {
    for (const [first, second, third] of winningCombinations) {
        if (isAllSame(board, first, second, third)) {
            return board[first];
        }
    }

    return null;
};

// const drawState = () => {};

module.exports = {
    checkWinner,
    gameState,
};
