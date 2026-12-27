/* Original bilingual discovery activities. Loaded before init; no dependencies. */
/* Shared lightweight explorer: state survives language changes, SVG updates only on input. */
const CSTATE = readStudyData('um.concepts.v1');
const CT=(en,ar)=>language==='ar'?ar:en;
const CEX={
 fractions:{controls:[[T('Common subdivisions','التقسيمات المشتركة'),0,1,1,0]],draw:([v])=>{let s=''; for(let r=0;r<2;r++){let n=v?6:r?3:2,k=v?(r?2:3):1;for(let i=0;i<n;i++)s+=`<rect x="${20+i*280/n}" y="${20+r*55}" width="${280/n-2}" height="36" rx="3" fill="${i<k?(r?'#0d9488':'#6366f1'):'#cbd5e1'}"/>`;}return [s,v?'3/6 + 2/6 = 5/6':CT('Different units: predict before refining.','وحدات مختلفة: توقّع قبل إعادة التقسيم.')];}},
 'linear-equations':{controls:[[T('Remove coins from left','أزل عملات من اليسار'),0,3,1,0],[T('Remove coins from right','أزل عملات من اليمين'),0,3,1,0]],draw:([l,r])=>{const a=11-l,b=11-r,dy=(b-a)*8;return [`<path d="M160 50 L130 130 H190 Z" fill="#94a3b8"/><path d="M35 ${50-dy} L285 ${50+dy}" stroke="currentColor" stroke-width="5"/><rect x="25" y="${20-dy}" width="85" height="30" rx="4" fill="#6366f1"/><rect x="210" y="${20+dy}" width="85" height="30" rx="4" fill="#0d9488"/><text x="67" y="${40-dy}" fill="white" text-anchor="middle">2x + ${3-l}</text><text x="252" y="${40+dy}" fill="white" text-anchor="middle">${11-r}</text>`,a===b?CT('Equal amounts were removed. The balance is preserved.','أُزيل المقدار نفسه من الطرفين، فبقي الميزان متوازنًا.'):CT('Different amounts were removed. The balance no longer holds.','أُزيل مقداران مختلفان، فلم يبقَ الميزان متوازنًا.')];}},
 'domain-range':{controls:[[T('Endpoint A','الطرف أ'),-4,4,.5,-2],[T('Endpoint B','الطرف ب'),-4,4,.5,3]],draw:([a,b])=>{[a,b]=[Math.min(a,b),Math.max(a,b)];const low=a<=0&&b>=0?0:Math.min(a*a,b*b);const X=x=>160+32*x,Y=y=>145-7*y;let p='';for(let i=0;i<=100;i++){let x=a+(b-a)*i/100;p+=`${i?'L':'M'}${X(x)} ${Y(x*x)} `;}return [`<path d="M20 145 H300 M160 10 V150" stroke="currentColor" fill="none"/><path d="${p}" fill="none" stroke="#6366f1" stroke-width="3"/><path d="M${X(a)} 145 H${X(b)}" stroke="#6366f1" stroke-width="6"/><path d="M160 ${Y(low)} V${Y(Math.max(a*a,b*b))}" stroke="#0d9488" stroke-width="6"/>`,`[${a}, ${b}] → [${low}, ${Math.max(a*a,b*b)}]`];}},
 'exponential-logarithmic':{controls:[[T('Doublings','عدد التضاعفات'),0,6,1,3]],draw:([n])=>[Array.from({length:2**n},(_,i)=>`<circle cx="${23+i%16*18}" cy="${22+Math.floor(i/16)*30}" r="7" fill="${i<2**(n-1)?'#6366f1':'#0d9488'}"/>`).join(''),`2^${n} = ${2**n} ; log₂(${2**n}) = ${n}`]},
 derivatives:{controls:[[T('Magnification','التكبير'),1,20,1,1]],draw:([z])=>{let p='';for(let i=0;i<=100;i++){let u=(i-50)/50;p+=`${i?'L':'M'}${160+140*u} ${78-30*(2*u+u*u/z)} `;}return [`<path d="M20 138 L300 18" stroke="#0d9488" stroke-width="2" stroke-dasharray="5 4"/><path d="${p}" fill="none" stroke="#6366f1" stroke-width="3"/><circle cx="160" cy="78" r="4" fill="#f59e0b"/>`,CT('Curve (indigo) approaches tangent (teal) under zoom.','يقترب المنحنى البنفسجي من المماس الأخضر عند التكبير.')];}},
 eigenvalues:{controls:[[T('Vector angle','زاوية المتجه'),0,360,1,35]],draw:([a])=>{let x=Math.cos(a*Math.PI/180),y=Math.sin(a*Math.PI/180),u=2*x+y,v=x+2*y;return [`<path d="M10 75 H310 M160 5 V145" stroke="currentColor" opacity=".4"/><path d="M160 75 L${160+22*u} ${75-22*v}" stroke="#0d9488" stroke-width="5"/><circle cx="${160+22*u}" cy="${75-22*v}" r="5" fill="#0d9488"/><path d="M160 75 L${160+22*x} ${75-22*y}" stroke="#6366f1" stroke-width="4"/><circle cx="${160+22*x}" cy="${75-22*y}" r="4" fill="#6366f1"/>`,Math.abs(x*v-y*u)<1e-8?CT('Invariant line! Eigenvalue: ','خط اتجاه ثابت! القيمة الذاتية: ')+Math.round(x*u+y*v):CT('The image changes direction.','تتغير جهة الصورة.')];}},
 'differential-equations':{controls:[[T('Initial temperature (°C)','الحرارة الابتدائية (°C)'),10,95,5,90],[T('Room temperature (°C)','حرارة الغرفة (°C)'),10,40,5,20],[T('Cooling coefficient (1/min)','معامل التبريد (1/دقيقة)'),.02,.2,.01,.07],[T('Minutes','الدقائق'),0,60,1,15]],draw:([a,b,k,t])=>{const X=x=>20+x*4.65,Y=y=>145-y*1.3,F=x=>b+(a-b)*Math.exp(-k*x);let p='';for(let i=0;i<=120;i++)p+=`${i?'L':'M'}${X(i/2)} ${Y(F(i/2))} `;return [`<path d="M20 ${Y(b)} H300" stroke="#0d9488" stroke-dasharray="5 4"/><path d="${p}" stroke="#6366f1" fill="none" stroke-width="3"/><circle cx="${X(t)}" cy="${Y(F(t))}" r="5" fill="#f59e0b"/>`,`T(${t}) = ${F(t).toFixed(2)} °C; dT/dt = ${(-k*(F(t)-b)).toFixed(2)} °C/min`];}},
 'mean-spread':{controls:[[T('Distance of outer observations','بعد القيم الخارجية'),0,5,1,1]],draw:([d])=>{let vals=[5-d,5,5,5,5+d],s='<path d="M20 110 H300" stroke="currentColor"/>';for(let i=0;i<=10;i++)s+=`<text x="${20+i*28}" y="130" font-size="10" fill="currentColor" text-anchor="middle">${i}</text>`;let counts={};vals.forEach(x=>{let n=counts[x]||0;counts[x]=n+1;s+=`<circle cx="${20+x*28}" cy="${100-n*17}" r="7" fill="#6366f1"/>`;});return [s,CT('Mean = 5; population variance = ','المتوسط = 5؛ تباين المجتمع = ')+(2*d*d/5).toFixed(1)];}},
 integration:{controls:[[T('Negative velocity magnitude','مقدار السرعة السالبة'),0,4,.5,2]],draw:([n])=>[`<path d="M20 75 H300" stroke="currentColor"/><rect x="30" y="35" width="130" height="40" fill="#6366f1"/><rect x="160" y="75" width="130" height="${n*20}" fill="#0d9488"/><text x="95" y="60" fill="white" text-anchor="middle">+2</text><text x="225" y="${88+n*9}" fill="currentColor" text-anchor="middle">−${n}</text>`,CT('Displacement = ','الإزاحة = ')+(2-n)+CT('; distance = ','؛ المسافة = ')+(2+n)]},
 'complex-numbers':{controls:[[T('Quarter-turns','أرباع الدورة'),0,4,1,0]],draw:([n])=>{let x=Math.cos(n*Math.PI/2),y=Math.sin(n*Math.PI/2);return [`<path d="M60 75 H260 M160 5 V145" stroke="currentColor"/><circle cx="160" cy="75" r="55" stroke="#94a3b8" fill="none"/><path d="M160 75 L${160+55*x} ${75-55*y}" stroke="#6366f1" stroke-width="4"/><circle cx="${160+55*x}" cy="${75-55*y}" r="6" fill="#0d9488"/>`,`i^${n} = ${['1','i','−1','−i','1'][n]}`];}}
};
function conceptActivityHTML(slug) {
  const w = CEX[slug];
  if (!w) return '';
  return `<div class="concept-experiment" data-concept="${slug}">
    ${w.guide ? `<p>${esc(L(w.guide))}</p>` : ''}
    <svg viewBox="0 0 320 170" role="img" aria-label="${CT('Interactive mathematical diagram','رسم رياضي تفاعلي')}"></svg>
    <div class="concept-result" dir="auto" aria-live="polite"></div>
    ${w.controls.map(([label,min,max,step,value], i) => `<label>${esc(L(label))} <output></output>
      <input type="range" min="${min}" max="${max}" step="${step}" value="${CSTATE[slug]?.values?.[i] ?? value}" data-cslider="${i}"></label>`).join('')}
  </div>`;
}

function mountConcepts(root) {
  root.querySelectorAll('[data-concept]').forEach(el => {
    const slug = el.dataset.concept, w = CEX[slug], inputs = [...el.querySelectorAll('input')];
    const update = () => {
      const values = inputs.map(x => +x.value);
      (CSTATE[slug] ??= {}).values = values;
      inputs.forEach((x, i) => x.parentElement.querySelector('output').textContent = values[i]);
      const [svg, res] = w.draw(values);
      el.querySelector('svg').innerHTML = svg;
      el.querySelector('.concept-result').textContent = res;
    };
    inputs.forEach(input => input.addEventListener('input', update));
    update();
  });
}

