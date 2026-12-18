// Enhance the generated pages in place. The Markdown tables remain usable without scripts.
(() => {
  'use strict';
  const one = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  };
  const button = (text, callback, cls = '') => {
    const b = make('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', callback);
    return b;
  };
  const mem = new Map();
  const prefix = 'awareness-playbook:';
  const load = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback; }
    catch { return mem.get(key) ?? fallback; }
  };
  const save = (key, value) => {
    mem.set(key, value);
    try { localStorage.setItem(prefix + key, JSON.stringify(value)); }
    catch { notify('Browser storage unavailable. Changes will last until you leave this page.'); }
  };
  let messageTimer;
  function notify(message) {
    clearTimeout(messageTimer);
    one('.notice').textContent = message;
    messageTimer = setTimeout(() => { one('.notice').textContent = ''; }, 2600);
  }

  const reader = one('.reader');
  const path = reader?.dataset.page;
  const guides = new Map(all('#library [data-guide]').map(el => [el.dataset.guide, el]));
  const getSet = key => new Set(load(key, []).filter(item => guides.has(item)));
  const saveControl = one('.save-action');
  const complete = one('.complete');
  const start = one('#start');
  const toggle = (key, url) => {
    const items = getSet(key);
    if (items.has(url)) items.delete(url);
    else items.add(url);
    save(key, [...items]);
    refresh();
    return items.has(url);
  };
  function state(control, on, text) {
    if (!control) return;
    control.setAttribute('aria-pressed', String(on));
    control.setAttribute('aria-label', text);
    control.title = text;
    one('span', control).textContent = text;
  }
  function refresh() {
    const saved = getSet('saved'), read = getSet('read');
    state(saveControl, saved.has(path), saved.has(path) ? 'Saved' : 'Save');
    state(complete, read.has(path), read.has(path) ? 'Read' : 'Mark as read');
    all('[data-guide]').forEach(a => {
      a.classList.toggle('read', read.has(a.dataset.guide));
      if (a.dataset.guide === path) a.setAttribute('aria-current','page');
    });
    all('[data-total]').forEach(label => {
      label.textContent = read.size + ' of ' + guides.size + ' guides read';
      label.nextElementSibling.value = read.size;
    });
    one('.saved-trigger').classList.toggle('has-saves', saved.size > 0);
    one('.no-saves').hidden = saved.size > 0;
    const list = one('#saved-list');
    list.replaceChildren();
    for (const url of [...saved].reverse()) {
      const row = make('div'), a = guides.get(url).cloneNode(true);
      const remove = button('×', () => {
        toggle('saved', url);
        (one('button', list) || one('#saved [data-close]')).focus();
      }, 'round');
      remove.setAttribute('aria-label','Remove ' + a.textContent.trim() + ' from saved guides');
      row.append(a,remove);
      list.append(row);
    }
    const recent = load('recent', '');
    if (start && guides.has(recent)) {
      const ids = [...guides.keys()], i = ids.indexOf(recent);
      const target = [...ids.slice(i), ...ids.slice(0,i)].find(key => !read.has(key));
      start.href = guides.get(target || ids[0]).href;
      start.title = guides.get(target || ids[0]).textContent.trim();
      one('span', start).textContent = target ? 'Continue reading' : 'Read again';
    }
  }
  if (path) save('recent', path);
  refresh();
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', e => { if (e.key?.startsWith(prefix)) refresh(); });
  saveControl?.addEventListener('click', () => notify(toggle('saved', path) ? 'Guide saved in this browser' : 'Removed from saved guides'));
  complete?.addEventListener('click', () => notify(toggle('read', path) ? 'Guide marked as read' : 'Guide marked as unread'));
  one('.to-top')?.addEventListener('click', () => window.scrollTo(0,0));
  one('[data-print]')?.addEventListener('click', () => window.print());

  for (const trigger of all('[data-open]')) {
    trigger.addEventListener('click', () => {
      const panel = document.getElementById(trigger.dataset.open);
      panel.showModal();
      const current = one('[aria-current=page]',panel);
      if (current) current.scrollIntoView({block:'nearest',behavior:'instant'});
    });
  }
  for (const panel of all('.panel')) {
    panel.addEventListener('click', e => {
      if (e.target.closest('a,[data-close]') || e.clientX < panel.getBoundingClientRect().left) panel.close();
    });
  }
  const query = one('[data-md-component="search-query"]');
  function search() {
    if (!one('#__search').checked) one('#__search').click();
    query.focus();
  }
  one('.search-toggle').addEventListener('click', search);
  query.tabIndex = -1;
  document.addEventListener('keydown', e => {
    if (one('dialog[open]') || e.target.matches('input,textarea,select,[contenteditable]')) return;
    if (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      search();
    }
  });
  // Preserve existing links into individual chapters, including the Templates shortcut.
  const cards = one('#chapter-cards');
  function revealChapter() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.classList.contains('chapter-card')) return;
    target.open = true;
    requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }
  if (cards) {
    function layout(view) {
      cards.classList.toggle('rows', view === 'list');
      all('[data-layout]').forEach(b => b.setAttribute('aria-pressed', b.dataset.layout === view));
    }
    layout(load('layout','grid'));
    all('[data-layout]').forEach(b => b.addEventListener('click', () => {
      layout(b.dataset.layout);
      save('layout', b.dataset.layout);
    }));
    revealChapter();
    window.addEventListener('hashchange', revealChapter);
    all('a[href$="#toolkit"]').forEach(a => a.addEventListener('click', () => {
      if (location.hash === '#toolkit') revealChapter();
    }));
  }
  if (reader) {
    const anchors = all('.page-index a');
    const sections = anchors.map(a => document.getElementById(a.hash.slice(1)));
    let queued = false;
    function scrollState() {
      queued = false;
      const extent = document.documentElement.scrollHeight - innerHeight;
      one('.read-line').style.setProperty('--fraction',extent > 0 ? Math.min(1,Math.max(0,scrollY/extent)) : 1);
      const current = sections.filter(heading => heading && heading.getBoundingClientRect().top < 145).pop();
      anchors.forEach((a,i) => a.classList.toggle('current',!!current && current === sections[i]));
    }
    function repaint() {
      if (!queued) { queued=true; requestAnimationFrame(scrollState); }
    }
    addEventListener('scroll',repaint,{passive:true});
    addEventListener('resize',repaint);
    new ResizeObserver(repaint).observe(reader);
    repaint();
  }

  const table = one('.prose table,.cycle table');
  const rows = table ? [...table.tBodies[0].rows] : [];
  const wrapper = () => table.closest('.md-typeset__scrollwrap') || table;
  const rowText = row => [...row.cells].map(cell => cell.textContent.trim());
  // Select one cycle stage or roadmap phase, retaining the source table for printing.
  function explorer(cycle) {
    const box = make('div','explorer');
    const controls = make('div','chooser');
    controls.setAttribute('role','group');
    controls.setAttribute('aria-label', cycle ? 'Program stages' : 'Roadmap phases');
    const panel = make('div','stage');
    panel.setAttribute('aria-live','polite');
    function show(i) {
      [...controls.children].forEach((b,j) => b.setAttribute('aria-pressed',i===j));
      const [name,a,b,c] = rowText(rows[i]);
      panel.replaceChildren();
      if (cycle) {
        panel.append(make('h3',null,a),make('p',null,b));
        const link=one('a',rows[i]).cloneNode(true);
        link.textContent = 'Open guide →';
        panel.append(link);
      } else {
        panel.append(make('small','ordinal',a),make('h3',null,name),make('p',null,b),
          make('strong',null,'Key deliverables'),make('p',null,c));
      }
    }
    rows.forEach((row,i) => {
      controls.append(button(cycle ? rowText(row)[0] : 'Phase ' + (i+1), () => show(i)));
    });
    box.append(controls,panel);
    const source = wrapper();
    const expand = button('Show full table', () => {
      const hide = source.classList.toggle('source-hidden');
      expand.textContent = hide ? 'Show full table' : 'Hide full table';
      expand.setAttribute('aria-expanded',!hide);
    }, 'text-link');
    expand.setAttribute('aria-expanded','false');
    box.append(expand);
    show(0);
    source.before(box);
    source.classList.add('source-hidden');
  }
  if (rows.length && (cards || path === 'plan/roadmap/')) explorer(!!cards);

  if (path === 'operate/annual-calendar/') {
    const options = make('div','chooser quarters');
    ['All months','Q1','Q2','Q3','Q4'].forEach((name,i) => {
      const b = button(name, () => {
        rows.forEach((r,j) => r.classList.toggle('filtered-out', !!i && Math.floor(j/3)+1 !== i));
        [...options.children].forEach(opt => opt.setAttribute('aria-pressed',opt===b));
      });
      b.setAttribute('aria-pressed', !i);
      options.append(b);
    });
    wrapper().before(options);
  }
  if (path === 'reference/glossary/' || path === 'measure/metrics/') {
    const tools = make('div','table-filter');
    const field = make('input');
    field.type='search';
    field.placeholder=path.startsWith('reference') ? 'Find a term or definition' : 'Filter metrics or categories';
    field.setAttribute('aria-label',field.placeholder);
    const info=make('span');
    info.setAttribute('role','status');
    field.addEventListener('input', () => {
      const text = field.value.trim().toLowerCase();
      let total=0;
      for (const r of rows) {
        const match=r.textContent.toLowerCase().includes(text);
        r.classList.toggle('filtered-out',!match);
        if (match) total++;
      }
      info.textContent=total ? total + ' of ' + rows.length : 'No matches';
    });
    tools.append(field,info);
    wrapper().before(tools);
  }

  function meter(label,max,resetFn) {
    const box = make('div','meter');
    const status = make('span');
    status.setAttribute('role','status');
    const progress = make('progress');
    progress.max=max;
    progress.setAttribute('aria-label',label);
    const reset = button('Reset', () => {
      if (confirm('Clear the saved answers for this ' + label + '?')) resetFn();
    }, 'text-link');
    box.append(status,reset,progress);
    return {box, update(n, text) {
      progress.value=n;
      status.textContent=text;
      reset.disabled=!n;
    }};
  }
  if (path === 'toolkit/simulation-checklist/') {
    const checked = new Set(load('checklist',[]));
    const meterUI = meter('checklist',rows.length, () => {
      checks.forEach(input => {input.checked=false;});
      update();
    });
    const checks = rows.map(row => {
      const input=make('input');
      const name=rowText(row)[0];
      input.type='checkbox';
      input.checked=checked.has(name);
      input.setAttribute('aria-label',name);
      input.addEventListener('change', update);
      row.cells[2].append(input);
      return input;
    });
    function update() {
      const done = checks.filter(check => check.checked).map(check => check.getAttribute('aria-label'));
      meterUI.update(done.length,done.length + ' of ' + rows.length + ' items checked');
      save('checklist',done);
    }
    wrapper().before(meterUI.box);
    wrapper().after(make('p','local-note','Checks stay in this browser. Print a copy before resetting for another wave.'));
    update();
  }

  if (path === 'foundations/maturity/') {
    const dimensions = [
      ['Executive sponsorship','business-case/leadership-case/'],
      ['Dedicated resources','plan/budget/'],
      ['Policy coverage','foundations/governance/'],
      ['Content relevance','design/curriculum/'],
      ['Simulation maturity','operate/phishing-simulation/'],
      ['Reporting channel','operate/reporting-culture/'],
      ['Metrics and data','measure/metrics/'],
      ['Culture and champions','operate/champions/'],
      ['Security operations integration','operate/operating-model/']
    ];
    const widget = make('section','assessment');
    let scores = load('maturity',{});
    const meterUI = meter('assessment',dimensions.length, () => {scores={};update();});
    const feedback = make('div','feedback');
    feedback.setAttribute('aria-live','polite');
    widget.append(make('h3',null,'Program self-assessment'),make('p','local-note','Rate each area using the five levels above. Your ratings stay in this browser.'),meterUI.box);
    const fields = dimensions.map(([name],i) => {
      const line = make('label','rating');
      const select = make('select');
      select.add(new Option('Select a level',''));
      rows.forEach((row,k) => select.add(new Option(rowText(row)[0], k+1)));
      select.onchange=() => {
        if (select.value) scores[name]=Number(select.value);
        else delete scores[name];
        update();
      };
      line.append(make('span',null,name),select);
      widget.append(line);
      return select;
    });
    widget.append(feedback);
    function update() {
      const rated = dimensions.filter(([name]) => scores[name]>=1 && scores[name]<=5);
      fields.forEach((field,i) => {field.value=scores[dimensions[i][0]] || '';});
      meterUI.update(rated.length,rated.length + ' of ' + dimensions.length + ' areas rated');
      feedback.replaceChildren();
      if (rated.length === dimensions.length) {
        const min = Math.min(...rated.map(([name])=>scores[name]));
        if (min===5) {
          feedback.append(make('strong',null,'All nine areas at level 5'),make('p',null,'Review your ratings with the steering committee and compare them with incident trends.'));
        } else {
          feedback.append(make('strong',null,'Lowest rating · Level ' + min),make('p',null,'Start with these areas and review your priorities with the steering committee.'));
          for (const [name,url] of rated.filter(([name]) => scores[name]===min)) {
            const a=make('a',null,name+' →');
            a.href=guides.get(url).href;
            feedback.append(a);
          }
        }
      }
      save('maturity',scores);
    }
    one('#assessing-the-current-level').nextElementSibling.after(widget);
    update();
  }

  if (path?.startsWith('toolkit/')) {
    const prose=one('.prose');
    const copy=one('.copy-text');
    one('.actions').prepend(copy);
    copy.addEventListener('click',async () => {
      const lines = all('h1,h2,h3,p,li,tr',prose)
        .filter(el => !el.closest('.meter,.local-note'))
        .map(el => {
          if (el.tagName !== 'TR') return el.textContent.trim();
          const values=rowText(el);
          const check=one('[type=checkbox]',el);
          if(check) values[2]=check.checked ? '[x]' : '[ ]';
          return values.join('\t');
        });
      try {
        await navigator.clipboard.writeText(lines.join('\n\n'));
        notify('Template copied');
      } catch {
        const selection=window.getSelection();
        selection.selectAllChildren(prose);
        notify('Template selected. Use your device’s Copy command.');
      }
    });
  }
})();
