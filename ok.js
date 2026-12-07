function pressed(){
  document.getElementById("button").style.display = "none";
  document.getElementById("butn").style.display = "none";
  document.getElementById("ok").style.display = "flex";
  document.getElementById("h").style.display = "flex";
  document.getElementById("h").style.visibility = "visible";
  document.getElementById("ok").style.flexDirection = "row";
  document.getElementById("ok").style.flexWrap = "wrap";
} 
const ok = document.querySelector("#ok");
const main = document.querySelector("#main");

main.innerHTML= `
<div id="helpdiv">
<div id="helpin">
<button onclick="showpath()">show path</button>
<button onclick="cl()">close </button>
<div id="mm">
<p>red button with press<br>red astrisk<br> red button again<br> the ???<br>
and the yellow square</p>
</div>
</div>
</div>

<div id="back">
<div id="backin">
<p>congrats you found the mystery</p>
<div id="gif">
<img src="pic/win.gif" alt="mystery">
</div>
<p></p>
<button onclick="closed()">back</button>
</div>
</div>

<div id="ok">
<div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div>
<div class="red"></div>
<div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div>
<div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div>
<div class="star"></div><div class="star"></div>
<div class="zigzag"></div>
<div class="textdiv" ></div><div class="textdiv" ></div> <div class="star"></div><div class="textdiv" ></div><div class="textdiv" ></div>
<div class="red"></div><div class="red"></div><div class="red"></div>
<div class="textdiv" ></div>
<div class="red"></div>
<div class="textdiv" ></div>
<div class="textdiv" ></div>
<div class="red"></div>
<div class="textdiv" ></div>
<div class="textdiv" ></div>
<div class="zigzag"></div>
<div class="star"></div>
<div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div>

<div class="red">
<p id="red3"></p></div>


<div class="textdiv" id="1">
    <p class="text" id="text1" onclick="dis()" style="display:none;"> ??? </p>
</div>
<div class="textdiv center" style="margin-left: 20px;">
<div id="two" onclick="dis3()">!</div>
  </div>
<div class="red center" onclick="pressed2()"><p id="red1" onclick="dis2()">press</p></div>
<div class="textdiv" id="three">
<div id="three-1" onclick="show()">*</div>
<div id="three-2">red again?</div>
</div>

<div class="textdiv" ></div><div class="textdiv" ></div><div class="textdiv" ></div>
<div class="red"></div>
<div class="star"></div>
<div class="red"></div>
<div class="textdiv" ></div><div class="textdiv" ></div>
<div class="red"></div>
<div class="zigzag"></div><div class="zigzag"></div>
<div class="textdiv" ></div>
<div class="star"></div> 
<div class="zigzag"></div><div class="zigzag"></div>

</div>
`

function dis(){
  document.getElementById("1").style.visibility = "hidden";
  document.getElementById("two").style.display = "grid";
  document.getElementById("red3").innerHTML = "→";
}
function dis2(){
  document.getElementById("three").style.display = "none";
  document.getElementById("red1").innerHTML = "←";
  document.getElementById("text1").style.display = "flex";
}
function dis3(){
 document.getElementById("back").style.display = "flex";
}
function pressed2(){
  document.getElementById("three").style.marginRight = "0px";
  document.getElementById("three").style.marginLeft = "0px";
  document.getElementById("three").style.scale = "1.5";
  document.getElementById("three").style.transition = "all 3s ease";
  document.getElementById("three-1").style.display = "flex";
  document.getElementById("three").style.marginTop = "-80px";
  document.getElementById("red1").style.marginTop = "25px";
  document.getElementById("red1").style.marginLeft = "20px";
  document.getElementById("red1").style.fontSize = "30px";
}

function show(){
  document.getElementById("three-1").style.display = "none";
  document.getElementById("three-2").style.display = "flex";
}
function showpath(){
  document.querySelector("#helpin").style.height  = "350px";
  document.querySelector("#helpin").style.width  = "300px";
  document.getElementById("mm").style.display = "flex";
}
function help(){
  document.getElementById("helpdiv").style.display = "flex";
}
function closed(){
  document.getElementById("back").style.display = "none";
}
function cl(){
  document.getElementById("helpdiv").style.display = "none";
}
const gifs = [
  url("pic/discord-light-theme.gif"),
  url("pic/gta.gif"),
  url("pic/johnny-silverhand.gif"), 
  url("pic/ragebait-bait.gif"),
  url("pic/rickroll-roll.gif.gif"),
  url("pic/cat-silly.gif"),
];
const randomgif = gifs[Math.floor(Math.random()*gifs.length)];
const gif = document.querySelector("#gif");
function another(){
  var a = Math.floor(Math.random() * gifs.length);
            var rangif = gif[a];
            gif.style.backgroundImage = rangif;
}