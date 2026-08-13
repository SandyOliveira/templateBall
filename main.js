let ball,database;
let position;

function setup(){
    database = firebase.database();
    createCanvas(500,500);
    ball = createSprite(250,250,20,20);
    ball.shapeColor="red";

    let ballPos = database.ref('ball/position');
    ballPos.on("value", readPosition,showError)

}

function draw(){
    background("black"); 
    
    drawSprites();
}