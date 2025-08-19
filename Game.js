// Compatibilité browser
 var animFrame = window.requestAnimationFrame ||
            window.webkitRequestAnimationFrame ||
            window.mozRequestAnimationFrame    ||
            window.oRequestAnimationFrame      ||
            window.msRequestAnimationFrame     ||
            null ;

var GameState =
{
	Menu:1,
	Play:2,
	Pause:3
};

var GlobalValue = 
{
	CanvasWidth : 900,
	CanvasHeight : 900,
	DebugMode: 1,
	Message : ""
};

//Create the game var
function Game()
{
	this.Level =0;
	this.GameObject = new Array();
	this.Canvas = document.querySelector("canvas");
	this.Context = this.Canvas.getContext('2d');
	this.Context.font = "20px Arial";
	this.CurrentLevel = LevelName.Menu;	
	this.LvlFact = 0;
	this.GameState = GameState.Menu;
	
}

Game.prototype.loadResources = function()
{
	loadResources(this);
}
//Init all the gameObject after the Resource has been loaded
Game.prototype.init = function()
{
	this.LvlFact = new LevelFactory();
	this.Level = this.LvlFact.generateLevel( this.CurrentLevel );
	this.Level.init();

	
	this.GameObject.push(  new Player() );
	for( var i=0; i<this.GameObject.length;i++)
		this.GameObject[i].init();
}

Game.prototype.setLevel = function( Level )
{
	this.CurrentLevel = Level;
	this.Level = this.LvlFact.generateLevel( this.CurrentLevel );
	this.Level.init();
}

Game.prototype.update = function( DeltaTime )
{
	for( var i=0; i<this.GameObject.length;i++){
		this.GameObject[i].update( DeltaTime );
	}


	this.Level.update( DeltaTime );

}

Game.prototype.setPlayerPos = function( X,Y )
{
	//le player est le seul element, donc l element 0. Si qq y touche, sa saute 
	this.GameObject[0].Box.Pos.X = X;
	this.GameObject[0].Box.Pos.Y = Y;
}
Game.prototype.draw = function()
{
	this.Context.clearRect(0,0,GlobalValue.CanvasWidth, GlobalValue.CanvasHeight );
	//draw level
	if(this.Level != 0)
		this.Level.draw( this.Context );
	
	//draw gameObject
	for(var i=0; i< this.GameObject.length;i++){
		this.GameObject[i].draw( this.Context );
	}	
	
	if( GlobalValue.DebugMode )
	{
		this.Context.fillText(GlobalValue.Message,10,20);
	}
}
Game.prototype.addLevEl = function ( LevEl )
{
	this.Level.LevelEl.push( LevEl);
}


Game.prototype.getPlayer = function ()
{
	for( var i=0; i < MyGame.Level.LevelEl.length; i++ )
	{
		if( this.Level.LevelEl[i] instanceof Player ) // deux objets différents
		{
			return this.Level.LevelEl[i];
		}
	}
}
Game.prototype.removeEl = function (El)
{
	for (var i =0 ; i <this.Level.LevelEl.length; i++) 
	{
		if( Object.is(El, this.Level.LevelEl[i] ) )
		{
			this.Level.LevelEl.splice(i,1);
		}
	}
}

function isObjectCollided(GameObj)
{
	var Collided = false;
	for( var i=0; i < MyGame.Level.LevelEl.length; i++ )
	{
		if( Object.is(MyGame.Level.LevelEl[i], GameObj) == false ) // deux objets différents
		{
			if( isScaledRectCollided(MyGame.Level.LevelEl[i].Box, MyGame.Level.LevelEl[i].Scale,GameObj.Box,GameObj.Scale) )
			{
				Collided = true;
				console.log( MyGame.Level.LevelEl[i]  );
			}
		}
	}
	return Collided;
}


function getObjectCollided(GameObj)
{
	var ListCollision = new Array();
	for( var i=0; i < MyGame.Level.LevelEl.length; i++ )
	{
		if( Object.is(MyGame.Level.LevelEl[i], GameObj) == false ) // deux objets différents
		{
			if( isScaledRectCollided(MyGame.Level.LevelEl[i].Box, MyGame.Level.LevelEl[i].Scale,GameObj.Box,GameObj.Scale) )
			{
				ListCollision.push(MyGame.Level.LevelEl[i]  ) ;
			}
		}
	}
	return ListCollision;
}
