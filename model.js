const cases=[[79.49,24],[128.4791655631,30],[181.87,35]],get=id=>document.getElementById(id),slider=get("pe"),buttons=document.querySelectorAll(".tabs button");let index=1;
function compute(i,m){const [value,base]=cases[i],price=value*m/base;return {price,eps:value*.85653/base,change:(price/166.80-1)*100}}
function draw(){const {price,eps,change}=compute(index,+slider.value);get("price").textContent="HK$"+price.toFixed(2);get("eps").textContent="Core EPS · RMB "+eps.toFixed(2);get("multiple").textContent=slider.value+"×";get("delta").textContent=(change<0?"−":"+")+Math.abs(change).toFixed(1)+"% vs. close"}
buttons.forEach((b,i)=>b.onclick=()=>{index=i;slider.value=cases[i][1];buttons.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));draw()});slider.oninput=draw;draw();
