function loadResources(Game)
{
	//backGroundImage
	Resource.load(["img/jsplatform_b0.png","img/jsplatform_b1.png"]);
	Resource.load(["img/backZel.png"]);
	Resource.load(["img/GreenSoldier.png"]);
	Resource.load(["img/rogue_like_900.png"]);
	Resource.load(["img/rogue_like_2.png"]);
	Resource.load(["img/menu.png"]);
	Resource.load(["img/tuto.png"]);
	Resource.load(["img/subzero.png"]);
	//playerSprite
	Resource.load(["img/linkSpriteSet.gif"]);
	Resource.load(["img/samourai.png"]);
    Resource.load(["img/stormtrooper.png"]);
    Resource.load(["img/Dr_Robotnik.png"]);
}


(function() {
    var resourceCache = {};
    var loading = [];
    var readyCallbacks = [];

    // Load an image url or an array of image urls
    function load(urlOrArr) {
        if(urlOrArr instanceof Array) {
            urlOrArr.forEach(function(url) {
                _load(url);
            });
        }
        else {
            _load(urlOrArr);
        }
    }

    function _load(url) {
        if(resourceCache[url]) {
            return resourceCache[url];
        }
        else {
            var img = new Image();
            img.onload = function() {
                resourceCache[url] = img;

                if(isReady()) {
                    readyCallbacks.forEach(function(func) { func(); });
                }
            };
            resourceCache[url] = false;
            img.src = url;
        }
    }

    function get(url) {
        return resourceCache[url];
    }

    function isReady() {
        var ready = true;
        for(var k in resourceCache) {
            if(resourceCache.hasOwnProperty(k) &&
               !resourceCache[k]) {
                ready = false;
            }
        }
        return ready;
    }

    function onReady(func) {
        readyCallbacks.push(func);
    }

    window.Resource = { 
        load: load,
        get: get,
        onReady: onReady,
        isReady: isReady
    };
})();