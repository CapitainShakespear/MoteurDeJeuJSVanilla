function LevelElement(Rect,SpriteSheet,SpriteX,SpriteY,Scale )
{
	this.base = Entity;
	this.base();
	
	this.Box = Rect;
	this.Scale = Scale;
	this.Sprite  = new Sprite( SpriteSheet,SpriteX,SpriteY,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
}

/*LevelElement.prototype.draw = function(Context)
{
	this.Sprite.draw(Context);
	if( GlobalValue.DebugMode )
	{
		drawDebugRect(this,Context);
	}
}*/

LevelElement.prototype = new Entity;

var LevBoxType = {
	LevBoxType_Solid : 0,
	LevBoxType_Hybrid : 1

}

function LevelBox(Rect,Scale, Type )
{
	this.base = Entity;
	this.base();
	
	this.Box = Rect;
	this.Scale = Scale;
	this.Type = Type;
}


/*LevelBox.prototype.draw = function(Context)
{
	if( GlobalValue.DebugMode )
	{
		drawDebugRect(this,Context);
	}
}*/

LevelBox.prototype = new Entity;

function LevelTeleport(Rect, NextLevel)
{
	this.base = Entity;
	this.base();
	
	this.Box = Rect;
	this.Scale = 1;
	this.NextLevel = NextLevel;
}
LevelTeleport.prototype = new Entity;

LevelTeleport.prototype.draw = function(Context)
{
	/*if( GlobalValue.DebugMode )
	{
		drawDebugRect(this,Context);
	}*/
}

function SpawnBox(posx, posy)
{
	this.base = Entity;
	this.base();

	this.Box.Pos.X=posx;
	this.Box.Pos.Y=posy;
	
	
}

LevelElement.prototype = new Entity;

console.log('LevelElement.js loaded');