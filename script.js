// MATRIX style animation (simple canvas)
(function(){
  const holder = document.getElementById("matrix");
  const canvas = document.createElement("canvas");
  holder.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  let w, h, cols, fontSize = 14, drops;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    cols = Math.floor(w / fontSize);
    drops = new Array(cols).fill(1);
  }
  window.addEventListener('resize', resize);
  resize();

  const chars = "01XZ#@*&%abcdef<>/\\|";
  function draw(){
    ctx.fillStyle = "rgba(0,0,0,0.08)";
    ctx.fillRect(0,0,w,h);
    ctx.fillStyle = "#8f5aff";
    ctx.font = fontSize + "px monospace";
    for(let i=0;i<drops.length;i++){
      const text = chars[Math.floor(Math.random()*chars.length)];
      ctx.fillText(text, i*fontSize, drops[i]*fontSize);
      if(drops[i]*fontSize > h && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  setInterval(draw, 45);
})();
