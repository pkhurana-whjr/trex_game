// global variables
var bg, bg_image;
var ss, ss_image;
var alien, alien1, alien2, alien3, alien4, alien5, alien6, alien7, alien_group;
var laser, laser_group;
var score = 0;
var gamestate = "play";
var edges;

function preload()
{
    bg_image = loadImage("assets/bg4.jpg");
    ss_image = loadImage("assets/ss2.png");
    alien1 = loadImage("assets/alien1.png");
    alien2 = loadImage("assets/alien2.png");
    alien3 = loadImage("assets/alien3.png");
    alien4 = loadImage("assets/alien4.png");
    alien5 = loadImage("assets/alien5.png");
    alien6 = loadImage("assets/alien6.png");
    alien7 = loadImage("assets/alien7.png");
}

function setup()
{
    createCanvas(880, 390);

    edges = createEdgeSprites();

    ss = createSprite(27, 250, 10, 10);
    ss.addImage(ss_image);
    ss.scale = 0.3;

    alien_group = new Group();
    laser_group = new Group();

}
function draw()
{
    background(bg_image);
    drawSprites();

    fill(255);
    textSize(27);
    text("SCORE: " + str(score), 30, 30);

    textSize(12);
    text("Efforts by Khurana", 750, 370);

    // textSize(12);
    text("Move the ship using up & down Arrow keys. Fire lasers using spacebar to destroy the alienship ", 200, 380);

    if(gamestate == "play")
    {
        if(keyDown("up") || keyDown("w"))
        {
            ss.y-=10;
        }
         if(keyDown("down") || keyDown("s"))
        {
            ss.y+=10;

        }

        if(keyDown("space"))
        {
            spawn_laser();
        }
        ss.collide(edges);
        spawn_aliens();

        // check collision between laser and alien 
        // event based function: destroyAlien will be called when the laser_group is touching the alien_group
        laser_group.isTouching(alien_group, destroyAlien);

        // check collision between alien and spaceship
        if(alien_group.isTouching(ss))
        {
            gamestate="end"
        }
        
    }
    if(gamestate == "end")
    {
        gameover();
    }
}

function spawn_aliens()
{
    rem = frameCount % 60;
    if(rem == 0)
    {
        var ran = random(50, 350);
        alien = createSprite(900, ran);
        var v = random(20, 10);
        alien.velocityX =-v;
        var ri = Math.round(random(1, 7)) ;
        switch(ri)
        {
            case 1:
                alien.addImage(alien1);
                alien.scale = 0.5;
                break;
            case 2:
                alien.addImage(alien2);
                alien.scale = 0.5;
                break;  
            case 3:
                alien.addImage(alien3);
                alien.scale = 0.5;
                break;
            case 4:
                alien.addImage(alien4);
                alien.scale = 0.5;
                break;
            case 5:
                alien.addImage(alien5);
                alien.scale = 0.5;
                break;
            case 6:
                alien.addImage(alien6);
                alien.scale = 0.5;
                break;
            case 7:
                alien.addImage(alien7);
                alien.scale = 0.5;
                break;

        }
        alien.lifetime = width / v;
        alien_group.add(alien);

    }
}

function spawn_laser()
{
    
    laser = createSprite(ss.x+50, ss.y-2, 60, 3);
    laser.shapeColor= "lime";
    laser.velocityX = 10;
    laser.lifetime = width /10;
    laser_group.add(laser);

}

function destroyAlien(laser,alien)
{
    alien.destroy()
    laser_group.destroyEach();
    score +=10;
}

function gameover()
{
    alien_group.destroyEach();
    swal({
        title: "G A M E    O V E R!",
        text: "ALIENS INVADED",
        imageUrl: "assets/ss2.png",
        imageSize: "100x100",
        confirmButtonText: "Try Again!"
    }, 
    function(b)
    {
        if(b)
        {
            location.reload();
        }
    }
)
}