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
    if(/^(W[1-8]-[ABO]|review\/.+)$/.test(path))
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
    if(/^W[1-8]-L$/.test(part))view.lesson?.(Number(part[1]));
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
      ["Conditional expectation","Why is the conditional mean optimal?","What is more information worth?","Prediction with limited information"],
      ["Markov property","One step right, two steps wrong?","Changing the mixture weights","From adjacent pairs to entire paths"],
      ["Bifurcation","What does a zero eigenvalue tell you?","Same linearization, different stability","When linearization is inconclusive"],
      ["Gradient flow","Does higher order mean faster descent?","The worst case across two modes","From time stepping to optimization"],
      ["OU process & generator","Where does the OU variance come from?","Moving the center of mean reversion","From short increments to the generator"],
      ["Reversibility","Why is the two-step gap nonnegative?","Without reversibility","Stationarity and reversibility"],
      ["First passage","Which exit, and how long?","Scaling length and noise","Stop first, then take expectations"],
      ["Long-time error","Can short lags predict long times?","Which assumption restores control?","From short-lag errors to long-time bounds"]
    ];

    const zone = 'America/New_York', day = 86400000;
    const dateFmt = new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
    function today() {
      const parts = Object.fromEntries(dateFmt.formatToParts(new Date()).map(p=>[p.type,p.value]));
      return Date.UTC(+parts.year,+parts.month-1,+parts.day);
    }
    const jan4 = Date.UTC(2027,0,4);
    const weekNow = () => Math.min(units.length, Math.max(1, 1 + Math.floor((today()-jan4)/(7*day))));
    const base = w => jan4+(w-1)*7*day;
    const names = ['Reading','Closed-book derivation','Retest','Oral exam'];
    const tasks = [];
    for(let w=1;w<=units.length;w++) ['L','A','B','O'].forEach((type,i)=>{
      tasks.push({id:'W'+w+'-'+type,w,type,label:names[i],time:[45,60,45,30][i],
        title:[units[w-1][3],units[w-1][1],units[w-1][2],['','Mean vs. conditional law','Testing a one-step simulator','Slow attraction or neutrality?','Accuracy vs. damping','Why the Itô correction matters','Is the observable Markov?','Rare-event relative error','From short to long lags'][w]][i],date:base(w)+2*i*day});
    });
    const item = id => tasks.find(t=>t.id===id);
    const isExam = id => item(id) && item(id).type!=='L';
    const grades = new Set(['pass','retry']);
    const states = new Set(['read','pending','draft','sent','pass','retry']);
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
      if(old===s || old==='pass'||(s==='draft'&&['sent','retry'].includes(old))) return;
      data[id]={at:Math.max(Date.now(),(data[id]?.at||0)+1),s,time:0};
      cache();redraw();sync();
    }
    function passed(id){return data[id]?.s==='pass'}
    function mastered(w){return passed('W'+w+'-A')&&passed('W'+w+'-B') &&
      data['W'+w+'-B'].time-data['W'+w+'-A'].time>=2*day}
    function due(w){return passed('W'+w+'-A')?data['W'+w+'-A'].time+2*day:null}
    function badge(t) {
      const s=data[t.id]?.s;
      const text={draft:'Draft',sent:'In review',read:'Read',retry:'Try again',pass:'Passed'};
      if(text[s]) return text[s];
      if(t.type==='B'&&due(t.w)) return due(t.w)>Date.now()?'Not due yet':'Ready';
      return t.type==='L'?'Unread':'Not submitted';
    }
    const done=t=>['read','pass'].includes(data[t.id]?.s);
    const label=w=>'W'+w;
    function nextTask() {
      const w=weekNow(), here=tasks.filter(t=>t.w===w);
      const dueNow=here.filter(t=>t.date<=today()).pop() || here[0];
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
      const description=mastered(w)?'Mastered':passed('W'+w+'-A')?'Retest pending':n+' / 4 done';
      return '<details class="tr-week" data-week="'+w+'" '+(expand?'open':'')+'>'+
        '<summary><span class="tr-num">'+label(w)+'</span><div><b>'+units[w-1][0]+'</b></div>'+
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
      const list=el('trWeeks'), expanded=new Set(list?[...list.querySelectorAll('details[open]')].map(d=>+d.dataset.week):[weekNow()]);
      const count=units.filter((_,i)=>mastered(i+1)).length;
      const task=nextTask(), focus=task?task.w:weekNow();
      const oldScroll=root.scrollTop;
      if(!list) root.innerHTML='<div class="tr-wrap" id="trWrap"></div><dialog id="trDialog" aria-labelledby="trTitle"></dialog>';
      el('trWrap').innerHTML=
        '<div class="tr-head"><div><a class="tr-back" href="#training">‹ All courses</a><h2>'+esc(course.title)+'</h2></div>'+
        '<div class="tr-tools"><button id="trSync" data-sync>'+syncLabel+'</button><button data-import>Import results</button></div></div>'+
        '<div class="tr-hero"><div><div class="tr-kicker">'+(task?'UP NEXT / '+task.id+' · '+task.time+' MIN':'NO NEW TASKS')+'</div>'+
        '<h3>'+(task?task.title:'Waiting for feedback or a retest')+'</h3><span>'+(task?task.label+' · ':'')+units[focus-1][0]+'</span></div>'+
        (task?action(task,true):'')+'<div class="tr-meter"><div><b>'+count+' / 8</b> weeks mastered</div><div class="tr-steps">'+
        units.map((q,i)=>'<i class="'+(mastered(i+1)?'full':passed('W'+(i+1)+'-A')?'half':'')+'"></i>').join('')+
        '</div></div></div>'+
        '<div class="tr-line"><h3>Course schedule</h3><button data-expand>'+(expanded.size===units.length?'Collapse all':'Expand all')+'</button></div>'+
        '<div id="trWeeks">'+units.map((_,i)=>weekBlock(i+1,expanded.has(i+1))).join('')+'</div>';
      if(selected)el('row-'+selected)?.classList.add('tr-selected');
      root.scrollTop=oldScroll;
    }
    function modal(title,html) {
      const dialog=el('trDialog');
      dialog.classList.remove('tr-reader');
      dialog.onclose=null;
      dialog.innerHTML='<div class="tr-line"><h3 id="trTitle">'+title+'</h3><button aria-label="Close" data-close>✕</button></div>'+html;
      if(!dialog.open)dialog.showModal();
      dialog.scrollTop=0;
      return dialog;
    }
    function lesson(w) {
      const id='W'+w+'-L', hash=courseLink(course)+'/'+id;
      const dialog=modal('Week '+w+' · '+units[w-1][0],'<p>Opening reading…</p>');
      history.replaceState(null,'',hash);
      dialog.onclose=()=>{
        if(!dialog.open && location.hash===hash)history.replaceState(null,'',courseLink(course));
      };
      const show=()=>{
        if(!dialog.open || !dialog.isConnected || location.hash!==hash)return;
        const chapter=window.ProbabilityReadings?.[w-1];
        if(!chapter){
          dialog.querySelector('p').textContent='Reading unavailable. Reload the page to try again.';
          return;
        }
        const {lead,sections,readings}=chapter;
        const number=i=>String(i+1).padStart(2,'0');
        dialog.classList.add('tr-reader');
        dialog.querySelector('p').remove();
        dialog.insertAdjacentHTML('beforeend',
          '<div class="tr-book" lang="zh-Hans"><nav aria-label="Reading sections"><div class="tr-kicker" lang="en">CONTENTS</div>'+
          sections.map((s,i)=>'<button><span>'+number(i)+'</span>'+esc(s.title)+'</button>').join('')+
          '</nav><select aria-label="Jump to section">'+sections.map((s,i)=>
            '<option>'+number(i)+' · '+esc(s.title)+'</option>').join('')+'</select>'+
          '<article class="tr-lesson" tabindex="0" aria-labelledby="trLessonTitle">'+
          '<h2 id="trLessonTitle">'+esc(chapter.title)+'</h2><p class="tr-lead">'+lead+'</p>'+
          sections.map((s,i)=>'<section><h4><span>'+number(i)+'</span>'+esc(s.title)+'</h4>'+s.html+'</section>').join('')+
          '<footer lang="en"><h5>Further reading</h5>'+readings.map(([title,url])=>
            '<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(title)+' ↗</a>').join('')+
          '<button class="tr-action tr-primary" data-mark="'+id+'">'+(done(item(id))?'Done':'Mark as read')+'</button></footer>'+
          '</article></div>');
        const article=dialog.querySelector('article');
        if(window.renderMathInElement)renderMathInElement(article,{throwOnError:false});
        const parts=[...article.querySelectorAll('section')];
        window.drawProbabilityExample(w,parts);
        const buttons=[...dialog.querySelectorAll('nav button')];
        const menu=dialog.querySelector('select');
        const bookmark=key+'.section.'+w;
        let active=-1;
        function highlight(i){
          if(i===active)return;
          buttons[active]?.removeAttribute('aria-current');
          buttons[i].setAttribute('aria-current','location');
          menu.selectedIndex=active=i;
          try{localStorage.setItem(bookmark,i)}catch{}
        }
        function jump(i){
          article.scrollTop=i?parts[i].offsetTop-24:0;
          highlight(i);
        }
        menu.onchange=()=>jump(menu.selectedIndex);
        buttons.forEach((b,i)=>b.onclick=()=>jump(i));
        article.onscroll=()=>{
          if(!dialog.open || !article.isConnected)return;
          const nearEnd=article.scrollTop+article.clientHeight>=article.scrollHeight-2;
          let i=parts.length-1;
          if(!nearEnd)while(i>0 && parts[i].offsetTop>article.scrollTop+48)i--;
          highlight(i);
        };
        let start=0;
        try{start=Number(localStorage.getItem(bookmark))}catch{}
        jump(parts[start]?start:0);
        dialog.querySelector('[data-mark]').onclick=()=>{try{localStorage.removeItem(bookmark)}catch{}};
      };
      if(document.readyState!=='complete' && (!window.ProbabilityReadings || !window.renderMathInElement))
        window.addEventListener('load',show,{once:true});
      else show();
    }
    function detail(id) {
      const t=item(id), v=data[id];
      const undo=v?.s==='sent', graded=grades.has(v?.s);
      const submit=graded&&v.s!=='retry'?'':'<button class="tr-action" data-send="'+id+'">'+(undo?'Undo submission status':'I sent my work in chat')+'</button>';
      const actions=t.type==='L'?action(t):submit+' <button class="tr-action" data-import>Import results</button>';
      modal(id+' · '+badge(t),'<p>'+esc(t.title)+'</p>'+actions);
    }
    // Receipt example format Wn-A.P.YYYYMMDDhhmm (UTC). This is a coach handoff,
    // not an authentication mechanism. A URL never changes a grade without confirmation.
    function receipt(code) {
      const records=[];
      const combined=merge(data,local());
      for (const piece of code.trim().split('_')) {
        const m=/^(W[1-8]-[ABO])\.([PR])\.(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)$/.exec(piece);
        if(!m||records.length>=tasks.length) throw Error('Paste the complete result code from your feedback.');
        const [_,id,result,y,mo,d,h,min]=m;
        const time=Date.UTC(+y,+mo-1,+d,+h,+min);
        if(time<Date.UTC(2026,11,30)||time>Date.now()||new Date(time).toISOString().replace(/\D/g,'').slice(0,12)!==y+mo+d+h+min)throw Error('Invalid submission time.');
        const s=result==='P'?'pass':'retry';
        const v=combined[id];
        if(v?.time===time&&v.s===s)continue;
        if(v?.time>=time)throw Error('A result already exists for this time or a later attempt. Check the task and submission time.');
        if(id.endsWith('-B')&&s==='pass'){
          const a=combined[id.slice(0,-1)+'A'];
          if(a?.s!=='pass')throw Error('Missing passing result for '+id.slice(0,-1)+'A.');
          if(time-a.time<2*day)throw Error('Retest submitted too early.');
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
          result.textContent=rows.length?rows.map(v=>v.id+' · '+({pass:'Passed',retry:'Try again'})[v.s]).join(' / '):'These results are already on file.';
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
      document.title=id+' · '+units[t.w-1][0]+' | Training';
      frame=document.createElement('iframe');
      frame.id='trExam';frame.title=document.title;
      frame.dataset.task=id;
      frame.dataset.scope=owner;
      frame.dataset.sent=data[id]?.s==='sent'?'yes':'no';
      frame.dataset.course=course.id;
      frame.src='/assets/training/workbook.html?v=en8';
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
    const view={isExam,openExam,examEvent,click,review,lesson,refresh,storageChanged};
    data=merge(local());
    return view;
  }
})();
