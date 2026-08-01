const stage = document.getElementById('stage');
  document.querySelector('.choice-random').addEventListener('click', () => {
    stage.classList.remove('is-frame-17');
    stage.classList.remove('is-state-1');
    stage.classList.add('is-frame-15');
  });
  document.querySelector('.choice-tangled').addEventListener('click', () => {
    stage.classList.remove('is-frame-17');
    stage.classList.remove('is-state-1');
    stage.classList.remove('is-frame-15');
  });
  document.querySelector('.choice-good').addEventListener('click', () => {
    stage.classList.remove('is-frame-17');
    stage.classList.add('is-state-1');
  });
  document.querySelector('.pick-button').addEventListener('click', () => {
    stage.classList.remove('is-state-1');
    stage.classList.remove('is-retry');
    stage.classList.add('is-frame-17');
  });
  document.querySelector('.retry-button').addEventListener('click', () => {
    stage.classList.remove('is-retry-choice-1');
    stage.classList.remove('is-retry-choice-2');
    stage.classList.remove('is-retry-choice-3');
    stage.classList.add('is-retry');
  });
  document.querySelector('.retry-choice-middle').addEventListener('click', () => {
    stage.classList.remove('is-retry-choice-1');
    stage.classList.remove('is-retry-choice-3');
    stage.classList.add('is-retry-choice-2');
  });
  document.querySelector('.retry-choice-good').addEventListener('click', () => {
    stage.classList.remove('is-retry-choice-1');
    stage.classList.remove('is-retry-choice-2');
    stage.classList.add('is-retry-choice-3');
  });
  document.querySelector('.retry-choice-random').addEventListener('click', () => {
    stage.classList.remove('is-retry-choice-2');
    stage.classList.remove('is-retry-choice-3');
    stage.classList.add('is-retry-choice-1');
  });
  document.querySelector('.retry-again-button').addEventListener('click', () => {
    stage.classList.remove('is-share-sheet');
    stage.classList.add('is-salad-result');
  });
  document.querySelector('.share-button').addEventListener('click', () => {
    stage.classList.add('is-share-sheet');
  });
  document.querySelector('.bbq-share-button').addEventListener('click', () => {
    stage.classList.add('is-share-sheet');
  });
  document.querySelector('.back-button').addEventListener('click', () => {
    stage.className = 'stage';
  });
