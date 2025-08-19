function SpawnManager( TabSpawnBox )
{
	this.TabSpawnBox = TabSpawnBox;
	this.TimeBeforeSpawn = 5;
	
	this.Timer = 0;
}
	
SpawnManager.prototype.init = function()
{
}

SpawnManager.prototype.update = function(DeltaTime)
{
	this.Timer += DeltaTime;
	
	if( this.Timer >= this.TimeBeforeSpawn )
	{
		this.Timer =0;
		
	var SpawnPoint = Math.floor( Math.random(5) +1 );
		
		if (SpawnPoint ==1)
		{
			spawning1 ();
		}
		else if (SpawnPoint ==2)
		{
			spawning2 ();
		}
		else if (SpawnPoint ==3)
		{
			spawning3 ();
		}
		else if (SpawnPoint ==4)
		{
			spawning4 ();
		}
		else (SpawnPoint ==5)
		{
			spawning5 ();
		}
		
	}
}

SpawnManager.prototype.draw = function()
{
}