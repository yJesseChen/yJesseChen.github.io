// The catalog owns course navigation. Each course owns its schedule, workbook and results.
window.RecordsTraining = (() => {
  'use strict';
  const courses = [
    {
      id:'probability-dynamics',
      title:'Probability & Dynamics',
      description:'Practice handwritten proofs and oral explanations, from conditional expectation to long-time error in stochastic models.',
      create:probabilityDynamics
    }
  ];
  const el=id=>document.getElementById(id);
  const requested=()=>/^#training(?:\/|$)/.test(location.hash);
  const ready=uid=>!!owner && uid===owner;
  const courseLink=course=>'#training/'+course.id;
  const loaded=new Map();
  let owner, client, root, current, frame;

  function route(){
    const path=requested()?location.hash.slice(10):'';
    const [id,...rest]=path.split('/');
    // Old exercise and result links belong to this course regardless of catalog order.
    if(/^(D0|W[1-8]-[ABO]|review\/.+)$/.test(path))
      return {course:courses.find(c=>c.id==='probability-dynamics'),part:path};
    return {course:courses.find(c=>c.id===id),part:rest.join('/')};
  }
  function instance(course){
    if(!course)return null;
    if(!loaded.has(course.id))loaded.set(course.id,course.create(course));
    return loaded.get(course.id);
  }
  function buildCourseList(){
    el('tabCountTraining').textContent=courses.length;
    el('trCourses').innerHTML='<div class="sidebar-label">Courses</div>'+courses.map(c=>
      '<a class="cat-item" data-course="'+c.id+'" href="'+courseLink(c)+'">'+
      '<span class="cat-dot" aria-hidden="true"></span>'+esc(c.title)+'</a>'
    ).join('');
  }
  function showCatalog(){
    root.innerHTML='<div class="tr-wrap"><div class="tr-head"><div><span class="tr-kicker">TRAINING</span>'+
      '<h2>My courses</h2></div></div><div class="tr-catalog">'+courses.map(c=>
        '<a class="tr-course" href="'+courseLink(c)+'"><div><h3>'+esc(c.title)+'</h3>'+
        '<p>'+esc(c.description)+'</p></div><span>Open course <span aria-hidden="true">→</span></span></a>'
      ).join('')+'</div></div>';
  }
  function navigate(active){
    if(!active){
      if(requested())history.replaceState(null,'',location.pathname+location.search);
      return;
    }
    const {course,part}=route();
    const hash=course?courseLink(course):'#training';
    if(location.hash!==hash)history.replaceState(null,'',hash);
    const view=instance(course);
    if(view!==current){
      root.replaceChildren();
      root.scrollTop=0;
      current=view;
    }
    for(const link of el('trCourses').querySelectorAll('a')){
      if(link.dataset.course===course?.id)link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    if(!view){showCatalog();return}
    view.refresh();
    if(part.startsWith('review/'))view.review(part.slice(7));
  }
  function exam(){
    const {course,part}=route();
    const view=instance(course);
    if(!view?.isExam(part))return false;
    current=view;
    view.openExam(part);
    return true;
  }
  function init(id,sb){
    if(!id||owner)return;
    owner=id;client=sb;root=el('sectionTraining');
    buildCourseList();
    el('tabTraining').style.display='';
    el('trCourses').addEventListener('click',e=>{
      const link=e.target.closest('a');
      if(!link)return;
      closeSidebarOnMobile();
      if(link.hash===location.hash)root.scrollTop=0;
    });
    root.addEventListener('click',e=>current?.click(e));
    root.addEventListener('toggle',e=>{
      if(e.target.matches('.tr-week')&&root.contains(e.target))
        root.querySelector('[data-expand]').textContent=root.querySelector('.tr-week:not([open])')?'Expand all':'Collapse all';
    },true);
    window.addEventListener('hashchange',()=>{
      const {course,part}=route();
      if(frame||instance(course)?.isExam(part)){location.reload();return}
      if(requested())switchSection('training');
    });
    window.addEventListener('storage',e=>current?.storageChanged(e.key));
    function refresh(){
      if(!document.hidden&&(frame||root.classList.contains('active')))current?.refresh();
    }
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('online',refresh);
    sb.auth.onAuthStateChange((event,session)=>{
      if(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==owner)) {
        frame?.remove();
        root.replaceChildren();el('trCourses').replaceChildren();location.reload();
      }
    });
  }
  function examEvent(source,s){
    if(frame&&source===frame.contentWindow)current?.examEvent(frame.dataset.task,s);
  }
  return {init,ready,navigate,requested,exam,examEvent};

  // Probability & Dynamics. Preserve the original account keys and all saved drafts.
  function probabilityDynamics(course){
    const key='rr.training.v1.'+owner, path=owner+'/training/spring-2027';
    let data={}, syncLabel='', queued=Promise.resolve(), selected;
    const units = [
      ["Diagnostic","Four equally likely outcomes",null],
      ["Conditional expectation","Why is the conditional mean optimal?","What is more information worth?","Prediction with limited information","Think of \\(\\mathcal G\\) as the events an instrument can distinguish. A conditional mean \\(m=E[Y\\mid\\mathcal G]\\) must be measurable with respect to \\(\\mathcal G\\). For each observable event \\(A\\), it must satisfy \\(E[m1_A]=E[Y1_A]\\).","Roll a fair die. You learn only whether the outcome \\(Y\\) is odd or even. Predict 3 for odd outcomes and 4 for even outcomes. The residuals sum to zero within each group.","Now predict \\(Y^2\\). Compute both predictions by hand and check them against the definition. Why is a finite second moment useful under squared loss?"],
      ["Markov property","One step right, two steps wrong?","Changing the mixture weights","From adjacent pairs to entire paths","For a Markov process, once you know the present, learning more about the past cannot change the conditional distribution of the future. Comparing only conditional means can miss differences in variance and tails.","Take independent random signs \\(U,V\\), each equally likely to be \\(+1\\) or \\(-1\\). Observe \\(U,V,UV\\) in sequence. Each adjacent pair is independent, yet the first two observations determine the third.","List the four possible paths. Generate paths using only the conditional distributions of adjacent pairs. Find a path that the original process can never produce."],
      ["Bifurcation","What does a zero eigenvalue tell you?","Same linearization, different stability","When linearization is inconclusive","For a one-dimensional autonomous ODE, mark the equilibria on the phase line. At each equilibrium, a negative derivative implies attraction and a positive derivative implies repulsion. If the derivative vanishes, examine the signs of the velocity on either side.","For \\(\\dot x=\\mu-x^2\\) with \\(\\mu>0\\), there are two equilibria. The velocity changes from positive to negative across the right equilibrium and from negative to positive across the left one.","Draw the phase line for \\(\\mu=0\\) and \\(\\mu<0\\). At \\(\\mu=0\\), does the origin attract solutions from both sides?"],
      ["Gradient flow","Does higher order mean faster descent?","The worst case across two modes","From time stepping to optimization","Along \\(\\dot x=-\\nabla F(x)\\), the energy derivative is \\(-\\|\\nabla F(x)\\|^2\\). Once you discretize, track the objective value and the computational cost of each step.","For \\(F(x)=x^2\\), the update \\(x_{k+1}=-x_k/2\\) flips the sign of the iterate and cuts the objective to a quarter of its previous value.","One method multiplies the amplitude by 0.6 per step using one gradient evaluation. A second method multiplies it by 0.4 using two. Which reduces the energy more over two gradient evaluations?"],
      ["OU process & generator","Where does the OU variance come from?","Moving the center of mean reversion","From short increments to the generator","The generator measures the instantaneous rate of change of the conditional mean of an observable. Over a time interval of length \\(h\\), a standard Brownian increment has mean zero and variance \\(h\\). The second-order term therefore contributes even after division by \\(h\\) as \\(h\\to0\\).","Starting at \\(x\\), we have \\(E[(x+W_h)^2]-x^2=h\\). For \\(f(x)=x^2\\), this gives \\(Lf=1\\).","Try \\(f(x)=x^3\\). Expand the increment and take expectations, then check the drift term with Itô’s formula."],
      ["Reversibility","Why is the two-step gap nonnegative?","Without reversibility","Stationarity and reversibility","Stationarity means that one transition preserves the distribution. Reversibility also requires that swapping successive states under this distribution preserves their joint law. For a discrete chain, \\(\\pi_iP_{ij}=\\pi_jP_{ji}\\).","A two-state chain moves from 0 to 1 with probability \\(1/3\\) and from 1 to 0 with probability \\(1/2\\). Its stationary probabilities are \\(3/5\\) and \\(2/5\\), so the probability flow is \\(1/5\\) in each direction.","Given the middle state, write the forward and backward one-step conditional laws. Where do you use Bayes’ rule? Where do you need detailed balance?"],
      ["First passage","Which exit, and how long?","Scaling length and noise","Stop first, then take expectations","Define the stopping rule and reward first. Apply Dynkin’s formula at the bounded stopping time \\(t\\wedge\\tau\\). Justify any exchange of limits and expectations as \\(t\\to\\infty\\).","A simple symmetric random walk starts at 1 and stops at 0 or 2. It always takes one step. The expected reward for a unit payoff at the right endpoint is \\(1/2\\). A unit reward for each step gives an expected total of 1.","Move the absorbing boundaries to 0 and 3. Write the first-step equations at both interior points for each reward. Compare their boundary values and source terms."],
      ["Long-time error","Can short lags predict long times?","Which assumption restores control?","From short-lag errors to long-time bounds","Convergence at each fixed lag alone does not justify interchanging a limit and an infinite sum. Look for a bound that is summable over lags and independent of the model parameter.","Let \\(a_N(n)=1/N\\) for \\(1\\le n\\le N\\) and zero elsewhere. At fixed \\(n\\), the sequence tends to zero, but every row sums to 1.","Sketch the first three rows. Halve their heights and double their widths. What can a long-time statistic detect that a pointwise check misses?"]
    ];

    const zone = 'America/New_York', day = 86400000;
    const dateFmt = new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
    function today() {
      const parts = Object.fromEntries(dateFmt.formatToParts(new Date()).map(p=>[p.type,p.value]));
      return Date.UTC(+parts.year,+parts.month-1,+parts.day);
    }
    const jan4 = Date.UTC(2027,0,4);
    const weekNow = () => Math.min(8, Math.max(0, 1 + Math.floor((today()-jan4)/(7*day))));
    const base = w => w ? jan4+(w-1)*7*day : Date.UTC(2026,11,30);
    const names = ['Reading','Closed-book derivation','Retest','Oral exam'];
    const tasks = [{id:'D0', w:0, type:'D', label:'Warm-up', title:units[0][1], time:10, date:base(0)}];
    for(let w=1;w<=8;w++) ['L','A','B','O'].forEach((type,i)=>{
      tasks.push({id:'W'+w+'-'+type,w,type,label:names[i],time:[45,60,45,30][i],
        title:[units[w][3],units[w][1],units[w][2],['','Mean vs. conditional law','Testing a one-step simulator','Slow attraction or neutrality?','Accuracy vs. damping','Why the Itô correction matters','Is the observable Markov?','Rare-event relative error','From short to long lags'][w]][i],date:base(w)+2*i*day});
    });
    const item = id => tasks.find(t=>t.id===id);
    const isExam = id => item(id) && item(id).type!=='L';
    const grades = new Set(['pass','retry','reviewed']);
    const states = new Set(['read','pending','draft','sent','pass','retry','reviewed']);
    // Every entry has a device change time. The review time is the submission time in UTC.
    function merge(...sources) {
      const out={};
      for(const source of sources) for(const task of tasks) {
        const v=source?.[task.id];
        if(!states.has(v?.s)||!Number.isSafeInteger(v.at)||v.at<=0) continue;
        if(grades.has(v.s)&&(!Number.isSafeInteger(v.time)||v.time<=0||v.time>v.at)) continue;
        const prev=out[task.id];
        // An unsynced device may have a later draft of an already graded answer.
        if(prev) {
          if(grades.has(prev.s)&&grades.has(v.s)) {
            if(v.time<=prev.time) continue;
          } else if(grades.has(prev.s)&&prev.s!=='retry') continue;
          else if((!grades.has(v.s)||v.s==='retry')&&v.at<=prev.at) continue;
        }
        out[task.id]={s:v.s,at:v.at,time:v.time||0};
      }
      return out;
    }
    function local() {
      try {return JSON.parse(localStorage.getItem(key))||{}} catch {return {}}
    }
    function cache() {
      try {
        const serialized=JSON.stringify(data);
        if(localStorage.getItem(key)!==serialized) localStorage.setItem(key,serialized);
        return true;
      } catch {return false}
    }
    function status(message) {
      syncLabel=message;
      if(current!==view)return;
      if(el('trSync')) el('trSync').textContent=message;
      const child=frame?.contentDocument?.getElementById('syncLabel');
      if(child)child.textContent=message;
    }
    // Immutable revisions avoid lost edits when iPad and Mac save simultaneously.
    // Read only the latest small snapshot. A racing writer retries after a conflict.
    async function reconcile() {
      status('Syncing…');
      try {
        const bucket=client.storage.from('attachments');
        for(let i=0;i<3;i++) {
          const list=await bucket.list(path,{limit:1,sortBy:{column:'name',order:'desc'}});
          if(list.error||!Array.isArray(list.data)) throw Error();
          const file=list.data[0]?.name;
          let remote={};
          if(file) {
            if(!/^\d{8}\.json$/.test(file)) throw Error();
            const download=await bucket.download(path+'/'+file);
            if(download.error) throw Error();
            const snapshot=JSON.parse(await download.data.text());
            if(snapshot?.version!==1||!snapshot.records) throw Error();
            remote=merge(snapshot.records);
          }
          const before=JSON.stringify(data);
          data=merge(data,local(),remote);
          cache();
          if(before!==JSON.stringify(data)) {
            redraw();
            if(current===view && el('trDialog')?.open && el('trCode')) el('trCode').oninput();
          }
          if(JSON.stringify(data)!==JSON.stringify(remote)) {
            const next=String((parseInt(file,10)||0)+1).padStart(8,'0')+'.json';
            const blob=new Blob([JSON.stringify({version:1,records:data})],{type:'application/json'});
            const saved=await bucket.upload(path+'/'+next,blob,{upsert:false,contentType:'application/json'});
            if(saved.error) {
              if(String(saved.error.statusCode)==='409'||/duplicate|already exists/i.test(saved.error.message)) continue;
              throw Error();
            }
          }
          status('Progress synced');
          return;
        }
      } catch { /* Never discard unsynced work on storage or network errors. */ }
      status(cache()?'Saved locally · Retry sync':'Unsaved · Retry sync');
    }
    function sync() {queued=queued.then(reconcile,reconcile);return queued}
    function change(id,s) {
      if(!item(id)||!states.has(s)||grades.has(s))return;
      data=merge(data,local());
      const old=data[id]?.s;
      if(old===s || old==='pass'||old==='reviewed'||(s==='draft'&&['sent','retry'].includes(old))) return;
      data[id]={at:Math.max(Date.now(),(data[id]?.at||0)+1),s,time:0};
      cache();redraw();sync();
    }
    function passed(id){return data[id]?.s==='pass'}
    function mastered(w){return passed('W'+w+'-A')&&passed('W'+w+'-B') &&
      data['W'+w+'-B'].time-data['W'+w+'-A'].time>=2*day}
    function due(w){return passed('W'+w+'-A')?data['W'+w+'-A'].time+2*day:null}
    function badge(t) {
      const s=data[t.id]?.s;
      const text={draft:'Draft',sent:'In review',read:'Read',retry:'Try again',pass:'Passed',reviewed:'Reviewed'};
      if(text[s]) return text[s];
      if(t.type==='B'&&due(t.w)) return due(t.w)>Date.now()?'Not due yet':'Ready';
      return t.type==='L'?'Unread':'Not submitted';
    }
    const done=t=>['read','pass','reviewed'].includes(data[t.id]?.s);
    const label=w=>w?'W'+w:'D0';
    function nextTask() {
      const w=weekNow(), here=tasks.filter(t=>t.w===w);
      const dueNow=here.filter(t=>t.date<=today()).pop();
      const available=t=>!done(t)&&data[t.id]?.s!=='sent'&&
        (t.type!=='B'||(due(t.w)&&due(t.w)<=Date.now()));
      if(dueNow.type==='B'&&!passed('W'+w+'-A')) {
        const first=item('W'+w+'-A');
        if(available(first))return first;
      }
      if(available(dueNow))return dueNow;
      return here.find(t=>t.date>today()&&available(t)) ||
        tasks.find(t=>t.date>today()&&available(t)) || here.find(available);
    }
    function action(t,primary=false) {
      const style='class="tr-action '+(primary?'tr-primary':'')+'"';
      if(t.type==='L')return '<button '+style+' data-read="'+t.w+'">'+(done(t)?'Revisit':'Read')+'</button>';
      return '<a '+style+' href="/records#training/'+t.id+'" target="_blank" rel="noopener" aria-label="'+t.id+', open in a new tab">'+
        (data[t.id]?.s==='draft'?'Resume':'Open')+' <span aria-hidden="true">↗</span></a>';
    }
    function row(t) {
      const entry=data[t.id];
      return '<div class="tr-row" id="row-'+t.id+'">'+
        '<div class="tr-topic"><small>'+t.id+' · '+t.label+' · '+t.time+' min</small><strong>'+t.title+'</strong></div>'+
        '<button class="tr-badge tr-'+(entry?.s||'new')+'" data-state="'+t.id+'" aria-label="'+t.id+' '+badge(t)+', view details">'+badge(t)+'</button>'+action(t)+'</div>';
    }

    function weekBlock(w,expand) {
      const group=tasks.filter(t=>t.w===w);
      const n=group.filter(done).length;
      const description=!w?'Ungraded':mastered(w)?'Mastered':passed('W'+w+'-A')?'Retest pending':n+' / 4 done';
      return '<details class="tr-week" data-week="'+w+'" '+(expand?'open':'')+'>'+
        '<summary><span class="tr-num">'+label(w)+'</span><div><b>'+units[w][0]+'</b></div>'+
        '<span class="tr-total">'+description+'</span><span class="tr-chevron">⌄</span></summary>'+
        group.map(row).join('')+'</details>';
    }
    function jumpTo(id) {
      selected=id;
      const row=el('row-'+id);
      row.closest('.tr-week').open=true;
      row.classList.add('tr-selected');
      row.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    function redraw() {
      if(current!==view || !root.classList.contains('active'))return;
      const list=el('trWeeks'), expanded=new Set(list?[...list.querySelectorAll('details[open]')].map(d=>+d.dataset.week):[weekNow(),weekNow()||1]);
      const count=units.filter((_,w)=>w&&mastered(w)).length;
      const task=nextTask(), focus=task?task.w:weekNow();
      const oldScroll=root.scrollTop;
      if(!list) root.innerHTML='<div class="tr-wrap" id="trWrap"></div><dialog id="trDialog" aria-labelledby="trTitle"></dialog>';
      el('trWrap').innerHTML=
        '<div class="tr-head"><div><a class="tr-back" href="#training">‹ All courses</a><h2>'+esc(course.title)+'</h2></div>'+
        '<div class="tr-tools"><button id="trSync" data-sync>'+syncLabel+'</button><button data-import>Import results</button></div></div>'+
        '<div class="tr-hero"><div><div class="tr-kicker">'+(task?'UP NEXT / '+task.id+' · '+task.time+' MIN':'NO NEW TASKS')+'</div>'+
        '<h3>'+(task?task.title:'Waiting for feedback or a retest')+'</h3><span>'+(task?task.label+' · ':'')+units[focus][0]+'</span></div>'+
        (task?action(task,true):'')+'<div class="tr-meter"><div><b>'+count+' / 8</b> weeks mastered</div><div class="tr-steps">'+
        units.slice(1).map((q,i)=>'<i class="'+(mastered(i+1)?'full':passed('W'+(i+1)+'-A')?'half':'')+'"></i>').join('')+
        '</div><small>Pass A, then pass B at least 48 hours later.</small></div></div>'+
        '<div class="tr-line"><h3>Course schedule</h3><button data-expand>'+(expanded.size===9?'Collapse all':'Expand all')+'</button></div>'+
        '<div id="trWeeks">'+units.map((_,w)=>weekBlock(w,expanded.has(w))).join('')+'</div>'+
        '<p class="tr-foot">3 hours per week. Tap a status for details. Send your work in the training chat and follow the link in your feedback to import the result. Numerical self-checks are ungraded.</p>';
      if(selected)el('row-'+selected)?.classList.add('tr-selected');
      root.scrollTop=oldScroll;
    }
    function modal(title,html) {
      const dialog=el('trDialog');
      dialog.innerHTML='<div class="tr-line"><h3 id="trTitle">'+title+'</h3><button aria-label="Close" data-close>✕</button></div>'+html;
      if(!dialog.open)dialog.showModal();
      dialog.scrollTop=0;
      return dialog;
    }
    function lesson(w) {
      const q=units[w];
      const dialog=modal('W'+w+' · '+q[0],'<div class="tr-lesson"><h4>'+q[3]+'</h4><p>'+q[4]+'</p>'+
        '<h4>Worked example</h4><p>'+q[5]+'</p><h4>Try it without notes</h4><p>'+q[6]+'</p>'+
        '<button class="tr-action tr-primary" data-mark="W'+w+'-L">Mark as read</button></div>');
      if(window.renderMathInElement) renderMathInElement(dialog,{throwOnError:false});
    }
    function detail(id) {
      const t=item(id), v=data[id];
      const undo=v?.s==='sent', graded=grades.has(v?.s);
      const info=t.type==='L'?'When you finish the reading, select “Mark as read”.':t.type==='D'?'The diagnostic is ungraded and does not count toward mastery.':
        t.type==='O'?'Explain your reasoning and key assumptions in English. The oral exam is graded separately. You still need both handwritten tests for mastery.':
        t.type==='A'?'To pass, write a correct derivation without help and explain the key assumptions. If you used a hint, ask for a fresh problem.':
        'Pass A independently, then wait at least 48 hours before attempting a new variant. Ask for a fresh problem if you saw this one early.';
      modal(id+' · '+badge(t),'<p>'+info+'</p>'+(t.type==='L'?'':(graded&&v.s!=='retry'?'':'<p>Send your work in the training chat first. The button below only updates your status.</p><button class="tr-action" data-send="'+id+'">'+(undo?'Undo submission status':'I sent my work in chat')+'</button>')+' <button class="tr-action" data-import>Import results</button>'));
    }
    // Receipt example format Wn-A.P.YYYYMMDDhhmm (UTC). This is a coach handoff,
    // not an authentication mechanism. A URL never changes a grade without confirmation.
    function receipt(code) {
      const records=[];
      const combined=merge(data,local());
      for (const piece of code.trim().split('_')) {
        const m=/^(D0|W[1-8]-[ABO])\.([PR])\.(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)$/.exec(piece);
        if(!m||records.length>=33) throw Error('Paste the complete result code from your feedback.');
        const [_,id,result,y,mo,d,h,min]=m;
        const time=Date.UTC(+y,+mo-1,+d,+h,+min);
        if(time<Date.UTC(2026,11,30)||time>Date.now()||new Date(time).toISOString().replace(/\D/g,'').slice(0,12)!==y+mo+d+h+min)throw Error('Invalid submission time.');
        const s=id==='D0'?'reviewed':result==='P'?'pass':'retry';
        const v=combined[id];
        if(v?.time===time&&v.s===s)continue;
        if(v?.time>=time)throw Error('A result already exists for this time or a later attempt. Check the task and submission time.');
        if(id.endsWith('-B')&&s==='pass'){
          const a=combined[id.slice(0,-1)+'A'];
          if(a?.s!=='pass'||time-a.time<2*day) throw Error('Import a passing result for A first. The retest must be at least 48 hours later.');
        }
        if(id.endsWith('-A')&&combined[id.slice(0,-1)+'B']?.s==='pass')throw Error('You already passed this week’s retest. Check the result code.');
        records.push({id,s,time});
        combined[id]={s,time,at:Date.now()};
      }
      return records;
    }
    function review(code='') {
      const dialog=modal('Import results','<p>Paste the result code from your training chat. Review the details before confirming the update.</p><input aria-label="Result code" id="trCode" autocapitalize="characters" autocomplete="off" placeholder="Paste result code"><p role="status" id="trResult"></p><button class="tr-action tr-primary" id="trApply">Confirm import</button>');
      const input=el('trCode'), result=el('trResult'), apply=el('trApply');
      input.value=code;
      function preview(){
        apply.disabled=true;
        try {
          const rows=receipt(input.value.trim().toUpperCase());
          result.textContent=rows.length?rows.map(v=>v.id+' · '+({pass:'Passed',retry:'Try again',reviewed:'Reviewed'})[v.s]).join(' / '):'These results are already on file.';
          apply.disabled=!rows.length;
          return rows;
        } catch(e){result.textContent=input.value?e.message:'';return []}
      }
      input.oninput=preview;preview();
      apply.onclick=()=>{
        const rows=preview();
        if(!rows.length)return;
        data=merge(data,local());
        for(const {id,s,time} of rows)data[id]={s,time,at:Date.now()};
        cache();dialog.close();redraw();sync();
        jumpTo(rows[rows.length-1].id);
      };
    }

    function click(e) {
      const b=e.target.closest('button');
      if(!b)return;
      const a=b.dataset, close=()=>el('trDialog').close();
      if('sync' in a)sync();
      if('close' in a)close();
      if('import' in a)review();
      if(a.state)detail(a.state);
      if(a.read)lesson(+a.read);
      if(a.mark){close();change(a.mark,'read')}
      if(a.send){close();change(a.send,data[a.send]?.s==='sent'?'pending':'sent')}
      if('expand' in a){
        const weeks=[...root.querySelectorAll('.tr-week')];
        const expand=!weeks.every(t=>t.open);
        weeks.forEach(t=>t.open=expand);
        b.textContent=expand?'Collapse all':'Expand all';
      }
    }
    function openExam(id) {
      const t=item(id);
      el('loginScreen').style.display='none';
      document.title=id+' · '+units[t.w][0]+' | Training';
      frame=document.createElement('iframe');
      frame.id='trExam';frame.title=document.title;
      frame.dataset.task=id;
      frame.dataset.scope=owner;
      frame.dataset.sent=data[id]?.s==='sent'?'yes':'no';
      frame.dataset.course=course.id;
      frame.src='/assets/training/workbook.html?v=en4';
      frame.onload=()=>status(syncLabel);
      document.body.append(frame);
      sync();
    }
    function examEvent(id,s) {
      if(s==='sync')sync();
      else if(s==='draft'||s==='sent')change(id,s);
    }
    function refresh(){
      data=merge(data,local());
      redraw();
      sync();
    }
    function storageChanged(changedKey){
      if(changedKey===key){data=merge(data,local());redraw()}
    }
    const view={isExam,openExam,examEvent,click,review,refresh,storageChanged};
    data=merge(local());
    return view;
  }
})();
