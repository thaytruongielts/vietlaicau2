const quizContainer = document.getElementById('ieltsQuiz');
const nextBtn = document.getElementById('nextBtn');
const checkBtn = document.getElementById('checkBtn');
const progressBar = document.getElementById('progressBar');
const resultSummary = document.getElementById('resultSummary');

const questions = [
    {
        question: "1. She said to him: 'You are a good boy.'",
        answer: "She told him that he was a good boy.",
        hint: "She told him..."
    },
    {
        question: "2. People say that he is a talented artist.",
        answer: "He is said to be a talented artist.",
        hint: "He is said..."
    },
    {
        question: "3. 'Where are you going?' he asked me.",
        answer: "He asked me where I was going.",
        hint: "He asked me..."
    },
    {
        question: "4. I haven't seen her for two years.",
        answer: "The last time I saw her was two years ago.",
        hint: "The last time..."
    },
    {
        question: "5. It's necessary for you to clean your room.",
        answer: "You must clean your room.",
        hint: "You must..."
    },
    {
        question: "6. Despite the heavy rain, they went on a picnic.",
        answer: "Although it rained heavily, they went on a picnic.",
        hint: "Although it..."
    },
    {
        question: "7. He is too young to drive a car.",
        answer: "He is not old enough to drive a car.",
        hint: "He is not..."
    },
    {
        question: "8. He went to bed early so that he could wake up early.",
        answer: "He went to bed early in order to wake up early.",
        hint: "He went to..."
    },
    {
        question: "9. I wish I could fly.",
        answer: "I wish I were able to fly.",
        hint: "I wish I..."
    },
    {
        question: "10. He is very good at playing football.",
        answer: "He plays football very well.",
        hint: "He plays..."
    },
    {
        question: "11. My father has just repaired my bicycle.",
        answer: "My bicycle has just been repaired by my father.",
        hint: "My bicycle..."
    },
    {
        question: "12. They believe that she is innocent.",
        answer: "She is believed to be innocent.",
        hint: "She is..."
    },
    {
        question: "13. The test was so difficult that we couldn't finish it.",
        answer: "It was such a difficult test that we couldn't finish it.",
        hint: "It was such..."
    },
    {
        question: "14. She started learning English five years ago.",
        answer: "She has been learning English for five years.",
        hint: "She has been..."
    },
    {
        question: "15. 'Don't touch the wire,' he said to the children.",
        answer: "He told the children not to touch the wire.",
        hint: "He told the..."
    },
    {
        question: "16. I'd rather you didn't smoke here.",
        answer: "I'd prefer it if you didn't smoke here.",
        hint: "I'd prefer..."
    },
    {
        question: "17. The house is too expensive for us to buy.",
        answer: "We are not rich enough to buy the house.",
        hint: "We are not..."
    },
    {
        question: "18. He couldn't go to school because of his sickness.",
        answer: "Because he was sick, he couldn't go to school.",
        hint: "Because he..."
    },
    {
        question: "19. The last time I saw him was ten days ago.",
        answer: "I haven't seen him for ten days.",
        hint: "I haven't..."
    },
    {
        question: "20. The boys are too young to watch this film.",
        answer: "The boys are not old enough to watch this film.",
        hint: "The boys are..."
    },
    {
        question: "21. It is a four-hour flight from Ho Chi Minh City to Hanoi.",
        answer: "It takes four hours to fly from Ho Chi Minh City to Hanoi.",
        hint: "It takes..."
    },
    {
        question: "22. I can't afford to buy that car.",
        answer: "The car is too expensive for me to buy.",
        hint: "The car is..."
    },
    {
        question: "23. It started to rain two hours ago.",
        answer: "It has been raining for two hours.",
        hint: "It has been..."
    },
    {
        question: "24. Despite his poverty, he is honest.",
        answer: "Although he is poor, he is honest.",
        hint: "Although he..."
    },
    {
        question: "25. I am not good at playing basketball.",
        answer: "I wish I were good at playing basketball.",
        hint: "I wish I..."
    },
    {
        question: "26. He is a careful driver.",
        answer: "He drives carefully.",
        hint: "He drives..."
    },
    {
        question: "27. She wasn't allowed to go out.",
        answer: "She was not permitted to go out.",
        hint: "She was not..."
    },
    {
        question: "28. I regret not studying harder for the test.",
        answer: "I wish I had studied harder for the test.",
        hint: "I wish I..."
    },
    {
        question: "29. The building was so high that we couldn't reach the top.",
        answer: "It was such a high building that we couldn't reach the top.",
        hint: "It was such..."
    },
    {
        question: "30. The manager said, 'I'll call you tomorrow.'",
        answer: "The manager said he would call me the next day.",
        hint: "The manager said..."
    },
    {
        question: "31. Smoking is not good for your health.",
        answer: "It is not good for your health to smoke.",
        hint: "It is not..."
    },
    {
        question: "32. I am not as tall as my brother.",
        answer: "My brother is taller than I am.",
        hint: "My brother..."
    },
    {
        question: "33. The girl is wearing a beautiful dress.",
        answer: "What a beautiful dress the girl is wearing!",
        hint: "What a..."
    },
    {
        question: "34. She is a very good cook.",
        answer: "She cooks very well.",
        hint: "She cooks..."
    },
    {
        question: "35. It's a pity that he is not here.",
        answer: "I wish he were here.",
        hint: "I wish he..."
    },
    {
        question: "36. I have never eaten such a delicious meal.",
        answer: "This is the most delicious meal I have ever eaten.",
        hint: "This is the..."
    },
    {
        question: "37. He failed the exam because he was lazy.",
        answer: "He was so lazy that he failed the exam.",
        hint: "He was so..."
    },
    {
        question: "38. The weather was too bad to go out.",
        answer: "It was such bad weather that we couldn't go out.",
        hint: "It was such..."
    },
    {
        question: "39. He has a lot of money, but he is not happy.",
        answer: "Despite having a lot of money, he is not happy.",
        hint: "Despite having..."
    },
    {
        question: "40. This is the first time I have been to Ha Long Bay.",
        answer: "I have never been to Ha Long Bay before.",
        hint: "I have never..."
    },
    {
        question: "41. You should not tell anyone about this.",
        answer: "You ought not to tell anyone about this.",
        hint: "You ought..."
    },
    {
        question: "42. They will build a new school next year.",
        answer: "A new school will be built next year.",
        hint: "A new school..."
    },
    {
        question: "43. He is too short to be a basketball player.",
        answer: "He is not tall enough to be a basketball player.",
        hint: "He is not..."
    },
    {
        question: "44. I started working here in 2010.",
        answer: "I have been working here since 2010.",
        hint: "I have been..."
    },
    {
        question: "45. I can't sing as well as you can.",
        answer: "You can sing better than I can.",
        hint: "You can sing..."
    },
    {
        question: "46. He is a slow writer.",
        answer: "He writes slowly.",
        hint: "He writes..."
    },
    {
        question: "47. The book is not worth reading.",
        answer: "It is not a good idea to read the book.",
        hint: "It is not..."
    },
    {
        question: "48. 'What's the time?' he asked.",
        answer: "He asked what the time was.",
        hint: "He asked what..."
    },
    {
        question: "49. He prefers watching films to reading books.",
        answer: "He would rather watch films than read books.",
        hint: "He would rather..."
    },
    {
        question: "50. She is the most beautiful girl I have ever met.",
        answer: "I have never met a more beautiful girl than her.",
        hint: "I have never..."
    }
];

let currentSlide = 0;
let totalCorrectAnswers = 0;

function createQuiz(questions) {
    questions.forEach((q, index) => {
        const slide = document.createElement('div');
        slide.classList.add('slide');
        if (index === 0) {
            slide.classList.add('active');
        }

        const questionText = document.createElement('p');
        questionText.classList.add('question-text');
        questionText.textContent = q.question;

        const answerInput = document.createElement('input');
        answerInput.type = 'text';
        answerInput.classList.add('answer-input');
        answerInput.placeholder = 'Write your answer here...';
        answerInput.value = q.hint; // Set hint as initial value

        const resultDiv = document.createElement('div');
        resultDiv.classList.add('result');

        slide.appendChild(questionText);
        slide.appendChild(answerInput);
        slide.appendChild(resultDiv);
        quizContainer.appendChild(slide);
    });
}

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
    currentSlide = index;
    nextBtn.disabled = true;
    checkBtn.style.display = 'block';
    updateUI();
}

function checkAnswer() {
    const currentSlideElement = document.querySelector('.slide.active');
    const answerInput = currentSlideElement.querySelector('.answer-input');
    const resultDiv = currentSlideElement.querySelector('.result');
    const userAnswer = answerInput.value.trim().toLowerCase();
    const correctAnswer = questions[currentSlide].answer.trim().toLowerCase();
    
    // Normalize and compare
    const normalize = (str) => str.replace(/[^a-z0-9]/g, '').replace(/\s+/g, ' ');
    const normalizedUserAnswer = normalize(userAnswer);
    const normalizedCorrectAnswer = normalize(correctAnswer);

    if (normalizedUserAnswer === normalizedCorrectAnswer) {
        resultDiv.textContent = 'Correct!';
        resultDiv.classList.add('correct');
        resultDiv.classList.remove('incorrect');
        totalCorrectAnswers++;
    } else {
        resultDiv.textContent = 'Incorrect.';
        resultDiv.classList.add('incorrect');
        resultDiv.classList.remove('correct');
        const correctAnswerText = document.createElement('div');
        correctAnswerText.classList.add('correct-answer-text');
        correctAnswerText.textContent = `Correct answer: ${questions[currentSlide].answer}`;
        resultDiv.appendChild(correctAnswerText);
    }

    answerInput.disabled = true; // Disable input after checking
    nextBtn.disabled = false; // Enable next button regardless of the answer
}

function updateUI() {
    const totalSlides = questions.length;
    const progress = (currentSlide / totalSlides) * 100;
    progressBar.style.width = `${progress}%`;
}

nextBtn.addEventListener('click', () => {
    if (currentSlide < questions.length - 1) {
        showSlide(currentSlide + 1);
    } else {
        quizContainer.style.display = 'none';
        checkBtn.style.display = 'none';
        nextBtn.style.display = 'none';
        resultSummary.style.display = 'block';
        resultSummary.innerHTML = `
            <h2>Your Result</h2>
            <p>You have completed the quiz!</p>
            <p>Correct answers: <b>${totalCorrectAnswers} / ${questions.length}</b></p>
        `;
    }
});

checkBtn.addEventListener('click', checkAnswer);

createQuiz(questions);
updateUI();