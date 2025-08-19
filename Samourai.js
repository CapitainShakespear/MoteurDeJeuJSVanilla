function Player()
{
	this.base = Entity;
	this.base();
	
	this.LastState = State.StateIdle_Right;
	this.CurrentState = State.StateIdle_Right;

	this.Speed = 100;
	this.Box.Pos.X = 100;
	this.Box.Pos.Y = 100;
	this.LastPos = new Pos(this.Box.Pos.X,this.Box.Pos.Y )
	this.Scale = 1;
	this.Box.Width = 145;
	this.Box.Height = 141;
	
	this.TabSprite = new Array(State.State_Count);
}

Player.prototype = new Entity;

Player.prototype.init = function()
{
	this.TabSprite[State.StateLeft] = 	new AnimatedSprite( 	Resource.get( "img/samourai.png"),0,55,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,4,100 );
	this.TabSprite[State.StateRight] = new AnimatedSprite( Resource.get( "img/samourai.png"),197,7,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,7,100 );
	
	this.TabSprite[State.StateTop] = 	new AnimatedSprite( Resource.get( "img/samourai.png"),11,41,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,7,100 );
	this.TabSprite[State.StateBottom] = new AnimatedSprite( Resource.get( "img/samourai.png"),198,41,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,7,100 );
	
	this.TabSprite[State.StateIdle_Bottom] = new Sprite( Resource.get( "img/samourai.png"),48,208,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[State.StateIdle_Right] =	new Sprite(Resource.get( "img/samourai.png"),70,208,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[State.StateIdle_Top] = new Sprite(Resource.get( "img/samourai.png"),95,208,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[State.StateIdle_Left] = new Sprite(Resource.get( "img/samourai.png"),122,208,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
}
//Spritesheet,CanvasX,CanvasY,X,Y,Width,Height,OffsetX,OffsetY,Scale, Maxframe,Updatetime)

Player.prototype.update = function( DeltaTime ) 
{
	this.LastPos.X = this.Box.Pos.X
	this.LastPos.Y = this.Box.Pos.Y;
	if (65 in KeysDown || 37 in KeysDown)  //Left
	{
		if( this.CurrentState != State.StateLeft )
			this.changeState( State.StateLeft );
		this.Box.Pos.X -= this.Speed * DeltaTime;
	}

	else if (87 in KeysDown || 38 in KeysDown) // TOP
	{
		if( this.CurrentState != State.StateTop )
			this.changeState( State.StateTop );
		this.Box.Pos.Y -= this.Speed * DeltaTime;
	}

	else if (68 in KeysDown || 39 in KeysDown)  // right
	{
		if( this.CurrentState != State.StateRight )
			this.changeState( State.StateRight );
		this.Box.Pos.X += this.Speed * DeltaTime;
	}

	else if (83 in KeysDown || 40 in KeysDown) //Down
	{
		if( this.CurrentState != State.StateBottom )
			this.changeState( State.StateBottom );
		this.Box.Pos.Y += this.Speed * DeltaTime;
	}
	else{
		this.toIdleState();
	}
	
	// if a collision happen, just back to your last position
	if(  isObjectCollided( this ) == true ){
		 this.Box.Pos.X = this.LastPos.X
		 this.Box.Pos.Y = this.LastPos.Y;
	 }
	this.TabSprite[this.CurrentState].update( this.Box.Pos.X,this.Box.Pos.Y);
};

Player.prototype.changeState = function( newState )
{
	this.LastSate = this.CurrentState;
	this.CurrentState = newState;
}

Player.prototype.toIdleState = function ()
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

Player.prototype.draw = function(Context)
{
	this.TabSprite[this.CurrentState].draw(Context);
	
	if( GlobalValue.DebugMode )
	{
		drawDebugRect(this,Context);
	}
}

console.log('Player.js loaded');