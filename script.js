const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 600;
    // Load images

const birdImg = new Image();
    birdImg.src = "flappy bird.png.png";    
const bgImg = new Image();
    bgImg.src = "background Image.png.png"; 
const pipeTopImg = new Image();
    pipeTopImg.src = "OIP (1) (1).png";
const pipeBottomImg = new Image();
    pipeBottomImg.src = "OIP (1).png";

    // Bird
let birdX = 50;
let birdY = 150;
let birdVelocity = 0;
const gravity = 0.5;
const jump = -8;

    // Pipes
let pipes = [];
let pipeWidth = 60;
let gap = 150;
let pipeSpeed = 2;
let score = 0;
let frame = 0;
let gameOver = false;

function resetGame() {
    birdY = 150;
    birdVelocity = 0;
    pipes = [];
    score = 0;
    frame = 0;
    gameOver = false;
}
function drawBackground() {
    ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);
}   
function drawBird() {
    ctx.drawImage(birdImg, birdX - 20, birdY - 20, 40, 40);
}
function drawPipes() {
    pipes.forEach(pipe => {
        ctx.drawImage(pipeTopImg, pipe.x, pipe.top - 320, pipeWidth, 320);
        ctx.drawImage(pipeBottomImg, pipe.x, pipe.top + gap, pipeWidth, 320);
    });
}
function updatePipes() {
    pipes.forEach(pipe => {
        pipe.x -= pipeSpeed;


        if (
            birdX + 20 > pipe.x &&
            birdX - 20 < pipe.x + pipeWidth &&
            (birdY - 20 < pipe.top || birdY + 20 > pipe.top + gap)
        ) {
            gameOver = true;
        }

        // SCORE
        if (pipe.x + pipeWidth === birdX) score++;
    });

    pipes = pipes.filter(pipe => pipe.x + pipeWidth > 0);
}
function addPipe() {
    const topHeight = Math.random() * 250 + 50;
    pipes.push({
        x: canvas.width,
        top: topHeight
    });
}
function update() {
    if (gameOver) {
        ctx.fillStyle = "black";
        ctx.font = "50px Arial";
        ctx.fillText("Game Over", 70, 250);

        ctx.font = "20px Arial";
        ctx.fillText("Press SPACE to restart", 100, 300);
        return;
    }
    drawBackground();


    birdVelocity += gravity;
    birdY += birdVelocity;

    if (birdY + 20 >= canvas.height || birdY - 20 <= 0) {
        gameOver = true;
    }

    if (frame % 90 === 0) addPipe();

        updatePipes();
        drawPipes();
        drawBird();

    ctx.fillStyle = "#c4a2a2ff";
    ctx.fillText("Score: " + score, 10, 30);

    frame++;
    requestAnimationFrame(update);
}
document.addEventListener("keydown", e => {
    if (e.code === "Space") {
        if (gameOver) {
            resetGame();
            update();
            
        } else {
            birdVelocity = jump;
        }
    }
});

    //Start game
    update();