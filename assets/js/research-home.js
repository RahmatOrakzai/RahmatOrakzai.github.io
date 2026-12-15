(() => {
  const home = document.getElementById('research-home');
  const yearButtons = home.querySelectorAll('.year');
  const yearPanels = home.querySelectorAll('[data-publication-year]');

  const showSelected = home.querySelector('.show-selected');
  home.querySelectorAll('.year, .show-selected').forEach((button) => {
    button.disabled = false;
    button.addEventListener('click', () => {
      const selectedPanel = button.getAttribute('aria-controls');

      if (showSelected) showSelected.hidden = button === showSelected;
      yearButtons.forEach((yearButton) => {
        yearButton.setAttribute('aria-pressed', String(yearButton === button));
      });
      yearPanels.forEach((panel) => {
        panel.hidden = panel.id !== selectedPanel;
      });
    });
  });
})();
