(() => {
  const library = document.querySelector('.bibliography');
  const filters = library.querySelector('.paper-filters');
  const search = filters.querySelector('input[type="search"]');
  const type = filters.querySelector('select');
  const selected = filters.querySelector('input[type="checkbox"]');
  const clear = filters.querySelector('button');
  const status = filters.querySelector('[role="status"]');
  const years = library.querySelectorAll('.year');
  const groups = library.querySelectorAll('.paper-group');
  const papers = Array.from(library.querySelectorAll('.paper'), (element) => ({
    element,
    text: element.textContent.toLowerCase().replace(/\s+/g, ' '),
  }));
  let year = '';

  function update() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const { element, text } of papers) {
      element.hidden = (year && element.parentElement.dataset.year !== year)
        || (type.value && element.dataset.kind !== type.value)
        || (selected.checked && !element.hasAttribute('data-selected'))
        || !text.includes(query);
      if (!element.hidden) count++;
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('.paper:not([hidden])');
    }
    for (const button of years) {
      button.setAttribute('aria-pressed', String(button.dataset.year === year));
    }
    const result = count === 1 ? '1 publication' : count + ' publications';
    status.textContent = year ? result + ' in ' + year : result;
    clear.hidden = !(year || query || type.value || selected.checked);
  }

  for (const button of years) {
    button.disabled = false;
    button.addEventListener('click', () => {
      year = year === button.dataset.year ? '' : button.dataset.year;
      update();
    });
  }
  filters.addEventListener('input', update);
  clear.addEventListener('click', () => {
    search.value = '';
    type.value = '';
    selected.checked = false;
    year = '';
    update();
    search.focus();
  });
  filters.hidden = false;
  update();
})();
