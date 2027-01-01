const r = require("raylib");

const createHighlightRec = (centre, length) => {
    const distance = 40;
    return {
        x: centre.x - distance,
        y: centre.y - distance,
        width: length,
        height: length,
    };
};

const drawO = (centre, thickness) => {
    const radius = 35;
    r.DrawRing(centre, radius - thickness, radius, 0, 360, 100, r.BLACK);
};

const drawX = ({ x, y }, thickness) => {
    const size = 30;
    r.DrawLineEx(
        { x: x - size, y: y - size },
        { x: x + size, y: y + size },
        thickness,
        r.BLACK,
    );

    r.DrawLineEx(
        { x: x + size, y: y - size },
        { x: x - size, y: y + size },
        thickness,
        r.BLACK,
    );
};

const createPlayers = () => {
    let player = "X";
    const XPos = { x: 200, y: 100 };
    const OPos = { x: 300, y: 100 };
    const thickness = 10;
    return {
        switchTurn: function () {
            player = player === "X" ? "O" : "X";
        },
        currentSymbol: function () {
            return player;
        },
        draw: function (centers, cellstates) {
            for (let index = 0; index < cellstates.length; index++) {
                if (cellstates[index] === "X") drawX(centers[index], thickness);
                if (cellstates[index] === "O") drawO(centers[index], thickness);
            }
        },
        reset: function () {
            player = "X";
        },
        drawTurns: function (isGameOver) {
            if (!isGameOver) {
                drawX(XPos, thickness);
                drawO(OPos, thickness);
            }
        },
        drawHighlights: function (isGameOver) {
            if (!isGameOver) {
                const pos = player === "X" ? XPos : OPos;
                const rec = createHighlightRec(pos, 80);
                r.DrawRectangleRoundedLines(rec, 0.3, 20, 5, r.BLACK);
            }
        },
    };
};

module.exports = {
    createPlayers,
};
