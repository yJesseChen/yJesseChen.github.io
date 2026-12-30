// Private course progress uses the existing owner session. No answer text or image is sent.
window.RecordsTraining = (() => {
  'use strict';
  const units = [
    ["Diagnostic","四个等可能的结果",null],
    ["Conditional expectation","为什么条件均值最优？","多一条信息值多少？","从信息到最优预测","把 \\(\\mathcal G\\) 想成一台仪器能区分的全部事件。\\(m=E[Y\\mid\\mathcal G]\\) 必须只依赖这些信息，而且对每个可见事件 \\(A\\)，都要有 \\(E[m1_A]=E[Y1_A]\\)。","掷一枚公平骰子，只公布点数的奇偶性。若 \\(Y\\) 是点数，奇数时预测 3，偶数时预测 4。两个组内的残差和分别为零。","把预测目标改成点数的平方。手算两个预测值，分别用定义核对。再说出平方损失为什么要求二阶矩。"],
    ["Markov property","一步准确，两步呢？","隐藏权重变了","从相邻两帧到整条轨道","Markov property 要求给定现在以后，更多过去信息不能改变未来的条件分布。只比较 conditional mean 会漏掉方差和尾部。","两个独立的公平符号 \\(U,V\\) 取值为 \\(\\pm1\\)。观察三帧 \\(U,V,UV\\)。相邻两帧分别独立，但前两帧能完全决定第三帧。","列出四条可能的轨道。用相邻两帧的条件分布重新生成，找出一条真实过程从不出现的轨道。"],
    ["Bifurcation","零特征值能告诉你什么？","同一个线性化","线性化失效时看什么","对一维 autonomous ODE，先在 phase line 上找零点。若导数非零，符号决定附近的吸引或排斥。若导数为零，考察零点两侧速度的符号。","对 \\(\\dot x=\\mu-x^2\\)，正参数时有两个平衡点。右侧平衡点附近速度从正变负，左侧则相反。","画出零参数和负参数时的 phase line。零参数时，原点是否从两边都吸引解？"],
    ["Gradient flow","二阶就一定降得快吗？","两个模态的最坏情况","把 time discretization 看成算法","沿 \\(\\dot x=-\\nabla F(x)\\)，能量导数为 \\(-\\|\\nabla F(x)\\|^2\\)。离散以后要直接比较每步的目标函数值，同时记录每步代价。","对 \\(F(x)=x^2\\)，迭代 \\(x_{k+1}=-x_k/2\\) 每步反号，目标函数只剩原来的四分之一。","比较两种方法。第一种每次花一次 gradient evaluation，振幅乘 0.6。第二种每次花两次，振幅乘 0.4。给相同预算，哪种降能量更快？"],
    ["OU process & generator","OU 的极限方差从哪里来？","漂移中心移动了","从小时间增量到 generator","Generator 刻画 observable 的条件均值在短时间内的变化率。对标准 Brownian motion，增量均值为零、方差为 \\(h\\)，因此二阶项除以 \\(h\\) 后仍有贡献。","从 \\(x\\) 出发，\\(E[(x+W_h)^2]-x^2=h\\)。取 \\(f(x)=x^2\\) 得 \\(Lf=1\\)。","把 observable 换成三次函数。先展开增量求期望，再用 Itô formula 检查，只比较 drift 项。"],
    ["Reversibility","两步误差为什么非负？","拿掉可逆性","分开检查平稳性与可逆性","平稳性要求一步更新保持分布。Reversibility 还要求在平稳分布下，交换相邻两帧不改变联合分布，即 \\(\\pi_iP_{ij}=\\pi_jP_{ji}\\)。","两状态链从 0 到 1 的概率为 \\(1/3\\)，从 1 到 0 的概率为 \\(1/2\\)。平稳概率为 \\(3/5,2/5\\)，两个方向的概率流都是 \\(1/5\\)。","写出给定中间状态时向前、向后一步的条件分布。哪一步只用了 Bayes rule，哪一步用了 detailed balance？"],
    ["First passage","先到哪儿，等多久？","换长度与噪声尺度","先停下来，再取期望","First passage 问题先指定终止条件和奖励。对有界时间 \\(t\\wedge\\tau\\) 写出 Dynkin formula，再单独说明让 \\(t\\) 趋向无穷时如何交换极限与期望。","公平随机游走从 1 出发，在 0 或 2 停止。只走一步就停。右端奖励的期望是 \\(1/2\\)，停前每步积 1 的总期望是 1。","把吸收边界移到 0 和 3。分别列出两个内部点的 first-step equations。比较两种奖励的边界值和源项。"],
    ["Long-time error","短时间准确，长期呢？","哪条假设能救回结论？","短时误差何时能控制长时误差","每个固定 lag 上的收敛，并不自动允许交换极限与无穷和。先找关于 lag 可求和、且不依赖模型参数的统一上界。","令 \\(a_N(n)=1/N\\) 在 \\(1\\le n\\le N\\) 成立，其他位置为零。固定 \\(n\\) 时它趋于零，但每行的和都是 1。","在纸上画出前三行。把高度改成原来的一半，再把宽度加倍。长时间统计量为什么能看到逐点检查遗漏的信息？"]
  ];

  const el = id => document.getElementById(id);
  const zone = 'America/New_York', day = 86400000;
  const dateFmt = new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
  const clock = new Intl.DateTimeFormat('zh-CN',{timeZone:zone,month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function today() {
    const parts = Object.fromEntries(dateFmt.formatToParts(new Date()).map(p=>[p.type,p.value]));
    return Date.UTC(+parts.year,+parts.month-1,+parts.day);
  }
  const jan4 = Date.UTC(2027,0,4);
  const weekNow = () => Math.min(8, Math.max(0, 1 + Math.floor((today()-jan4)/(7*day))));
  const stamp = t => { const d = new Date(t); return (d.getUTCMonth()+1)+'/'+d.getUTCDate(); };
  const base = w => w ? jan4+(w-1)*7*day : Date.UTC(2026,11,30);
  const names = ['导读','闭卷手推','变式复测','英文口试'];
  const tasks = [{id:'D0', w:0, type:'D', label:'热身诊断', title:units[0][1], time:10, date:base(0)}];
  for(let w=1;w<=8;w++) ['L','A','B','O'].forEach((type,i)=>{
    tasks.push({id:'W'+w+'-'+type,w,type,label:names[i],time:[45,60,45,30][i],
      title:[units[w][3],units[w][1],units[w][2],['','Mean vs. conditional law','Testing a one-step simulator','Slow attraction or neutrality?','Accuracy vs. damping','Why the Itô correction matters','Is the observable Markov?','Rare-event relative error','From short to long lags'][w]][i],date:base(w)+2*i*day});
  });
  const item = id => tasks.find(t=>t.id===id);
  const isExam = id => item(id) && item(id).type!=='L';
  const requested = () => /^#training(?:\/|$)/.test(location.hash);
  const route = () => requested() ? location.hash.slice(10) : '';
  let owner, client, key, path, frame, root, data={}, syncLabel='', queued=Promise.resolve();
  const ready = uid => !!owner && owner===uid;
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
    if(el('trSync')) el('trSync').textContent=message;
    const child=frame?.contentDocument?.getElementById('syncLabel');
    if(child)child.textContent=message;
  }
  // Immutable revisions avoid lost edits when iPad and Mac save simultaneously.
  // Read only the latest small snapshot. A racing writer retries after a conflict.
  async function reconcile() {
    status('正在同步…');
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
          if(el('trDialog')?.open && el('trCode')) el('trCode').oninput();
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
        status('进度已同步');
        return;
      }
    } catch { /* Never discard unsynced work on storage or network errors. */ }
    status(cache()?'仅存本机 · 点此重试':'暂存内存 · 点此重试');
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
    const text={draft:'有草稿',sent:'待批改',read:'已读',retry:'需重做',pass:'已通过',reviewed:'已点评'};
    if(text[s]) return text[s];
    if(t.type==='B'&&due(t.w)) return due(t.w)>Date.now()?'等待复测':'可复测';
    return t.type==='L'?'未读':'未交';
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
    if(t.type==='L')return '<button '+style+' data-read="'+t.w+'">'+(done(t)?'重读':'看导读')+'</button>';
    return '<a '+style+' href="/records#training/'+t.id+'" target="_blank" rel="noopener" aria-label="'+t.id+' 新标签页打开">'+
      (data[t.id]?.s==='draft'?'继续':t.type==='O'?'口试':'打开')+' <span aria-hidden="true">↗</span></a>';
  }
  function row(t) {
    const entry=data[t.id], waiting=t.type==='B'&&due(t.w)&&!done(t);
    const detail=waiting?'最早 '+clock.format(due(t.w))+' ET':entry?.time?'作答于 '+clock.format(entry.time)+' ET':'';
    return '<div class="tr-row" id="row-'+t.id+'"><div class="tr-date"><b>'+stamp(t.date)+'</b> '+['日','一','二','三','四','五','六'][new Date(t.date).getUTCDay()]+'</div>'+
      '<div class="tr-topic"><small>'+t.id+'　'+t.label+' · '+t.time+' min</small><strong>'+t.title+'</strong>'+
      (detail?'<small>'+detail+'</small>':'')+'</div>'+
      '<button class="tr-badge tr-'+(entry?.s||'new')+'" data-state="'+t.id+'" aria-label="'+t.id+' '+badge(t)+'，查看记录">'+badge(t)+'</button>'+action(t)+'</div>';
  }

  function weekBlock(w,expand) {
    const group=tasks.filter(t=>t.w===w);
    const n=group.filter(done).length, now=weekNow()===w && today()<=base(8)+6*day;
    const description=!w?'不计成绩':mastered(w)?'已掌握':passed('W'+w+'-A')?'待复测':n+' / 4 项';
    return '<details class="tr-week" data-week="'+w+'" '+(expand?'open':'')+'>'+
      '<summary><span class="tr-num">'+label(w)+'</span><div><b>'+units[w][0]+'</b><small>'+stamp(base(w))+' – '+stamp(w?base(w)+6*day:jan4-day)+(now?'　·　当前':'')+'</small></div>'+
      '<span class="tr-total">'+description+'</span><span class="tr-chevron">⌄</span></summary>'+
      group.map(row).join('')+'</details>';
  }
  function redraw() {
    if(!root || !root.classList.contains('active')) return;
    const list=el('trWeeks'), expanded=new Set(list?[...list.querySelectorAll('details[open]')].map(d=>+d.dataset.week):[weekNow(),weekNow()||1]);
    const count=units.filter((_,w)=>w&&mastered(w)).length;
    const task=nextTask(), focus=task?task.w:weekNow();
    const oldScroll=root.scrollTop;
    if(!list) root.innerHTML='<div class="tr-wrap" id="trWrap"></div><dialog id="trDialog" aria-labelledby="trTitle"></dialog>';
    el('trWrap').innerHTML=
      '<div class="tr-head"><div><span class="tr-kicker">TRAINING　 /　 SPRING 2027</span><h2>Probability &amp; Dynamics</h2></div>'+
      '<div class="tr-tools"><button id="trSync" data-sync>'+syncLabel+'</button><button data-import>录入批改</button></div></div>'+
      '<div class="tr-hero"><div><div class="tr-kicker">'+(task?'下一项　 /　 '+task.id+'　·　'+stamp(task.date)+'　·　'+task.time+' MIN':'本周暂时没有新任务')+'</div>'+
      '<h3>'+(task?task.title:'等待批改或复测')+'</h3><span>'+(task?task.label+' · ':'')+units[focus][0]+'</span></div>'+
      (task?action(task,true):'')+'<div class="tr-meter"><div><b>'+count+' / 8</b> 周已掌握</div><div class="tr-steps">'+
      units.slice(1).map((q,i)=>'<i class="'+(mastered(i+1)?'full':passed('W'+(i+1)+'-A')?'half':'')+'"></i>').join('')+
      '</div><small>独立手推 + 至少 48 h 后通过变式</small></div></div>'+
      '<div class="tr-line"><h3>学习计划</h3><button data-expand>'+(expanded.size===9?'全部收起':'全部展开')+'</button></div>'+
      '<div id="trWeeks">'+units.map((_,w)=>weekBlock(w,expanded.has(w))).join('')+'</div>'+
      '<p class="tr-foot">每周 3 小时 · 纽约时间 · 点状态查看记录。把手稿发回训练对话，批改后点回填链接。数值自测只作参考。</p>';
    root.scrollTop=oldScroll;
  }
  function modal(title,html) {
    const dialog=el('trDialog');
    dialog.innerHTML='<div class="tr-line"><h3 id="trTitle">'+title+'</h3><button aria-label="关闭" data-close>✕</button></div>'+html;
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    return dialog;
  }
  function lesson(w) {
    const q=units[w];
    const dialog=modal('W'+w+' · '+q[0],'<div class="tr-lesson"><h4>'+q[3]+'</h4><p>'+q[4]+'</p>'+
      '<h4>换一个例子</h4><p>'+q[5]+'</p><h4>合上资料试一试</h4><p>'+q[6]+'</p>'+
      '<button class="tr-action tr-primary" data-mark="W'+w+'-L">读完了</button></div>');
    if(window.renderMathInElement) renderMathInElement(dialog,{throwOnError:false});
  }
  function detail(id) {
    const t=item(id), v=data[id], when=due(t.w);
    const undo=v?.s==='sent', graded=grades.has(v?.s);
    let info=t.type==='L'?'完成导读后点「读完了」。':t.type==='D'?'热身只作诊断，不计入掌握周数。':
      t.type==='O'?'用英文复述思路和关键条件。口试单列，不替代手写测试。':
      t.type==='A'?'独立手写正确，能解释关键条件，才算通过。用过提示请另做新题。':
      (when?'本周最早复测时间为 '+clock.format(when)+' ET。':'先独立通过 A，再隔至少 48 小时做新变式。')+'提前看过题目请向教练要一道新题。';
    if(v?.time) info+=' 本次批改对应的作答时间为 '+clock.format(v.time)+' ET。';
    modal(id+' · '+badge(t),'<p>'+info+'</p>'+(t.type==='L'?'':(graded&&v.s!=='retry'?'':'<p>请先把答卷或口述发回原对话，网页不会代发。</p><button class="tr-action" data-send="'+id+'">'+(undo?'撤回待批改标记':'我已发回对话')+'</button>')+' <button class="tr-action" data-import>录入批改</button>'));
  }
  // Receipt example format Wn-A.P.YYYYMMDDhhmm (UTC). This is a coach handoff,
  // not an authentication mechanism. A URL never changes a grade without confirmation.
  function receipt(code) {
    const records=[];
    const combined=merge(data,local());
    for (const piece of code.trim().split('_')) {
      const m=/^(D0|W[1-8]-[ABO])\.([PR])\.(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)$/.exec(piece);
      if(!m||records.length>=33) throw Error('请粘贴本次收到的完整批改码。');
      const [_,id,result,y,mo,d,h,min]=m;
      const time=Date.UTC(+y,+mo-1,+d,+h,+min);
      if(time<Date.UTC(2026,11,30)||time>Date.now()||new Date(time).toISOString().replace(/\D/g,'').slice(0,12)!==y+mo+d+h+min)throw Error('作答时间无效。');
      const s=id==='D0'?'reviewed':result==='P'?'pass':'retry';
      const v=combined[id];
      if(v?.time===time&&v.s===s)continue;
      if(v?.time>=time)throw Error('已有相同时间或更新的批改，请核对题号与时间。');
      if(id.endsWith('-B')&&s==='pass'){
        const a=combined[id.slice(0,-1)+'A'];
        if(a?.s!=='pass'||time-a.time<2*day) throw Error('需先录入 A 通过记录，并至少相隔 48 小时。');
      }
      if(id.endsWith('-A')&&combined[id.slice(0,-1)+'B']?.s==='pass')throw Error('这周已有复测通过记录，请核对批改码。');
      records.push({id,s,time});
      combined[id]={s,time,at:Date.now()};
    }
    return records;
  }
  function review(code='') {
    const dialog=modal('录入批改','<p>使用训练对话批改后给出的单题回执。确认前不会改动进度。</p><input aria-label="批改码" id="trCode" autocapitalize="characters" autocomplete="off" placeholder="粘贴批改码"><p role="status" id="trResult"></p><button class="tr-action tr-primary" id="trApply">确认录入</button>');
    const input=el('trCode'), result=el('trResult'), apply=el('trApply');
    input.value=code;
    function preview(){
      apply.disabled=true;
      try {
        const rows=receipt(input.value.trim().toUpperCase());
        result.textContent=rows.length?rows.map(v=>v.id+' · '+({pass:'通过',retry:'需重做',reviewed:'已点评'})[v.s]+' · '+clock.format(v.time)+' ET').join(' / '):'批改记录已存在。';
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
      const row=el('row-'+rows[rows.length-1].id);
      row.closest('details').open=true;row.scrollIntoView({block:'nearest'});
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
      b.textContent=expand?'全部收起':'全部展开';
    }
  }
  function navigate(active) {
    if(!active){
      if(requested()) history.replaceState(null,'',location.pathname+location.search);
      return;
    }
    const r=route();
    if(location.hash!=='#training') history.replaceState(null,'','#training');
    redraw();
    if(r.startsWith('review/'))review(r.slice(7));
    sync();
  }
  function exam() {
    const id=route();
    if(!isExam(id)) return false;
    const t=item(id);
    el('loginScreen').style.display='none';
    document.title=id+' · '+units[t.w][0]+' | Training';
    frame=document.createElement('iframe');
    frame.id='trExam';frame.title=document.title;
    frame.dataset.task=id;
    frame.dataset.scope=owner;
    frame.dataset.sent=data[id]?.s==='sent'?'yes':'no';
    frame.src='/assets/training/workbook.html';
    frame.onload=()=>status(syncLabel);
    document.body.append(frame);
    sync();
    return true;
  }
  function init(id,sb) {
    if(!id||owner)return;
    owner=id;client=sb;
    key='rr.training.v1.'+owner;path=owner+'/training/spring-2027';
    data=merge(local());root=el('sectionTraining');
    el('tabTraining').style.display='';
    root.addEventListener('click',click);
    root.addEventListener('toggle',e=>{
      if(e.target.matches('.tr-week'))root.querySelector('[data-expand]').textContent=root.querySelector('.tr-week:not([open])')?'全部展开':'全部收起';
    },true);
    window.addEventListener('hashchange',()=>{
      if(frame||isExam(route())){location.reload();return}
      if(requested())switchSection('training');
    });
    window.addEventListener('storage',e=>{
      if(e.key===key){data=merge(data,local());redraw()}
    });
    function refresh(){
      if(!document.hidden&&(frame||root.classList.contains('active'))){redraw();sync()}
    }
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('online',refresh);
    sb.auth.onAuthStateChange((event,session)=>{
      if(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==owner)) {
        if(frame)frame.remove();
        root.replaceChildren();location.reload();
      }
    });
  }
  function examEvent(source,s) {
    if(!frame||source!==frame.contentWindow)return;
    if(s==='sync')sync();
    else if(s==='draft'||s==='sent')change(frame.dataset.task,s);
  }
  return {init,ready,navigate,requested,exam,examEvent};
})();
