
function app(){return{
  base:document.documentElement.dataset.base||'',standalone:(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true||/[?&]app=1/.test(location.search)),online:navigator.onLine,visits:0,dismissed:true,sent:false,utm:'',tab:'home',ht:'all',q:'',copied:false,err:'',dp:null,today:[4,5].includes(new Date().getDay()),
  todayStr:new Date().toISOString().slice(0,10),
  hq:'',days:[],pastHero:false,menuOpen:false,page:(location.pathname.split('/').pop()||'index.html').toLowerCase(),
  // Videos: id = real YouTube video ID; add/remove entries here
  videos:[
    {id:'D4BVIZHcXbI',c:'ডায়াবেটিস',t:'ডায়াবেটিস নিয়ন্ত্রণে রাখার উপায়',s:'কী খাবেন, কী করবেন ও কী এড়িয়ে চলবেন।',ch:'সহজ স্বাস্থ্য কথা'},
    {id:'ZAjov8XYXmI',c:'উচ্চ রক্তচাপ',t:'সঠিকভাবে রক্তচাপ মাপার নিয়ম',s:'ঘরে বসে নির্ভুল রিডিং পাওয়ার ধাপ।',ch:'Cardio Care By Dr Arup'},
    {id:'SmbIGYGAhdg',c:'হৃদস্বাস্থ্য',t:'হৃদরোগ প্রতিরোধের উপায়',s:'ঝুঁকি কমাতে দৈনন্দিন অভ্যাস ও পরামর্শ।',ch:'ATN News'},
    {id:'1N5-0fDvAeU',c:'জীবনযাপন',t:'সুস্থ থাকতে যা খাবেন',s:'৮টি স্বাস্থ্যকর খাদ্যাভ্যাস নিয়ে আলোচনা।',ch:'Tanmoy32M'},
    {id:'3IH6EMr8X2c',c:'শিশুস্বাস্থ্য',t:'শিশুর টিকাদান সময়সূচি',s:'কোন টিকা কখন—সহজভাবে জেনে নিন।',ch:'মা ও শিশুর স্বাস্থ্য'},
    {id:'sFeuqkCGdEs',c:'সাধারণ পরামর্শ',t:'ডাক্তার দেখাতে যাওয়ার আগে ৪টি জিনিস',s:'সঙ্গে কী রাখবেন—ছোট প্রস্তুতি।',ch:'Chikitsa Sahayak'}],
  vcat:'all',
  slotMap:{th:['বিকাল ৩টা–৬টা','সন্ধ্যা ৬টা–রাত ৯টা'],fr:['সকাল','দুপুর','বিকাল/সন্ধ্যা']},
  D:{closed:'',review:'',fb:'https://www.facebook.com/Dr-Mehidi-Hasan-Sajol',url:'https://drmehidisajol-93.github.io/',call:'+8801868613036',wa:'8801576527050',sms:'+8801576527050',bkash:'01737-204512',
     map:'https://maps.app.goo.gl/PPe1LTz6c6Qincx69',
     dir:'https://www.google.com/maps/dir/?api=1&destination=24.739559,89.6017691'},
  tabs:[{id:'home',l:'হোম',i:'house'},{id:'chamber',l:'চেম্বার',i:'map-pin'},{id:'book',l:'সিরিয়াল',i:'calendar-check'},{id:'health',l:'স্বাস্থ্য',i:'heart-pulse'},{id:'contact',l:'যোগাযোগ',i:'phone'}],
  quick:[{l:'চেম্বার',i:'clock',href:'chamber.html'},{l:'সিরিয়াল',i:'calendar-plus',href:'book.html'},{l:'স্বাস্থ্য টিপস',i:'book-open',href:'health.html'},{l:'ক্যালকুলেটর',i:'calculator',href:'calculators.html'},{l:'ডায়েরি',i:'activity',href:'diary.html'},{l:'প্রস্তুতি',i:'clipboard-check',href:'index.html#prep'},{l:'প্রশ্নোত্তর',i:'circle-help',href:'index.html#faq'},{l:'যোগাযোগ',i:'phone',href:'contact.html'}],
  get cats(){return [...new Set(this.lib.map(a=>a.c))]},
  get catTabs(){return [{id:'all',l:'সব'}].concat(this.cats.map(c=>({id:c,l:c})))},
  // --- Static data: replace with Supabase queries in Step 2 ---
  notices:[
    {t:'আগের কাগজপত্র সঙ্গে আনুন',k:'info',d:'২৭ নভেম্বর ২০২৬',b:'আগের প্রেসক্রিপশন, পরীক্ষার রিপোর্ট ও চলমান ওষুধের তালিকা সঙ্গে এনে দেখান।'},
    {t:'সিরিয়াল নিশ্চিতকরণ',k:'important',d:'২৭ নভেম্বর ২০২৬',b:'WhatsApp-এ অনুরোধ পাঠানোর পর অফিস থেকে নিশ্চিতকরণ না পাওয়া পর্যন্ত সিরিয়াল নিশ্চিত নয়।'},
    {t:'সময়সূচি পরিবর্তন হলে',k:'info',d:'২৭ নভেম্বর ২০২৬',b:'বিশেষ ছুটি বা সময়সূচির পরিবর্তন হলে এই বোর্ডে জানানো হবে; যাত্রার আগে ফোনে সময় নিশ্চিত করুন।'}],
  schedule:[{d:'বৃহস্পতিবার',t:'বিকাল ৩টা – রাত ৯টা',n:''},{d:'শুক্রবার',t:'সারাদিন',n:'সময় ফোনে নিশ্চিত করুন'}],
  slots:['বৃহস্পতিবার, বিকাল ৩টা–৬টা','বৃহস্পতিবার, সন্ধ্যা ৬টা–রাত ৯টা','শুক্রবার, সকাল','শুক্রবার, দুপুর','শুক্রবার, বিকাল/সন্ধ্যা','সময় ফোনে নিশ্চিত করব'],
  emergency:['বুকে তীব্র চাপ বা ব্যথা, ঘাম, শ্বাসকষ্ট','হঠাৎ কথা জড়িয়ে যাওয়া, মুখ বেঁকে যাওয়া, হাত-পা দুর্বল বা অবশ','অজ্ঞান হওয়া বা খিঁচুনি','হঠাৎ তীব্র মাথাব্যথা বা দৃষ্টি কমে যাওয়া','রক্তবমি, কালো পায়খানা বা অনেক রক্তপাত','সুগার খুব কমে কাঁপুনি, ঘাম বা অজ্ঞান ভাব; অথবা সুগার বেড়ে বমি, শ্বাসকষ্ট বা ঘুমঘুম ভাব','শিশুর খিঁচুনি, শ্বাসকষ্ট, কিছু খেতে না পারা বা অতিরিক্ত নেতিয়ে পড়া'],
  lib:[{"c": "ডায়াবেটিস", "t": "ডায়াবেটিস: দৈনন্দিন যত্ন", "s": "নিয়মিত খাবার, শারীরিক সক্রিয়তা, ওষুধ মেনে চলা এবং নির্ধারিত সময়ে রক্তের গ্লুকোজ ও HbA1c পরীক্ষা গুরুত্বপূর্ণ।", "m": "নিজে থেকে ওষুধের মাত্রা পরিবর্তন করবেন না। ঘাম, কাঁপুনি, বিভ্রান্তি বা অজ্ঞান হওয়ার মতো hypoglycaemia-এর লক্ষণ চিনুন। ব্যক্তিগত লক্ষ্য চিকিৎসকের সঙ্গে নির্ধারণ করুন।", "u": "diabetes-daily-care"}, {"c": "উচ্চ রক্তচাপ", "t": "রক্তচাপ সঠিকভাবে মাপুন", "s": "মাপার আগে অন্তত ৫ মিনিট বিশ্রাম নিন; পিঠ ঠেকিয়ে, পা মেঝেতে রেখে, বাহু হৃদপিণ্ডের সমতলে রাখুন।", "m": "সঠিক মাপের cuff ব্যবহার করুন। ১ মিনিট ব্যবধানে দুটি রিডিং নিয়ে লিখে রাখুন। একবারের রিডিং দিয়ে দীর্ঘমেয়াদি রোগ নির্ণয় হয় না।", "u": "measure-blood-pressure"}, {"c": "স্ট্রোক", "t": "স্ট্রোকের FAST লক্ষণ", "s": "Face drooping, Arm weakness, Speech difficulty—সময় নষ্ট না করে জরুরি চিকিৎসা নিন।", "m": "লক্ষণ শুরু হওয়ার সময় মনে রাখুন। রোগীকে নিজে গাড়ি চালাতে দেবেন না; গিলতে সমস্যা থাকলে খাবার/পানি দেবেন না। ৯৯৯ বা নিকটস্থ জরুরি বিভাগে যোগাযোগ করুন।", "u": "stroke-fast-signs"}, {"c": "হৃদস্বাস্থ্য", "t": "হৃদরোগের ঝুঁকি কমাতে", "s": "তামাক বর্জন, নিয়মিত শারীরিক কার্যক্রম, সুষম খাদ্য এবং রক্তচাপ, ডায়াবেটিস ও লিপিড নিয়ন্ত্রণে রাখুন।", "m": "বুকে চাপ/ব্যথা, শ্বাসকষ্ট, ঠান্ডা ঘাম বা অজ্ঞানভাব হলে জরুরি চিকিৎসা নিন।", "u": "heart-risk-reduction"}, {"c": "শিশুস্বাস্থ্য", "t": "শিশুর টিকাদান", "s": "জাতীয় EPI সূচি অনুযায়ী সময়মতো টিকা দিন এবং টিকা কার্ড সংরক্ষণ করুন।", "m": "কোনো ডোজ বাদ পড়লে নিজে থেকে সিরিজ শুরু করবেন না; নিকটস্থ EPI কেন্দ্রে যোগাযোগ করে catch-up schedule জেনে নিন।", "u": "child-vaccination"}, {"c": "জীবনযাপন", "t": "স্বাস্থ্যকর খাদ্যাভ্যাস", "s": "পরিমিত খাবার, পর্যাপ্ত শাকসবজি, ডাল, উপযুক্ত প্রোটিন এবং পানি রাখুন; অতিরিক্ত লবণ, চিনি ও trans fat কমান।", "m": "কিডনি, লিভার, হৃদরোগ বা গর্ভাবস্থায় খাদ্য পরিকল্পনা ব্যক্তিভেদে আলাদা হতে পারে।", "u": "healthy-eating"}, {"c": "ডায়াবেটিস", "t": "ডায়াবেটিসের সাধারণ খাদ্যতালিকা", "s": "নিয়মিত ও পরিমিত খাবার খান; চিনি, মিষ্টি পানীয় ও অতিরিক্ত পরিশোধিত শর্করা কমান।", "m": "শাকসবজি, ডাল, পরিমিত ফল ও উপযুক্ত প্রোটিন রাখুন। ব্যক্তিগত খাদ্যপরিকল্পনা চিকিৎসক/পুষ্টিবিদের সঙ্গে ঠিক করুন। কিডনি বা হৃদরোগ থাকলে আলাদা নির্দেশনা লাগতে পারে।", "u": "diabetes-diet"}, {"c": "পরীক্ষা", "t": "আল্ট্রাসনোগ্রাম ও পরীক্ষার প্রস্তুতি", "s": "কোনো পরীক্ষায় খালি পেটে থাকতে হবে কি না আগে জেনে নিন এবং ডায়াগনস্টিক সেন্টারের নির্দেশনা মানুন।", "m": "আগের রিপোর্ট ও প্রেসক্রিপশন সঙ্গে আনুন। নিজে থেকে ওষুধ বন্ধ করবেন না।", "u": "test-preparation"}],
  chk:['আগের প্রেসক্রিপশন সঙ্গে নিয়েছি','আগের পরীক্ষার রিপোর্ট সঙ্গে নিয়েছি','বর্তমানে যেসব ওষুধ খাই তার তালিকা করেছি','ওষুধের অ্যালার্জি ও পূর্বের রোগের তথ্য মনে রেখেছি','উপসর্গ কখন শুরু, কীসে বাড়ে/কমে তা লিখেছি','শিশু হলে টিকা কার্ড/বৃদ্ধির তথ্য এনেছি'].map(t=>({t,d:false})),
  tests:[{n:'CBC',d:'রক্তের বিভিন্ন কোষের পরিমাণ ও বৈশিষ্ট্য সম্পর্কে ধারণা দেয়। সাধারণত fasting লাগে না; একই দিনে অন্য পরীক্ষা থাকলে ল্যাবের নির্দেশ মানুন।'},
    {n:'Fasting blood glucose',d:'সাধারণত ৮ ঘণ্টা বা ল্যাব/চিকিৎসকের নির্দেশিত সময় না খেয়ে করা হয়; পানি পান করা যায়। ডায়াবেটিসের ওষুধ/ইনসুলিনের বিষয়ে আগে চিকিৎসকের নির্দেশ নিন।'},
    {n:'HbA1c',d:'গত প্রায় ২–৩ মাসের গড় রক্তের গ্লুকোজ সম্পর্কে ধারণা দেয়। সাধারণত fasting লাগে না।'},
    {n:'Lipid profile',d:'রক্তের চর্বির মাত্রা মূল্যায়নে ব্যবহৃত হয়। fasting লাগবে কি না—চিকিৎসক বা ল্যাবের নির্দেশ অনুসরণ করুন।'},
    {n:'Serum creatinine / RFT',d:'কিডনির কার্যকারিতা মূল্যায়নে সহায়তা করে। ওষুধ, পানিশূন্যতা ও অন্যান্য বিষয় ফলাফলে প্রভাব ফেলতে পারে।'}],
  faq:[{q:'WhatsApp-এ সিরিয়াল পাঠালেই কি সিরিয়াল নিশ্চিত?',a:'না। অনুরোধ পাঠানোর পর অফিস থেকে নিশ্চিতকরণ পেতে হবে।'},
    {q:'চেম্বারে আসার সময় কী আনব?',a:'আগের প্রেসক্রিপশন, পরীক্ষার রিপোর্ট, চলমান ওষুধের তালিকা এবং প্রয়োজনীয় পরিচয়/যোগাযোগের তথ্য সঙ্গে আনুন।'},
    {q:'জরুরি অবস্থায় কি WhatsApp-এ যোগাযোগ করব?',a:'না। নিকটস্থ হাসপাতালের জরুরি বিভাগে যান বা ৯৯৯-এ যোগাযোগ করুন।'},
    {q:'আমার সুগার ও প্রেসারের ডায়েরি কোথায় থাকে?',a:'সংরক্ষণ করলে তথ্য আপনার ব্রাউজারের local storage-এ থাকে; ওয়েবসাইটের সার্ভারে পাঠানো হয় না।'}],
  f:{name:'',age:'',phone:'',date:'',slot:'',note:''},
  c:{bw:'',bh:'',rs:'m',ra:'',rw:'',rh:'',act:1.2,gs:'m',ga:'',gc:'',sw:'',sh:''},
  d:{k:'both',w:'খালি পেটে',s:'',sy:'',di:''},log:[],
  init(){
    try{this.log=JSON.parse(localStorage.getItem('sajol_log')||'[]')}catch(e){}
    this.mkDays();this.hash();this.trackHero();addEventListener('hashchange',()=>this.hash());
    addEventListener('online',()=>this.online=true);addEventListener('offline',()=>this.online=false);
    const u=new URLSearchParams(location.search);this.q=u.get('q')||'';
    try{this.utm=u.get('utm_source')||u.get('src')||sessionStorage.getItem('sajol_src')||'';if(this.utm)sessionStorage.setItem('sajol_src',this.utm);
      this.visits=(+localStorage.getItem('sajol_v')||0)+1;localStorage.setItem('sajol_v',this.visits);this.dismissed=!!localStorage.getItem('sajol_noinst')}catch(e){}
    addEventListener('beforeinstallprompt',e=>{e.preventDefault();this.dp=e});
    this.$nextTick(()=>lucide.createIcons());
    if('serviceWorker' in navigator)navigator.serviceWorker.register(this.base+'sw.js').catch(()=>{});
  },
  hash(){const h=decodeURIComponent(location.hash.slice(1));if(this.catTabs.some(x=>x.id===h))this.ht=h},
  trackHero(){const el=document.getElementById('hero');if(!el){this.pastHero=true;return}
    const chk=()=>{this.pastHero=el.getBoundingClientRect().bottom<=8};
    const kick=()=>requestAnimationFrame(()=>requestAnimationFrame(chk));
    addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk,{passive:true});
    addEventListener('load',kick);kick()},
  get showInstall(){return !this.standalone&&!this.dismissed&&this.visits>=2},
  dismissInstall(){this.dismissed=true;try{localStorage.setItem('sajol_noinst','1')}catch(e){}},
  ics(){const d=this.f.date;if(!d)return;const e=new Date(d+'T00:00:00');e.setDate(e.getDate()+1);const p=x=>String(x).padStart(2,'0'),g=x=>x.getFullYear()+p(x.getMonth()+1)+p(x.getDate());
    const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dr Sajol//BN','BEGIN:VEVENT','UID:'+Date.now()+'@drmehidisajol','DTSTAMP:'+g(new Date())+'T000000Z','DTSTART;VALUE=DATE:'+d.replace(/-/g,''),'DTEND;VALUE=DATE:'+g(e),'SUMMARY:ডা. সজলের চেম্বার (সিরিয়াল অনুরোধ, নিশ্চিত নয়)','LOCATION:Sheba Diagnostic Centre\\, Gosainbari\\, Dhunat\\, Bogura','DESCRIPTION:সময়: '+(this.f.slot||'')+'. অফিসের নিশ্চিতকরণ নেওয়ার পর যাবেন।','END:VEVENT','END:VCALENDAR'].join('\r\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='serial.ics';a.click()},
  go(t,h){const m={home:'index.html',chamber:'chamber.html',book:'book.html',health:'health.html',contact:'contact.html',calc:'calculators.html',diary:'diary.html'};location.href=this.base+m[t]+(h?'#'+h:'')},
  wa(t){return 'https://wa.me/'+this.D.wa+(t?'?text='+encodeURIComponent(t):'')},
  async copyBkash(){const n=this.D.bkash.replace(/\D/g,'');try{await navigator.clipboard.writeText(n)}catch(e){const t=document.createElement('textarea');t.value=n;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}
    this.copied=true;clearTimeout(this._ct);this._ct=setTimeout(()=>this.copied=false,2000)},
  libIcon(c){const m={'ডায়াবেটিস':'droplet','উচ্চ রক্তচাপ':'heart-pulse','স্ট্রোক':'brain','হৃদস্বাস্থ্য':'heart','শিশুস্বাস্থ্য':'baby','জীবনযাপন':'salad','পরীক্ষা':'flask-conical'};return m[c]||'book-open'},
  get videoCats(){return [...new Set(this.videos.map(v=>v.c))]},
  ytThumb(id){return 'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'},
  ytEmbed(id){return 'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0'},
  msg(){const f=this.f;return 'আসসালামু আলাইকুম। সিরিয়াল অনুরোধ:\nনাম: '+f.name+'\nবয়স: '+f.age+'\nফোন: '+f.phone+'\nচেম্বার: Sheba Diagnostic Centre, গোসাইবাড়ী\nতারিখ: '+this.fmtDate(f.date)+'\nসময়: '+f.slot+(f.note?'\nসমস্যা: '+f.note:'')+(f.src||this.utm?'\nউৎস: '+(f.src||this.utm):'')},
  send(how){const f=this.f;
    if(!f.name||!f.age||!f.phone||!f.date||!f.slot){this.err='নাম, বয়স, ফোন, তারিখ ও সময় পূরণ করুন।';return}
    this.err='';this.sent=true;navigator.vibrate&&navigator.vibrate(12);
    if(how==='wa')window.open(this.wa(this.msg()),'_blank');else location.href='sms:'+this.D.sms+'?body='+encodeURIComponent(this.msg());},
  nx(){const now=new Date(),w=now.getDay(),open=w===4||w===5,cur=new Date(now);
    if(!open)cur.setDate(cur.getDate()+((4-w+7)%7));
    const cw=cur.getDay(),nxt=new Date(cur);nxt.setDate(nxt.getDate()+(cw===5?6:1));
    const fmt=d=>d.toLocaleDateString('bn-BD',{weekday:'long',day:'numeric',month:'long'});
    return{now:open,ch:this.schedule[cw===5?1:0],date:fmt(cur),next:fmt(nxt)}},
  fmtDate(i){return i?new Date(i+'T00:00:00').toLocaleDateString('bn-BD',{weekday:'long',day:'numeric',month:'long'}):''},
  monthLbl(){return new Date((this.f.date||this.todayStr)+'T00:00:00').toLocaleDateString('bn-BD',{month:'long',year:'numeric'})},
  slotsFor(){const w=this.f.date?new Date(this.f.date+'T00:00:00').getDay():-1;return (w===4?this.slotMap.th:w===5?this.slotMap.fr:[]).concat('সময় ফোনে নিশ্চিত করব')},
  mkDays(){const n=['রবি','সোম','মঙ্গল','বুধ','বৃহ','শুক্র','শনি'],p=x=>String(x).padStart(2,'0');
    this.days=[...Array(28)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()+i);const w=d.getDay();
      return{iso:d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate()),wd:n[w],n:d.getDate().toLocaleString('bn-BD'),ok:w===4||w===5}});
    const f=this.days.find(x=>x.ok);if(f)this.f.date=f.iso},
  delLog(id){this.log=this.log.filter(r=>r.id!==id);this.persist()},
  csv(){const q=x=>'"'+String(x==null?'':x).replace(/"/g,'""')+'"',rows=[['তারিখ','সময়','সুগার (mmol/L)','উপরের চাপ','নিচের চাপ']].concat(this.log.map(r=>[r.at,r.w,r.s,r.sy,r.di]));
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv'}));a.download='sugar-bp-diary.csv';a.click()},
  bmi(){const w=this.c.bw,h=this.c.bh/100;if(!w||!h)return '';const v=w/(h*h);
    return 'BMI '+v.toFixed(1)+' — '+(v<18.5?'কম ওজন':v<23?'স্বাভাবিক':v<25?'অতিরিক্ত ওজন (ঝুঁকিপূর্ণ)':'স্থূলতা')},
  bmr(){const c=this.c;if(!c.ra||!c.rw||!c.rh)return '';const b=10*c.rw+6.25*c.rh-5*c.ra+(c.rs==='m'?5:-161);
    return 'BMR ≈ '+Math.round(b)+' kcal/দিন · maintenance ≈ '+Math.round(b*c.act)+' kcal/দিন'},
  gfr(){const c=this.c;if(!c.ga||!c.gc||c.ga<18)return '';const f=c.gs==='f',k=f?0.7:0.9,a=f?-0.241:-0.302,r=c.gc/k;
    const v=142*Math.pow(Math.min(r,1),a)*Math.pow(Math.max(r,1),-1.2)*Math.pow(0.9938,c.ga)*(f?1.012:1);
    return 'eGFR ≈ '+v.toFixed(0)+' mL/min/1.73 m²'},
  bsa(){const c=this.c;if(!c.sw||!c.sh)return '';return 'BSA ≈ '+Math.sqrt(c.sw*c.sh/3600).toFixed(2)+' m²'},
  saveLog(){const d=this.d,s=d.k!=='bp'?d.s:'',sy=d.k!=='sugar'?d.sy:'',di=d.k!=='sugar'?d.di:'';
    if(!s&&!sy)return;
    this.log.unshift({id:Date.now(),at:new Date().toLocaleString('bn-BD'),w:d.w,s,sy,di});
    this.d.s=this.d.sy=this.d.di='';this.persist()},
  clearLog(){if(confirm('সব রিডিং মুছে ফেলবেন?')){this.log=[];this.persist()}},
  persist(){try{localStorage.setItem('sajol_log',JSON.stringify(this.log))}catch(e){}},
  async install(){if(!this.dp)return;this.dp.prompt();await this.dp.userChoice;this.dp=null}
}}
