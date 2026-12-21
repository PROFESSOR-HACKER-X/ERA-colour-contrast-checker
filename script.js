function hexToRgb(hex){const m=/^#?([0-9a-f]{6})$/i.exec((hex||'').trim());if(!m)return null;const n=parseInt(m[1],16);return{r:n>>16&255,g:n>>8&255,b:n&255};}
function luminance(c){const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);}
function contrastRatio(a,b){const l1=luminance(a),l2=luminance(b),hi=Math.max(l1,l2),lo=Math.min(l1,l2);return (hi+0.05)/(lo+0.05);}
if(typeof module!=='undefined')module.exports={hexToRgb,luminance,contrastRatio};
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id);
const toHex=c=>'#'+[c.r,c.g,c.b].map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('').toUpperCase();
function setPair(fg,bg){$('fgColor').value=fg;$('fgHex').value=fg.toUpperCase();$('bgColor').value=bg;$('bgHex').value=bg.toUpperCase();render();}
function render(){const fg=hexToRgb($('fgHex').value),bg=hexToRgb($('bgHex').value);
 if(!fg||!bg){$('msg').textContent='Enter colours as 6-digit hex, for example #F0F4F8.';return;}
 const ratio=contrastRatio(fg,bg);
 $('ratio').textContent=ratio.toFixed(2)+' : 1';
 $('grade').textContent=ratio>=7?'AAA':ratio>=4.5?'AA':ratio>=3?'AA Large':'Fail';
 const p=$('preview');p.style.color=$('fgHex').value;p.style.background=$('bgHex').value;
 const rows=[['AA — normal text (4.5:1)',ratio>=4.5],['AA — large text (3:1)',ratio>=3],['AAA — normal text (7:1)',ratio>=7],['AAA — large text (4.5:1)',ratio>=4.5]];
 $('checks').innerHTML=rows.map(r=>'<div class="item"><div class="grow">'+r[0]+'</div><span class="pill '+(r[1]?'ok':'bad')+'">'+(r[1]?'✓ Pass':'✕ Fail')+'</span></div>').join('');
 $('msg').textContent=ratio>=4.5?'✓ This pair is safe for normal body text.':ratio>=3?'Only use this pair for large headings, not body text.':'✕ Too low — press Auto-Fix Text for a readable version.';}
['fgColor','bgColor'].forEach(id=>$(id).oninput=()=>{$(id.replace('Color','Hex')).value=$(id).value.toUpperCase();render();});
['fgHex','bgHex'].forEach(id=>$(id).oninput=()=>{const c=hexToRgb($(id).value);if(c)$(id.replace('Hex','Color')).value=toHex(c);render();});
$('swapBtn').onclick=()=>setPair($('bgHex').value,$('fgHex').value);
$('randomBtn').onclick=()=>{const rnd=()=>toHex({r:Math.random()*255,g:Math.random()*255,b:Math.random()*255});setPair(rnd(),rnd());};
$('fixBtn').onclick=()=>{let fg=hexToRgb($('fgHex').value);const bg=hexToRgb($('bgHex').value);if(!fg||!bg)return;
 const dir=luminance(bg)<0.5?1:-1;let guard=0;
 while(contrastRatio(fg,bg)<4.5&&guard++<60){fg={r:fg.r+dir*6,g:fg.g+dir*6,b:fg.b+dir*6};
  fg={r:Math.max(0,Math.min(255,fg.r)),g:Math.max(0,Math.min(255,fg.g)),b:Math.max(0,Math.min(255,fg.b))};}
 setPair(toHex(fg),toHex(bg));$('msg').textContent='★ Text colour adjusted until it passes AA for normal text.';};
render();
}
