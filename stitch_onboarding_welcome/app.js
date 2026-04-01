/* ===== SAFE CORNER — APP LOGIC ===== */

const APP = {
  state: {
    screen: 'onboarding',
    ageGroup: localStorage.getItem('sc_age') || null,
    cycleDay: parseInt(localStorage.getItem('sc_cycleDay')) || 5,
    mood: localStorage.getItem('sc_mood') || null,
    hydration: parseInt(localStorage.getItem('sc_hydration')) || 0,
    streak: parseInt(localStorage.getItem('sc_streak')) || 5,
    bodyLogs: JSON.parse(localStorage.getItem('sc_bodyLogs') || '[]'),
    notifications: localStorage.getItem('sc_notifs') === 'true',
  },
  save() {
    localStorage.setItem('sc_age', this.state.ageGroup || '');
    localStorage.setItem('sc_cycleDay', this.state.cycleDay);
    localStorage.setItem('sc_mood', this.state.mood || '');
    localStorage.setItem('sc_hydration', this.state.hydration);
    localStorage.setItem('sc_streak', this.state.streak);
    localStorage.setItem('sc_bodyLogs', JSON.stringify(this.state.bodyLogs));
    localStorage.setItem('sc_notifs', this.state.notifications);
  },
  getPhase() {
    const d = this.state.cycleDay;
    if (d <= 5) return { name:'Menstrual', season:'Inner Winter', icon:'ac_unit', color:'var(--primary)', days:'Days 1–5', idx:0 };
    if (d <= 13) return { name:'Follicular', season:'Inner Spring', icon:'eco', color:'var(--tertiary)', days:'Days 6–13', idx:1 };
    if (d <= 16) return { name:'Ovulation', season:'Inner Summer', icon:'light_mode', color:'#c4873a', days:'Days 14–16', idx:2 };
    return { name:'Luteal', season:'Inner Autumn', icon:'leaf_spark', color:'var(--primary-dim)', days:'Days 17–28', idx:3 };
  }
};

/* ===== NAVIGATION ===== */
function navigate(screen) {
  APP.state.screen = screen;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + screen);
  if (el) { el.classList.add('active'); renderScreen(screen); }
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.screen === screen);
  });
  const nav = document.getElementById('bottom-nav');
  const topBar = document.getElementById('top-bar');
  if (screen === 'onboarding') { nav.style.display='none'; topBar.querySelector('.avatar').style.display='none'; }
  else { nav.style.display='flex'; topBar.querySelector('.avatar').style.display='block'; }
  window.scrollTo(0,0);
}

/* ===== SCREEN RENDERERS ===== */
function renderScreen(name) {
  const fn = { home: renderHome, cycle: renderCycle, nutrition: renderNutrition, bodylog: renderBodyLog, explore: renderExplore, community: renderCommunity, profile: renderProfile, onboarding: renderOnboarding };
  if (fn[name]) fn[name]();
}

/* ----- ONBOARDING ----- */
function renderOnboarding() {
  const el = document.getElementById('screen-onboarding');
  el.innerHTML = `
    <div style="text-align:center;margin-bottom:32px">
      <div style="width:200px;height:200px;margin:0 auto;border-radius:60% 40% 30% 70%/60% 30% 70% 40%;background:var(--tertiary-container);display:flex;align-items:center;justify-content:center;font-size:72px">🌸</div>
    </div>
    <h1 style="font-size:2rem;font-weight:800;color:var(--primary);text-align:center;margin-bottom:12px;line-height:1.15">Welcome to your<br>safe corner.</h1>
    <p style="text-align:center;color:var(--on-surface-variant);font-size:1rem;margin-bottom:36px;line-height:1.6">A safe, non-judgmental space designed to help you grow, bloom, and understand yourself better.</p>
    <div class="card card-glow" style="padding:28px">
      <h2 style="text-align:center;font-weight:700;font-size:1.15rem;margin-bottom:20px">First, tell us your age group</h2>
      <div class="gap-12">
        <button onclick="selectAge('10-13')" class="age-option" style="display:flex;align-items:center;justify-content:space-between;padding:20px;background:var(--surface-container-low);border:none;border-radius:16px;cursor:pointer;text-align:left;min-height:72px;transition:all .15s">
          <div><span style="font-family:'Plus Jakarta Sans';font-weight:800;font-size:1.5rem;color:var(--primary)">10–13</span><br><span style="color:var(--on-surface-variant);font-size:13px">Just starting out</span></div>
          <span class="material-symbols-outlined" style="color:var(--primary)">arrow_forward</span>
        </button>
        <button onclick="selectAge('14-17')" class="age-option" style="display:flex;align-items:center;justify-content:space-between;padding:20px;background:var(--surface-container-low);border:none;border-radius:16px;cursor:pointer;text-align:left;min-height:72px;transition:all .15s">
          <div><span style="font-family:'Plus Jakarta Sans';font-weight:800;font-size:1.5rem;color:var(--primary)">14–17</span><br><span style="color:var(--on-surface-variant);font-size:13px">Growing & learning</span></div>
          <span class="material-symbols-outlined" style="color:var(--primary)">arrow_forward</span>
        </button>
      </div>
      <p style="text-align:center;font-size:12px;color:var(--on-surface-variant);margin-top:20px">We use this to personalize your experience.</p>
    </div>
    <div style="text-align:center;margin-top:28px">
      <div style="display:inline-flex;align-items:center;gap:8px;background:var(--tertiary-container);padding:6px 16px;border-radius:999px">
        <span class="material-symbols-outlined" style="font-size:16px;color:var(--on-tertiary-container)">lock</span>
        <span style="font-size:13px;color:var(--on-tertiary-container);font-weight:500">Your data is private & secure</span>
      </div>
    </div>`;
}
function selectAge(age) { APP.state.ageGroup = age; APP.save(); navigate('home'); }

/* ----- HOME ----- */
function renderHome() {
  const phase = APP.getPhase();
  const el = document.getElementById('screen-home');
  el.innerHTML = `
    <div style="margin-bottom:24px">
      <h2 style="font-size:1.75rem;font-weight:800;letter-spacing:-.02em">Hi, sunshine. <span style="color:var(--primary);font-style:italic">Keep blooming.</span></h2>
      <p style="color:var(--on-surface-variant);margin-top:6px">How are you feeling in this moment?</p>
    </div>
    <div class="card card-glow" style="margin-bottom:20px">
      <div class="flex-between" style="margin-bottom:20px">
        <span class="section-title">Daily Check-in</span>
        <div style="display:flex;align-items:center;gap:6px;background:var(--surface-container);padding:4px 12px;border-radius:999px">
          <span class="material-symbols-outlined mat-filled" style="font-size:16px;color:var(--primary)">local_fire_department</span>
          <span class="overline" style="color:var(--primary)">${APP.state.streak} Day Streak</span>
        </div>
      </div>
      <div style="display:flex;justify-content:space-around">
        ${['🌿 Calm','✨ Happy','☁️ Tired','🌱 Growing'].map(m => {
          const [emoji, label] = [m.split(' ')[0], m.split(' ')[1]];
          const isActive = APP.state.mood === label;
          return `<button onclick="setMood('${label}')" style="display:flex;flex-direction:column;align-items:center;gap:8px;border:none;background:none;cursor:pointer;min-width:56px;min-height:44px">
            <div style="width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px;background:${isActive?'rgba(254,173,149,.25)':'var(--surface-container-low)'};transition:all .15s">${emoji}</div>
            <span style="font-size:10px;font-weight:${isActive?700:500};color:${isActive?'var(--primary)':'var(--on-surface-variant)'};text-transform:uppercase">${label}</span>
          </button>`;
        }).join('')}
      </div>
    </div>
    <div style="display:grid;grid-template-columns:7fr 5fr;gap:12px;margin-bottom:24px">
      <div style="background:var(--primary);color:var(--on-primary);padding:24px;border-radius:20px;position:relative;overflow:hidden">
        <div style="position:absolute;bottom:-16px;left:-16px;width:64px;height:64px;background:rgba(126,67,48,.25);border-radius:60% 40% 30% 70%/60% 30% 70% 40%"></div>
        <span class="overline" style="opacity:.8">Today's Phase</span>
        <p style="font-family:'Plus Jakarta Sans';font-size:1.25rem;font-weight:700;margin-top:8px;line-height:1.2">${phase.season}</p>
        <p style="font-size:12px;margin-top:4px;opacity:.85">${phase.days} • Day ${APP.state.cycleDay}</p>
        <button onclick="navigate('cycle')" style="margin-top:12px;font-size:12px;color:var(--on-primary);background:none;border:none;cursor:pointer;font-weight:600;text-decoration:underline;text-underline-offset:3px">View details →</button>
      </div>
      <div style="background:var(--surface-container-low);border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;cursor:pointer" onclick="navigate('bodylog')">
        <span class="material-symbols-outlined" style="font-size:36px;color:var(--primary);margin-bottom:8px">add_circle</span>
        <span style="font-weight:700;font-size:13px">Log Today</span>
        <span style="font-size:11px;color:var(--on-surface-variant);margin-top:2px">Body & mood</span>
      </div>
    </div>
    <div class="flex-between" style="margin-bottom:12px"><span class="section-title">Quick Access</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px">
      <div onclick="navigate('nutrition')" class="card-low" style="padding:20px;border-radius:20px;cursor:pointer;min-height:130px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="width:44px;height:44px;border-radius:50%;background:var(--tertiary-container);display:flex;align-items:center;justify-content:center"><span class="material-symbols-outlined" style="color:var(--on-tertiary-container)">restaurant</span></div>
        <div><strong>Nutrition</strong><br><span style="font-size:11px;color:var(--on-surface-variant)">Phase-based meals</span></div>
      </div>
      <div onclick="navigate('explore')" class="card-low" style="padding:20px;border-radius:20px;cursor:pointer;min-height:130px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="width:44px;height:44px;border-radius:50%;background:rgba(254,173,149,.25);display:flex;align-items:center;justify-content:center"><span class="material-symbols-outlined" style="color:var(--on-primary-container)">stethoscope</span></div>
        <div><strong>Specialists</strong><br><span style="font-size:11px;color:var(--on-surface-variant)">Find teen-friendly care</span></div>
      </div>
    </div>
    <div class="card" style="background:linear-gradient(135deg,var(--surface-container-lowest),var(--tertiary-fixed));padding:24px">
      <span class="material-symbols-outlined" style="color:var(--tertiary);margin-bottom:8px">auto_awesome</span>
      <h4 style="font-weight:700;margin-bottom:6px">Daily Affirmation</h4>
      <p style="font-style:italic;color:var(--on-surface-variant);line-height:1.5">"My worth isn't measured by my productivity today."</p>
    </div>`;
}
function setMood(m) { APP.state.mood = m; APP.save(); renderHome(); }

/* ----- CYCLE ----- */
function renderCycle() {
  const phase = APP.getPhase();
  const phases = [
    { name:'Menstrual', season:'Inner Winter', icon:'ac_unit', color:'var(--primary)', desc:'Time to rest and be gentle with your body.', days:'1–5' },
    { name:'Follicular', season:'Inner Spring', icon:'eco', color:'var(--tertiary)', desc:'Energy rises! Feel creative and social.', days:'6–13' },
    { name:'Ovulation', season:'Inner Summer', icon:'light_mode', color:'#c4873a', desc:'Peak confidence and energy.', days:'14–16' },
    { name:'Luteal', season:'Inner Autumn', icon:'leaf_spark', color:'var(--primary-dim)', desc:'Winding down. Craving more space.', days:'17–28' },
  ];
  const arcAngles = [64, 103, 38, 155];
  let startAngle = 0;
  const arcs = phases.map((p,i) => {
    const angle = arcAngles[i];
    const large = angle > 180 ? 1 : 0;
    const rad1 = (startAngle * Math.PI) / 180;
    const rad2 = ((startAngle + angle) * Math.PI) / 180;
    const r = 90;
    const x1 = 120 + r * Math.cos(rad1), y1 = 120 + r * Math.sin(rad1);
    const x2 = 120 + r * Math.cos(rad2), y2 = 120 + r * Math.sin(rad2);
    const colors = ['#8c4e3b','#4b664b','#c4873a','#7e4330'];
    const path = `<path d="M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}" stroke="${colors[i]}" stroke-width="${i===phase.idx?18:12}" fill="none" stroke-linecap="round" opacity="${i===phase.idx?1:.35}"/>`;
    startAngle += angle;
    return path;
  });
  document.getElementById('screen-cycle').innerHTML = `
    <h2 style="font-size:1.5rem;font-weight:800;color:var(--primary);margin-bottom:6px">Your Cycle</h2>
    <p style="color:var(--on-surface-variant);margin-bottom:24px">Day ${APP.state.cycleDay} of 28</p>
    <div class="phase-wheel" style="margin-bottom:28px">
      <svg viewBox="0 0 240 240">${arcs.join('')}</svg>
      <div class="center-text">
        <span class="material-symbols-outlined mat-filled" style="font-size:28px;color:${phase.color}">${phase.icon}</span>
        <div style="font-weight:700;font-size:15px;margin-top:4px">${phase.season}</div>
        <div style="font-size:11px;color:var(--on-surface-variant)">${phase.name}</div>
      </div>
    </div>
    <div class="gap-12" style="margin-bottom:28px">
      ${phases.map((p,i) => `
        <div class="card" style="padding:20px;opacity:${i===phase.idx?1:.6};border-left:4px solid ${['#8c4e3b','#4b664b','#c4873a','#7e4330'][i]}">
          <div class="flex-between"><strong>${p.season}</strong><span style="font-size:12px;color:var(--on-surface-variant)">Days ${p.days}</span></div>
          <p style="font-size:13px;color:var(--on-surface-variant);margin-top:6px">${p.desc}</p>
        </div>`).join('')}
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px">
      <span class="overline" style="width:100%;margin-bottom:4px;color:var(--on-surface-variant)">Common symptoms this phase</span>
      ${(phase.idx===0?['Cramps','Low energy','Cravings']:phase.idx===1?['High energy','Clear skin','Creativity']:phase.idx===2?['Confidence','Social','Glow']:['Bloating','Mood shifts','Tiredness']).map(s=>`<span class="chip chip-tertiary" style="font-size:12px;padding:6px 14px;min-height:36px">${s}</span>`).join('')}
    </div>`;
}

/* ----- NUTRITION ----- */
function renderNutrition() {
  const phase = APP.getPhase();
  const foods = {
    0: [{emoji:'🥬',name:'Leafy Greens',why:'Rich in iron to replenish'},{emoji:'🍫',name:'Dark Chocolate',why:'Magnesium for cramps'},{emoji:'🍵',name:'Ginger Tea',why:'Soothes inflammation'}],
    1: [{emoji:'🥑',name:'Avocado',why:'Healthy fats for hormones'},{emoji:'🥚',name:'Eggs',why:'Protein for rising energy'},{emoji:'🫐',name:'Berries',why:'Antioxidants for skin'}],
    2: [{emoji:'🐟',name:'Salmon',why:'Omega-3 for brain power'},{emoji:'🥗',name:'Light Salads',why:'Easy to digest'},{emoji:'🍋',name:'Citrus Fruits',why:'Vitamin C boost'}],
    3: [{emoji:'🍠',name:'Sweet Potato',why:'Complex carbs for mood'},{emoji:'🥜',name:'Nuts & Seeds',why:'B vitamins for calm'},{emoji:'🍌',name:'Banana',why:'Potassium for bloating'}],
  };
  const meals = foods[phase.idx];
  document.getElementById('screen-nutrition').innerHTML = `
    <h2 style="font-size:1.5rem;font-weight:800;color:var(--primary);margin-bottom:6px">Nutrition</h2>
    <p style="color:var(--on-surface-variant);margin-bottom:24px">Phase-based fuel for your ${phase.season}</p>
    <div class="card" style="background:linear-gradient(135deg,var(--primary),var(--primary-container));color:var(--on-primary);padding:24px;margin-bottom:20px">
      <span class="overline" style="opacity:.8">Foods to focus on this week</span>
      <h3 style="font-size:1.2rem;font-weight:700;margin-top:8px">${phase.name} Phase Nutrition</h3>
      <p style="font-size:13px;margin-top:4px;opacity:.85">Eat to support your body's natural rhythm</p>
    </div>
    <div class="gap-12" style="margin-bottom:28px">
      ${meals.map(f=>`
        <div class="card" style="display:flex;align-items:center;gap:16px;padding:18px">
          <div style="width:48px;height:48px;border-radius:14px;background:var(--surface-container-low);display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">${f.emoji}</div>
          <div><strong style="font-size:14px">${f.name}</strong><br><span style="font-size:12px;color:var(--on-surface-variant)">${f.why}</span></div>
        </div>`).join('')}
    </div>
    <div class="flex-between" style="margin-bottom:12px"><span class="section-title">Hydration</span><span style="font-size:13px;color:var(--primary);font-weight:600">${APP.state.hydration}/8 glasses</span></div>
    <div class="card" style="margin-bottom:28px">
      <div class="glass-row">
        ${Array.from({length:8},(_,i)=>`<button onclick="setHydration(${i+1})" class="glass-btn ${i<APP.state.hydration?'filled':''}">💧</button>`).join('')}
      </div>
    </div>
    <span class="section-title" style="margin-bottom:12px;display:block">Today's Meals</span>
    <div class="gap-12">
      ${['☀️ Breakfast','🌤️ Lunch','🌙 Dinner','🍿 Snacks'].map(m=>`
        <div class="card" style="display:flex;align-items:center;gap:14px;padding:16px;cursor:pointer">
          <span style="font-size:20px">${m.split(' ')[0]}</span>
          <span style="font-size:14px;color:var(--on-surface-variant)">${m.split(' ')[1]}</span>
          <span class="material-symbols-outlined" style="margin-left:auto;color:var(--outline-variant)">add</span>
        </div>`).join('')}
    </div>`;
}
function setHydration(n) { APP.state.hydration = n; APP.save(); renderNutrition(); }

/* ----- BODY LOG ----- */
function renderBodyLog() {
  document.getElementById('screen-bodylog').innerHTML = `
    <h2 style="font-size:1.5rem;font-weight:800;color:var(--primary);margin-bottom:6px">Body Log</h2>
    <p style="color:var(--on-surface-variant);margin-bottom:24px">Daily check-in — only you can see this</p>
    <div class="card card-glow gap-20" style="margin-bottom:24px">
      <div class="icon-slider"><label><span class="material-symbols-outlined" style="color:var(--primary)">emoji_emotions</span>Mood</label><input type="range" min="1" max="5" value="3" id="sl-mood"><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--on-surface-variant)"><span>Low</span><span>Great</span></div></div>
      <div class="icon-slider"><label><span class="material-symbols-outlined" style="color:var(--tertiary)">bolt</span>Energy</label><input type="range" min="1" max="5" value="3" id="sl-energy"><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--on-surface-variant)"><span>Drained</span><span>Energized</span></div></div>
      <div class="icon-slider"><label><span class="material-symbols-outlined" style="color:#c4873a">bedtime</span>Sleep (hours)</label><input type="range" min="4" max="12" value="8" id="sl-sleep"><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--on-surface-variant)"><span>4h</span><span>12h</span></div></div>
      <div class="icon-slider"><label><span class="material-symbols-outlined" style="color:var(--secondary)">healing</span>Pain Level</label><input type="range" min="0" max="5" value="1" id="sl-pain"><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--on-surface-variant)"><span>None</span><span>Severe</span></div></div>
    </div>
    <span class="section-title" style="display:block;margin-bottom:8px">Skin Condition</span>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:24px" id="skin-chips">
      ${['Clear','Oily','Dry','Breakout','Normal'].map(s=>`<button class="chip" onclick="this.classList.toggle('active')">${s}</button>`).join('')}
    </div>
    <span class="section-title" style="display:block;margin-bottom:8px">Body Notes</span>
    <div class="card" style="margin-bottom:24px;padding:0"><textarea id="body-notes" placeholder="Write anything about how you're feeling today…" style="width:100%;min-height:100px;border:none;border-radius:20px;background:var(--surface-container-lowest);padding:20px;font-family:'Lexend';font-size:14px;color:var(--on-surface);resize:none;outline:none"></textarea></div>
    <button class="btn-primary" style="width:100%;margin-bottom:28px" onclick="saveBodyLog()"><span class="material-symbols-outlined">check</span>Save Today's Log</button>
    <div class="flex-between" style="margin-bottom:12px"><span class="section-title">Weekly Summary</span></div>
    <div class="card">
      <div class="bar-chart">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((_,i)=>{
        const h = [55,70,45,80,65,50,75][i];
        return `<div style="flex:1;display:flex;flex-direction:column;align-items:center"><div class="bar" style="height:${h}%"></div><span class="bar-label">${['M','T','W','T','F','S','S'][i]}</span></div>`;
      }).join('')}</div>
      <p style="text-align:center;font-size:11px;color:var(--on-surface-variant);margin-top:12px">Mood score over the past week</p>
    </div>`;
}
function saveBodyLog() {
  const log = {
    date: new Date().toLocaleDateString(),
    mood: document.getElementById('sl-mood').value,
    energy: document.getElementById('sl-energy').value,
    sleep: document.getElementById('sl-sleep').value,
    pain: document.getElementById('sl-pain').value,
    skin: Array.from(document.querySelectorAll('#skin-chips .chip.active')).map(c=>c.innerText),
    notes: document.getElementById('body-notes').value
  };
  APP.state.bodyLogs.push(log);
  APP.state.streak++;
  APP.save();
  alert('Log saved! Your streak is now ' + APP.state.streak + ' days 🌟');
  navigate('home');
}

/* ----- EXPLORE ----- */
function renderExplore() {
  const specialists = [
    {name:'Dr. Amara Osei',spec:'Gynecologist',badge:'Teen-Friendly',rating:4.9,icon:'female'},
    {name:'Dr. Leila Chen',spec:'Nutritionist',badge:'Teen-Friendly',rating:4.8,icon:'restaurant'},
    {name:'Dr. Priya Mehta',spec:'Dermatologist',badge:'Teen-Friendly',rating:4.7,icon:'dermatology'},
    {name:'Maya Johnson, LPC',spec:'Psychologist',badge:'Teen-Friendly',rating:4.9,icon:'psychology'},
    {name:'Dr. Sofia Reyes',spec:'General Practitioner',badge:'Teen-Friendly',rating:4.6,icon:'stethoscope'},
  ];
  document.getElementById('screen-explore').innerHTML = `
    <h2 style="font-size:1.5rem;font-weight:800;color:var(--primary);margin-bottom:6px">Find a Specialist</h2>
    <p style="color:var(--on-surface-variant);margin-bottom:20px">Teen-friendly professionals who care</p>
    <div class="chips-row no-scrollbar" style="margin-bottom:20px">
      ${['All','Gynecologist','Nutritionist','Dermatologist','Psychologist','GP'].map((c,i)=>`<button class="chip ${i===0?'active':''}" onclick="filterSpec(this)">${c}</button>`).join('')}
    </div>
    <div class="card" style="background:linear-gradient(135deg,var(--secondary-container),var(--surface-container-lowest));padding:20px;margin-bottom:24px;cursor:pointer" onclick="openDoctorMatcher()">
      <div style="display:flex;align-items:center;gap:12px">
        <span class="material-symbols-outlined" style="font-size:28px;color:var(--secondary)">help</span>
        <div><strong style="font-size:14px">When should I see a doctor?</strong><br><span style="font-size:12px;color:var(--on-surface-variant)">Match symptoms to the right specialist</span></div>
        <span class="material-symbols-outlined" style="margin-left:auto;color:var(--outline)">chevron_right</span>
      </div>
    </div>
    <div class="gap-12">
      ${specialists.map(s=>`
        <div class="specialist-card">
          <div class="photo"><span class="material-symbols-outlined">${s.icon}</span></div>
          <div style="flex:1;min-width:0">
            <strong style="font-size:14px">${s.name}</strong>
            <div style="font-size:12px;color:var(--on-surface-variant);margin:4px 0">${s.spec}</div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="badge">🌱 ${s.badge}</span>
              <span style="font-size:11px;color:var(--on-surface-variant)">⭐ ${s.rating}</span>
            </div>
          </div>
          <button class="btn-primary" style="padding:10px 16px;min-height:40px;font-size:12px;align-self:center">Book</button>
        </div>`).join('')}
    </div>`;
}
function filterSpec(btn) { 
  document.querySelectorAll('.chips-row .chip').forEach(c=>c.classList.remove('active')); 
  btn.classList.add('active'); 
  // Add simple filtering logic here if needed
}

function openDoctorMatcher() {
  const symptom = prompt("What's bothering you? (e.g. Skin, Mood, Period)");
  if (symptom) {
    const s = symptom.toLowerCase();
    if (s.includes('skin')) alert("You should see a Dermatologist for skin concerns. Check Dr. Priya Mehta's profile!");
    else if (s.includes('mood') || s.includes('feel')) alert("A Psychologist or Counselor can help with mood. Maya Johnson is teen-friendly!");
    else if (s.includes('period') || s.includes('cycle')) alert("For period or hormone health, a Gynecologist like Dr. Amara Osei is best.");
    else alert("Your General Practitioner (GP) is a great first place to start for any health concern.");
  }
}

/* ----- COMMUNITY ----- */
function renderCommunity() {
  document.getElementById('screen-community').innerHTML = `
    <h2 style="font-size:1.5rem;font-weight:800;margin-bottom:4px">Community Sanctuary</h2>
    <p style="color:var(--on-surface-variant);margin-bottom:20px">A safe space. Your identity is always private.</p>
    <div class="chips-row no-scrollbar" style="margin-bottom:16px">
      ${['All Questions','Mood','Body','Nutrition','Relationships'].map((c,i)=>`<button class="chip ${i===0?'active':''}" onclick="filterSpec(this)">${c}</button>`).join('')}
    </div>
    <div class="card" style="background:linear-gradient(135deg,var(--primary),var(--primary-container));color:var(--on-primary);padding:24px;margin-bottom:24px;position:relative;overflow:hidden">
      <div style="position:absolute;right:-24px;bottom:-24px;width:120px;height:120px;background:rgba(255,255,255,.08);border-radius:50%;filter:blur(20px)"></div>
      <h3 style="font-size:1.2rem;font-weight:700;margin-bottom:8px">Have something on your mind?</h3>
      <p style="opacity:.9;font-size:13px;margin-bottom:16px">Ask an anonymous question and get expert support.</p>
      <button onclick="openAskModal()" style="background:var(--surface-container-lowest);color:var(--primary);padding:12px 24px;border-radius:999px;border:none;cursor:pointer;font-weight:600;font-size:13px;display:flex;align-items:center;gap:8px;min-height:44px"><span class="material-symbols-outlined" style="font-size:18px">edit_note</span>Ask anonymously</button>
    </div>
    <div class="gap-20">
      <article class="card" style="padding:24px">
        <div style="display:flex;gap:8px;margin-bottom:12px"><span class="chip-secondary" style="padding:4px 12px;border-radius:999px;font-size:11px;font-weight:600;background:var(--secondary-container);color:var(--on-secondary-container)">Mood</span><span style="font-size:11px;color:var(--on-surface-variant);align-self:center">2 hours ago</span></div>
        <h4 style="font-size:1.05rem;font-weight:700;line-height:1.35;margin-bottom:12px">"Is it normal to feel really overwhelmed even when nothing 'bad' is happening?"</h4>
        <div style="background:var(--surface-container-low);padding:16px;border-radius:12px;border-left:3px solid var(--tertiary)">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px"><span class="material-symbols-outlined mat-filled" style="font-size:14px;color:var(--tertiary)">verified</span><span class="overline" style="color:var(--tertiary)">Expert Response • Dr. Aris</span></div>
          <p style="font-size:13px;color:var(--on-surface-variant);line-height:1.55">Absolutely. Our brains process a lot—hormones, social changes, school. The "overwhelm" is your system asking for quiet time. Try a 5-minute breathing break.</p>
        </div>
        <div style="display:flex;gap:16px;margin-top:14px"><button class="btn-ghost" style="display:flex;align-items:center;gap:4px;font-size:12px"><span class="material-symbols-outlined" style="font-size:16px">favorite</span>42</button><button class="btn-ghost" style="display:flex;align-items:center;gap:4px;font-size:12px"><span class="material-symbols-outlined" style="font-size:16px">chat_bubble</span>12</button></div>
      </article>
      <div class="card" style="background:linear-gradient(135deg,var(--surface-container-lowest),var(--tertiary-fixed));text-align:center;padding:28px">
        <span class="material-symbols-outlined" style="color:var(--tertiary);margin-bottom:8px">auto_awesome</span>
        <h5 style="font-weight:700;margin-bottom:8px">Reflection of the Day</h5>
        <p style="font-style:italic;color:var(--on-tertiary-container);line-height:1.5">"Your pace doesn't determine your worth. It's okay to bloom in your own season."</p>
      </div>
      <article class="card" style="padding:24px">
        <div style="display:flex;gap:8px;margin-bottom:12px"><span style="padding:4px 12px;border-radius:999px;font-size:11px;font-weight:600;background:var(--tertiary-container);color:var(--on-tertiary-container)">Body</span><span style="font-size:11px;color:var(--on-surface-variant);align-self:center">5 hours ago</span></div>
        <h4 style="font-size:1.05rem;font-weight:700;line-height:1.35;margin-bottom:12px">"What are some good ways to deal with skin breakouts without feeling self-conscious?"</h4>
        <div style="background:var(--surface-container-low);padding:16px;border-radius:12px;border-left:3px solid var(--primary)">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px"><span class="material-symbols-outlined mat-filled" style="font-size:14px;color:var(--primary)">verified</span><span class="overline" style="color:var(--primary)">Expert Response • Nurse Maya</span></div>
          <p style="font-size:13px;color:var(--on-surface-variant);line-height:1.55">Everyone experiences this! Focus on what your skin does for you. Keep your routine simple and gentle—consistency beats harsh products.</p>
        </div>
        <div style="display:flex;gap:16px;margin-top:14px"><button class="btn-ghost" style="display:flex;align-items:center;gap:4px;font-size:12px"><span class="material-symbols-outlined" style="font-size:16px">favorite</span>128</button><button class="btn-ghost" style="display:flex;align-items:center;gap:4px;font-size:12px"><span class="material-symbols-outlined" style="font-size:16px">chat_bubble</span>8</button></div>
      </article>
    </div>`;
}
function openAskModal() { document.getElementById('ask-modal').classList.add('open'); }
function closeAskModal() { document.getElementById('ask-modal').classList.remove('open'); }

/* ----- PROFILE ----- */
function renderProfile() {
  document.getElementById('screen-profile').innerHTML = `
    <h2 style="font-size:1.5rem;font-weight:800;color:var(--primary);margin-bottom:24px">Profile & Settings</h2>
    <div class="card card-glow" style="text-align:center;padding:28px;margin-bottom:24px">
      <div style="width:72px;height:72px;border-radius:50%;background:var(--surface-container);margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-size:32px">🌸</div>
      <strong style="font-size:1.1rem">Anonymous User</strong>
      <p style="font-size:12px;color:var(--on-surface-variant);margin-top:4px">Age group: ${APP.state.ageGroup || 'Not set'}</p>
    </div>
    <div class="gap-12">
      <div class="card" style="padding:18px;display:flex;align-items:center;gap:14px;cursor:pointer">
        <span class="material-symbols-outlined" style="color:var(--primary)">notifications</span><span style="font-size:14px;flex:1">Notification Preferences</span><span class="material-symbols-outlined" style="color:var(--outline-variant)">chevron_right</span>
      </div>
      <div class="card" style="padding:18px;display:flex;align-items:center;gap:14px;cursor:pointer">
        <span class="material-symbols-outlined" style="color:var(--tertiary)">calendar_month</span><span style="font-size:14px;flex:1">Set Cycle Start Day</span><span class="material-symbols-outlined" style="color:var(--outline-variant)">chevron_right</span>
      </div>
      <div class="card" style="padding:18px;display:flex;align-items:center;gap:14px;cursor:pointer">
        <span class="material-symbols-outlined" style="color:var(--secondary)">group</span><span style="font-size:14px;flex:1">Connected Specialists</span><span style="font-size:12px;color:var(--on-surface-variant)">0</span><span class="material-symbols-outlined" style="color:var(--outline-variant)">chevron_right</span>
      </div>
      <div class="card" style="padding:18px;display:flex;align-items:center;gap:14px;cursor:pointer">
        <span class="material-symbols-outlined" style="color:var(--primary)">shield</span><span style="font-size:14px;flex:1">Data & Privacy</span><span class="material-symbols-outlined" style="color:var(--outline-variant)">chevron_right</span>
      </div>
    </div>
    <div style="margin-top:28px;text-align:center;padding:20px;background:var(--tertiary-container);border-radius:16px;display:flex;align-items:center;gap:10px;justify-content:center">
      <span class="material-symbols-outlined" style="font-size:18px;color:var(--on-tertiary-container)">lock</span>
      <span style="font-size:13px;color:var(--on-tertiary-container);font-weight:500">Your data stays private. Always.</span>
    </div>
    <button onclick="resetApp()" style="display:block;margin:24px auto 0;background:none;border:none;color:var(--error);font-size:13px;cursor:pointer;font-family:'Lexend'">Reset All Data</button>`;
}
function resetApp() { localStorage.clear(); APP.state.ageGroup=null; APP.state.hydration=0; APP.state.streak=5; APP.state.mood=null; navigate('onboarding'); }

/* ===== INIT ===== */
window.addEventListener('DOMContentLoaded', () => {
  if (APP.state.ageGroup) navigate('home');
  else navigate('onboarding');
});
