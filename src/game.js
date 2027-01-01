const createGame = () => {
    let isGameOver = false;
    let winner = null;
    let winningCells = null;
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

    const isAllSame = (board, first, second, third) => {
        return (
            board[first] !== null &&
            board[first] === board[second] &&
            board[second] === board[third]
        );
    };

    return {
        checkWinner: function (board) {
            for (const [first, second, third] of winningCombinations) {
                if (isAllSame(board, first, second, third)) {
                    isGameOver = true;
                    return {
                        winner: board[first],
                        winningCells: [first, second, third],
                    };
                }
            }
            return { winner, winningCells };
        },
        reset: function () {
            winner = null;
            winningCells = null;
            isGameOver = false;
        },
        isOver: function () {
            return isGameOver;
        },
    };
};

module.exports = {
    createGame,
};
