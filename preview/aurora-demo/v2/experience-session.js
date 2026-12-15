window.createEstateExperience = api => {
  const d = window.EstateData;
  const media = window.EstateMedia;
  const thaiAddress = window.EstateThaiAddress;
  const parcelDialog = document.getElementById('parcel-dialog');
  const {icon, escape, read, write, notice, open, moduleHeader} = api;
  const money = new Intl.NumberFormat('th-TH',{style:'currency',currency:'THB',maximumFractionDigits:2});
  const baht = n => money.format(n);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const admin = () => api.account() === 'portfolio';
  const staff = () => admin() || api.account() === 'operations';
  const scenarioMember = () => ['context-a','context-b'].includes(api.account());
  const actor = () => staff() ? 'staff' : api.account() === 'client' ? 'client' :
    api.page() === 'personal-lending' && personalLoans().length ? 'lender' : 'partner';
  const scope = () => api.account() === 'operations' ? 'company' : undefined;
  const contractParties = {
    client: {borrower:['SE-1023','SE-1028']},
    'context-a': {lender:['SE-1031']},
  };
  const partyContracts = (role,date=d.asOf,type) => {
    const ids = contractParties[api.account()]?.[role];
    return ids ? d.portfolio(date,type).filter(c=>ids.includes(c.id)) : [];
  };
  const personalLoans = () => partyContracts('lender');
  const contracts = (date=d.asOf,type) => staff() ? d.portfolio(date,type,scope()) :
    partyContracts(api.page() === 'personal-lending' ? 'lender' : 'borrower',date,type);
  const lookup = id => contracts().find(c => c.id === id);
  const allowedRoute = route => route === 'media' ? admin() : route === 'personal-lending' ? personalLoans().length > 0 :
    staff() || ['hero','profile','overview'].includes(route) ||
    (route === 'investments' && api.account() !== 'client');
  const canReceive = c => c?.type === 'loan' && (staff() || actor() === 'lender');
  const readList = key => {
    const value = read(key);
    return Array.isArray(value) ? value : [];
  };
  const copy = (title, description) => '<div><h2>' + title + '</h2><p class="muted">' + description + '</p></div>';
  const btn = (key,label,primary=false) => '<button type="button" class="' + (primary ? 'primary' : 'control') +
    '" data-v2="' + key + '">' + label + '</button>';
  const close = () => document.getElementById('dialog').close();
  const contractOptions = () => contracts().map(c => '<option value="' + c.id + '">' + c.id + ' · ' + c.property + '</option>').join('');
  const loanLabel = c => c.type === 'redemption' ? 'สินไถ่ตามตัวอย่าง' : 'เงินต้นคงค้าง';
  const redemptionAmount = c => c.balance + (c.balance > 0 ? 46000 : 0);
  const balance = c => c.type === 'redemption' ? redemptionAmount(c) : c.balance;
  const formFooter = (label, extra='') => '<div class="form-footer">' + extra + '<button class="primary" type="submit">' +
    label + '</button></div>';
  const error = (form,text) => { form.querySelector('[data-form-error]').textContent = text; };
  const errorLine = '<p class="risk-text" role="alert" data-form-error></p>';
  const option = (value,label,current) => '<option value="' + escape(value) + '"' + (value === current ? ' selected' : '') + '>' +
    escape(label) + '</option>';
  const contact = 'ทีมดูแลสัญญา Sunday Estate · ช่องทางติดต่อจะแสดงตามสัญญาในระบบจริง';
  let audio;
  let chat = [];
  let chatOwner, keepChat=false, lastScope;
  function forgetChat(){
    chat=[];
    keepChat=false;
    lastScope=undefined;
  }
  function sessionControls(){
    const log=document.querySelector('.v2-chat-log');
    const panel=log.closest('dialog');
    const scope=panel.querySelector('#v2-chat-scope,#v2-chat-deal');
    const key=()=>JSON.stringify([chatOwner,scope?.value, currentContext()?.key]);
    if(lastScope!==key())forgetChat();
    lastScope=key();
    const box=document.createElement('div');
    box.className='chat-privacy';
    box.innerHTML='<label><input type="checkbox" data-keep> จำแชตจนกว่าจะรีโหลดหน้านี้</label><button type="button" class="subtle" data-clear>ล้างแชต</button>';
    log.after(box);
    const keep=box.querySelector('input');
    keep.checked=keepChat;
    const clear=()=>{
      chat=[];
      const input=panel.querySelector('#v2-chat-form input');
      if(input)input.value='';
      paintChat();
    };
    keep.onchange=()=>{keepChat=keep.checked;if(!keepChat)clear()};
    box.querySelector('button').onclick=clear;
    scope?.addEventListener('change',()=>{
      forgetChat();keep.checked=false;lastScope=key();clear()
    });
    panel.addEventListener('close',()=>{
      if(!keepChat)chat=[];
      log.replaceChildren();
    },{once:true});
  }
  let payInProgress = false;
  const attempted = new Set();

  function sound(kind = 'tap') {
    if (!api.prefs().sound) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      audio ||= new Audio();
      if (audio.state === 'suspended') void audio.resume().catch(() => {});
      const notes = kind === 'close' ? [523.25,659.25,783.99] : kind === 'success' ? [587.33,783.99] :
        kind === 'birthday' ? [523.25,587.33,659.25] : [394];
      notes.forEach((hz,i) => {
        const t = audio.currentTime + i * .075;
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = hz;
        gain.gain.setValueAtTime(.0001,t);
        gain.gain.exponentialRampToValueAtTime(.048,t+.013);
        gain.gain.exponentialRampToValueAtTime(.0001,t+.11);
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.start(t);
        oscillator.stop(t+.12);
      });
    } catch { /* Audio is an enhancement when the device allows it. */ }
  }

  const birthdayDate = () => {
    const parts = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    return Object.fromEntries(parts.filter(part => part.type !== 'literal').map(part => [part.type,part.value]));
  };
  function birthdayInputs() {
    const p = api.prefs();
    const selections = (max,key,title) => '<label>' + title + '<select name="' + key + '"><option value="">เลือก</option>' +
      Array.from({length:max},(_,i)=>option(String(i+1),String(i+1),String(p[key] || ''))).join('') + '</select></label>';
    return '<label class="toggle-row"><span><strong>เสียงเอฟเฟกต์</strong><small>เสียงแตะและเสียงยืนยันสั้น ๆ</small></span>' +
      '<input type="checkbox" name="sound" role="switch"' + (p.sound ? ' checked' : '') + '></label>' +
      '<label class="toggle-row"><span><strong>คำอวยพรวันเกิด</strong><small>แสดงในบัญชีของคุณเมื่อถึงวัน</small></span>' +
      '<input type="checkbox" name="birthday" role="switch"' + (p.birthday ? ' checked' : '') + '></label>' +
      '<div class="form-grid">' + selections(31,'birthdayDay','วันเกิด') + selections(12,'birthdayMonth','เดือนเกิด') + '</div>';
  }

  function birthdayPatch(values) {
    const day = Number(values.birthdayDay);
    const month = Number(values.birthdayMonth);
    const max = new Date(Date.UTC(2000,month,0)).getUTCDate();
    const given = Number.isInteger(day) && Number.isInteger(month) && month >= 1 && month <= 12 && day >= 1 && day <= max;
    if ((values.birthday || day || month) && !given) return null;
    return {sound: values.sound === 'on', birthday: values.birthday === 'on', birthdayDay: given ? day : 0, birthdayMonth: given ? month : 0};
  }

  const sparkles = size => '<div class="v2-sparkles" aria-hidden="true">' +
    Array.from({length:reduced() ? 0 : size},(_,i) => '<i style="--turn:' + i * 360/size + 'deg;--delay:' + (i%4)*.035 +
      's;--distance:' + (62+(i%4)*14) + 'px"></i>').join('') + '</div>';
  const cake = '<svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">' +
    '<path d="M9 31v-9c0-3 2-5 5-5h20c3 0 5 2 5 5v9M6 31h36v8H6zM9 25c4 0 4 3 8 3s4-3 7-3 4 3 8 3 4-3 7-3M24 12v5M24 4c-3 3-3 5 0 6 3-1 3-3 0-6Z"/></svg>';
  function celebrate(kind, receipt) {
    const isBirthday = kind === 'birthday';
    const name = isBirthday ? 'สุขสันต์วันเกิด' : kind === 'close' ? 'ปิดยอดจำลองสำเร็จ' : 'บันทึกรับชำระจำลองสำเร็จ';
    const details = isBirthday ? '<p>' + escape(api.person().name) + ' ขอให้ปีนี้เป็นปีที่ดีของคุณ</p>' :
      '<strong>' + baht(receipt.amount) + '</strong><p>' + receipt.id + ' · ' + receipt.contract + '</p>' +
      '<p class="muted">ยอดคงเหลือที่ทดลอง ' + baht(receipt.remaining) + '</p>';
    sound(kind);
    open(name,'<div class="v2-celebrate">' + sparkles(kind === 'success' ? 9 : 18) +
      '<div class="v2-medal">' + (isBirthday ? cake : icon('check',36)) + '</div>' + details + '</div>' +
      '<div class="form-footer">' + btn(isBirthday ? 'dismiss' : 'receipt:'+receipt.id,isBirthday ? 'ปิดคำอวยพร' : 'ดูใบรับชำระตัวอย่าง',true) + '</div>','v2-celebration');
  }
  function checkBirthday() {
    if (!api.account() || api.page() === 'hero' || !api.prefs().birthday || document.querySelector('dialog[open]')) return;
    const p = api.prefs();
    const now = birthdayDate();
    const year = Number(now.year);
    const day = p.birthdayMonth === 2 && p.birthdayDay === 29 && new Date(Date.UTC(year,1,29)).getUTCMonth() !== 1 ? 28 : p.birthdayDay;
    if (p.birthdayMonth !== Number(now.month) || day !== Number(now.day) || p.birthdaySeen === year) return;
    api.settings({birthdaySeen:year});
    celebrate('birthday');
  }
  function paymentForm(id) {
    const c = id ? lookup(id) : contracts().find(row=>row.type === 'loan' && row.balance > 0);
    if (!canReceive(c)) return;
    sound();
    const remaining = receivable(c);
    if (remaining <= 0) { notice('สัญญานี้ปิดยอดในพื้นที่ทดลองแล้ว','info'); return; }
    const request = crypto.randomUUID();
    open('ทดลองบันทึกรับชำระ',
      '<form id="v2-payment" class="editor" data-request="' + request + '" data-contract-id="' + c.id + '"><p>รายการจำลอง · ' + c.id +
      ' · ยอดคงเหลือ ' + baht(remaining) + '</p><label>จำนวนเงิน (บาท)<input name="amount" type="number" min="0.01" max="' +
      remaining + '" step="0.01" value="' + Math.min(15000,remaining) + '" required></label>' + errorLine +
      formFooter('ยืนยันรายการจำลอง',btn('fill-balance','ใช้ยอดปิดทั้งหมด')) + '</form>','v2-payment');
  }
  function submitPayment(form,values) {
    if (payInProgress || attempted.has(form.dataset.request)) return;
    const c = lookup(form.dataset.contractId);
    if (!canReceive(c)) return;
    const previous = readList('demo-payments');
    const cents = Math.round(Number(values.amount)*100);
    const left = c.balance * 100 - Math.round(d.sum(previous.filter(item => item.contract === c.id),'amount')*100);
    if (!Number.isSafeInteger(cents) || cents <= 0 || cents > left) { error(form,'ระบุยอดภายในยอดคงเหลือ'); return; }
    payInProgress = true;
    attempted.add(form.dataset.request);
    form.querySelector('[type="submit"]').disabled = true;
    const receipt = {id:'DEMO-R' + String(previous.length+1).padStart(4,'0'), contract:c.id, amount:cents/100,
      remaining:(left-cents)/100, timestamp:new Date().toISOString()};
    if (!write('demo-payments',[...previous,receipt])) {
      error(form,'บันทึกรายการจำลองไม่สำเร็จ');
      attempted.delete(form.dataset.request);
      form.querySelector('[type="submit"]').disabled = false;
    } else {
      if (actor() === 'lender') api.render();
      celebrate(receipt.remaining === 0 ? 'close' : 'success',receipt);
    }
    payInProgress = false;
  }
  function receiptView(id) {
    if (!staff() && actor() !== 'lender') return;
    const r = readList('demo-payments').findLast(row=>(!id || id === row.id) && canReceive(lookup(row.contract)));
    if (!r) return;
    open('ใบรับชำระตัวอย่าง','<dl class="details"><div><dt>เลขที่</dt><dd>' + r.id + '</dd></div><div><dt>สัญญา</dt><dd>' + r.contract +
      '</dd></div><div><dt>ยอดที่รับ</dt><dd>' + baht(r.amount) + '</dd></div><div><dt>วันที่บันทึก</dt><dd>' +
      new Intl.DateTimeFormat('th-TH',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Bangkok'}).format(new Date(r.timestamp)) +
      '</dd></div></dl>','v2-receipt');
  }

  function paymentShortcut() {
    const receiver = staff() || actor() === 'lender';
    if (!receiver && actor() !== 'client') return;
    const candidates = contracts().filter(c=>receiver ? canReceive(c) && receivable(c) > 0 : c.balance > 0);
    open(receiver ? 'เลือกรายการรับชำระ' : 'ชำระเงินตามสัญญา',
      '<div class="editor"><p class="muted">' + (receiver ? 'เลือกสัญญาสินเชื่อเพื่อทดลองบันทึกรับชำระ' :
        'เลือกสัญญาเพื่อดูยอดตามข้อมูลจำลอง เดโมยังไม่มีช่องทางจ่ายเงินจริง') +
      '</p>' + window.EstateSearchable.render({id:'payment-contract-picker',label:'สัญญาที่เลือกได้',
        placeholder:'ค้นหาเลขสัญญาหรือพื้นที่',empty:'ไม่พบสัญญาที่ตรงกับคำค้น',options:candidates.map(c=>({
          value:(receiver ? 'payment:' : 'pay-preview:')+c.id,label:c.id+' · '+c.property,group:d.labels[c.type]
        }))}) + '</div>','payment-shortcut');
  }

  const paymentsFor = id => readList('demo-payments').filter(row=>row.contract === id);
  const receivable = c => Math.max(0,Math.round((c.balance - d.sum(paymentsFor(c.id),'amount'))*100)/100);

  function paymentPreview(id) {
    if (actor() !== 'client') return;
    const c = lookup(id);
    if (!c || c.balance <= 0) return;
    open('ยอดตามสัญญา '+c.id,'<div class="editor"><p class="muted">ข้อมูลจำลอง · ณ '+d.formatDate(d.asOf)+'</p>' +
      '<dl class="details"><div><dt>'+loanLabel(c)+'</dt><dd>'+baht(balance(c))+'</dd></div>' +
      '<div><dt>กำหนดตามสัญญา</dt><dd>'+d.formatDate(c.due)+'</dd></div></dl>' +
      '<p>ตรวจยอดที่ต้องชำระและช่องทางกับทีมดูแลสัญญาก่อนโอน</p>' +
      '<button class="control" type="button" data-contract="'+c.id+'">ดูรายละเอียดสัญญา</button></div>','pay-preview');
  }

  const questions = {
    client: [
      ['balance','ยอดคงเหลือเท่าไหร่'],['installments','ชำระมาแล้วกี่งวด'],['arrears','ค้างชำระเท่าไหร่'],
      ['due','ใกล้ครบกำหนดหรือยัง'],['contact','ติดต่อทีมดูแล'],
    ],
    staff: [['due','สัญญาใกล้ครบกำหนด'],['arrears','สัญญาที่เกินกำหนด'],['cost','รายจ่ายรอตรวจ'],
      ['balance','ยอดเงินต้นคงค้าง'],['deals','ดีลและโฉนด']],
    lender: [['balance','ยอดเงินต้นคงเหลือเท่าไหร่'],['received','บันทึกรับชำระไปเท่าไหร่'],['due','สัญญาครบกำหนดเมื่อไหร่']],
    partner: [['ownAmount','ยอดลงทุนของฉัน'],['ownShare','สัดส่วนของฉันในแต่ละดีล'],['ownReturns','ส่วนแบ่งของฉัน'],['contact','ติดต่อทีมดูแล']],
  };
  const general = [['generalRedemption','ขายฝากและสินไถ่คืออะไร'],['generalDue','ต้องเตรียมอะไรเมื่อถึงกำหนด']];
  function topicFrom(text) {
    const patterns = [
      ['generalRedemption', /สินไถ่.*คือ|ขายฝาก.*คือ|sale.redemption.*mean/i],
      ['generalDue', /เตรียม|เอกสาร.*ครบกำหนด/],
      ['installments', /งวด|installment/i], ['arrears', /ค้างชำระ|ค้างจ่าย|เกินกำหนด|overdue/i],
      ['due', /ครบกำหนด|วันไถ่|due date/i], ['received', /รับชำระ|รับเงิน/], ['cost', /รายจ่าย|ค่าใช้จ่าย/],
      ['ownReturns', /ส่วนแบ่ง|ผลตอบแทน/], ['ownShare', /เปอร์เซ็นต์|สัดส่วน/],
      ['deals', /โฉนด|ดีล|INV-/i], ['ownAmount', /ลงทุน/], ['contact', /ติดต่อ|เบอร์/], ['balance', /ยอด|หนี้|สินไถ่|balance/i],
    ];
    return patterns.find(([,pattern])=>pattern.test(text))?.[0];
  }
  function answer(topic,id,dealCodes) {
    const role = actor();
    if (topic === 'generalRedemption') return {text:'ขายฝากเป็นนิติกรรมที่สงวนสิทธิไถ่ตามเงื่อนไข สินไถ่คือจำนวนสำหรับใช้สิทธิไถ่ ตรวจยอดและวันจากสัญญาของคุณ',
      link:'https://www.dol.go.th/dol-services/public-service-manual/citizen-guide/', label:'คู่มือกรมที่ดิน'};
    if (topic === 'generalDue') return {text:'เปิดสัญญาและตรวจวันครบกำหนด ยอดตามเอกสาร และหลักฐานชำระรายการก่อนหน้า หากต้องนัดหมายหรือยอดไม่ชัด ให้ติดต่อทีมดูแลจากหน้าสัญญา'};
    if (!questions[role].some(([allowed]) => allowed === topic) && !(role === 'staff' && topic === 'contact')) return {text:'เลือกคำถามที่ตรงกับข้อมูลในบัญชีของคุณ หรือถามเรื่องทั่วไป เช่น “ขายฝากคืออะไร”'};
    if (topic === 'contact') return {text:contact};
    if (role === 'partner') {
      const rows = investments().filter(deal=>!dealCodes.length || dealCodes.includes(deal.id.toUpperCase())).flatMap(deal => deal.allocations
        .filter(row=>row.person === api.account()).map(row=>({...row,deal:deal.name})));
      if (!rows.length) return {text:'บัญชีนี้ยังไม่มีข้อมูลดีลที่ได้รับสิทธิ์'};
      const text = topic === 'ownAmount' ? 'ยอดลงเงินจริงรวม ' + baht(d.sum(rows,'paid')) :
        topic === 'ownReturns' ? 'ส่วนแบ่งที่บันทึก ' + baht(d.sum(rows,'returns')) :
          rows.map(row=>row.deal + ' ' + shareLabel(row)).join(' · ');
      return {text,link:'#investments',label:'เปิดการลงทุนของฉัน'};
    }
    const c = id ? lookup(id) : null;
    if (id && !c) return {text:'ไม่พบสัญญาในขอบเขตบัญชีนี้'};
    if (role === 'staff') {
      const rows = c ? [c] : contracts();
      if (topic === 'deals') {
        const deals = investments().filter(deal=>!dealCodes.length || dealCodes.includes(deal.id.toUpperCase()));
        const names = deals.slice(0,3).map(deal=>deal.name+' ('+deal.deeds.map(deed=>deed.name).join(', ')+')');
        return {text:deals.length ? deals.length+' ดีล · '+deals.reduce((total,deal)=>total+deal.deeds.length,0)+' โฉนด\n'+names.join('\n') :
          'ยังไม่มีดีลในขอบเขตบัญชีนี้',link:'#investments',label:'เปิดทะเบียนดีล'};
      }
      const text = topic === 'cost' ? 'รายจ่ายรอตรวจ ' + visibleExpenses(c?.id).filter(item=>!item.confirmed).length + ' รายการ' :
        topic === 'due' ? 'สัญญาใกล้ครบกำหนด ' + rows.filter(row=>row.status === 'soon').length + ' รายการ' :
          topic === 'arrears' ? 'สัญญาเกินกำหนด ' + rows.filter(row=>row.status === 'overdue').length + ' รายการ' :
            'เงินต้นคงค้าง ' + baht(d.sum(rows,'balance'));
      return {text,link:'#lending',label:'เปิดทะเบียนสัญญา'};
    }
    if (!c) return {text:'เลือกสัญญาของคุณเพื่อดูข้อมูล ณ วันที่สรุป'};
    if (role === 'lender') {
      const received = paymentsFor(c.id);
      const text = topic === 'balance' ? 'เงินต้นคงเหลือในเดโม ' + baht(receivable(c)) :
        topic === 'received' ? 'บันทึกรับชำระในเดโม ' + baht(d.sum(received,'amount')) + ' จาก ' + received.length + ' รายการ' :
          'กำหนดสิ้นสุดสัญญา ' + d.formatDate(c.due);
      return {text,contract:c.id,label:'เปิดสัญญา'};
    }
    const text = topic === 'balance' ? loanLabel(c) + ' ' + baht(balance(c)) :
      topic === 'due' ? (c.type === 'redemption' ? 'กำหนดไถ่ ' : 'กำหนดสิ้นสุดสัญญา ') + d.formatDate(c.due) :
        c.type === 'redemption' ? 'สัญญาขายฝากตัวอย่างนี้ไม่มีตารางผ่อน เปิดดูวันไถ่และสินไถ่ได้จากรายละเอียด' :
          topic === 'arrears' ? 'สัญญานี้ยังไม่มีข้อมูลยอดค้างรายงวดในเดโม ตรวจสอบกับทีมดูแลจากหน้าสัญญาได้' :
            'ชำระแล้ว ' + c.repayments.filter(row=>row.date<=d.asOf).length + ' งวดตามตารางตัวอย่าง';
    return {text,contract:c.id,label:'เปิดสัญญา'};
  }

  function chatPanel() {
    if (scenarioMember() && !currentContext()) {
      const choices = contexts();
      if (choices.length > 1 || choices[0]?.key === 'personal-lending') { contextPicker(true); return; }
    }
    const role = actor();
    const owner = api.account() + ':' + role;
    if (chatOwner !== owner) { forgetChat(); chatOwner = owner; }
    const choices = questions[role];
    const access = admin() ? 'ทุกพอร์ตและทุกดีล' : staff() ? 'พอร์ตบริษัทและดีลที่บริษัทลงทุน' :
      role === 'lender' ? 'ปล่อยกู้ส่วนตัว · สัญญาที่คุณเป็นผู้ให้กู้' :
        role === 'partner' ? 'ดีลร่วมทุน · เฉพาะส่วนลงทุนของคุณ' : 'เฉพาะสัญญาที่ผูกกับบัญชีคุณ';
    const dealChoices = role === 'partner' && scenarioMember() ? investments() : [];
    const dealScope = dealChoices.length ? '<label class="v2-chat-scope">ดีลที่ใช้ตอบ<select id="v2-chat-deal">' +
      (dealChoices.length > 1 ? '<option value="">เลือกดีล</option>' : '') +
      dealChoices.map(deal=>option(deal.id,deal.name)).join('') + '</select></label>' : '';
    open('ผู้ช่วย Sunday Estate','<div class="v2-chat"><p class="v2-chat-note">ข้อมูลจำลอง · '+access+'</p>' +
      (role === 'partner' ? dealScope : '<label class="v2-chat-scope">ขอบเขตข้อมูล<select id="v2-chat-scope">' +
      (staff() ? '<option value="">พอร์ตในขอบเขตบัญชี</option>' : '<option value="">เลือกสัญญาของคุณ</option>') + contractOptions() + '</select></label>') +
      '<div class="v2-chat-log" aria-live="polite" role="log"></div><details class="v2-suggestions" open><summary>คำถามแนะนำ</summary><div class="v2-prompts">' +
      [...choices, ...general.slice(0,choices.length < 5 ? 1 : 0)].map(([id,label])=>btn('ask:'+id,label)).join('') + '</div></details>' +
      '<form class="v2-chat-input" id="v2-chat-form"><input name="message" type="text" maxlength="250" aria-label="พิมพ์คำถาม" placeholder="พิมพ์คำถาม…" required>' +
      '<button class="primary" type="submit">ส่ง</button></form></div>','v2-chat');
    if ((role === 'client' || (role === 'lender' && contracts().length === 1)) && contracts().length) {
      document.getElementById('v2-chat-scope').value = contracts()[0].id;
    }
    sessionControls();
    paintChat();
  }
  function paintChat() {
    const log = document.querySelector('.v2-chat-log');
    log.innerHTML = chat.length ? chat.map(entry => '<div class="v2-message me">' + escape(entry.question) + '</div>' +
      '<div class="v2-message estate"><strong>Sunday Estate</strong><p>' + escape(entry.text) + '</p>' +
      (entry.link ? '<a href="' + entry.link + '">' + escape(entry.label) + ' →</a>' :
        entry.contract ? '<button class="subtle" type="button" data-contract="' + entry.contract + '">' + escape(entry.label) + ' →</button>' : '') +
      (entry.contract || entry.link?.startsWith('#') ? '<small>ข้อมูล ณ ' + d.formatDate(d.asOf) + '</small>' : '') + '</div>').join('') :
      '<div class="v2-message estate"><strong>Sunday Estate</strong><p>เลือกคำถามด้านล่าง หรือพิมพ์เรื่องที่อยากทราบได้เลย</p></div>';
    log.scrollTop = log.scrollHeight;
  }
  function ask(input,topic) {
    const normalized = input.trim();
    if (!normalized) return;
    const selected = document.getElementById('v2-chat-scope')?.value ?? '';
    const explicitIds = normalized.match(/\bSE-\d{4}\b/gi);
    const id = explicitIds ? explicitIds[0].toUpperCase() : selected;
    const upper = normalized.toUpperCase();
    const dealCodes = [...new Set([...(upper.match(/\bINV-[0-9A-F]{3,8}\b/g) ?? []),
      ...(/\bD1\b/.test(upper) ? ['INV-D01'] : [])])];
    const scopedDeal = document.getElementById('v2-chat-deal');
    if (!dealCodes.length && scopedDeal?.value) dealCodes.push(scopedDeal.value.toUpperCase());
    const detected = topic ?? topicFrom(normalized) ?? (dealCodes.length ? 'deals' : undefined);
    const requestsDealData = ['deals','ownAmount','ownShare','ownReturns','balance'].includes(detected);
    const result = explicitIds?.some(code=>!lookup(code.toUpperCase())) ? {text:'ไม่พบสัญญาในขอบเขตบัญชีนี้'} :
      dealCodes.some(code=>actor() === 'lender' || !investments().some(deal=>deal.id.toUpperCase() === code)) ? {text:'ไม่พบดีลในขอบเขตบัญชีนี้'} :
      scopedDeal && requestsDealData && !dealCodes.length ? {text:'เลือกดีลก่อนเพื่อดูข้อมูลการลงทุนของคุณ'} :
      answer(actor() === 'partner' && (detected === 'deals' || (dealCodes.length && detected === 'balance')) ? 'ownAmount' : detected,id,dealCodes);
    chat.push({question:normalized,...result});
    chat = chat.slice(-8);
    paintChat();
  }

  const startingDeals = [
    {id:'INV-001',name:'ที่ดินคลองหลวง',mode:'ร่วมทุน',basis:'amount',
      deeds:[{name:'โฉนดตัวอย่าง K-014'},{name:'โฉนดตัวอย่าง K-015'}],
      allocations:[{person:'company',share:57.22,pledged:2060000,paid:2060000,returns:0},
        {person:'partner',share:27.22,pledged:980000,paid:920000,returns:21600},
        {person:'partner2',share:15.56,pledged:560000,paid:550000,returns:12200}]},
    {id:'INV-002',name:'ที่ดินบางใหญ่',mode:'บริษัท',basis:'amount',
      deeds:[{name:'โฉนดตัวอย่าง B-021'}],allocations:[{person:'company',share:100,pledged:3200000,paid:3200000,returns:0}]},
    {id:'INV-003',name:'ที่ดินลำลูกกา',mode:'ส่วนบุคคล',basis:'amount',
      deeds:[{name:'โฉนดตัวอย่าง L-008'}],allocations:[{person:'portfolio',share:100,pledged:1800000,paid:1800000,returns:0}]},
  ];
  const contextDeal = {id:'INV-D01',name:'D1 · ทุ่งบางไทร',mode:'ร่วมทุน',basis:'amount',
    deeds:[{name:'โฉนดตัวอย่าง D1-01'},{name:'โฉนดตัวอย่าง D1-02'}],
    allocations:['context-a','context-b'].map(person=>({person,share:50,pledged:500000,paid:500000,returns:0}))};
  const memberNames = {company:'Sunday Estate · บริษัท', portfolio:'กิตติพงศ์ · ส่วนบุคคล', partner:'นพดล · ผู้ร่วมทุน',
    partner2:'ดาริน · ผู้ร่วมทุน','context-a':'นาย A','context-b':'นาย B'};
  const memberEmails = {partner:'partner@example.test',partner2:'partner2@example.test',
    'context-a':'context-a@example.test','context-b':'context-b@example.test'};
  const defaultGrants = {'INV-001':['partner','partner2']};
  const grants = () => ({[contextDeal.id]:['context-a','context-b'],...(read('investment-grants') ?? defaultGrants)});
  const investment = window.EstateInvestment;
  const allDeals = () => {
    const saved = read('investment-deals');
    const rows = Array.isArray(saved) ? saved : startingDeals;
    return (rows.some(row=>row.id === contextDeal.id) ? rows : [...rows,contextDeal]).map(row => {
      const deal = investment.normalize(row);
      return {...deal,
        scope:deal.scope ?? (deal.mode !== 'ส่วนบุคคล' && deal.allocations.some(row=>row.person === 'company') ? 'company' : 'personal'),
        deeds:deal.deeds.map((deed,index)=>({...deed,id:deed.id ?? deal.id + '-P' + (index+1)}))};
    });
  };
  const hasMember = (deal,person) => deal?.allocations.some(row=>row.person === person);

  function investments() {
    const deals = allDeals();
    if (staff()) return admin() ? deals : deals.filter(deal=>deal.scope === 'company' && hasMember(deal,'company'));
    return deals.filter(deal => grants()[deal.id]?.includes(api.account()) && hasMember(deal,api.account()));
  }

  const shareText = share => share.toLocaleString('th-TH', {maximumFractionDigits:2}) + '%';
  const shareLabel = row => row.pledged > 0 && !row.share ? '<0.01%' : shareText(row.share);

  function contexts() {
    if (!scenarioMember()) return [];
    const deals = investments();
    const loans = personalLoans();
    const options = [];
    if (deals.length) options.push({key:'investments',title:'ดีลร่วมทุน',icon:'trend',
      detail:deals.length === 1 ? deals[0].name : deals.length + ' ดีลที่ได้รับสิทธิ์',
      metric:baht(d.sum(deals.flatMap(deal=>deal.allocations.filter(row=>row.person === api.account())),'pledged')),
      metricLabel:'เงินลงทุนของฉัน'});
    if (loans.length) options.push({key:'personal-lending',title:'ปล่อยกู้ส่วนตัว',icon:'wallet',
      detail:loans.length === 1 ? loans[0].id + ' · ' + loans[0].property : loans.length + ' สัญญาที่ฉันให้กู้',
      metric:baht(loans.reduce((sum,c)=>sum+receivable(c),0)),metricLabel:'เงินต้นคงเหลือในเดโม'});
    return options;
  }
  const currentContext = () => contexts().find(context=>context.key === api.page());
  function contextPicker(forChat=false) {
    const active = currentContext();
    const items = contexts().map(context=>'<button type="button" class="context-choice" data-v2="context:'
      + context.key + (forChat ? ':chat' : '') + '"><span class="context-icon">' + icon(context.icon,20) +
      '</span><span><strong>' + context.title + '</strong><small>' + escape(context.detail) + '</small></span>' +
      (active?.key === context.key ? '<span class="context-current">กำลังดู</span>' : icon('right',16)) + '</button>');
    if (!items.length) return;
    open(forChat ? 'เลือกข้อมูลที่จะถาม' : 'สลับพื้นที่ทำงาน','<div class="context-options">' + items.join('') + '</div>','context-picker');
  }
  function contextStrip() {
    const items = contexts();
    if (items.length < 2) return '';
    const active = currentContext();
    return '<section class="context-strip" aria-label="พื้นที่ทำงาน">' +
      '<span class="context-icon">' + icon(active?.icon ?? 'layers',19) + '</span>' +
      '<div><small>พื้นที่ทำงาน</small><strong>' + (active?.title ?? 'ภาพรวมของฉัน') + '</strong></div>' +
      '<button type="button" id="context-switch" class="control" data-v2="context-picker">สลับพื้นที่' +
      icon('chevron',15) + '</button></section>';
  }
  function contextHome() {
    return moduleHeader('personal-home',{title:'พื้นที่ของฉัน',description:'เลือกพื้นที่เพื่อดูข้อมูลและทำรายการตามบทบาทของคุณ'}) +
      '<div class="context-grid">' + contexts().map(context=>'<article class="card panel context-card">' +
        '<span class="context-icon">' + icon(context.icon,21) + '</span><div class="context-card-copy"><h2>' +
        context.title + '</h2><p>' + escape(context.detail) + '</p></div><div class="context-metric"><small>' + context.metricLabel + '</small><strong>' +
        context.metric + '</strong></div><a class="control" href="#' + context.key + '">เปิดพื้นที่' + icon('right',16) +
        '</a></article>').join('') + '</div>';
  }
  function personalLendingPage() {
    return moduleHeader('personal-lending',{title:'ปล่อยกู้ส่วนตัว',description:'สัญญาที่คุณเป็นผู้ให้กู้ · ข้อมูลจำลอง'}) +
      '<div class="v2-invest-grid">' + contracts().map(c=>'<article class="card panel v2-invest">' +
      copy(c.id+' · '+escape(c.property),'กำหนดตามสัญญา '+d.formatDate(c.due)) +
      '<div class="v2-invest-total"><span>เงินต้นคงเหลือในเดโม</span><strong>' + baht(receivable(c)) + '</strong></div>' +
      '<div class="v2-inline"><button class="control" type="button" data-contract="'+c.id+'">ดูสัญญา</button>' +
      (receivable(c) > 0 && canReceive(c) ? btn('payment:'+c.id,'ทดลองรับชำระ',true) : '') +
      '</div><section class="context-history"><h3>ประวัติรับชำระในเดโม</h3>' +
      (paymentsFor(c.id).map(r=>'<div><span>'+escape(r.id)+'</span><strong>'+baht(r.amount)+'</strong>'+
        btn('receipt:'+r.id,'ดูใบรับ')+'</div>').reverse().join('') || '<p class="muted">ยังไม่มีรายการรับชำระที่บันทึกเพิ่ม</p>') +
      '</section></article>').join('') + '</div>';
  }

  // This sample links sale lots to stable source parcel IDs. All entries are synthetic.
  const privateSaleExample = {
    dealId:'INV-D01', contractId:'SALE-DEMO-01', price:300000,
    lots:[{id:'LOT-DEMO-01',parcelId:'INV-D01-P1'},{id:'LOT-DEMO-02',parcelId:'INV-D01-P2'}],
    schedule:[
      {due:'2026-09-30',amount:100000,received:[60000,40000]},
      {due:'2026-10-31',amount:100000,received:[25000]},
      {due:'2026-11-30',amount:100000,received:[]},
    ],
  };

  function privateSalePreview(deal) {
    const sale = privateSaleExample;
    if (deal.scope !== 'personal' || deal.id !== sale.dealId) return '';
    const parcels = new Map(deal.deeds.map(deed=>[deed.id,deed]));
    if (sale.lots.some(lot=>!parcels.has(lot.parcelId))) return '';
    const received = row => row.received.reduce((total,amount)=>total+amount,0);
    const actual = sale.schedule.reduce((total,row)=>total+received(row),0);
    return '<section class="v2-private-sale"><details><summary>สัญญาขายผ่อนตัวอย่าง · '+sale.contractId+'</summary>' +
      '<p class="muted">ข้อมูลจำลอง · ยังไม่มีการบันทึกรับเงินจริงหรือจ่ายส่วนแบ่ง</p><ul>' +
      sale.lots.map(lot=>'<li>'+lot.id+' · '+escape(parcels.get(lot.parcelId).name)+'</li>').join('')+'</ul>' +
      '<dl class="details"><div><dt>ราคาขาย</dt><dd>'+baht(sale.price)+'</dd></div><div><dt>รับตามตัวอย่าง</dt><dd>'+
      baht(actual)+'</dd></div><div><dt>เหลือตามสัญญา</dt><dd>'+baht(sale.price-actual)+'</dd></div></dl>' +
      '<div class="table-wrap"><table class="data-table"><caption>งวดและเงินรับแยกกัน · บาท</caption>' +
      '<thead><tr><th scope="col">กำหนด</th><th scope="col">ตามงวด</th><th scope="col">รับจริง</th></tr></thead><tbody>' +
      sale.schedule.map(row=>'<tr><th scope="row">'+d.formatDate(row.due)+'</th><td>'+baht(row.amount)+'</td><td>'+
        baht(received(row))+'</td></tr>').join('')+'</tbody></table></div></details></section>';
  }

  function investmentPage() {
    const deals = investments();
    const isStaff = staff();
    return moduleHeader('investments',{title:'ลงทุนที่ดิน',
      description:isStaff ? 'ติดตามโฉนดและเงินลงทุนในแต่ละโครงการ · ข้อมูลจำลอง' : 'เงินลงทุนและผลตอบแทนของบัญชีนี้ · ข้อมูลจำลอง',
      details:admin() ? '<div class="module-actions">' + btn('deal-edit:new','สร้างดีลจำลอง',true) + '</div>' : ''}) +
      (deals.length ? '<div class="v2-invest-grid">' + deals.map(deal => {
        const visible = isStaff ? deal.allocations : deal.allocations.filter(row=>row.person === api.account());
        const pledged = baht(d.sum(visible,'pledged'));
        return '<article class="card panel v2-invest">' + copy(escape(deal.name),(deal.scope === 'personal' ? 'พอร์ตส่วนตัว' : 'พอร์ตบริษัท') + ' · ' + escape(deal.mode) + ' · ' + deal.deeds.length + ' โฉนด') +
          '<div class="v2-invest-total"><span>' + (isStaff ? 'ทุนตกลงทั้งโครงการ' : 'ทุนตกลงของฉัน') + '</span><strong>' +
          pledged + '</strong><small>จ่ายจริงแล้ว ' + baht(d.sum(visible,'paid')) + '</small></div>' +
          '<section class="v2-deed"><h3>โฉนดในดีล</h3><ul class="v2-deed-list">' +
          deal.deeds.map(deed=>'<li>' + escape(deed.name) +
            (deed.details || deedSummary(deed) || hasCoordinates(deed) ? '<details><summary>ข้อมูลแปลง</summary>' +
              (deedSummary(deed) ? '<p>' + escape(deedSummary(deed)) + '</p>' : '') +
              (deed.details ? '<p>' + escape(deed.details) + '</p>' : '') +
              (hasCoordinates(deed) ? '<p>พิกัด ' + escape(deed.lat + ', ' + deed.lng) + '</p>' : '') +
              '</details>' : '') + '</li>').join('') + '</ul></section>' +
          '<section class="v2-deed"><h3>' + (isStaff ? 'สัดส่วนผู้ร่วมลงทุนทั้งดีล' : 'สัดส่วนของฉันในดีล') + '</h3>' +
          visible.map(row=>'<div><span><b>' + escape(isStaff ? memberNames[row.person] : 'เงินลงทุนที่ตกลง') + '</b><small>' +
            baht(row.pledged) + '</small></span><strong>' + escape(shareLabel(row)) + '</strong></div>').join('') +
          (!isStaff ? '<p class="muted">ส่วนแบ่งที่บันทึก ' + baht(d.sum(visible,'returns')) + '</p>' : '') + '</section>' +
          privateSalePreview(deal) +
          (admin() && deal.needsReview ? '<p class="muted">รวมยอดจากข้อมูลเดิมรายโฉนดแล้ว โปรดตรวจสัดส่วนทั้งดีลก่อนยืนยัน</p>' : '') +
          (admin() ? '<div class="v2-inline">' + btn('deal-edit:'+deal.id,'แก้ไขดีล') + btn('grants:'+deal.id,'จัดการสิทธิ์') + '</div>' : '') + '</article>';
      }).join('') + '</div>' : '<p class="card panel">ยังไม่มีดีลในบัญชีที่ได้รับสิทธิ์</p>');
  }

  const hasCoordinates = deed => typeof deed.lat === 'number' && typeof deed.lng === 'number';
  const newDeed = () => ({id:crypto.randomUUID(),name:''});
  const deedLocation = deed => [deed.address?.subdistrict,deed.address?.district,deed.address?.province,
    deed.address?.postalCode].filter(Boolean).join(' · ');
  const deedSummary = deed => [
    deed.deedNo && 'โฉนด '+deed.deedNo,
    deed.mapSheet && 'ระวาง '+deed.mapSheet,
    deedLocation(deed),
  ].filter(Boolean).join(' · ');
  const dealSteps = ['ข้อมูลดีล','โฉนด','ผู้ร่วมทุน','ตรวจทาน'];
  let dealStep = 0;
  let dealDraft;
  const newAllocation = person => ({person,share:'',pledged:'',paid:'',returns:0});
  function dealEdit(id) {
    if (!admin()) return;
    const existing = investments().find(deal=>deal.id === id);
    dealDraft = existing ? structuredClone(existing) : {name:'',mode:'ร่วมทุน',scope:'personal',basis:'percent',deeds:[newDeed()],allocations:[newAllocation('portfolio')]};
    dealStep = 0;
    paintDeal();
  }

  function fundingInput(label,name,value,max,min,optional = false) {
    return '<label>' + label + '<input name="' + name + '" type="number" inputmode="decimal" step="0.01" min="' + min +
      '" max="' + max + '" value="' + escape(String(value ?? '')) + '"' + (optional ? '' : ' required') + '></label>';
  }

  function coordinateInput(label,name,value,limit) {
    return '<label>' + label + '<input name="' + name + '" type="number" inputmode="decimal" step="any" min="' +
      (-limit) + '" max="' + limit + '" value="' + escape(String(value ?? '')) + '"></label>';
  }

  function editDeed(index,trigger) {
    const parentForm = document.getElementById('v2-deal');
    const deed = dealDraft?.deeds[index];
    if (!admin() || !parentForm || dealStep !== 1 || !deed || parcelDialog.open) return;
    const field = (key,label,max) => '<label>'+label+'<input name="'+key+'" maxlength="'+max+
      '" value="'+escape(deed[key] ?? '')+'"></label>';
    parcelDialog.innerHTML = '<div class="dialog-head"><h2 id="parcel-dialog-title">รายละเอียดโฉนด '+(index+1)+'</h2>' +
      '<button class="icon-button" type="button" data-parcel-close aria-label="ปิดรายละเอียดโฉนด">'+icon('x')+'</button></div>' +
      '<div class="dialog-body"><form class="editor" method="dialog"><div class="form-grid">' +
      field('deedNo','เลขโฉนด',70) + field('mapSheet','ระวาง',80) + '</div>' +
      thaiAddress.render('deed-address',deed.address) + field('details','ที่ตั้ง / รายละเอียดแปลง',180) +
      '<div class="form-grid">'+coordinateInput('ละติจูด','lat',deed.lat,90)+coordinateInput('ลองจิจูด','lng',deed.lng,180)+'</div>' +
      field('documentRef','รหัสอ้างอิงไฟล์โฉนด',100) +
      '<p class="v2-deal-hint">ใช้ข้อมูลจำลองในเดโม กรอกเฉพาะข้อมูลที่มี แล้วบันทึกดีลเมื่อทำครบทุกขั้นตอน</p>' +
      errorLine + formFooter('ใช้ข้อมูลแปลง','<button class="control" type="button" data-parcel-close>ยกเลิก</button>') +
      '</form></div>';
    for (const button of parcelDialog.querySelectorAll('[data-parcel-close]')) {
      button.addEventListener('click',()=>parcelDialog.close());
    }
    const form = parcelDialog.querySelector('form');
    // Keep the parent step mounted, including its unsaved fields and current scroll position.
    const parentDialog = parentForm.closest('dialog');
    const closeWithParent = () => { if (parcelDialog.open) parcelDialog.close(); };
    parentDialog.addEventListener('close',closeWithParent,{once:true});
    parcelDialog.addEventListener('close',()=>{
      parentDialog.removeEventListener('close',closeWithParent);
      parcelDialog.replaceChildren();
      if (parentDialog.open && trigger.isConnected) trigger.focus({preventScroll:true});
    },{once:true});
    form.addEventListener('input',event=>{
      if (['lat','lng'].includes(event.target.name)) error(form,'');
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      event.stopPropagation();
      if (!admin() || !parentDialog.open || !parentForm.isConnected) return;
      const {lat,lng} = form.elements;
      if (Boolean(lat.value) !== Boolean(lng.value)) {
        error(form,'กรอกละติจูดและลองจิจูดให้ครบคู่ หรือเว้นว่างทั้งสองช่อง');
        (lat.value ? lng : lat).focus();
        return;
      }
      for (const key of ['deedNo','mapSheet','details','documentRef']) deed[key] = form.elements[key].value.trim();
      deed.address = thaiAddress.read(form);
      deed.lat = lat.value ? lat.valueAsNumber : null;
      deed.lng = lng.value ? lng.valueAsNumber : null;
      parentForm.querySelector('[data-deed-summary="'+index+'"]').textContent = deedSummary(deed) || 'ยังไม่ได้ระบุข้อมูลโฉนด';
      parcelDialog.close();
    });
    parcelDialog.showModal();
  }

  function paintDeal() {
    const deal = dealDraft;
    const percent = deal.basis === 'percent';
    const maxMoney = 1e10;
    const fields = deal.allocations.map((row,index) => {
      const share = percent ? fundingInput('สัดส่วน (%)','share-'+index,row.share,100,0.01) :
        '<div class="v2-deal-output"><span>สัดส่วนที่คำนวณ</span><output data-result-share="' + index + '">—</output></div>';
      const money = percent && index !== 0 ?
        '<div class="v2-deal-output"><span>เงินลงทุนที่คำนวณ</span><output data-result-amount="' + index + '">—</output></div>' :
        fundingInput(percent ? 'เงินลงทุนอ้างอิง (บาท)' : 'เงินลงทุน (บาท)','pledged-'+index,row.pledged,maxMoney,0.01);
      return '<div class="v2-allocation"><label>' + (index === 0 && percent ? 'ผู้ร่วมทุนคนแรก · ใช้อ้างอิง' : 'ผู้ร่วมทุน ' + (index+1)) +
        '<select name="person-' + index + '" data-deal-person="' + index + '">' +
        Object.entries(memberNames).map(([key,name])=>option(key,name,row.person)).join('') + '</select></label>' +
        '<div class="v2-funding-fields">' + share + money + '</div>' +
        (percent ? '<small class="v2-cap" id="v2-cap-' + index + '" data-cap="' + index + '"></small>' : '') +
        '<details' + (Number(row.paid) > 0 ? ' open' : '') + '><summary>เงินที่จ่ายจริง (ถ้ามี)</summary>' +
        fundingInput('จ่ายจริง (บาท)','paid-'+index,row.paid,maxMoney,0,true) + '</details>' +
        (deal.allocations.length > 1 ? btn('remove-allocation:'+index,'ลบผู้ร่วมทุน') : '') + '</div>';
    }).join('');
    open(deal.id ? 'แก้ไขดีลจำลอง' : 'สร้างดีลจำลอง','<form class="editor" id="v2-deal" novalidate>' +
      '<ol class="deal-steps" aria-label="ขั้นตอนแก้ไขดีล">' + dealSteps.map((label,index)=>
        '<li' + (dealStep===index ? ' aria-current="step"' : '') + '><span>' + (index+1) + '</span>' + label + '</li>').join('') +
      '</ol><div class="form-grid" data-deal-step="0"' + (dealStep===0 ? '' : ' hidden') + '>' +
      '<label>ชื่อโครงการ<input name="name" maxlength="70" value="' + escape(deal.name) + '" required></label>' +
      '<label>รูปแบบ<select name="mode">' + ['ส่วนบุคคล','บริษัท','ร่วมทุน'].map(mode=>option(mode,mode,deal.mode)).join('') + '</select></label>' +
      '<label>ขอบเขตพอร์ต<select name="scope">' + option('personal','พอร์ตส่วนตัว',deal.scope) +
      option('company','พอร์ตบริษัท',deal.scope) + '</select></label></div>' +
      '<fieldset class="v2-fieldset" data-deal-step="1"' + (dealStep===1 ? '' : ' hidden') + '><legend>โฉนดในดีล</legend><p class="v2-deal-hint">เพิ่มทุกแปลงที่ซื้อในโครงการนี้</p>' +
      deal.deeds.map((deed,index)=>'<div class="v2-deed-input"><label>ชื่อแปลง ' + (index+1) +
        '<input name="deed-' + index + '" value="' + escape(deed.name) + '" maxlength="70"></label>' +
        '<p class="v2-deal-hint" data-deed-summary="'+index+'">'+escape(deedSummary(deed) || 'ยังไม่ได้ระบุข้อมูลโฉนด')+'</p>' +
        '<div class="v2-inline">'+btn('deed-details:'+index,'รายละเอียดโฉนด '+(index+1)) +
        (deal.deeds.length > 1 ? btn('remove-deed:'+index,'ลบแปลง '+(index+1)) : '') + '</div></div>').join('') +
      '<div class="v2-inline">' + btn('add-deed','เพิ่มโฉนด') + '</div></fieldset>' +
      '<fieldset class="v2-fieldset" data-deal-step="2"' + (dealStep===2 ? '' : ' hidden') + '><legend>ผู้ร่วมลงทุนทั้งดีล</legend><p class="v2-deal-hint">ตั้งสัดส่วนครั้งเดียว ใช้กับทุกโฉนดในโครงการ</p>' +
      '<label>วิธีคำนวณ<select name="basis">' + option('percent','กรอกเปอร์เซ็นต์ → คำนวณเงิน',deal.basis) +
      option('amount','กรอกจำนวนเงิน → คำนวณเปอร์เซ็นต์',deal.basis) + '</select></label>' +
      '<p class="v2-deal-hint">' + (percent ? 'กรอกเปอร์เซ็นต์และยอดเงินของคนแรกเพื่อคำนวณทุนทั้งดีล แล้วกรอกเปอร์เซ็นต์คนที่เหลือให้ครบ 100%' :
        'กรอกเงินลงทุนของแต่ละคน ระบบรวมยอดและคำนวณเปอร์เซ็นต์ก่อนบันทึก') + '</p>' + fields +
      (deal.allocations.length < Object.keys(memberNames).length ? '<div class="v2-inline">' + btn('add-allocation','เพิ่มผู้ร่วมทุน') + '</div>' : '') +
      '<div class="v2-deal-summary"><span>ทุนทั้งดีล</span><strong data-deal-total>—</strong><p data-share-total role="status"></p></div>' +
      '</fieldset><section class="card panel" data-deal-step="3"' + (dealStep===3 ? '' : ' hidden') + '>' +
      '<h3>ตรวจทานข้อมูลดีล</h3><p>' + escape(deal.name) + ' · ' + (deal.scope==='personal' ? 'พอร์ตส่วนตัว' : 'พอร์ตบริษัท') + '</p>' +
      '<p>' + deal.deeds.length + ' โฉนด · ' + deal.allocations.length + ' ผู้ร่วมทุน · ทุนทั้งดีล ' +
      baht(investment.calculate(deal.allocations,deal.basis).total ?? 0) + '</p><ul>' +
      deal.deeds.map(deed=>'<li>' + escape(deed.name || deed.deedNo) + '</li>').join('') + '</ul></section>' +
      errorLine + formFooter(dealStep===3 ? 'บันทึกดีลจำลอง' : 'ถัดไป',dealStep>0 ? btn('deal-back','ย้อนกลับ') : '') + '</form>','v2-deal');
    updateDeal(document.getElementById('v2-deal'));
  }

  function fundingRows(form) {
    return dealDraft.allocations.map((row,index)=>({
      ...row,
      share:form.elements['share-'+index]?.value ?? row.share,
      pledged:form.elements['pledged-'+index]?.value ?? row.pledged,
    }));
  }

  function updateDeal(form) {
    const percent = dealDraft.basis === 'percent';
    const result = investment.calculate(fundingRows(form),dealDraft.basis);
    let allocated = 0;
    result.shares.forEach((share,index) => {
      if (percent) {
        const input = form.elements['share-'+index];
        const cap = Math.max(10000 - allocated,0) / 100;
        const hint = form.querySelector('[data-cap="' + index + '"]');
        input.max = String(cap);
        input.setAttribute('aria-describedby',hint.id);
        hint.textContent = 'ลงได้สูงสุด ' + shareText(cap);
        const overflow = input.validity.rangeOverflow;
        input.setAttribute('aria-invalid',String(overflow));
        input.setCustomValidity(overflow ? 'ดีลนี้เหลือให้ลงได้ไม่เกิน ' + shareText(cap) : '');
        allocated += Number.isFinite(Number(input.value)) ? Math.max(investment.units(input.value),0) : 0;
        const output = form.querySelector('[data-result-amount="' + index + '"]');
        if (output) output.value = result.amounts[index] === null ? '—' : baht(result.amounts[index]);
      } else {
        const output = form.querySelector('[data-result-share="' + index + '"]');
        output.value = share === null || result.amounts[index] === 0 ? '—' : shareLabel({share,pledged:result.amounts[index]});
      }
    });
    form.querySelector('[data-deal-total]').textContent = result.total > 0 ? baht(result.total) : '—';
    const status = form.querySelector('[data-share-total]');
    const delta = 10000 - allocated;
    status.classList.toggle('risk-text',percent && delta < 0);
    status.textContent = percent ? delta < 0 ? 'สัดส่วนเกิน ' + shareText(-delta / 100) :
      delta === 0 ? 'จัดสรรครบ 100%' : 'สัดส่วนคงเหลือ ' + shareText(delta / 100) :
      result.total > 0 ? 'สัดส่วนคำนวณจากทุนรวม' : 'กรอกเงินลงทุนเพื่อคำนวณสัดส่วน';
    return result;
  }

  function readDeal(form) {
    dealDraft.name = form.elements.name.value.trim();
    dealDraft.mode = form.elements.mode.value;
    dealDraft.scope = form.elements.scope.value;
    dealDraft.deeds.forEach((deed,index)=>{
      deed.name = form.elements['deed-'+index].value.trim();
    });
    const result = updateDeal(form);
    dealDraft.allocations = dealDraft.allocations.map((row,index)=>{
      const person = form.elements['person-'+index].value;
      return {
        person,
        share:form.elements['share-'+index]?.value || result.shares[index] || '',
        pledged:form.elements['pledged-'+index]?.value || result.amounts[index] || '',
        paid:form.elements['paid-'+index].value,
        returns:person === row.person ? row.returns : 0,
      };
    });
    return result;
  }

  function changeDeal(form,target) {
    if (target.name === 'basis') {
      readDeal(form);
      dealDraft.basis = target.value;
      paintDeal();
      document.getElementById('v2-deal').elements.basis.focus();
    }
    if (target.dataset.dealPerson !== undefined) {
      const index = Number(target.dataset.dealPerson);
      if (target.value !== dealDraft.allocations[index].person) form.elements['paid-'+index].value = '';
    }
  }

  function submitDeal(form) {
    if (!admin()) return;
    const {shares,amounts,total} = readDeal(form);
    const field = form.querySelector('[data-deal-step="'+dealStep+'"] :invalid');
    if (field) {
      const details = field.closest('details');
      if (details) details.open = true;
      field.reportValidity();
      return;
    }
    const advance = () => { dealStep++; paintDeal(); };
    if (dealStep === 0) {
      if (!dealDraft.name) return error(form,'กรอกชื่อโครงการ');
      return advance();
    }
    const names = dealDraft.deeds.map(deed=>deed.name || deed.deedNo);
    if (names.some(name=>!name) || new Set(names.map(name=>name.toLowerCase())).size !== names.length) {
      return error(form,'กรอกชื่อแปลงหรือเลขโฉนดให้ครบและไม่ซ้ำกันในดีล');
    }
    if (dealDraft.deeds.some(deed=>!(deed.lat == null && deed.lng == null) &&
      !(hasCoordinates(deed) && Math.abs(deed.lat) <= 90 && Math.abs(deed.lng) <= 180))) {
      return error(form,'กรอกละติจูดและลองจิจูดให้ครบคู่ หรือเว้นว่างทั้งสองช่อง');
    }
    if (dealStep === 1 && dealDraft.id === privateSaleExample.dealId &&
      privateSaleExample.lots.some(lot=>!dealDraft.deeds.some(deed=>deed.id===lot.parcelId))) {
      return error(form,'โฉนดที่ผูกสัญญาขายผ่อนตัวอย่างต้องอยู่ในดีล');
    }
    if (dealStep === 1) return advance();
    const companyMember = hasMember(dealDraft,'company');
    if ((dealDraft.scope === 'company') !== companyMember ||
        (dealDraft.mode === 'บริษัท' && !companyMember) || (dealDraft.mode === 'ส่วนบุคคล' && companyMember)) {
      return error(form,'ตรวจขอบเขตพอร์ตและผู้ร่วมทุน ดีลบริษัทต้องมีบัญชีบริษัท และดีลส่วนตัวใช้บัญชีบุคคล');
    }
    if (new Set(dealDraft.allocations.map(row=>row.person)).size !== dealDraft.allocations.length) {
      return error(form,'เลือกผู้ร่วมทุนแต่ละคนเพียงครั้งเดียว');
    }
    if (!(total > 0) || shares.reduce((sum,share)=>sum+investment.units(share),0) !== 10000 ||
        amounts.some(amount=>!investment.validMoney(amount) || amount <= 0)) {
      return error(form,dealDraft.basis === 'percent' ? 'ตรวจยอดเงินอ้างอิง และจัดสัดส่วนทั้งดีลให้ครบ 100%' : 'กรอกเงินลงทุนของผู้ร่วมทุนทุกคน');
    }
    const allocations = dealDraft.allocations.map((row,index)=>({...row,share:shares[index],pledged:amounts[index],paid:Number(row.paid)}));
    if (allocations.some(row=>!investment.validMoney(row.paid) || row.paid > row.pledged)) {
      return error(form,'ยอดจ่ายจริงต้องไม่เกินเงินลงทุนที่ตกลงของแต่ละคน');
    }
    if (dealStep === 2) return advance();
    const id = dealDraft.id ?? 'INV-' + crypto.randomUUID().slice(0,8);
    const deal = {...dealDraft,id,allocations,needsReview:false,
      deeds:dealDraft.deeds.map(deed=>({...deed,name:deed.name || deed.deedNo}))};
    if (!write('investment-deals',[...allDeals().filter(record=>record.id !== id),deal])) return;
    close();
    api.render();
    notice('บันทึกดีลจำลองแล้ว');
  }
  function grantsDialog(id) {
    if (!admin()) return;
    const deal = investments().find(row=>row.id === id);
    if (!deal) return;
    const granted = grants()[id] ?? [];
    open('การเข้าถึงดีล','<form id="v2-grants" data-deal-id="' + id + '" class="editor"><p>' + escape(deal.name) +
      ' · อีเมลตัวอย่างที่ยืนยันแล้ว</p><ul class="v2-grants">' + Object.entries(memberEmails).map(([person,email])=>{
        const eligible = hasMember(deal,person);
        return '<li><span>' + escape(email) + '</span>' + (eligible ? (granted.includes(person) ?
          btn('revoke:'+id+','+person,'เพิกถอน') : '<small>ยังไม่มีสิทธิ์</small>') : '<small>ไม่มีส่วนลงทุน</small>') + '</li>';
      }).join('') + '</ul><label>อีเมลผู้ร่วมทุน<input name="email" type="email" required></label>' + errorLine +
      formFooter('กำหนดสิทธิ์จำลอง') + '</form>','v2-grants');
  }
  function submitGrant(form,values) {
    if (!admin()) return;
    const id = form.dataset.dealId;
    const deal = investments().find(row=>row.id===id);
    const match = Object.entries(memberEmails).find(([,email])=>email === values.email.trim().toLowerCase());
    if (!match || !hasMember(deal,match[0])) {
      error(form,'เลือกอีเมลบัญชีตัวอย่างที่มีส่วนลงทุนในดีลนี้'); return;
    }
    const next = {...grants(),[id]:[...new Set([...(grants()[id] ?? []),match[0]])]};
    if (write('investment-grants',next)) { grantsDialog(id); notice('กำหนดสิทธิ์แล้ว'); }
  }

  const categories = ['ค่าเดินทาง','ค่านายหน้า','ค่าปากถุง','ภาษีธุรกิจเฉพาะ','ค่าธรรมเนียมโอน','อากรแสตมป์'];
  const mockExpenses = [{id:'X-301',contract:'SE-1028',category:'ค่าธรรมเนียมโอน',amount:3000, payer:'ทีมดูแลสัญญา',
    date:d.asOf,confirmed:true}];
  const expenses = () => read('contract-expenses') ?? mockExpenses;
  const visibleExpenses = id => expenses().filter(e => (!id || e.contract === id) && lookup(e.contract) && (staff() || e.confirmed));
  function expenseList(id) {
    const rows = visibleExpenses(id);
    return rows.length ? '<div class="v2-expense-list">' + rows.map(e => '<div class="v2-expense-item"><span><b>' + escape(e.category) +
      '</b><small>' + escape(e.contract) + ' · ' + escape(e.payer) + ' · ' + d.formatDate(e.date) + '</small>' +
      (e.usedRule ? '<small>กฎวันที่ ' + d.formatDate(e.usedRule.effective) + ' · ' + e.usedRule.rate + '% × ' + baht(e.base) + '</small>' : '') +
      '</span><span><strong>' + baht(e.amount) + '</strong>' + (!e.confirmed ? btn('expense-confirm:'+e.id,'ยืนยัน') : '') + '</span></div>').join('') +
      '</div>' : '<p class="muted">ไม่มีรายการในมุมมองนี้</p>';
  }
  function expenseDialog(id) {
    if (id && !lookup(id)) return;
    open('รายจ่ายเพื่อรับทราบ', '<p class="v2-chat-note">รายการเหล่านี้แสดงแยกจากยอดหนี้และสินไถ่</p>' + expenseList(id) +
      (staff() ? '<div class="form-footer">' + (admin() ? btn('rules','กฎภาษีและค่าธรรมเนียม') : '') + btn('expense-add:'+(id || ''),'บันทึกรายจ่าย',true) + '</div>' : ''),'v2-expenses');
  }
  function expenseForm(id) {
    if (!staff()) return;
    open('บันทึกรายจ่ายจำลอง','<form class="editor" id="v2-expense"><div class="form-grid"><label>สัญญา<select name="contract" required>' +
      contractOptions() + '</select></label><label>ประเภท<select name="category">' + categories.map(name=>option(name,name)).join('') +
      '</select></label><label>ผู้รับผิดชอบ<select name="payer"><option>ทีมดูแลสัญญา</option><option>คู่สัญญา</option><option>ร่วมกัน</option></select></label>' +
      '<label>วันที่<input type="date" name="date" value="' + d.asOf + '" required></label></div><label>วิธีกรอก<select name="mode">' +
      '<option value="manual">กรอกยอดเอง</option><option value="principal">เปอร์เซ็นต์เงินต้น</option><option value="versioned">กฎที่ตั้งไว้</option></select></label>' +
      '<label id="v2-expense-value-label">ยอด (บาท)<input type="number" name="value" min="0.01" max="100000000" step="0.01" required></label>' +
      '<p data-expense-preview class="muted" aria-live="polite"></p><label data-rule-review hidden><span>ตรวจเงื่อนไขและข้อยกเว้นแล้ว</span><input type="checkbox" name="reviewed"></label>' + errorLine + formFooter('บันทึกฉบับร่าง') + '</form>','v2-expense');
    const form = document.getElementById('v2-expense');
    if (lookup(id)) form.elements.contract.value = id;
    updateExpensePreview(form);
  }
  const rules = () => readList('expense-rules');
  function estimateExpense(values) {
    const c = lookup(values.contract);
    if (!c) return null;
    const numeric = Number(values.value);
    if (values.mode === 'manual') return numeric > 0 ? {amount:numeric} : null;
    if (values.mode === 'principal') return numeric > 0 && numeric <= 100 ?
      {amount:Math.round(c.principal*numeric)/100,base:c.principal,rate:numeric} : null;
    const version = rules().filter(r=>r.category === values.category && r.type === c.type && r.effective<=values.date).sort((a,b)=>b.effective.localeCompare(a.effective))[0];
    if (!version) return null;
    const base = version.basis === 'appraisal' ? c.appraisal : c.principal;
    return {amount:Math.round(base*version.rate)/100,base,rate:version.rate,usedRule:version};
  }
  function updateExpensePreview(form) {
    const mode = form.elements.mode.value;
    const field = form.elements.value;
    field.disabled = mode === 'versioned';
    const review = form.querySelector('[data-rule-review]');
    review.hidden = mode !== 'versioned';
    review.querySelector('input').required = mode === 'versioned';
    field.max = mode === 'principal' ? 100 : 100000000;
    document.getElementById('v2-expense-value-label').firstChild.textContent = mode === 'principal' ? 'เปอร์เซ็นต์' : 'ยอด (บาท)';
    const estimate = estimateExpense(Object.fromEntries(new FormData(form)));
    form.querySelector('[data-expense-preview]').textContent = estimate ? 'ยอดก่อนยืนยัน ' + baht(estimate.amount) +
      (estimate.base ? ' · ' + estimate.rate + '% ของ ' + baht(estimate.base) : '') +
      (estimate.usedRule ? ' · เงื่อนไข ' + estimate.usedRule.conditions : '') :
        mode === 'versioned' ? 'ยังไม่มีกฎที่ใช้ได้ในวันและประเภทที่เลือก' : 'ยอดจะแสดงหลังใส่ตัวเลข';
  }
  function submitExpense(form,values) {
    if (!staff() || !categories.includes(values.category)) return;
    const estimate = estimateExpense(values);
    if (!estimate || (estimate.usedRule && values.reviewed !== 'on')) { error(form,'ตรวจสอบยอดหรือกฎที่เลือก'); return; }
    const rows = expenses();
    if (rows.some(row=>row.contract === values.contract && row.category === values.category && row.date === values.date && row.amount === estimate.amount)) {
      error(form,'พบรายการประเภท วัน และยอดเดียวกันในสัญญานี้'); return;
    }
    const row = {id:crypto.randomUUID(),contract:values.contract,category:values.category,payer:values.payer,date:values.date,confirmed:false,...estimate};
    if (write('contract-expenses',[...rows,row])) { expenseDialog(row.contract); notice('บันทึกฉบับร่างแล้ว'); }
  }
  function rulesDialog() {
    if (!admin()) return;
    open('กฎรายจ่ายตัวอย่าง','<form id="v2-rules" class="editor"><p>ตั้งสูตรจำลองพร้อมวันเริ่มใช้และแหล่งอ้างอิง ก่อนใช้จริงให้ตรวจเงื่อนไขตามประเภทนิติกรรม</p>' +
      '<div class="form-grid"><label>ประเภท<select name="category">' + categories.slice(3).map(name=>option(name,name)).join('') +
      '</select></label><label>นิติกรรม<select name="type"><option value="loan">ปล่อยกู้</option><option value="redemption">ขายฝาก</option></select></label>' +
      '<label>ฐาน<select name="basis"><option value="principal">เงินต้น / ราคาขายฝากตัวอย่าง</option><option value="appraisal">ราคาประเมินตัวอย่าง</option></select></label>' +
      '<label>อัตรา (%)<input name="rate" type="number" min="0.01" max="100" step="0.01" required></label>' +
      '<label>เริ่มใช้<input name="effective" type="date" required></label><label>แหล่งอ้างอิง<input name="source" type="url" required placeholder="https://…"></label></div>' +
      '<label>เงื่อนไข / ข้อยกเว้น<input name="conditions" maxlength="180" required></label>' + errorLine + formFooter('เพิ่มรุ่นกฎ') + '</form>' +
      '<div class="v2-expense-list">' + rules().map(row=>'<div class="v2-expense-item"><span><b>' + escape(row.category) + ' · ' +
      escape(d.labels[row.type]) + '</b><small>' + d.formatDate(row.effective) + ' · ' + escape(row.conditions) + '</small></span><strong>' +
      row.rate + '%</strong></div>').join('') + '</div>','v2-rules');
  }
  function submitRule(form,values) {
    if (!admin()) return;
    if (!/^https:\/\//i.test(values.source)) { error(form,'ใช้ URL แหล่งอ้างอิง HTTPS'); return; }
    const list = rules();
    if (list.some(row=>row.category === values.category && row.type === values.type && row.effective === values.effective)) {
      error(form,'มีกฎประเภทและวันเริ่มใช้นี้อยู่แล้ว'); return;
    }
    if (write('expense-rules',[...list,{...values,rate:Number(values.rate)}])) { rulesDialog(); notice('บันทึกรุ่นกฎแล้ว'); }
  }

  const galleryLimit = 20;
  let galleryDraft;
  function galleryDialog(fresh = true) {
    if (!admin()) return;
    if (fresh) {
      const published = read('gallery-published');
      galleryDraft = structuredClone(Array.isArray(published) && published.length ? published : window.EstateScenes.defaultGallery);
    }
    open('จัดการแกลเลอรี','<div class="editor"><p>' + galleryDraft.length + ' / ' + galleryLimit +
      ' ภาพ · รูปที่เผยแพร่จะแสดงบนเบราว์เซอร์นี้</p>' + (galleryDraft.length < galleryLimit ?
      '<div>'+btn('gallery-new','เพิ่มภาพ')+'</div>' : '')+'<ol class="v2-gallery-list">' +
      galleryDraft.map((row,i)=>'<li><img src="' + window.EstateScenes.asset(row.src) + '" alt="' + escape(row.alt) +
        '"><div><strong>' + escape(row.caption) + '</strong><small>' + escape(row.alt) + '</small><div class="v2-inline">' + btn('gallery-edit:'+i,'แก้ไขภาพ')+
        (i>0 ? btn('gallery-shift:'+i+',-1','ขึ้น') : '') + (i<galleryDraft.length-1 ? btn('gallery-shift:'+i+',1','ลง') : '') +
        (galleryDraft.length>1 ? btn('gallery-delete:'+i,'นำออก') : '') + '</div></div></li>').join('') + '</ol>' +
      '<div class="form-footer">' + btn('gallery-preview','ดูตัวอย่าง') + btn('gallery-publish','เผยแพร่จำลอง',true) + '</div></div>','v2-gallery');
  }
  function editGallery(index) {
    if (!admin()) return;
    const row = galleryDraft[index];
    if (!row && galleryDraft.length >= galleryLimit) return;
    open(row?'แก้ไขภาพแกลเลอรี':'เพิ่มภาพแกลเลอรี','<form id="v2-gallery-upload" data-index="'+index+'" class="editor">'+
      (row?'<img class="estate-editor-image" src="'+window.EstateScenes.asset(row.src)+'" alt="">':'')+
      '<label>เลือกรูปจากอุปกรณ์<input name="image" type="file" accept="'+media.accept+'" aria-describedby="gallery-image-guide"'+
      (row?'':' required')+'></label><p class="muted" id="gallery-image-guide">'+media.guide('gallery')+'</p>'+
      '<label>คำบรรยาย<input name="caption" maxlength="80" value="'+escape(row?.caption ?? '')+'" required></label>'+
      '<label>ข้อความทดแทน<input name="alt" maxlength="130" value="'+escape(row?.alt ?? '')+'" required></label>'+
      errorLine+formFooter('เก็บในฉบับร่าง',btn('gallery-back','กลับ'))+'</form>','v2-gallery-edit');
  }
  async function uploadGallery(form,values) {
    if (!admin()) return;
    const index = Number(form.dataset.index);
    const row = galleryDraft[index];
    if (!row && (galleryDraft.length >= galleryLimit || !values.image?.size)) return;
    const caption = values.caption.trim();
    const alt = values.alt.trim();
    if (!caption || !alt) { error(form,'กรอกคำบรรยายและข้อความทดแทนให้ครบ'); return; }
    const submit = form.querySelector('[type="submit"]');
    if (submit.disabled) return;
    submit.disabled = true;
    try {
      const src = values.image?.size ? await imageFromFile(values.image,'gallery') : row.src;
      if (!admin() || !form.isConnected || !form.closest('dialog').open) return;
      if (row) galleryDraft[index] = {src,alt,caption};
      else galleryDraft.push({src,alt,caption});
      galleryDialog(false);
    } catch (e) { if (form.isConnected) error(form,e.message); }
    finally { submit.disabled = false; }
  }

  async function imageFromFile(file,spec) {
    return media.toDataUrl((await media.prepare(file,spec)).blob);
  }

  let listingDraft;
  const listingsKey = 'listings-published';
  const tones = () => ({'':'ไม่แสดงป้าย',...window.EstateScenes.statuses,custom:'ป้ายกำหนดเอง'});
  function manageListings() {
    if (!admin()) return;
    const {defaultListings,asset} = window.EstateScenes;
    listingDraft ??= structuredClone(read(listingsKey) ?? defaultListings);
    const rows = listingDraft.map((listing,i) => '<li><img src="'+asset(listing.src)+'" alt="">'+
      '<div><strong>'+escape(listing.title)+'</strong><small>'+escape(listing.group+' · '+
        (listing.ribbon || tones()[listing.status]))+'</small><div class="v2-inline">'+
      btn('listing-edit:'+i,'แก้ไข')+(i ? btn('listing-shift:'+i+',-1','ขึ้น') : '')+
      (i < listingDraft.length-1 ? btn('listing-shift:'+i+',1','ลง') : '')+'</div></div></li>').join('');
    open('จัดการทรัพย์บนหน้าแรก','<div class="editor"><p>จัดภาพ ป้าย และกลุ่มทรัพย์ถัดจากเรื่องราวบริษัท การเผยแพร่จำลองมีผลในเบราว์เซอร์นี้</p>'+
      (rows ? '<ol class="v2-gallery-list">'+rows+'</ol>' : '<p>ยังไม่มีรายการ</p>')+
      '<div class="form-footer">'+(listingDraft.length < 12 ? btn('listing-new','เพิ่มรายการ') : '')+
      (rows ? btn('listing-preview','ดูตัวอย่าง') : '')+btn('listing-publish','เผยแพร่จำลอง',true)+'</div></div>','v2-listings');
  }
  function editListing(index) {
    if (!admin()) return;
    const {defaultGallery,asset} = window.EstateScenes;
    const row = listingDraft[index] ?? {title:'',area:'',group:'',status:'available',src:defaultGallery[0].src,description:''};
    const groups = [...new Set(listingDraft.map(item=>item.group))];
    open(index < 0 ? 'เพิ่มทรัพย์ตัวอย่าง' : 'แก้ไขทรัพย์ตัวอย่าง','<form id="v2-listing" class="editor" data-index="'+index+'">'+
      '<img class="estate-editor-image" src="'+asset(row.src)+'" alt="ตัวอย่างภาพปก">'+
      '<label>ชื่อทรัพย์<input name="title" value="'+escape(row.title)+'" maxlength="80" required></label>'+
      '<div class="form-grid"><label>ทำเล<input name="area" value="'+escape(row.area)+'" maxlength="80" required></label>'+
      '<label>กลุ่มทรัพย์<input name="group" list="listing-groups" value="'+escape(row.group)+'" placeholder="เลือกกลุ่มหรือพิมพ์ชื่อใหม่" maxlength="40" required></label></div>'+
      '<datalist id="listing-groups">'+groups.map(group=>option(group,group)).join('')+'</datalist>'+
      '<div class="form-grid"><label>รูปแบบป้ายริบบิ้น<select name="status">'+
      Object.entries(tones()).map(([value,label])=>option(value,label,row.status)).join('')+'</select></label>'+
      '<label>ข้อความบนป้าย<input name="ribbon" value="'+escape(row.ribbon ?? '')+'" placeholder="เว้นว่างเพื่อใช้ตามรูปแบบ" maxlength="20"></label></div>'+
      '<label>ภาพปก<select name="cover">'+(index>=0 ? option('keep','ใช้ภาพเดิม','keep') : '')+
      defaultGallery.map(img=>option(img.src,img.caption,index<0 ? row.src : 'keep')).join('')+'</select></label>'+
      '<label>หรืออัปโหลดภาพใหม่<input type="file" name="image" accept="'+media.accept+'" aria-describedby="listing-image-guide"></label>'+
      '<p class="muted" id="listing-image-guide">'+media.guide('listing')+'</p>'+
      '<label>รายละเอียดที่คลี่อ่านได้<textarea name="description" rows="4" maxlength="1000" required>'+escape(row.description)+'</textarea></label>'+
      errorLine+formFooter('เก็บในฉบับร่าง',btn('listings','กลับ')+
        (index>=0 ? btn('listing-remove:'+index,'นำรายการออก') : ''))+'</form>','v2-listing');
    const form = document.getElementById('v2-listing');
    const {image,cover} = form.elements;
    const preview = form.querySelector('.estate-editor-image');
    form.addEventListener('input',() => error(form,''));
    form.addEventListener('change',async event => {
      if (event.target !== image && event.target !== cover) return;
      const file = image.files[0];
      if (!file) {
        preview.src = cover.value === 'keep' ? asset(row.src) : asset(cover.value);
        return;
      }
      try {
        const src = await imageFromFile(file,'listing');
        if (form.isConnected && file === image.files[0]) preview.src = src;
      } catch (e) {
        if (form.isConnected && file === image.files[0]) error(form,e.message);
      }
    });
  }
  async function saveListing(form,values) {
    if (!admin()) return;
    const index = Number(form.dataset.index);
    const {asset} = window.EstateScenes;
    const row = listingDraft[index];
    const clean = {title:values.title.trim(),area:values.area.trim(),group:values.group.trim(),description:values.description.trim()};
    const status = values.status;
    const ribbon = status ? values.ribbon.trim() : '';
    if (Object.values(clean).some(value=>!value)) { error(form,'กรอกชื่อ ทำเล กลุ่ม และรายละเอียดให้ครบ'); return; }
    if (!Object.hasOwn(tones(),status) || (status === 'custom' && !ribbon)) { error(form,'กรอกข้อความสำหรับป้ายกำหนดเอง'); return; }
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    try {
      const src = values.image?.size ? await imageFromFile(values.image,'listing') : asset(values.cover === 'keep' ? row?.src : values.cover);
      if (!admin() || !form.isConnected || !form.closest('dialog').open) return;
      if (!src) { error(form,'เลือกภาพปกสำหรับรายการ'); return; }
      const next = {id:row?.id ?? crypto.randomUUID(),...clean,status,ribbon,src};
      if (row) listingDraft[index] = next;
      else listingDraft.push(next);
      manageListings();
      notice('เก็บรายการในฉบับร่างแล้ว');
    } catch (e) { if (form.isConnected) error(form,e.message); }
    finally { submit.disabled = false; }
  }
  function modelSettings() {
    if (!admin()) return;
    const current = read('chat-config') ?? {provider:'ปิดโมเดลภายนอก',model:'',limit:30};
    open('ตั้งค่าผู้ช่วย AI','<form id="v2-model" class="editor"><p>ตั้งค่าสำหรับทดสอบหน้าจอ ระบบจริงจะจัดเก็บกุญแจ API ฝั่งเซิร์ฟเวอร์</p>' +
      '<label>ผู้ให้บริการ<select name="provider">' + ['ปิดโมเดลภายนอก','OpenAI · ตัวอย่าง','Gemini · ตัวอย่าง'].map(v=>option(v,v,current.provider)).join('') +
      '</select></label><label>ชื่อโมเดล<input name="model" value="' + escape(current.model) +
      '" maxlength="64"></label><label>คำขอสูงสุดต่อบัญชีต่อวัน<input name="limit" type="number" min="1" max="1000" value="' +
      Number(current.limit) + '" required></label>' + formFooter('บันทึกค่าจำลอง') + '</form>','v2-model');
  }
  function adminTools() {
    return (staff() ? '<article class="card panel v2-workflows">' + copy('เครื่องมือสัญญา','ทดลองขั้นตอนโดยใช้ข้อมูลจำลอง') +
      '<div class="v2-inline">' + btn('payment','ทดลองรับชำระ') + btn('expenses','รายจ่ายสัญญา') +
      (admin() ? btn('models','ตั้งค่า AI') + btn('gallery','จัดการแกลเลอรี') + btn('listings','จัดการทรัพย์บนหน้าแรก') : '') + '</div></article>' : '');
  }
  function memberHome() {
    if (scenarioMember() && (personalLoans().length || contexts().length > 1)) return contextHome();
    if (actor() === 'partner') return investmentPage();
    const ordered = contracts().slice().sort((a,b)=>(b.balance > 0) - (a.balance > 0) || a.due.localeCompare(b.due));
    const next = ordered.find(c=>c.balance > 0);
    return moduleHeader('contracts',{title:'สัญญาของฉัน',description:'ยอดและกำหนดตามข้อมูลจำลอง ณ ' + d.formatDate(d.asOf),
      details:'<div class="module-actions"><a class="control" href="#profile">ข้อมูลติดต่อผู้กู้</a></div>'}) +
      (next ? '<article class="card panel client-next"><div><h2>สัญญาที่ต้องดูถัดไป</h2><p class="muted">' +
        escape(next.id) + ' · ' + d.statusName[next.status] + ' · กำหนด ' + d.formatDate(next.due) +
        '</p></div>' + btn('pay-preview:'+next.id,'ตรวจยอดตามสัญญา',true) + '</article>' : '') +
      '<div class="v2-invest-grid">' + ordered.map(c=>'<article class="card panel v2-invest">' +
        copy(c.id + ' · ' + c.property,d.labels[c.type] + ' · กำหนด ' + d.formatDate(c.due)) +
        '<div class="v2-invest-total"><span>' + loanLabel(c) + '</span><strong>' + baht(balance(c)) +
        '</strong></div><div class="v2-inline"><button class="control" type="button" data-contract="' + c.id + '">ดูสัญญา</button>' +
        btn('expenses:'+c.id,'รายจ่ายเพื่อรับทราบ') + '</div></article>').join('') + '</div>';
  }
  function launchers() {
    return '<button class="v2-ai-launch" type="button" data-v2="chat" aria-label="เปิดผู้ช่วย Sunday Estate">' +
      icon('ai',24) + '<span>ผู้ช่วย AI</span></button>';
  }
  function actionsForContract(c) {
    return '<div class="v2-inline">' + btn('expenses:'+c.id,'รายจ่ายเพื่อรับทราบ') +
      (canReceive(c) && receivable(c) > 0 ? btn('payment:'+c.id,'ทดลองรับชำระ') : '') + '</div>';
  }
  function handleClick(button) {
    const [name,arg='',mode] = button.dataset.v2.split(':');
    if (!api.account()) return;
    switch (name) {
      case 'chat': sound(); chatPanel(); break;
      case 'context-picker': contextPicker(); break;
      case 'context':
        if (!contexts().some(context=>context.key === arg)) return;
        api.navigateContext(arg);
        if (mode === 'chat') chatPanel();
        break;
      case 'ask': ask([...questions[actor()], ...general].find(([id])=>id === arg)?.[1] ?? '',arg); break;
      case 'dismiss': close(); break;
      case 'payment': paymentForm(arg); break;
      case 'payment-shortcut': paymentShortcut(); break;
      case 'pay-preview': paymentPreview(arg); break;
      case 'fill-balance': {
        const field = document.querySelector('#v2-payment [name="amount"]');
        field.value = field.max;
        break;
      }
      case 'receipt': receiptView(arg); break;
      case 'expenses': expenseDialog(arg); break;
      case 'expense-add': expenseForm(arg); break;
      case 'expense-confirm': {
        if (!staff()) return;
        const row = visibleExpenses().find(e=>e.id===arg && !e.confirmed);
        if (row && write('contract-expenses',expenses().map(e=>e.id===arg ? {...e,confirmed:true} : e))) {
          expenseDialog(row.contract);
          notice('ยืนยันรายจ่ายเพื่อรับทราบแล้ว');
        }
        break;
      }
      case 'rules': rulesDialog(); break;
      case 'deal-edit': dealEdit(arg); break;
      case 'deed-details': editDeed(Number(arg),button); break;
      case 'deal-back': {
        const form = document.getElementById('v2-deal');
        if (admin() && form && dealStep > 0) {
          readDeal(form);
          dealStep--;
          paintDeal();
        }
        break;
      }
      case 'grants': grantsDialog(arg); break;
      case 'revoke': {
        if (!admin()) return;
        const [id,person] = arg.split(',');
        if (write('investment-grants',{...grants(),[id]:(grants()[id] ?? []).filter(key=>key!==person)})) grantsDialog(id);
        break;
      }
      case 'add-deed': case 'remove-deed': case 'add-allocation': case 'remove-allocation': {
        const form = document.getElementById('v2-deal');
        if (!admin() || !form) return;
        readDeal(form);
        const index = Number(arg);
        const rows = dealDraft.allocations;
        let focus;
        if (name === 'add-deed') {
          dealDraft.deeds.push(newDeed());
          focus = 'deed-' + (dealDraft.deeds.length - 1);
        }
        if (name === 'remove-deed') {
          dealDraft.deeds.splice(index,1);
          focus = 'deed-' + Math.min(index,dealDraft.deeds.length-1);
        }
        if (name === 'add-allocation') {
          const person = Object.keys(memberNames).find(key=>!rows.some(row=>row.person === key));
          if (!person) return;
          rows.push(newAllocation(person));
          focus = (dealDraft.basis === 'percent' ? 'share-' : 'pledged-') + (rows.length - 1);
        }
        if (name === 'remove-allocation') {
          rows.splice(index,1);
          focus = 'person-' + Math.min(index,rows.length-1);
        }
        paintDeal();
        document.getElementById('v2-deal').elements[focus]?.focus();
        break;
      }
      case 'gallery': galleryDialog(); break;
      case 'gallery-new': if (admin() && galleryDraft) editGallery(-1); break;
      case 'gallery-edit': if (admin() && galleryDraft?.[Number(arg)]) editGallery(Number(arg)); break;
      case 'gallery-shift': {
        if (!admin()) return;
        const [i,delta] = arg.split(',').map(Number);
        if (!galleryDraft?.[i] || !galleryDraft[i+delta]) break;
        [galleryDraft[i],galleryDraft[i+delta]] = [galleryDraft[i+delta],galleryDraft[i]];
        galleryDialog(false);
        break;
      }
      case 'gallery-delete':
        if (admin() && galleryDraft.length>1) { galleryDraft.splice(Number(arg),1); galleryDialog(false); }
        break;
      case 'gallery-preview':
        if (admin()) open('ดูตัวอย่างฉบับร่าง','<div class="v2-gallery-preview">' + galleryDraft.map(row=>'<figure><img src="' +
          window.EstateScenes.asset(row.src) + '" alt="' + escape(row.alt) + '"><figcaption>' + escape(row.caption) +
          '</figcaption></figure>').join('') + '</div>' + formFooter('',btn('gallery-back','กลับไปแก้ไข')).replace('<button class="primary" type="submit"></button>',''),'v2-gallery-preview');
        break;
      case 'gallery-back': if (admin()) galleryDialog(false); break;
      case 'gallery-publish':
        if (admin() && write('gallery-published',galleryDraft)) { close(); notice('เผยแพร่แกลเลอรีจำลองแล้ว'); }
        break;
      case 'listings': manageListings(); break;
      case 'listing-new': if (admin() && listingDraft.length < 12) editListing(-1); break;
      case 'listing-edit': if (admin() && listingDraft[Number(arg)]) editListing(Number(arg)); break;
      case 'listing-shift': {
        if (!admin()) break;
        const [i,delta] = arg.split(',').map(Number);
        if (!listingDraft[i] || !listingDraft[i+delta]) break;
        [listingDraft[i],listingDraft[i+delta]] = [listingDraft[i+delta],listingDraft[i]];
        manageListings();
        break;
      }
      case 'listing-remove':
        if (admin() && listingDraft[Number(arg)]) {
          listingDraft.splice(Number(arg),1);
          manageListings();
          notice('นำออกจากฉบับร่างแล้ว');
        }
        break;
      case 'listing-preview':
        if (admin()) open('ตัวอย่างทรัพย์บนหน้าแรก','<div class="estate-review">'+
          window.EstateScenes.listingCards(listingDraft,escape,icon)+'</div><div class="form-footer">'+
          btn('listings','กลับไปแก้ไข')+'</div>','v2-listing-preview');
        break;
      case 'listing-publish':
        if (admin() && write(listingsKey,listingDraft)) {
          listingDraft = undefined;
          close();
          notice('เผยแพร่ทรัพย์ตัวอย่างในเบราว์เซอร์นี้แล้ว');
        }
        break;
      case 'models': modelSettings(); break;
    }
  }
  function handleSubmit(form,values) {
    switch (form.id) {
      case 'v2-chat-form': ask(values.message); form.reset(); break;
      case 'v2-payment': submitPayment(form,values); break;
      case 'v2-deal': submitDeal(form); break;
      case 'v2-grants': submitGrant(form,values); break;
      case 'v2-expense': submitExpense(form,values); break;
      case 'v2-rules': submitRule(form,values); break;
      case 'v2-listing': void saveListing(form,values); break;
      case 'v2-gallery-upload': void uploadGallery(form,values); break;
      case 'v2-model':
        if (admin() && write('chat-config',{...values,limit:Number(values.limit)})) { close(); notice('บันทึกค่าจำลองแล้ว'); }
        break;
    }
  }
  return {allowedRoute,staff,actor,launchers,memberHome,investmentPage,personalLendingPage,adminTools,birthdayInputs,birthdayPatch,checkBirthday,
    contextStrip,contexts,scenarioMember,receivable,resetChat:()=>{forgetChat();chatOwner=undefined;},
    sound,lookup,contracts,scope,actionsForContract,handleClick,handleSubmit,updateExpensePreview,updateDeal,changeDeal};
};
