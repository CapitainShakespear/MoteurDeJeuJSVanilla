
//Exemple de création de level, mettre tous les levels ici
var LevelName =
{
	Menu : 1,
	Level_1 : 2,
	Level_2 : 3
};

function LevelFactory()
{}

// How to create a sprite
/*
	Param1: SpriteSheet, the image
	Param2-3: The place in the spriteSheet
	param4-5: Width and Height of the clip image
	param6-7:Position on the Canvas
	param8-9: Size on the canvas
	param10: scale on screen
*/

LevelFactory.prototype.generateLevel = function( LvlName )
{
	var BackGroundImage = new Array();
	var LevelEl = new Array();
	if( LvlName == LevelName.Menu )
	{
		BackGroundImage.push( new Sprite( Resource.get( "img/menu.png" ),0,0,0,0, GlobalValue.CanvasWidth, GlobalValue.CanvasHeight,0,0,1 ) );
		LevelEl.push( new LevelBox( new Rect( new Pos(0,830)	,900,86 ) 	,1, LevBoxType.LevBoxType_Solid ));
		LevelEl.push( new LevelTeleport( new Rect(new Pos (185,739) ,160,95) ,LevelName.Level_1));
		LevelEl.push( new LevelTeleport( new Rect(new Pos (555,739) ,160,95) ,LevelName.Tuto));


		
		
	}
	if( LvlName == LevelName.Tuto )
	{
		
		BackGroundImage.push( new Sprite( Resource.get( "img/tuto.png" ),0,0,0,0, GlobalValue.CanvasWidth, GlobalValue.CanvasHeight,0,0,1 ) );
		LevelEl.push( new LevelBox( new Rect( new Pos(0,830)	,900,86 ) 	,1, LevBoxType.LevBoxType_Solid ));
		LevelEl.push( new LevelTeleport( new Rect(new Pos (185,739) ,160,95) ,LevelName.Level_1));
		MyGame.setPlayerPos( 555,750);


		
		
	}
	if( LvlName == LevelName.Level_1 )
	{
		BackGroundImage.push( new Sprite( Resource.get( "img/rogue_like_900.png" ),0,0,0,0, GlobalValue.CanvasWidth, GlobalValue.CanvasHeight,0,0,1 ) );

											//LevelElement(Rect,SpriteSheet,SpriteX,SpriteY,Scale )

		LevelEl.push( new Enemy (600,575));
		LevelEl.push( new Enemy (500,388));
		LevelEl.push( new Enemy (0,177));
		LevelEl.push( new Enemy (300,703));
		LevelEl.push( new Enemy (700,176));

		var TabSpawnBox = new Array();
		TabSpawnBox.push(  new SpawnBox (600,575) );
		TabSpawnBox.push(  new SpawnBox (500,388) );
		TabSpawnBox.push(  new SpawnBox (0,177) );
		TabSpawnBox.push(  new SpawnBox (300,703) );
		TabSpawnBox.push(  new SpawnBox (700,176) );

		var SpawnMan = new SpawnManager( TabSpawnBox, 1 )
		function spawning1 ()
		{
			LevelEl.push( new Enemy (600,575));
		}
		function spawning2 ()
		{
			LevelEl.push( new Enemy (500,388));
		}
		function spawning3 ()
		{
			LevelEl.push( new Enemy (0,177));
		}
		function spawning4 ()
		{
			LevelEl.push( new Enemy (300,703));
		}
		function spawning5 ()
		{
			LevelEl.push( new Enemy (700,176));
		}
		LevelEl.push( new LevelBox( new Rect( new Pos(0,238)	,150,250 )	,1, LevBoxType.LevBoxType_Solid ));
		LevelEl.push( new LevelBox( new Rect( new Pos(0,488)	,61,283 ) 	,1, LevBoxType.LevBoxType_Solid ));
		LevelEl.push( new LevelBox( new Rect( new Pos(0,764)	,900,86 ) 	,1, LevBoxType.LevBoxType_Solid ));
		LevelEl.push( new LevelBox( new Rect( new Pos(154,449)	,307,39 ) 	,1, LevBoxType.LevBoxType_Solid ));
		LevelEl.push( new LevelBox( new Rect( new Pos(748,237)	,154,40 ) 	,1, LevBoxType.LevBoxType_Solid ));
		LevelEl.push( new LevelBox( new Rect( new Pos(838,273)	,62,493 ) 	,1, LevBoxType.LevBoxType_Solid ));
		LevelEl.push( new LevelBox( new Rect( new Pos(0,0)		,1,900 ) 	,1, LevBoxType.LevBoxType_Solid ));		
		LevelEl.push( new LevelBox( new Rect( new Pos(0,0)		,900,1 ) 	,1, LevBoxType.LevBoxType_Solid ));	
		LevelEl.push( new LevelBox( new Rect( new Pos(899,0)	,1,900 ) 	,1, LevBoxType.LevBoxType_Solid ));

		LevelEl.push( new LevelBox( new Rect( new Pos(61,637)	,778,13 ) 	,1, LevBoxType.LevBoxType_Hybrid ));
		LevelEl.push( new LevelBox( new Rect( new Pos(565,492)	,144,40 ) 	,1, LevBoxType.LevBoxType_Hybrid ));

		LevelEl.push( new LevelTeleport( new Rect(new Pos (768,110) ,99,99) ,LevelName.Level_2));
		MyGame.setPlayerPos( 50,167);
	}
	if( LvlName == LevelName.Level_2 )
	{
		BackGroundImage.push( new Sprite( Resource.get( "img/rogue_like_2.png" ),0,0,0,0, GlobalValue.CanvasWidth, GlobalValue.CanvasHeight,0,0,1 ) );
		
		LevelEl.push( new Subzero (200,640));
		LevelEl.push( new Enemy (625,575));
		LevelEl.push( new Enemy (500,388));
		LevelEl.push( new Enemy (0,177));
		LevelEl.push( new Enemy (300,540));
		LevelEl.push( new Enemy (700,176));

		LevelEl.push( new LevelBox( new Rect( new Pos(0,238)	,150,38 )	,1,LevBoxType.LevBoxType_Solid ));//Platforme Spawn, Porte
		
		
		LevelEl.push( new LevelBox( new Rect( new Pos(636,340)	,264,38 ) 	,1,	LevBoxType.LevBoxType_Solid ));//Platforme droite	
		
		
		LevelEl.push( new LevelBox( new Rect( new Pos(0,468)	,462,38 ) 	,1,LevBoxType.LevBoxType_Solid ));//Platforme du millieux
		
		
		LevelEl.push( new LevelBox( new Rect( new Pos(199,355)	,36,30 ) 	,1,LevBoxType.LevBoxType_Hybrid ));//Gargouille de profil

		LevelEl.push( new LevelBox( new Rect( new Pos(0,715)	,899,185 ) 	,1,LevBoxType.LevBoxType_Solid ));//Plancher de terre
		
		
		
		LevelEl.push( new LevelBox( new Rect( new Pos(577,571)		,39,51 ) 	,1,LevBoxType.LevBoxType_Hybrid ));//Gargouille grise
		
		LevelEl.push( new LevelBox( new Rect( new Pos(776,627)		,75,1 ) 	,1,LevBoxType.LevBoxType_Hybrid )); //Gargouille d'oré
			
		LevelEl.push( new LevelBox( new Rect( new Pos(0,0)		,1,900 ) 	,1, LevBoxType.LevBoxType_Solid ));	
		LevelEl.push( new LevelBox( new Rect( new Pos(0,0)		,900,1 ) 	,1, LevBoxType.LevBoxType_Solid ));	
		LevelEl.push( new LevelBox( new Rect( new Pos(859,0)	,1,900 ) 	,1, LevBoxType.LevBoxType_Solid ));
		MyGame.setPlayerPos( 75,167);
	}
	//J'ai certain doute sur le positionnement de cette ligne de code ici bas, demander au prof!
	return new Level( BackGroundImage,LevelEl ) ;
}


	/*var LevelInfo = [
			[	//DÉPART
				["!!","!!","!!","!!","!!","!!","!!","+U","!!","!!","!!","!!","!!","!!","!!"],
				["!!","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","!!"],
				["!!","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","!!"],
				["!!","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","!!"],
				["+L","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","+R"],
				["!!","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","!!"],
				["!!","  ","  ","  ","  ","  ","  ","Pl","  ","  ","  ","  ","  ","  ","!!"],
				["!!","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","  ","!!"],
				["!!","!!","!!","!!","!!","!!","!!","+D","!!","!!","!!","!!","!!","!!","!!"]
			]
		];
		*/