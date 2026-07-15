const builds = [
  { class: 'Warrior', ascendancy: 'Titan', crest: '◆', color: '#9c4b32', note: 'A mountain of armour, impact and brutal two-handed force.', skills: [['Earthquake', 'clear'], ['Supercharged Slam', 'impact'], ['Hammer of the Gods', 'finisher'], ['Seismic Cry', 'support']], quote: 'The earth moves. You decide when.' },
  { class: 'Warrior', ascendancy: 'Warbringer', crest: '◈', color: '#a65c2e', note: 'A battle-hardened caller of ancestral strength and war cries.', skills: [['Sunder', 'clear'], ['Ancestral Warrior Totem', 'support'], ['Seismic Cry', 'setup'], ['Stampede', 'mobility']], quote: 'Every war cry is an invitation to ruin.' },
  { class: 'Ranger', ascendancy: 'Deadeye', crest: '➹', color: '#6d8d48', note: 'Precision, speed and projectiles that never miss their mark.', skills: [['Lightning Arrow', 'clear'], ['Lightning Rod', 'setup'], ['Barrage', 'single target'], ['Escape Shot', 'mobility']], quote: 'One arrow is enough when it finds the right heart.' },
  { class: 'Ranger', ascendancy: 'Pathfinder', crest: '✤', color: '#547b4a', note: 'A swift survivor who turns poisons and flasks into a weapon.', skills: [['Poisonburst Arrow', 'clear'], ['Gas Arrow', 'setup'], ['Toxic Growth', 'damage over time'], ['Vine Arrow', 'control']], quote: 'The forest keeps its deadliest secrets for itself.' },
  { class: 'Huntress', ascendancy: 'Amazon', crest: '✦', color: '#bd8433', note: 'A spear master who makes every opening count.', skills: [['Lightning Spear', 'clear'], ['Spearfield', 'control'], ['Explosive Spear', 'single target'], ['Whirling Slash', 'mobility']], quote: 'The spear arrives before the thought to throw it.' },
  { class: 'Huntress', ascendancy: 'Ritualist', crest: '☽', color: '#9d5b62', note: 'A bloodbound hunter who turns prey into ritual power.', skills: [['Rake', 'clear'], ['Blood Hunt', 'mark'], ['Spearfield', 'control'], ['Explosive Spear', 'single target']], quote: 'The hunt is a rite. The rite demands a witness.' },
  { class: 'Witch', ascendancy: 'Infernalist', crest: '♨', color: '#c24b2f', note: 'A pact-maker wielding hellfire, spirit and infernal minions.', skills: [['Flame Wall', 'setup'], ['Raging Spirits', 'minions'], ['Skeletal Arsonist', 'clear'], ['Flameblast', 'finisher']], quote: 'There is no warm fire without a price.' },
  { class: 'Witch', ascendancy: 'Blood Mage', crest: '✥', color: '#9f3946', note: 'A forbidden caster whose vitality is both cost and catalyst.', skills: [['Bonestorm', 'clear'], ['Essence Drain', 'damage over time'], ['Contagion', 'spread'], ['Dark Effigy', 'support']], quote: 'Blood remembers every spell it has paid for.' },
  { class: 'Witch', ascendancy: 'Lich', crest: '◉', color: '#71516f', note: 'A deathless occultist who commands curses and restless dead.', skills: [['Unearth', 'clear'], ['Hexblast', 'finisher'], ['Despair', 'curse'], ['Soul Offering', 'support']], quote: 'Death is only the first form of obedience.' },
  { class: 'Monk', ascendancy: 'Invoker', crest: '☯', color: '#4b8292', note: 'A disciplined elemental fighter who channels storm and frost.', skills: [['Tempest Flurry', 'clear'], ['Charged Staff', 'buff'], ['Falling Thunder', 'impact'], ['Ice Strike', 'single target']], quote: 'Stillness is not peace. It is power waiting.' },
  { class: 'Monk', ascendancy: 'Acolyte of Chayula', crest: '◒', color: '#685694', note: 'A shadowed disciple who walks the line between darkness and self.', skills: [['Flicker Strike', 'clear'], ['Hand of Chayula', 'curse'], ['Killing Palm', 'finisher'], ['Whirling Assault', 'mobility']], quote: 'The darkness does not follow. It leads.' },
  { class: 'Sorceress', ascendancy: 'Stormweaver', crest: '✦', color: '#4679ae', note: 'A master of elemental storms and wild mana.', skills: [['Spark', 'clear'], ['Arc', 'single target'], ['Ball Lightning', 'setup'], ['Mana Tempest', 'buff']], quote: 'The storm answers only to those willing to stand beneath it.' },
  { class: 'Sorceress', ascendancy: 'Chronomancer', crest: '⌛', color: '#8a6eaa', note: 'A temporal caster who bends each second toward survival.', skills: [['Frostbolt', 'clear'], ['Comet', 'impact'], ['Frost Wall', 'control'], ['Temporal Chains', 'curse']], quote: 'Time gives nothing back. Take it anyway.' },
  { class: 'Mercenary', ascendancy: 'Witchhunter', crest: '✚', color: '#88764d', note: 'A relentless marksman built to break magic and monsters alike.', skills: [['Fragmentation Rounds', 'clear'], ['Explosive Grenade', 'area'], ['High Velocity Rounds', 'single target'], ['Flash Grenade', 'control']], quote: 'No curse survives a well-aimed answer.' },
  { class: 'Mercenary', ascendancy: 'Gemling Legionnaire', crest: '⬡', color: '#708167', note: 'A versatile soldier who pushes gems and gear beyond their limits.', skills: [['Galvanic Shards', 'clear'], ['Explosive Grenade', 'area'], ['Rapid Shot', 'single target'], ['Oil Grenade', 'setup']], quote: 'Every gem has a limit. Yours is higher.' },
  { class: 'Mercenary', ascendancy: 'Tactician', crest: '⊞', color: '#86795d', note: 'A field commander who turns positioning and artillery into victory.', skills: [['Artillery Ballista', 'support'], ['Gas Grenade', 'setup'], ['Explosive Grenade', 'area'], ['Rapid Shot', 'single target']], quote: 'The battlefield belongs to the one who planned it.' }
];

const passivePlans = {
  Titan: ['0–20: armour and maximum life near the Warrior start', '20–40: two-handed melee damage and stun buildup', '40–60: mace damage, area of effect and slam speed', '60+: finish defensive notables before extra damage'],
  Warbringer: ['0–20: maximum life and armour from the Warrior start', '20–40: warcry cooldown and buff-effect clusters', '40–60: two-handed physical damage and stun buildup', '60+: totem and area damage after core defences'],
  Deadeye: ['0–20: projectile damage and attack speed from Ranger', '20–40: lightning damage, shock chance and penetration', '40–60: evasion and spell suppression on the Ranger path', '60+: bow damage and projectile speed'],
  Pathfinder: ['0–20: evasion and maximum life from Ranger', '20–40: poison chance, duration and chaos damage over time', '40–60: flask charges and flask effect', '60+: bow damage after poison is reliable'],
  Amazon: ['0–20: spear damage and attack speed from Huntress', '20–40: evasion, life and ailment avoidance', '40–60: lightning damage and shock effect', '60+: critical chance and multiplier'],
  Ritualist: ['0–20: maximum life and evasion from Huntress', '20–40: physical damage and bleed chance', '40–60: spear damage and area of effect', '60+: ritual and curse utility'],
  Infernalist: ['0–20: minion damage and spirit near Witch', '20–40: fire damage and ignite chance', '40–60: minion life and resistances', '60+: energy shield or life recovery'],
  'Blood Mage': ['0–20: maximum life and life recovery from Witch', '20–40: spell damage and critical chance', '40–60: chaos damage over time and duration', '60+: cast speed and curse effect'],
  Lich: ['0–20: minion damage and minion life near Witch', '20–40: chaos damage and curse effect', '40–60: energy shield and mana', '60+: spell damage and area of effect'],
  Invoker: ['0–20: attack speed and elemental damage from Monk', '20–40: evasion, energy shield and stun avoidance', '40–60: lightning damage and shock effect', '60+: critical chance and elemental penetration'],
  'Acolyte of Chayula': ['0–20: attack speed and physical damage from Monk', '20–40: evasion, life and leech', '40–60: chaos damage and curse effect', '60+: critical strike and mobility nodes'],
  Stormweaver: ['0–20: spell damage and mana from Sorceress', '20–40: lightning damage, shock chance and shock effect', '40–60: cast speed and mana regeneration', '60+: energy shield and elemental resistance'],
  Chronomancer: ['0–20: spell damage and mana from Sorceress', '20–40: cold damage, freeze buildup and area of effect', '40–60: energy shield and mana regeneration', '60+: cast speed and curse effect'],
  Witchhunter: ['0–20: projectile damage and attack speed from Mercenary', '20–40: evasion, armour and maximum life', '40–60: grenade area damage and cooldown recovery', '60+: physical damage and armour break'],
  'Gemling Legionnaire': ['0–20: projectile damage and attack speed from Mercenary', '20–40: grenade area and elemental damage', '40–60: armour, evasion and maximum life', '60+: gem-quality and attribute efficiency'],
  Tactician: ['0–20: projectile damage and attack speed from Mercenary', '20–40: totem damage and placement speed', '40–60: grenade area damage and cooldown recovery', '60+: armour, evasion and maximum life']
};

const supportsForRole = {
  clear: ['Martial Tempo', 'Magnified Effect', 'Primal Armament'], impact: ['Brutality', 'Fist of War', 'Concentrated Effect'], finisher: ['Concentrated Effect', 'Controlled Destruction', 'Brutality'], support: ['Second Wind', 'Persistence'], setup: ['Magnified Effect', 'Persistence'], mobility: ['Martial Tempo', 'Blind'],
  'single target': ['Concentrated Effect', 'Primal Armament', 'Controlled Destruction'], 'damage over time': ['Chaos Infusion', 'Persistence', 'Deadly Poison'], control: ['Magnified Effect', 'Hinder'], minions: ['Minion Damage', 'Minion Life', 'Feeding Frenzy'], buff: ['Persistence', 'Ingenuity'], curse: ['Heightened Curse', 'Persistence'], area: ['Magnified Effect', 'Fire Infusion'], mark: ['Persistence', 'Heightened Curse'], spread: ['Magnified Effect', 'Persistence']
};

// Every roll has one fixed, authored guide behind it. These are reference builds,
// not a claim that the generated package is an exact copy of the guide.
const inspirationBuilds = {
  Titan: { patch: '0.5', title: 'Instant Earthquake Titan', url: 'https://exile.codex-wiki.com/builds/poe2-instant-earthquake-titan-build' },
  Warbringer: { patch: '0.1', title: 'Soul Crusher Warbringer', url: 'https://www.pathofexile.com/forum/view-thread/3759055' },
  Deadeye: { patch: '0.5', title: 'Fubgun Lightning Arrow Deadeye', url: 'https://mobalytics.gg/poe-2/builds/lightning-arrow-farmer-fubgun' },
  Pathfinder: { patch: '0.5', title: 'Poison Pathfinder Endgame', url: 'https://mobalytics.gg/poe-2/builds/poison-burst-arrow-pathfinder' },
  Amazon: { patch: '0.4', title: 'Tanky Lightning Spear Amazon', url: 'https://mobalytics.gg/poe-2/builds/tanky-lightning-spear-amazon' },
  Ritualist: { patch: '0.2', title: 'Thorns Ritualist Leveling Guide', url: 'https://mobalytics.gg/poe-2/builds/thorns-ritualist-leveling-kalltorak' },
  Infernalist: { patch: '0.5', title: 'Thy’s SSF Minion Infernalist', url: 'https://mobalytics.gg/poe-2/builds/thyworm-infernalist-leveling' },
  'Blood Mage': { patch: '0.4', title: 'Reap Blood Mage', url: 'https://mobalytics.gg/poe-2/builds/lolcohol-reap-blood-mage' },
  Lich: { patch: '0.4', title: 'Chaos DoT Lich Starter', url: 'https://mobalytics.gg/poe-2/builds/chaos-dot-lich-starter-deadrabbit' },
  Invoker: { patch: '0.4', title: 'Tempest Flurry Invoker', url: 'https://mobalytics.gg/poe-2/builds/lightning-invoker-talkativetri' },
  'Acolyte of Chayula': { patch: '0.1', title: 'Poison Flicker Strike Acolyte', url: 'https://odealo.com/articles/flicker-strike-acolyte-of-chayula-monk-poe2-build' },
  Stormweaver: { patch: '0.5', title: 'Comprehensive Spark Stormweaver', url: 'https://mobalytics.gg/poe-2/builds/ignatius-spark-stormweaver' },
  Chronomancer: { patch: '0.5', title: '100% Crit Cold Chronomancer', url: 'https://mobalytics.gg/poe-2/builds/cold-cast-on-crit-archmage-paintmaster' },
  Witchhunter: { patch: '0.5', title: 'Bullet Storm Witch Hunter', url: 'https://mobalytics.gg/poe-2/builds/kalltorak-bullet-storm-witch-hunter' },
  'Gemling Legionnaire': { patch: '0.3', title: 'Galvanic Shards Gemling Legionnaire', url: 'https://game8.co/games/Path-of-Exile-2/archives/550194' },
  Tactician: { patch: '0.5', title: 'Mercenary leveling build reference', url: 'https://mobalytics.gg/poe-2/builds/no-grenades-mercenary-leveling-build' }
};

const CURRENT_PATCH = '0.5';
const currentBuilds = builds.filter(build => inspirationBuilds[build.ascendancy]?.patch === CURRENT_PATCH);

const classFilter = document.querySelector('#classFilter');
const styleFilter = document.querySelector('#styleFilter');
const rollButton = document.querySelector('#rollButton');
const resultCard = document.querySelector('#resultCard');
const rollNumber = document.querySelector('#rollNumber');
const el = {
  crest: document.querySelector('#crest'), name: document.querySelector('#ascendancyName'), className: document.querySelector('#className'),
  note: document.querySelector('#ascendancyNote'), skills: document.querySelector('#skillsList'), supports: document.querySelector('#supportGemsList'), passives: document.querySelector('#passiveTreeList'), passiveCount: document.querySelector('#passivePointCount'), inspiration: document.querySelector('#inspirationLink'), quote: document.querySelector('#flavourText'), id: document.querySelector('#resultId')
};

const classes = [...new Set(currentBuilds.map(build => build.class))];
classes.forEach(characterClass => {
  const option = document.createElement('option');
  option.value = characterClass;
  option.textContent = characterClass;
  classFilter.append(option);
});

let count = 0;
const random = items => items[Math.floor(Math.random() * items.length)];
const pad = number => String(number).padStart(3, '0');

function getSkills(build, pool) {
  if (styleFilter.value === 'guided') return build.skills;
  const allSkills = pool.flatMap(entry => entry.skills);
  const selected = [];
  while (selected.length < 4) {
    const skill = random(allSkills);
    if (!selected.some(([name]) => name === skill[0])) selected.push(skill);
  }
  return selected;
}

function roll() {
  const candidates = classFilter.value === 'any' ? currentBuilds : currentBuilds.filter(build => build.class === classFilter.value);
  const build = random(candidates);
  const skills = getSkills(build, currentBuilds);
  count += 1;
  const seed = pad(count);
  resultCard.classList.remove('is-rolling');
  void resultCard.offsetWidth;
  resultCard.classList.add('is-rolling');
  el.crest.textContent = build.crest;
  el.crest.style.setProperty('--crest', build.color);
  el.name.textContent = build.ascendancy;
  el.className.textContent = build.class;
  el.note.textContent = build.note;
  el.skills.innerHTML = skills.map(([name, role]) => `<li>${name}<span class="skill-role">${role}</span></li>`).join('');
  el.supports.innerHTML = skills.map(([name, role]) => `<li><strong>${name}</strong><span>${(supportsForRole[role] || supportsForRole.clear).join(' · ')}</span></li>`).join('');
  el.passives.innerHTML = passivePlans[build.ascendancy].map(point => `<li>${point}</li>`).join('');
  el.passiveCount.textContent = 'about 80 points';
  const inspiration = inspirationBuilds[build.ascendancy];
  el.inspiration.href = inspiration.url;
  el.inspiration.lastChild.textContent = ` View ${inspiration.title}`;
  el.inspiration.setAttribute('aria-label', `View the ${inspiration.title} reference build`);
  el.quote.textContent = build.quote;
  el.id.textContent = `SEED · ${seed}`;
  rollNumber.textContent = seed;
}

rollButton.addEventListener('click', roll);
document.querySelector('#copyButton').addEventListener('click', async event => {
  const skillNames = [...el.skills.querySelectorAll('li')].map(item => item.childNodes[0].textContent.trim()).join(', ');
  const text = `Fateforge roll: ${el.name.textContent} (${el.className.textContent})\nSkills: ${skillNames}\nBuild inspiration: ${el.inspiration.href}`;
  try {
    await navigator.clipboard.writeText(text);
    event.currentTarget.innerHTML = '<span>✓</span> Copied';
    setTimeout(() => { event.currentTarget.innerHTML = '<span>□</span> Copy roll'; }, 1500);
  } catch { event.currentTarget.textContent = 'Copy unavailable'; }
});

roll();
