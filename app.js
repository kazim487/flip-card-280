document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.flip-card');
  const hintText = document.getElementById('hintText');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      // flip the card
      card.classList.toggle('flipped');

      // only show message when the card is now flipped (revealed)
      if (card.classList.contains('flipped')) {
        const result = card.dataset.result; // "win" or "lose"

        if (result === 'win') {
          hintText.textContent = 'YOU WON! 🎉';
          hintText.style.color = '#00d46a';
        } else {
          hintText.textContent = 'YOU LOSE 😢 Try another card!';
          hintText.style.color = '#ff2e63';
        }
      } else {
        hintText.textContent = 'Click on any card';
        hintText.style.color = '#999';
      }
    });

    // keyboard accessibility
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
});