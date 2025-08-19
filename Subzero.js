
var Dir = {

	DirLeft : 0,
	DirRight : 1
};

function Subzero(PosX,PosY)
{
	this.base = Entity;
	this.base();
	
	this.LastState = State.StateIdle_Right;
	this.CurrentState = State.StateIdle_Right;

	this.Speed = 100;
	this.Box.Pos.X = PosX;
	this.Box.Pos.Y = PosY;
	this.LastPos = new Pos(this.Box.Pos.X,this.Box.Pos.Y )
	this.Scale = 1;
	this.Box.Width = 96;
	this.Box.Height = 65;
	this.Gravity = 300;
	this.TabSprite = new Array(State.State_Count);
	this.TimeAttack = 2;
	this.SpeedJump = 1;
	this.SpeedFall = 2;
	this.GroundLanded = true;
	this.PassingTroughtHybrid = false;
	this.Dir = Dir.DirLeft;

	/*this.JumpMax = ;*/
}

Subzero.prototype = new Entity;

Subzero.prototype.init = function()
{
this.TabSprite[State.StateLeft] = 	new AnimatedSprite( 	Resource.get( "img/Dr_Robotnik.png"),12,9,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,3,100 );
										
	this.TabSprite[State.StateLeft].setReverseAnim();
	
	this.TabSprite[State.StateRight] = new AnimatedSprite( Resource.get( "img/Dr_Robotnik.png"),12,295,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,3,100 );
	
	//animation tire gauche stormtrooper
	this.TabSprite[State.StateTop] = 	new AnimatedSprite( Resource.get( "img/stormtrooper.png"),3213,0,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,0,100 );
									
	//animation tire droit stormtrooper								
	this.TabSprite[State.StateBottom] = new AnimatedSprite( Resource.get( "img/stormtrooper.png"),0,1210,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,4,100 );
	
	this.TabSprite[State.StateIdle_Bottom] = new Sprite( Resource.get( "img/stormtrooper.png"),0,328,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[State.StateIdle_Right] =	new Sprite(Resource.get( "img/Dr_Robotnik.png"),642,289,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[State.StateIdle_Top] = new Sprite(Resource.get( "img/stormtrooper.png"),145,328,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[State.StateIdle_Left] = new Sprite(Resource.get( "img/Dr_Robotnik.png"),12,145,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
}
//Spritesheet,CanvasX,CanvasY,X,Y,Width,Height,OffsetX,OffsetY,Scale, Maxframe,Updatetime)

Subzero.prototype.update = function( DeltaTime ) 
{
	this.LastPos.X = this.Box.Pos.X;
	this.LastPos.Y = this.Box.Pos.Y;
	this.TimeAttack += DeltaTime;

	if(  this.Dir == Dir.DirLeft )
	{
		this.Box.Pos.X -= this.Speed * DeltaTime ;
		this.changeState( State.StateLeft );
	}
	else
	{
		this.Box.Pos.X += this.Speed * DeltaTime;
		this.changeState( State.StateRight );
	}

	//le cerveau du pnj est ici

	var ListColl = getObjectCollided(this);
	if( ListColl.length > 0 )
	{
		this.Box.Pos.X = this.LastPos.X;
	  	this.Box.Pos.Y = this.LastPos.Y;
	  	if( this.Dir == Dir.DirLeft )
	  	{
	  		this.Dir = Dir.DirRight;
	  	}
	  	else
	  	{
	  		this.Dir = Dir.DirLeft;
	  	}

if(this.TimeAttack >= 3)
	{
		this.TimeAttack = 0;
		var ProjX = 0;
		var ProjY = 0;
		var Direction = 0;

		if(this.CurrentState == State.StateRight || this.CurrentState == State.StateIdle_Right  )
		{
			ProjY = this.Box.Pos.Y + 20;
			ProjX = this.Box.Pos.X + this.Box.Width/9.5;
			Direction = Dir.DirRight;
			

		}
		else if(this.CurrentState == State.StateLeft || this.CurrentState == State.StateIdle_Left )
		{
			ProjY = this.Box.Pos.Y ;
			ProjX = this.Box.Pos.X ;
			Direction = Dir.DirLeft;
			
		}
		var Project =  new BossAttack( ProjX,ProjY,Direction );
		Project.init();
		MyGame.addLevEl( Project );


	}
	  

	}

	// if a collision happen, just back to your last position
	

	
	this.TabSprite[this.CurrentState].update( this.Box.Pos.X,this.Box.Pos.Y);
};

Subzero.prototype.hit = function()
{
	MyGame.removeEl(this);	
}
	  	

Subzero.prototype.isObjCollided = function (Obj)
{
	return isScaledRectCollided(Obj.Box, Obj.Scale,this.Box,this.Scale) ;
}



Subzero.prototype.changeState = function( newState )
{
	this.LastSate = this.CurrentState;
	this.CurrentState = newState;
}

Subzero.prototype.toIdleState = function ()
{
	if( this.CurrentState == State.StateRight )
			this.changeState( State.StateIdle_Right );
	if( this.CurrentState == State.StateLeft )
			this.changeState( State.StateIdle_Left );
	if( this.CurrentState == State.StateTop )
			this.changeState( State.StateIdle_Top );
	if( this.CurrentState == State.StateBottom )
			this.changeState( State.StateIdle_Bottom );
}

Subzero.prototype.draw = function(Context)
{
	this.TabSprite[this.CurrentState].draw(Context);
	
	/*if( GlobalValue.DebugMode )  
	{
		drawDebugRect(this,Context);
	}*/
}

console.log('Subzero.js loaded');