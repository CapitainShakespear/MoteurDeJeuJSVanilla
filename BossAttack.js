
var Dir = {

	DirLeft : 0,
	DirRight : 1
};


function BossAttack(PosX,PosY, Direction)
{
	this.base = Entity;
	this.base();
	
	this.LastState = State.StateIdle_Right;
	this.CurrentState = State.StateIdle_Right;

	this.Speed = 200;
	this.Box.Pos.X = PosX;
	this.Box.Pos.Y = PosY;
	this.LastPos = new Pos(this.Box.Pos.X,this.Box.Pos.Y )
	this.Scale = 1;
	this.Box.Width = 30;
	this.Box.Height = 28;
	this.TabSprite = new Array(2);

	this.Dir = Direction;
	/*this.JumpMax = ;*/
}

BossAttack.prototype = new Entity;

BossAttack.prototype.init = function()
{
	this.TabSprite[Dir.DirLeft] = new Sprite( Resource.get( "img/Dr_Robotnik.png"),149,662,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[Dir.DirRight] =  new Sprite( Resource.get( "img/Dr_Robotnik.png"),149,662,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );

}


BossAttack.prototype.update = function( DeltaTime ) 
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





BossAttack.prototype.isObjCollided = function (Obj)
{
	return isScaledRectCollided(Obj.Box, Obj.Scale,this.Box,this.Scale) ;
}

BossAttack.prototype.draw = function(Context)
{
	this.TabSprite[this.Dir].draw(Context);
	
	if( GlobalValue.DebugMode )
	{
		drawDebugRect(this,Context);
	}
}

console.log('BossAttack.js loaded');