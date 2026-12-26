(() => {
  const guest = document.body.hasAttribute('data-guest');
  const cover = document.querySelector('#cover');
  const letter = document.querySelector('article');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (guest) {
    addEventListener('hashchange', () => location.reload());
    const data = Invites.parse(location.hash);
    if (!data) {
      cover.hidden = true;
      document.querySelector('#invalid').hidden = false;
      return;
    }
    const date = new Date(data.date).toLocaleDateString('ru-RU', {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
    });
    letter.querySelector('.date').textContent = date + ' · ' + data.time;
    letter.querySelector('#place').textContent = data.place;
    const note = letter.querySelector('#note');
    note.textContent = data.note || 'Приглашаю тебя на мой день рождения!';
    letter.querySelector('#address').onclick = async () => {
      letter.querySelector('[role=status]').textContent = await Invites.copy(data.place)
        ? 'Адрес скопирован' : 'Выдели адрес и скопируй его вручную.';
    };
  }
  cover.innerHTML = `
    <button class="open" aria-label="Открыть ${guest ? 'приглашение от Адель' : 'поздравление для Адель'}">
      <span class="envelope" aria-hidden="true">
        <span class="liner"></span>
        <span class="insert"><span class="star"></span><span class="script">С днём<br>рождения</span></span>
        <span class="pocket paper"></span>
        <span class="fold"><span class="bottom paper"></span></span>
        <span class="lid">
          <span class="face paper">
            <span class="star"></span>
            <span class="script">${guest ? 'Мой день<br>рождения' : 'Сегодня<br>особенный<br>день'}</span>
            <span class="recipient">${guest ? 'От Адель' : 'Адель'}</span>
            <i class="divider"></i>
          </span>
          <span class="reverse"></span>
        </span>
        <span class="seal"><img alt="" src="seal.webp"><span class="shine"></span></span>
        <span class="star tail"></span>
      </span>
      <span class="instruction">Открыть послание</span>
    </button>`;
  const button = cover.querySelector('button');
  const envelope = cover.querySelector('.envelope');
  const reset = () => {
    envelope.style.removeProperty('--rx');
    envelope.style.removeProperty('--ry');
  };
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    button.addEventListener('pointermove', e => {
      if (reduce.matches || button.disabled) return;
      const rect = button.getBoundingClientRect();
      envelope.style.setProperty('--rx', (0.5 - (e.clientY - rect.top) / rect.height) * 7 + 'deg');
      envelope.style.setProperty('--ry', ((e.clientX - rect.left) / rect.width - .5) * 9 + 'deg');
    });
    button.addEventListener('pointerleave', reset);
  }
  button.onclick = () => {
    button.disabled = true;
    reset();
    cover.classList.add('opening');
    setTimeout(() => {
      cover.hidden = true;
      letter.hidden = false;
      letter.focus({preventScroll:true});
      window.scrollTo(0,0);
    }, reduce.matches ? 0 : 1510);
  };
  if (guest) letter.querySelector('.close').onclick = () => {
    letter.hidden = true;
    cover.classList.remove('opening');
    cover.hidden = button.disabled = false;
    button.focus({preventScroll:true});
    window.scrollTo(0,0);
  };
})();


