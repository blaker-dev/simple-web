document.querySelectorAll('figure').forEach(figure => {
    if (!figure.querySelector('img')) return;

    figure.addEventListener('click', () => {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        figure.requestFullscreen();
      }
    });
  });

