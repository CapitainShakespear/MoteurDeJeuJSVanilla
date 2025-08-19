
var Dir = {

	DirLeft : 0,
	DirRight : 1
};


function StrooperAttack(PosX,PosY, Direction)
{
	this.base = Entity;
	this.base();
	
	this.LastState = State.StateIdle_Right;
	this.CurrentState = State.StateIdle_Right;

	this.Speed = 200;
	this.Box.Pos.X = PosX;
	this.Box.Pos.Y = PosY;
	this.LastPos = new Pos(this.Box.Pos.X,this.Box.Pos.Y )
	this.Scale = 0.1;
	this.Box.Width = 259;
	this.Box.Height = 33;
	this.TabSprite = new Array(2);

	this.Dir = Direction;
	/*this.JumpMax = ;*/
}

StrooperAttack.prototype = new Entity;

StrooperAttack.prototype.init = function()
{
	this.TabSprite[Dir.DirLeft] = new Sprite( Resource.get( "img/stormtrooper.png"),2579,1703,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[Dir.DirRight] =  new Sprite( Resource.get( "img/stormtrooper.png"),2579,1703,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );

}


StrooperAttack.prototype.update = function( DeltaTime ) 
{
	if(  this.Dir == Dir.DirLeft )
	{
		this.Box.Pos.X -= this.Speed * DeltaTime ;
	}
	else
	{
		this.Box.Pos.X += this.Speed * DeltaTime;
	}

	// if a collision happen, just back to your last position
	this.TabSprite[this.Dir].update( this.Box.Pos.X,this.Box.Pos.Y );
	
	//collision contre un mur
	var ListColl = getObjectCollided(this);
	if( ListColl.length > 0 )
	{
		this.Box.Pos.X = this.LastPos.X;
	  	this.Box.Pos.Y = this.LastPos.Y;

	  	for (var i = 0; i <ListColl.length; i++) {

	  		if( ListColl[i] instanceof Player )
	  		{
	  			ListColl[i].hit();
	  		}

	  	}
	  	MyGame.removeEl(this);
	}
	
};





StrooperAttack.prototype.isObjCollided = function (Obj)
{
	return isScaledRectCollided(Obj.Box, Obj.Scale,this.Box,this.Scale) ;
}

StrooperAttack.prototype.draw = function(Context)
{
	this.TabSprite[this.Dir].draw(Context);
	
	if( GlobalValue.DebugMode )
	{
		drawDebugRect(this,Context);
	}
}

console.log('StrooperAttack.js loaded');