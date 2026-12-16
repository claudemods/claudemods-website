/* Avenger Calculator core — expression engine shared by the native app (QML) and the demo.
   Modes: simple, science, statistics, numeral (hex/dec/oct/bin with bitwise ops). */
var CalcCore = (function () {
  var CONST = { pi: Math.PI, e: Math.E, phi: (1 + Math.sqrt(5)) / 2, c: 299792458, g: 9.80665, G: 6.6743e-11, h: 6.62607015e-34, hbar: 1.054571817e-34, k: 1.380649e-23,
    NA: 6.02214076e23, R: 8.314462618, e0: 8.8541878128e-12, mu0: 1.25663706212e-6, me: 9.1093837015e-31, mp: 1.67262192369e-27, qe: 1.602176634e-19, sigma: 5.670374419e-8 };
  var CONST_LIST = [["π", "pi", "Pi"], ["e", "e", "Euler's number"], ["φ", "phi", "Golden ratio"], ["c", "c", "Speed of light (m/s)"], ["g", "g", "Standard gravity (m/s²)"], ["G", "G", "Gravitational constant"],
    ["h", "h", "Planck constant"], ["ħ", "hbar", "Reduced Planck constant"], ["k", "k", "Boltzmann constant"], ["Nₐ", "NA", "Avogadro constant"], ["R", "R", "Gas constant"], ["ε₀", "e0", "Vacuum permittivity"],
    ["μ₀", "mu0", "Vacuum permeability"], ["mₑ", "me", "Electron mass"], ["mₚ", "mp", "Proton mass"], ["q", "qe", "Elementary charge"], ["σ", "sigma", "Stefan–Boltzmann constant"]];
  function fact(n) { if (n < 0 || Math.floor(n) !== n) { if (n < 0) throw "Domain error"; return gamma(n + 1); } if (n > 170) return Infinity; var r = 1; for (var i = 2; i <= n; ++i) r *= i; return r; }
  function gamma(z) { var g = 7, p = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z)); z -= 1; var x = p[0]; for (var i = 1; i < g + 2; ++i) x += p[i] / (z + i); var t = z + g + 0.5; return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x; }
  function toRad(x, a) { return a === "deg" ? x * Math.PI / 180 : a === "grad" ? x * Math.PI / 200 : x; }
  function fromRad(x, a) { return a === "deg" ? x * 180 / Math.PI : a === "grad" ? x * 200 / Math.PI : x; }
  function digitVal(ch) { var c = ch.toLowerCase(); return c >= "0" && c <= "9" ? c.charCodeAt(0) - 48 : c >= "a" && c <= "z" ? c.charCodeAt(0) - 87 : 99; }

  // ---- tokenizer + recursive-descent parser
  function evaluate(src, o) {
    o = o || {}; var angle = o.angle || "deg", base = o.base || 10, ans = o.ans || 0, mem = o.mem || 0, stats = o.stats || [];
    var s = String(src).replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/\s+/g, " ").trim();
    var i = 0;
    function peek() { while (s[i] === " ") ++i; return s[i]; }
    function num() {
      var st = i;
      if (base !== 10) { while (i < s.length && digitVal(s[i]) < base) ++i; if (st === i) throw "Syntax error"; var v = parseInt(s.slice(st, i), base); return v; }
      while (i < s.length && /[0-9.]/.test(s[i])) ++i;
      if ((s[i] === "e" || s[i] === "E") && /[0-9+-]/.test(s[i + 1] || "") && i > st) { var j = i + 1; if (s[j] === "+" || s[j] === "-") ++j; if (/[0-9]/.test(s[j] || "")) { while (/[0-9]/.test(s[j] || "")) ++j; i = j; } }
      var t = s.slice(st, i); if (t === "." || t === "") throw "Syntax error"; return parseFloat(t);
    }
    function ident() { var st = i; while (i < s.length && /[A-Za-z_0-9]/.test(s[i]) && !(base === 10 && false)) ++i; return s.slice(st, i); }
    var FN = {
      sin: function (x) { return Math.sin(toRad(x, angle)); }, cos: function (x) { return Math.cos(toRad(x, angle)); }, tan: function (x) { return Math.tan(toRad(x, angle)); },
      asin: function (x) { return fromRad(Math.asin(x), angle); }, acos: function (x) { return fromRad(Math.acos(x), angle); }, atan: function (x) { return fromRad(Math.atan(x), angle); },
      sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, asinh: Math.asinh, acosh: Math.acosh, atanh: Math.atanh,
      log: function (x) { return Math.log10(x); }, ln: Math.log, log2: Math.log2, exp: Math.exp, sqrt: function (x) { if (x < 0) throw "Domain error"; return Math.sqrt(x); }, cbrt: Math.cbrt,
      abs: Math.abs, int: Math.trunc, frac: function (x) { return x - Math.trunc(x); }, floor: Math.floor, ceil: Math.ceil, round: Math.round, fact: fact, gamma: gamma,
      sq: function (x) { return x * x; }, cube: function (x) { return x * x * x; }, inv: function (x) { if (x === 0) throw "Division by zero"; return 1 / x; }, pow10: function (x) { return Math.pow(10, x); }, neg: function (x) { return -x; },
      rad: function (x) { return x * Math.PI / 180; }, deg: function (x) { return x * 180 / Math.PI; }
    };
    function primary() {
      var c = peek();
      if (c === "(") { ++i; var v = orExpr(); if (peek() !== ")") throw "Missing )"; ++i; return v; }
      if (c === "|") { ++i; var a = orExpr(); if (peek() !== "|") throw "Missing |"; ++i; return Math.abs(a); }
      if (c === undefined) throw "Syntax error";
      if (/[A-Za-z_]/.test(c) && !(base > 10 && digitVal(c) < base && !/^(sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|asinh|acosh|atanh|log|ln|log2|exp|sqrt|cbrt|abs|int|frac|floor|ceil|round|fact|gamma|sq|cube|inv|pow10|neg|rad|deg|ans|mem|mod|and|or|xor|not|pi|phi|mean|sum|sumsq|count|median|stdev|stdevp|min|max)/.test(s.slice(i)))) {
        var id = ident(), lid = id.toLowerCase();
        if (lid === "ans") return ans; if (lid === "mem") return mem;
        if (lid === "not") return ~Math.trunc(unary());
        if (FN[lid] || FN[id]) { var f = FN[lid] || FN[id]; if (peek() === "(") { ++i; var arg = orExpr(); if (peek() !== ")") throw "Missing )"; ++i; return f(arg); } return f(unary()); }
        var N = stats.length;
        if (lid === "count") return N; if (lid === "sum") return stats.reduce(function (a, b) { return a + b; }, 0); if (lid === "sumsq") return stats.reduce(function (a, b) { return a + b * b; }, 0);
        if (lid === "mean") { if (!N) throw "No data"; return stats.reduce(function (a, b) { return a + b; }, 0) / N; }
        if (lid === "median") { if (!N) throw "No data"; var q = stats.slice().sort(function (a, b) { return a - b; }); return N % 2 ? q[(N - 1) / 2] : (q[N / 2 - 1] + q[N / 2]) / 2; }
        if (lid === "min") { if (!N) throw "No data"; return Math.min.apply(null, stats); } if (lid === "max") { if (!N) throw "No data"; return Math.max.apply(null, stats); }
        if (lid === "stdev" || lid === "stdevp") { var n2 = lid === "stdev" ? N - 1 : N; if (n2 < 1) throw "Not enough data"; var m = stats.reduce(function (a, b) { return a + b; }, 0) / N; return Math.sqrt(stats.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / n2); }
        if (CONST[id] !== undefined) return CONST[id]; if (CONST[lid] !== undefined) return CONST[lid];
        throw "Unknown: " + id;
      }
      return num();
    }
    function postfix() { var v = primary(); for (;;) { if (peek() === "!") { ++i; v = fact(v); } else if (peek() === "%" && s[i + 1] !== undefined && /[0-9(A-Za-z]/.test(s[i + 1]) && false) break; else if (peek() === "%") { var n = s[i + 1]; if (n === undefined || /[+\-*\/)^%&|<>]/.test(n)) { ++i; v = v / 100; } else break; } else break; } return v; }
    function power() { var b = postfix(); if (peek() === "^" && s[i + 1] !== "^") { ++i; var e = unary(); return Math.pow(b, e); } return b; }
    function unary() { if (peek() === "-") { ++i; return -unary(); } if (peek() === "+") { ++i; return unary(); } if (peek() === "~") { ++i; return ~Math.trunc(unary()); } return power(); }
    function term() { var v = unary(); for (;;) { var c = peek();
        if (c === "*") { ++i; v *= unary(); } else if (c === "/") { ++i; var d = unary(); if (d === 0) throw "Division by zero"; v /= d; }
        else if (c === "%") { ++i; var d2 = unary(); if (d2 === 0) throw "Division by zero"; v = v % d2; }
        else if (s.substr(i, 3).toLowerCase() === "mod") { i += 3; var d3 = unary(); if (d3 === 0) throw "Division by zero"; v = ((v % d3) + d3) % d3; }
        else if (c === "(" || (c !== undefined && /[A-Za-z]/.test(c) && !/^(and|or|xor|mod)/i.test(s.slice(i)))) { v *= power(); }   // implicit multiplication: 2(3), 2pi
        else break; } return v; }
    function sum() { var v = term(); for (;;) { var c = peek(); if (c === "+") { ++i; v += term(); } else if (c === "-") { ++i; v -= term(); } else break; } return v; }
    function shift() { var v = sum(); for (;;) { peek(); if (s.substr(i, 2) === "<<") { i += 2; v = Math.trunc(v) * Math.pow(2, Math.trunc(sum())); } else if (s.substr(i, 2) === ">>") { i += 2; v = Math.floor(Math.trunc(v) / Math.pow(2, Math.trunc(sum()))); } else break; } return v; }
    function andExpr() { var v = shift(); for (;;) { if (peek() === "&" || s.substr(i, 3).toLowerCase() === "and") { i += peek() === "&" ? 1 : 3; v = (Math.trunc(v) & Math.trunc(shift())); } else break; } return v; }
    function xorExpr() { var v = andExpr(); for (;;) { peek(); if (s.substr(i, 3).toLowerCase() === "xor") { i += 3; v = (Math.trunc(v) ^ Math.trunc(andExpr())); } else break; } return v; }
    function orExpr() { var v = xorExpr(); for (;;) { peek(); if (peek() === "|" && base !== -1 && depthAbs === 0) { ++i; v = (Math.trunc(v) | Math.trunc(xorExpr())); } else if (s.substr(i, 2).toLowerCase() === "or") { i += 2; v = (Math.trunc(v) | Math.trunc(xorExpr())); } else break; } return v; }
    var depthAbs = 0;
    if (!s.length) return { ok: true, value: 0 };
    try { var r = orExpr(); if (i < s.length) throw "Syntax error"; if (!isFinite(r)) throw (isNaN(r) ? "Domain error" : "Overflow"); return { ok: true, value: r }; }
    catch (e) { return { ok: false, error: String(e) }; }
  }

  function format(v, prec, base) {
    prec = prec || 12; base = base || 10;
    if (base !== 10) { var n = Math.trunc(v); var neg = n < 0 && false; if (n < 0) n = n >>> 0; var str = Math.abs(n).toString(base).toUpperCase(); if (base === 2) str = str.replace(/(?=(\d{4})+$)/g, " ").trim(); return (neg ? "-" : "") + str; }
    if (Math.abs(v) < 1e-300) return "0";
    var a = Math.abs(v);
    if (a >= 1e15 || a < 1e-9) { var e = v.toExponential(Math.min(prec - 1, 14)).replace(/\.?0+e/, "e").replace("e+", "e"); return e; }
    var t = Number(v.toPrecision(prec)); var out = String(t);
    if (/e/.test(out)) out = t.toFixed(Math.min(prec, 14)).replace(/\.?0+$/, "");
    return out;
  }
  function bits(v) { var t = (Math.trunc(v) >>> 0).toString(2); while (t.length < 32) t = "0" + t; return t; }
  return { evaluate: evaluate, format: format, bits: bits, CONST_LIST: CONST_LIST, CONST: CONST, fact: fact };
})();

/* Avenger Calculator (demo) — kcalc-style: Simple / Science / Statistics / Numeral, memory, constants, history, bit editor. Engine: CalcCore (shared with native). */
(()=>{
const st=document.createElement('style');st.textContent=`
.cc{height:100%;display:flex;flex-direction:column;gap:6px;padding:8px;background:#07131d;color:#e4f1f8;font-size:12px;overflow:auto;position:relative}
.cc .ccmr{display:flex;gap:5px;flex-wrap:wrap}.cc .ccpill{padding:5px 11px;border-radius:14px;background:#16354b;cursor:pointer;color:#fff;font-size:12px;user-select:none}.cc .ccpill.on{background:#1f9bd8}
.cc .ccds{align-self:stretch;box-sizing:border-box;min-width:0;background:#06141f;border:1px solid #2a4a63;border-radius:10px;padding:6px 12px;height:100px;flex:none;position:relative;text-align:right}
.cc .ccds .ccfl{position:absolute;left:10px;top:5px;color:#00ffff;font-size:11px;font-weight:700;display:flex;gap:6px}
.cc .ccds .ccex{margin-top:20px;color:#8fb0c4;font-size:15px;height:20px;overflow:hidden;white-space:nowrap;direction:rtl}
.cc .ccds .ccrs{font-size:36px;color:#fff;white-space:nowrap;overflow:hidden}.cc .ccds .ccrs.er{color:#ff7a7a;font-size:22px}
.cc .ccbits{align-self:stretch;display:grid;grid-template-columns:repeat(16,1fr);gap:2px;flex:none}.cc .ccbits span{background:#16354b;border-radius:3px;text-align:center;font-size:10px;padding:3px 0;cursor:pointer}.cc .ccbits span.on{background:#1f9bd8}
.cc .ccpads{display:flex;gap:10px;align-items:flex-start}.cc .ccgd{display:grid;gap:4px}
.cc button{background:#14344c;border:2px solid transparent;border-radius:8px;color:#fff;font:inherit;font-size:14px;cursor:pointer;height:38px;padding:0}.cc button:hover{filter:brightness(1.3)}
.cc button.n{background:#1d4468;font-size:19px;height:46px}.cc button.o{background:#2a6f9e;font-size:19px;height:46px}.cc button.c{background:#8a2a3a;font-size:17px;height:46px}.cc button.q{background:#1f9bd8;font-size:19px;height:46px}
.cc button.m{background:#1b3a52;height:32px;font-size:12px}.cc button.lit{border-color:#00ffff}
.cc .ccpop{position:absolute;z-index:9;background:#0b1620;border:1px solid #2a4a63;border-radius:10px;padding:6px;max-height:300px;overflow:auto;width:280px;left:8px;top:44px}
.cc .ccpop div{padding:5px 8px;border-radius:5px;cursor:pointer}.cc .ccpop div:hover{background:#1f7aa8}
.cc .cchs{position:absolute;right:0;top:0;bottom:0;width:230px;background:#0a1c2b;border-left:1px solid #1f3b4d;padding:8px;overflow:auto;z-index:8}.cc .cchs div{padding:4px 0;border-bottom:1px solid #123349;font-size:12px;cursor:pointer}`;
document.head.append(st);
const SIZES={simple:[340,430],science:[580,520],stats:[460,470],numeral:[520,560]};
BUILD.calc=(b)=>{
  const C=CalcCore;const s={expr:'',result:'0',err:'',ans:0,mem:0,hasMem:false,inv:false,hyp:false,angle:'deg',base:10,prec:12,stats:[],hist:[],showHist:false,just:false,mode:'simple'};
  const root=el('div',{class:'cc',tabindex:0});b.append(root);
  const opts=()=>({angle:s.angle,base:s.base,ans:s.ans,mem:s.mem,stats:s.stats});
  const live=()=>{const r=C.evaluate(s.expr,opts());if(s.expr==='')s.result=C.format(s.ans,s.prec,s.base);else if(r.ok)s.result=C.format(r.value,s.prec,s.base);s.err=''};
  const put=t=>{if(s.just){s.expr=/^[+\-*\/^%&|!<>]|^ ?mod|^ ?and|^ ?or|^ ?xor|^\)/.test(t)?C.format(s.ans,15,s.base).replace(/ /g,''):'';s.just=false}s.expr+=t;live()};
  const clr=()=>{s.expr='';s.result='0';s.err='';s.just=false};
  const back=()=>{if(s.just){clr();return}s.expr=s.expr.replace(/(sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|log|ln|sqrt|cbrt|abs|sq|cube|inv|pow10|exp|fact|mod|and|or|xor)\($|.$/,'');live()};
  const eq=()=>{if(!s.expr)return;const r=C.evaluate(s.expr,opts());if(!r.ok){s.err=r.error;return}s.hist=[s.expr+' = '+C.format(r.value,s.prec,s.base)].concat(s.hist).slice(0,60);s.ans=r.value;s.result=C.format(r.value,s.prec,s.base);s.err='';s.just=true;s.expr=''};
  const cur=()=>{if(s.expr){const r=C.evaluate(s.expr,opts());return r.ok?r.value:null}return s.ans};
  const setBase=n=>{const v=cur();s.base=n;if(v!==null){s.ans=v;s.expr='';s.just=true;s.result=C.format(v,s.prec,n)}};
  const memOp=k=>{const v=cur();if(v===null&&k!=='MR'&&k!=='MC'){s.err='Syntax error';return}if(k==='MC'){s.mem=0;s.hasMem=false}else if(k==='MR')put('mem');else if(k==='MS'){s.mem=v;s.hasMem=true}else if(k==='M+'){s.mem+=v;s.hasMem=true}else{s.mem-=v;s.hasMem=true}};
  const act=a=>{switch(a){case '=':eq();break;case 'C':clr();break;case 'AC':clr();s.stats=[];break;case '⌫':back();break;
    case '±':if(!s.expr){s.ans=-s.ans;s.result=C.format(s.ans,s.prec,s.base)}else{s.expr='-('+s.expr+')';live()}break;
    case 'inv':s.inv=!s.inv;break;case 'hyp':s.hyp=!s.hyp;break;case 'angle':s.angle=s.angle==='deg'?'rad':s.angle==='rad'?'grad':'deg';live();break;
    case 'dat':{const v=cur();if(v!==null){s.stats.push(v);clr();s.result='Data #'+s.stats.length+' = '+C.format(v,s.prec,10)}break}
    case 'cst':s.stats.pop();break;
    case 'MC':case 'MR':case 'MS':case 'M+':case 'M-':memOp(a);break;
    default:put(a.startsWith('=>')?a.slice(2):a)}draw()};
  const setMode=m=>{s.mode=m;if(m!=='numeral')setBase(10);const w=wins.find(x=>x.el&&x.el.contains(root));if(w){[w.w,w.h]=SIZES[m];layout()}draw()};
  const btn=(l,a,cls,extra)=>{const x=el('button',{class:(cls||'')+(extra?' lit':''),onclick:()=>{if(a&&a.startsWith('base:'))setBase(+a.slice(5));else act(a||l);draw()}},l);return x};
  const grid=(cols,items,w)=>{const g=el('div',{class:'ccgd',style:`grid-template-columns:repeat(${cols},${w||54}px)`});items.forEach(i=>g.append(btn(i[0],i[1],i[2],i[3])));return g};
  function draw(){const y=root.scrollTop;root.innerHTML='';
    const mr=el('div',{class:'ccmr'});[['simple','Simple'],['science','Science'],['stats','Statistics'],['numeral','Numeral']].forEach(m=>mr.append(el('span',{class:'ccpill'+(s.mode===m[0]?' on':''),onclick:()=>setMode(m[0])},m[1])));
    let pop=null;
    mr.append(el('span',{class:'ccpill',onclick:()=>{if(pop){pop.remove();pop=null;return}pop=el('div',{class:'ccpop'});C.CONST_LIST.forEach(k=>pop.append(el('div',{onclick:()=>{put(k[1]);draw()}},k[0]+'   '+k[2])));root.append(pop)}},'Constants ▾'),
      el('span',{class:'ccpill'+(s.showHist?' on':''),onclick:()=>{s.showHist=!s.showHist;draw()}},'History'),el('span',{class:'ccpill',onclick:()=>{s.prec=s.prec>=15?4:s.prec+1;live();draw()}},'Precision '+s.prec));
    const fl=[s.angle.toUpperCase(),s.base===16?'HEX':s.base===10?'DEC':s.base===8?'OCT':'BIN',s.inv?'INV':'',s.hyp?'HYP':'',s.hasMem?'M':'',s.stats.length?'n='+s.stats.length:''].filter(Boolean);
    const ds=el('div',{class:'ccds'},[el('div',{class:'ccfl'},fl.map(f=>el('span',{},f))),el('div',{class:'ccex'},s.expr||' '),el('div',{class:'ccrs'+(s.err?' er':''),style:(!s.err&&s.result.length>14)?'font-size:26px':''},s.err||s.result)]);
    root.append(mr,ds);
    if(s.mode==='numeral'){const bt=C.bits(cur()||0),bits=el('div',{class:'ccbits'});for(let i=0;i<32;i++)bits.append(el('span',{class:bt[i]==='1'?'on':'',onclick:()=>{s.ans=((Math.trunc(cur()||0))^(1<<(31-i)))|0;s.expr='';s.just=true;s.result=C.format(s.ans,s.prec,s.base);draw()}},bt[i]));root.append(bits)}
    const pads=el('div',{class:'ccpads'}),I=s.inv,H=s.hyp,tr=(f)=>'=>'+(I?'a':'')+f+(H?'h':'')+'(',tl=f=>f+(I?'⁻¹':'')+(H?'h':'');
    if(s.mode==='science')pads.append(grid(4,[['Inv','inv','',I],['Hyp','hyp','',H],[I?'√x':'x²',I?'=>sqrt(':'=>sq('],[I?'∛x':'x³',I?'=>cbrt(':'=>cube('],[tl('sin'),tr('sin')],[tl('cos'),tr('cos')],[tl('tan'),tr('tan')],['xʸ','=>^'],
      [I?'10ˣ':'log',I?'=>pow10(':'=>log('],[I?'eˣ':'ln',I?'=>exp(':'=>ln('],['n!','=>!'],['1/x','=>inv('],['π','=>pi'],['e','=>e'],['EE','=>e'],['Ans','=>ans'],['|x|','=>abs('],['mod','=> mod '],[s.angle==='deg'?'Deg':s.angle==='rad'?'Rad':'Grad','angle'],['int','=>int(']],52));
    if(s.mode==='stats'){const c=el('div',{});c.append(grid(2,[['Dat','dat'],['CSt','cst'],['N','=>count'],['Σx','=>sum'],['Σx²','=>sumsq'],['Mean','=>mean'],['Median','=>median'],['σN','=>stdevp'],['σN-1','=>stdev'],['Min','=>min'],['Max','=>max'],['Ans','=>ans']],56),
      el('div',{style:'color:#8fb0c4;font-size:11px;width:118px;margin-top:6px'},'Enter a number, press Dat. Data: '+(s.stats.length?s.stats.map(x=>C.format(x,6,10)).join(', '):'none')));pads.append(c)}
    if(s.mode==='numeral')pads.append(grid(3,[['Hex','base:16','',s.base===16],['Dec','base:10','',s.base===10],['Oct','base:8','',s.base===8],['Bin','base:2','',s.base===2],['AND','=> and '],['OR','=> or '],['XOR','=> xor '],['NOT','=>~'],['mod','=> mod '],['<<','=><<'],['>>','=>>>'],['Ans','=>ans'],['A','=>A'],['B','=>B'],['C','=>C'],['D','=>D'],['E','=>E'],['F','=>F']],52));
    const main=el('div',{});const mm=el('div',{class:'ccgd',style:'grid-template-columns:repeat(5,54px);margin-bottom:4px'});['MC','MR','MS','M+','M-'].forEach(k=>mm.append(btn(k,k,'m',k==='MR'&&s.hasMem)));main.append(mm);
    main.append(grid(5,[['C','C','c'],['AC','AC','c'],['(','=>(','o'],[')','=>)','o'],['⌫','⌫','c'],['7','=>7','n'],['8','=>8','n'],['9','=>9','n'],['÷','=>÷','o'],['%','=>%','o'],['4','=>4','n'],['5','=>5','n'],['6','=>6','n'],['×','=>×','o'],['±','±','o'],
      ['1','=>1','n'],['2','=>2','n'],['3','=>3','n'],['−','=>−','o'],['√','=>sqrt(','o'],['0','=>0','n'],['.','=>.','n'],['00','=>00','n'],['+','=>+','o'],['=','=','q']],54));
    pads.append(main);root.append(pads);
    if(s.showHist){const h=el('div',{class:'cchs'},s.hist.length?s.hist.map(l=>el('div',{onclick:()=>{put(l.split(' = ')[0]);draw()}},l)):[el('div',{},'No calculations yet')]);root.append(h)}
    root.scrollTop=y}
  root.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Enter'||e.key==='='){eq()}else if(e.key==='Backspace')back();else if(e.key==='Escape')clr();else if(e.key.length===1){put(e.key==='*'?'×':e.key==='/'?'÷':e.key==='-'?'−':e.key)}else return;e.preventDefault();draw()});
  setTimeout(()=>{root.focus();setMode('simple')},0);draw();
};
})();
