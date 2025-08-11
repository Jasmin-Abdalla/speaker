 const textArea = document.querySelector('.text-area');
        const speaker = document.querySelector('.speak-btn');
        const stop = document.querySelector('.stop-btn');

        // مثال بسيط للتشغيل
        let utterance;
        speaker.addEventListener('click', () => {
            utterance = new SpeechSynthesisUtterance(textArea.value);
            speechSynthesis.speak(utterance);
        });

        stop.addEventListener('click', () => {
            speechSynthesis.cancel();
        });