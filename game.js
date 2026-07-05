//need to access the canvas to draw on it
// const gameScreen = document.getElementById('game-screen')

// //can test for getContext, returns a drawing context on the canvas 
// //docs here: https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext
// //returns a rendering context, this is an object with all the drawing methods and properties for the canvas 
// //canvas is blank bitmap the context is the api you actually draw with 
// //'2D' will return a canvas rendering context 2d (also should look up later CanvasRenderingContext2D) https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D
// //later use the electron thing
// //check if exists
// if (gameScreen.getContext){
//     const ctx = gameScreen.getContext('2d')
//     //all drawing code here:

// }
// else{
//     console.log("no context found.");
// }
const keys = {}
let testX = 500
let testY = 10
const speed = 3;
const gameScreen = document.getElementById('game-screen')
const ctx = gameScreen.getContext('2d')
//snake_case
//camelCase
//PascalCase
//Dsylxeic-Csae

//makes the listeners does not change the listening frequency
//add event listeners for the keys up or keys down
window.addEventListener('keydown', (e) => {
    //need to lower case so it doesnt stop workign on shift
    keys[e.key.toLowerCase()] = true;
    console.log("Key pressed: ", e.key)
});
window.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
})



function draw() {
    ctx.clearRect(0, 0, gameScreen.width, gameScreen.height)
    ctx.strokeRect(0, 0, gameScreen.width, gameScreen.height)
    const moveRight = keys['d'] || keys['arrowright']
    const moveLeft = keys['a'] || keys['arrowleft']
    const moveUp = keys['w'] || keys['arrowup']
    const moveDown = keys['s'] || keys['arrowdown']



    //TODO normalize and refactor
    if (moveRight) {
        testX += speed
    }
    if (moveLeft) {
        testX -= speed
    }
    if (moveUp) {
        testY -= speed
    }
    if (moveDown) {
        testY += speed
    }

    //draw bullshit goes here
    ctx.fillStyle = "rgb(200 0 0)";
    ctx.fillRect(testX, testY, 50, 50);

    // ctx.fillStyle = "rgb(0 0 200 / 50%)";
    // ctx.fillRect(30, 30, 50, 50);
    requestAnimationFrame(draw)
}
requestAnimationFrame(draw)
//no handlers moving things just sense when need to be moved


//http://127.0.0.1:8080/game.html