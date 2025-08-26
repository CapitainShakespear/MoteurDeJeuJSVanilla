function Player()
{
	this.base = Entity;
	this.base();
	
	this.LastState = State.StateIdle_Right;
	this.CurrentState = State.StateIdle_Right;

	this.Speed = 200; //horizontal pixels per second
	this.Box.Pos.X = 450;
	this.Box.Pos.Y = 750;
	this.LastPos = new Pos(this.Box.Pos.X,this.Box.Pos.Y )
	this.Scale = 0.4;
	this.Box.Width = 145;
	this.Box.Height = 164;
	this.TimeAtt = 2;
	this.Gravity = 300;
	this.TabSprite = new Array(State.State_Count);
	this.SpeedJump = 0;
	this.SpeedFall = 2;
	this.AcceJump = 2;
	this.GroundLanded = true;
	this.PassingTroughtHybrid = false;
	this.hauteur=20;
	this.hauteurMax =4;
	this.Angle = 0.2;
	this.isJumping = false;
	/*this.JumpMax = ;*/
}

Player.prototype = new Entity;

Player.prototype.init = function()
{
	this.TabSprite[State.StateLeft] = 	new AnimatedSprite( 	Resource.get( "img/samourai.png"),0,164,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,4,100 );
										
	this.TabSprite[State.StateLeft].setReverseAnim();
	
	this.TabSprite[State.StateRight] = new AnimatedSprite( Resource.get( "img/samourai.png"),0,0,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,4,100 );
	
	this.TabSprite[State.StateTop] = 	new AnimatedSprite( Resource.get( "img/samourai.png"),145,328,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,0,100 );
									
	this.TabSprite[State.StateBottom] = new AnimatedSprite( Resource.get( "img/samourai.png"),0,328,
										this.Box.Pos.X,this.Box.Pos.Y, this.Box.Width ,this.Box.Height,0,0,this.Scale,0,100 );
	
	this.TabSprite[State.StateIdle_Bottom] = new Sprite( Resource.get( "img/samourai.png"),0,328,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[State.StateIdle_Right] =	new Sprite(Resource.get( "img/samourai.png"),580,328,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[State.StateIdle_Top] = new Sprite(Resource.get( "img/samourai.png"),145,328,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
	this.TabSprite[State.StateIdle_Left] = new Sprite(Resource.get( "img/samourai.png"),725,328,this.Box.Pos.X,this.Box.Pos.Y,this.Box.Width ,this.Box.Height,0,0,this.Scale );
}
//Spritesheet,CanvasX,CanvasY,X,Y,Width,Height,OffsetX,OffsetY,Scale, Maxframe,Updatetime)

Player.prototype.update = function( DeltaTime ) 
{

	this.testValeur();

	this.LastPos.X = this.Box.Pos.X;
	this.LastPos.Y = this.Box.Pos.Y;
	this.TimeAtt += DeltaTime;
	if ( (87 in KeysDown || 38 in KeysDown) &&  this.GroundLanded== true /*65 in KeysDown || 37 in KeysDown*/)  // TOP
	{
		if (this.AcceJump >= this.hauteurMax)
		{
			this.AcceJump=this.hauteurMax;
		}
		if( this.CurrentState != State.StateTop )
			this.changeState( State.StateTop );


		this.isJumping = true;
		this.AcceJump += DeltaTime;
		
		//this.AcceJump =150;
		//this.SpeedJump += this.AcceJump * DeltaTime * 100 +100;
		//this.Box.Pos.Y += this.Angle * DeltaTime;

		//this.Box.Pos.Y += this.SpeedFall * 2 * DeltaTime;
		this.GroundLanded = false;
		this.PassingTroughtHybrid = true;

		/*if( this.CurrentState != State.StateLeft )
			
			this.changeState( State.StateLeft );
		this.Box.Pos.X -= this.Speed * DeltaTime;*/
	}

	//jump
	else if ( 65 in KeysDown || 37 in KeysDown /*(87 in KeysDown || 38 in KeysDown) &&  this.GroundLanded== true*/ ) //Left
	{
		
		if( this.CurrentState != State.StateLeft )
			
		this.changeState( State.StateLeft );
		this.Box.Pos.X -= this.Speed * DeltaTime;

		/*if( this.CurrentState != State.StateTop )
			this.changeState( State.StateTop );

		this.Box.Pos.Y -= this.SpeedJump * 20 * DeltaTime;
		this.Box.Pos.Y += this.SpeedFall * 2 * DeltaTime;
		this.GroundLanded = false;*/
		
	
		/*DeltaTime * (function(){this.Box.Pos.Y += this.gravity;},1);*/  
		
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
	
	else if(32 in KeysDown && this.TimeAtt >= 2 || 17 in KeysDown && this.TimeAtt >= 2) //Attack
	{
		//determiner direction et la position initial projectile
		this.TimeAtt = 0;
		var ProjX = 0;
		var ProjY = 0;
		var Direction = 0;
			
		if(this.CurrentState == State.StateRight || this.CurrentState == State.StateIdle_Right  )
		{
			ProjY = this.Box.Pos.Y + 20;
			ProjX = this.Box.Pos.X + this.Box.Width/2.4;
			Direction = Dir.DirRight;
			

		}
		else if(this.CurrentState == State.StateLeft || this.CurrentState == State.StateIdle_Left )
		{
			ProjY = this.Box.Pos.Y + 20;
			ProjX = this.Box.Pos.X + 3;
			Direction = Dir.DirLeft;
			
		}
		var Project =  new AttackSamurai( ProjX,ProjY,Direction );
		Project.init();
		MyGame.addLevEl( Project );
	}
	else
	{
		this.toIdleState();
	}

	if( this.isJumping == true )
	{
		var Value = 4 * Math.sin( 4* this.Angle ) + 3;
		Value -= 5;
		this.Angle += 0.01;

		if( this.Angle > .67 )
		{
			this.isJumping = false;
			this.Angle = .2;
		}

		this.Box.Pos.Y -=  Value * this.Speed * this.AcceJump *  DeltaTime;


	} 
	if( this.GroundLanded != true )
	{
		this.Box.Pos.Y -= this.SpeedJump * 1 * DeltaTime;
		this.SpeedJump -= 5;
		

	}
	this.Box.Pos.Y += this.Gravity * DeltaTime ;
	

	var ListColl = getObjectCollided(this);
	if( ListColl.length > 0 )
	{
		for( var i=0; i< ListColl.length;i++)
		{
			this.testCollision( ListColl[i] );
		}
	}
	else
	{
		this.PassingTroughtHybrid = false;
	}





/*
	// if a collision happen, just back to your last position
	if(  isObjectCollided( this ) == true )
	{
		var ListColl = getObjectCollided(this);
		for( var i=0; i< ListColl.length;i++)
		{
			if( ListColl[i].Type == LevBoxType.LevBoxType_Solid )
			{
				var TempPos = this.Box.Pos;
				this.Box.Pos.Y = this.LastPos.Y;
				if(  isObjectCollided( this ) == true )
				{
					this.Box.Pos.Y = TempPos.Y;
					this.Box.Pos.X = this.LastPos.X;
					if(  isObjectCollided( this ) == true )
					{
						this.Box.Pos.Y = this.LastPos.Y;
					}
				}
				else
				{
					//collision en Y
					this.Gravity = 100;
				 	this.GroundLanded = true;
				 	this.SpeedJump = 200;
				}
			}
			else if( ListColl[i].Type == LevBoxType.LevBoxType_Hybrid )
			{
				var TempPos = this.Box.Pos;

				if (83 in KeysDown || 40 in KeysDown)
				{

				}

				this.Box.Pos.Y = this.LastPos.Y;
				if(  isObjectCollided( this ) == true )
				{
					this.Box.Pos.Y = TempPos.Y;
					this.Box.Pos.X = this.LastPos.X;
					if(  isObjectCollided( this ) == true )
					{
						if (83 in KeysDown || 40 in KeysDown)
						{
							this.Box.Pos.Y = TempPos.Y;
						}
						else
							this.Box.Pos.Y = this.LastPos.Y;
					}
					
				}
				else	
				{
					if (83 in KeysDown || 40 in KeysDown)
					{
						this.Box.Pos.Y = TempPos.Y;
					}

					//collision en Y
					/*this.Gravity = 100;
				 	this.GroundLanded = true;
				 	this.SpeedJump = 200;
				}
			}
		}
	 }
	 else
	 {
		 //this.Gravity = 1;
	 }
*/
	this.TabSprite[this.CurrentState].update( this.Box.Pos.X,this.Box.Pos.Y);
};

Player.prototype.hit = function()
{
	MyGame.removeEl(this);	
}
// 0.2 à .67
Player.prototype.testValeur = function ()
{
	var Value = 4 * Math.sin( 4* this.Angle ) + 3;
	this.Angle += 0.01;
	console.log( "Angle :" + this.Angle + " value :" + Value  );

};

Player.prototype.testCollision = function( Element )
{
	if( Element.Type == LevBoxType.LevBoxType_Hybrid )
	{
		if (83 in KeysDown || 40 in KeysDown) 
		{
			this.Gravity = 300;
		 	this.GroundLanded = true;
			this.SpeedJump = 0;
		 	this.isJumping = false;
			this.Angle = .2;
		 	this.PassingTroughtHybrid = true;
		}
		else
		{
			if( this.PassingTroughtHybrid == false)
			{
				var TempPos = this.Box.Pos;
				this.Box.Pos.Y = this.LastPos.Y;
				if(  this.isObjCollided( Element ) == true )
				{
					this.Box.Pos.Y = TempPos.Y;
					this.Box.Pos.X = this.LastPos.X;
					if(  this.isObjCollided( Element ) == true )
					{
						this.Box.Pos.Y = this.LastPos.Y;
					}
				}
				else
				{
					//collision en Y
					this.Gravity = 300;
				 	this.GroundLanded = true;
					this.SpeedJump =0;
				 	this.Angle = .2;
				 	this.isJumping = false;
				}	
			}
		}
	}
	else if ( Element instanceof LevelTeleport )
	{
		MyGame.setLevel( Element.NextLevel );
	}
	else
	{
		var TempPos = this.Box.Pos;
		this.Box.Pos.Y = this.LastPos.Y;
		if(  this.isObjCollided( Element ) == true )
		{
			this.Box.Pos.Y = TempPos.Y;
			this.Box.Pos.X = this.LastPos.X;
			if(  this.isObjCollided( Element ) == true )
			{
				this.Box.Pos.Y = this.LastPos.Y;
			}
		}
		else
		{
			//collision en Y
			this.Gravity = 300;
		 	this.GroundLanded = true;
		 	this.SpeedJump = 0;
		 	this.isJumping = false;
			this.Angle = .2;
		}
	}
}

Player.prototype.isObjCollided = function (Obj)
{
	return isScaledRectCollided(Obj.Box, Obj.Scale,this.Box,this.Scale) ;
}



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
	
	/*if( GlobalValue.DebugMode )
	{
		drawDebugRect(this,Context);
	}*/
}

console.log('Player.js loaded');