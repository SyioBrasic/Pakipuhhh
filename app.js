const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const grid = 15;
let snake, dir, food, score, highscore, loop;

highscore = localStorage.getItem("hs") || 0;
document.getElementById("highscore").innerText = highscore;

function reset(){
snake = [{x:5,y:5}];
dir = {x:1,y:0};
score = 0;
document.getElementById("score").innerText = score;
spawnFood();
}

function spawnFood(){
food = {
x: Math.floor(Math.random()*20),
y: Math.floor(Math.random()*20)
};
}

function draw(){
ctx.fillStyle="black";
ctx.fillRect(0,0,300,300);

ctx.fillStyle="red";
ctx.fillRect(food.x*grid, food.y*grid, grid, grid);

ctx.fillStyle="lime";
snake.forEach(s=>{
ctx.fillRect(s.x*grid,s.y*grid,grid-1,grid-1);
});
}

function update(){
let head = {x:snake[0].x+dir.x, y:snake[0].y+dir.y};

if(head.x<0||head.y<0||head.x>=20||head.y>=20){
return gameOver();
}

if(snake.some(s=>s.x===head.x&&s.y===head.y)){
return gameOver();
}

snake.unshift(head);

if(head.x===food.x&&head.y===food.y){
score++;
document.getElementById("score").innerText=score;
spawnFood();
} else {
snake.pop();
}
}

function gameOver(){
clearInterval(loop);
if(score>highscore){
highscore=score;
localStorage.setItem("hs",highscore);
}
document.getElementById("highscore").innerText=highscore;
document.getElementById("status").innerText="Game Over";
}

document.addEventListener("keydown",e=>{
if(e.key==="ArrowUp")dir={x:0,y:-1};
if(e.key==="ArrowDown")dir={x:0,y:1};
if(e.key==="ArrowLeft")dir={x:-1,y:0};
if(e.key==="ArrowRight")dir={x:1,y:0};
});

document.getElementById("startBtn").onclick=()=>{
reset();
document.getElementById("status").innerText="";
clearInterval(loop);
loop=setInterval(()=>{
update();
draw();
},150);
};

// PWA SW
if("serviceWorker" in navigator){
navigator.serviceWorker.register("sw.js");
}
