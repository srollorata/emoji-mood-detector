// Emoji Mood Detector JavaScript

class MoodDetector {
    constructor() {
        this.currentMood = null;
        this.initializeElements();
        this.bindEvents();
        this.createBackgroundEffects();
    }

    initializeElements() {
        this.body = document.body;
        this.emojiButtons = document.querySelectorAll('.emoji-btn');
        this.moodDisplay = document.querySelector('.mood-display');
        this.selectedEmoji = document.querySelector('.selected-emoji');
        this.moodText = document.querySelector('.mood-text');
        this.rainContainer = document.querySelector('.rain-container');
        this.flameContainer = document.querySelector('.flame-container');
        this.sunshineContainer = document.querySelector('.sunshine-container');
    }

    bindEvents() {
        this.emojiButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const mood = e.target.dataset.mood;
                const emoji = e.target.dataset.emoji;
                this.selectMood(mood, emoji);
            });
        });
    }

    selectMood(mood, emoji) {
        // Remove previous mood class
        this.body.className = '';
        
        // Add new mood class with animation
        setTimeout(() => {
            this.body.classList.add(mood);
            this.updateMoodDisplay(emoji, mood);
            this.createMoodEffects(mood);
        }, 100);
    }

    updateMoodDisplay(emoji, mood) {
        this.selectedEmoji.textContent = emoji;
        this.moodText.textContent = this.getMoodText(mood);
        this.moodDisplay.classList.add('show');
    }

    getMoodText(mood) {
        const moodQuotes = {
            happy: [
                'Keep smiling, the world is brighter with you!',
                'Happiness looks gorgeous on you!',
                'Spread your joy everywhere you go!',
                'Enjoy every moment, you deserve it!',
                'Let your happiness shine!'
            ],
            sad: [
                'You are stronger than you think.',
                'This too shall pass.',
                'You matter, and you are loved.',
                'It’s okay to feel sad. Brighter days are ahead.',
                'You’ve overcome so much already. Keep going!'
            ],
            angry: [
                'Take a deep breath. You’ve got this.',
                'Let your anger flow away like a river.',
                'You are in control. Peace is within reach.',
                'Channel your energy into something positive.',
                'It’s okay to feel angry. Let it out and move forward.'
            ]
        };
        const quotes = moodQuotes[mood];
        if (quotes) {
            return quotes[Math.floor(Math.random() * quotes.length)];
        }
        return mood;
    }

    createMoodEffects(mood) {
        // Clear existing effects
        this.clearEffects();
        
        // Create new effects based on mood
        switch(mood) {
            case 'happy':
                this.createSunshineEffect();
                break;
            case 'sad':
                this.createRainEffect();
                break;
            case 'angry':
                this.createFlameEffect();
                break;
        }
    }

    createSunshineEffect() {
        for (let i = 0; i < 20; i++) {
            const sunshine = document.createElement('div');
            sunshine.className = 'sunshine';
            sunshine.style.left = Math.random() * 100 + '%';
            sunshine.style.top = Math.random() * 100 + '%';
            sunshine.style.animationDelay = Math.random() * 2 + 's';
            sunshine.style.animationDuration = (Math.random() * 2 + 1) + 's';
            this.sunshineContainer.appendChild(sunshine);
        }
    }

    createRainEffect() {
        for (let i = 0; i < 50; i++) {
            const rain = document.createElement('div');
            rain.className = 'rain';
            rain.style.left = Math.random() * 100 + '%';
            rain.style.animationDelay = Math.random() * 2 + 's';
            rain.style.animationDuration = (Math.random() * 0.5 + 0.5) + 's';
            this.rainContainer.appendChild(rain);
        }
    }

    createFlameEffect() {
        for (let i = 0; i < 30; i++) {
            const flame = document.createElement('div');
            flame.className = 'flame';
            flame.style.left = Math.random() * 100 + '%';
            flame.style.top = Math.random() * 100 + '%';
            flame.style.animationDelay = Math.random() * 1 + 's';
            flame.style.animationDuration = (Math.random() * 0.5 + 0.3) + 's';
            this.flameContainer.appendChild(flame);
        }
    }

    clearEffects() {
        this.rainContainer.innerHTML = '';
        this.flameContainer.innerHTML = '';
        this.sunshineContainer.innerHTML = '';
    }

    createBackgroundEffects() {
        // This method can be used to add any initial background effects
        // Currently, effects are created dynamically when mood is selected
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MoodDetector();
});

// Add some fun interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to emoji buttons
    const emojiButtons = document.querySelectorAll('.emoji-btn');
    
    emojiButtons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'scale(1.3) rotate(10deg)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Add click animation
    emojiButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.style.transform = 'scale(0.8)';
            setTimeout(() => {
                button.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 150);
            }, 100);
        });
    });
});
