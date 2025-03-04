const appendLetter = (text, words, index) => {
  let letterIndex = 0;
  const intervalId = setInterval(() => {
    letterIndex++;
    const word = words[index % words.length];
    text.innerText = word.slice(0, letterIndex);
    if (text.innerText.length >= word.length) {
      removeLetter(text, words, index);
      clearInterval(intervalId);
    }
  }, 600);
};

const removeLetter = (text, words, index) => {
  const intervalId = setInterval(() => {
    const word = text.innerText;
    text.innerText = word.slice(0, -1);
    if (text.innerText.length === 0) {
      index++;
      appendLetter(text, words, index);
      clearInterval(intervalId);
    }
  }, 600);
};

const main = () => {
  const words = ['developer', 'hustler', 'us'];
  const text = document.querySelector('span');
  text.style.borderRight = '2px solid olive';
  let index = 0;

  appendLetter(text, words, index);
};

window.onload = main;