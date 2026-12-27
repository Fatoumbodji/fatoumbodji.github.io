(function(){
var D=window.MISSION_CHECKLIST;if(!D||D.pending)return;
var U=D.ui,S=D.S,W=D.W,app=document.getElementById("app"),pn=document.getElementById("pending");
if(pn)pn.hidden=true;
var st=S.map(function(){return"unset"}),force={},fk=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function btn(c,x){var b=el("button",c,x);b.type="button";return b}
function boxOf(p){var d=el(p.tag||"div","box");p.items.forEach(function(i,k){d.appendChild(el("b",null,i[0]));d.appendChild(document.createTextNode(" "+i[1]+(k<p.items.length-1?" ":"")))});return d}
var nx=el("div","next");nx.setAttribute("aria-live","polite");
var mt=el("div","meter"),bar=el("i");mt.appendChild(bar);mt.setAttribute("role","progressbar");mt.setAttribute("aria-valuemin","0");mt.setAttribute("aria-valuemax",S.length);mt.setAttribute("aria-labelledby","count");
var ct=el("p","count");ct.id="count";var list=el("div");
var rs=btn("reset",U.reset);
var sk=el("div","sticky");sk.appendChild(ct);sk.appendChild(mt);
app.innerHTML="";app.appendChild(nx);app.appendChild(sk);app.appendChild(list);
function offs(){var hd=document.querySelector(".site-header"),p=hd?getComputedStyle(hd).position:"";app.parentNode.style.setProperty("--tb-top",(p==="sticky"||p==="fixed")?hd.offsetHeight+"px":"0px")}
offs();window.addEventListener("resize",offs);
D.boxes.forEach(function(b){app.appendChild(boxOf({items:[b]}))});
app.appendChild(rs);app.appendChild(el("p","pdfnote",U.saved));
function first(){for(var k=0;k<S.length;k++)if(st[k]!=="done")return k;return -1}
function render(){
var open={};[].forEach.call(list.querySelectorAll(".det"),function(d,k){open[k]=!d.hidden});
for(var q in force)open[q]=force[q];force={};
list.innerHTML="";var cur=first(),n=0;
S.forEach(function(s,k){
if(st[k]==="done")n++;
var it=el("div","item"+(k===cur?" current":""));it.id="p"+k;it.dataset.s=st[k];
it.appendChild(el("div","stage",U.stage+s.e+" · "+U.point+" "+(k+1)+" "+U.sur+" "+S.length));
it.appendChild(el("div","t",s.t));it.appendChild(el("div","when",U.when+W[k]));
var sg=el("div","seg");sg.setAttribute("role","group");sg.setAttribute("aria-label",s.t);
["done","todo","unsure"].forEach(function(v){
var b=btn(null,U.lab[v]);b.dataset.f=k+v;b.setAttribute("aria-pressed",st[k]===v?"true":"false");
b.onclick=function(){st[k]=st[k]===v?"unset":v;force[k]=(st[k]==="todo"||st[k]==="unsure");fk=b.dataset.f;render()};sg.appendChild(b)});
var d=el("div","det");d.id="d"+k;d.hidden=(k in open)?!open[k]:!(st[k]==="todo"||st[k]==="unsure");
var m=btn("more",U.more);m.dataset.f=k+"m";m.setAttribute("aria-controls","d"+k);m.setAttribute("aria-expanded",String(!d.hidden));
m.onclick=function(){d.hidden=!d.hidden;m.setAttribute("aria-expanded",String(!d.hidden))};
sg.appendChild(m);it.appendChild(sg);
if(st[k]==="unsure")d.appendChild(el("p","hint",U.hint));
d.appendChild(el("h3",null,U.act+s.a));d.appendChild(el("p",null,s.d));
if(s.l.length){var u=el("ul");s.l.forEach(function(x){u.appendChild(el("li",null,x))});d.appendChild(u)}
var nm=s.f.split(" · "),lk=s.k||{},nl=nm.filter(function(n){return lk[n]}).length;
var ch=el("span","chip",nl&&U.toolL?U.toolL:(nm.length>1?U.toolN:U.tool1));
nm.forEach(function(n,i){if(i)ch.appendChild(document.createTextNode(" · "));if(lk[n]){var a=el("a",null,n);a.href=lk[n];ch.appendChild(a)}else ch.appendChild(document.createTextNode(n))});
d.appendChild(ch);
it.appendChild(d);list.appendChild(it)});
bar.style.width=(n*100/S.length)+"%";mt.setAttribute("aria-valuenow",n);
ct.textContent=n+" "+(n>1?U.pts:U.pt)+" "+U.sur+" "+S.length+" "+U.faits;
nx.innerHTML="";
if(cur<0){nx.appendChild(el("b",null,U.doneT));nx.appendChild(el("p",null,U.doneX))}
else{nx.appendChild(el("b",null,n===0?U.start:U.next));nx.appendChild(el("p",null,S[cur].a));
var g=btn(null,U.goto+(cur+1));g.onclick=function(){var t=document.getElementById("p"+cur);t.scrollIntoView({behavior:"smooth",block:"center"});t.tabIndex=-1;t.focus({preventScroll:true})};nx.appendChild(g)}
if(fk){var f=list.querySelector('[data-f="'+fk+'"]');if(f)f.focus();fk=null}}
rs.onclick=function(){st=S.map(function(){return"unset"});force={};fk=null;render()};
var sec=document.getElementById("print"),pr=el("details"),sm=el("summary");sm.appendChild(el("h2",null,U.printT)).id="pt";pr.appendChild(sm);sec.appendChild(pr);
var wr=el("div","twrap");wr.tabIndex=0;wr.setAttribute("role","region");wr.setAttribute("aria-label",U.printT);
var tb=el("table"),hr=el("tr");U.cols.forEach(function(c){hr.appendChild(el("th",null,c))});tb.appendChild(el("thead")).appendChild(hr);
var tbody=el("tbody");S.forEach(function(s,k){var r=el("tr");[s.e,(k+1)+". "+s.t,W[k],s.a,"☐"].forEach(function(x){r.appendChild(el("td",null,x))});tbody.appendChild(r)});
tb.appendChild(tbody);wr.appendChild(tb);pr.appendChild(wr);pr.appendChild(boxOf({tag:"p",items:D.printBox}));pr.appendChild(el("p","pdfnote",U.printNote));
var wasOpen=null;
window.addEventListener("beforeprint",function(){if(wasOpen===null)wasOpen=pr.open;pr.open=true});
window.addEventListener("afterprint",function(){if(wasOpen!==null)pr.open=wasOpen;wasOpen=null});
render();
})();
