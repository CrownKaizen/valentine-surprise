
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('Happy Valentine\'s Day').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300); // 1000ms delay
      }
    }

    appendTitle();

    // Valentine's Envelope functionality for 3 envelopes
    const messages = [
      "I didn't plan to make this too grand, but I wanted you to have something that feels warm-just like the way you make my days feel lighter.\n\n-Alyzza^^",
      "Thank you for being someone I can talk to, laugh with, and miss a little more than I expected to.\n\n-Alyzza^^", 
      "No pressure, no expectations-just a small reminder that you're appreciated.\n\n-Alyzza^^"
    ];

    // Handle each envelope separately
    for (let i = 1; i <= 3; i++) {
      const envelope = document.getElementById(`valentineEnvelope${i}`);
      const messageElement = envelope.querySelector('.envelope-message');
      let isOpen = false;

      envelope.addEventListener('click', function() {
        if (!isOpen) {
          // Open the envelope
          envelope.classList.add('opened');
          messageElement.innerHTML = messages[i - 1].replace(/\n/g, '<br>');
          isOpen = true;
        } else {
          // Close the envelope
          envelope.classList.remove('opened');
          messageElement.textContent = "Click me!";
          isOpen = false;
        }
      });
    }

    clearTimeout(c);
  }, 1000);
};