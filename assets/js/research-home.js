(() => {
  const home = document.getElementById('research-home');
  const yearButtons = home.querySelectorAll('.research-home__year-button');
  const yearPanels = home.querySelectorAll('[data-publication-year]');

  yearButtons.forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => {
      const selectedPanel = button.getAttribute('aria-controls');

      yearButtons.forEach((yearButton) => {
        yearButton.setAttribute('aria-pressed', String(yearButton === button));
      });
      yearPanels.forEach((panel) => {
        panel.hidden = panel.id !== selectedPanel;
      });
    });
  });
})();