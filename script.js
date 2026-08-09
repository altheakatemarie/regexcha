const regexChallenges = [

    {
      pattern: /^[A-Z]{3}\d{2}$/,
  
      display:
        "/^[A-Z]{3}\\d{2}$/",
  
      hint:
        "It must contain exactly 3 uppercase letters followed by exactly 2 digits.",
  
      example:
        "ABC12"
    },
  
  
    {
      pattern:
        /^[a-z]{5,8}$/,
  
      display:
        "/^[a-z]{5,8}$/",
  
      hint:
        "It must contain only lowercase letters and must be 5 to 8 characters long.",
  
      example:
        "hello"
    },
  
  
    {
      pattern:
        /^\d{4}-\d{2}-\d{2}$/,
  
      display:
        "/^\\d{4}-\\d{2}-\\d{2}$/",
  
      hint:
        "It must follow the YYYY-MM-DD format.",
  
      example:
        "2026-08-07"
    },
  
  
    {
      pattern:
        /^[A-Z][a-z]{2,9}$/,
  
      display:
        "/^[A-Z][a-z]{2,9}$/",
  
      hint:
        "It must start with 1 uppercase letter followed by 2 to 9 lowercase letters.",
  
      example:
        "Fiance"
    },
  
  
    {
      pattern:
        /^09\d{9}$/,
  
      display:
        "/^09\\d{9}$/",
  
      hint:
        "It must be an 11-digit mobile number that starts with 09.",
  
      example:
        "09123456789"
    },
  
  
    {
      pattern:
        /^(cat|dog|bird)$/,
  
      display:
        "/^(cat|dog|bird)$/",
  
      hint:
        'It must be exactly "cat", "dog", or "bird".',
  
      example:
        "dog"
    },
  
  
    {
      pattern:
        /^\d{3}-[A-Z]{2}$/,
  
      display:
        "/^\\d{3}-[A-Z]{2}$/",
  
      hint:
        "It must contain exactly 3 digits, followed by a hyphen, then 2 uppercase letters.",
  
      example:
        "123-AB"
    },
  
  
    {
      pattern:
        /^[aeiou]{3,6}$/,
  
      display:
        "/^[aeiou]{3,6}$/",
  
      hint:
        "It must contain only lowercase vowels and must be 3 to 6 characters long.",
  
      example:
        "aeio"
    },
  
  
    {
      pattern:
        /^[A-Za-z0-9_]{4,12}$/,
  
      display:
        "/^[A-Za-z0-9_]{4,12}$/",
  
      hint:
        "It must contain 4 to 12 characters using only letters, numbers, or underscores.",
  
      example:
        "user_123"
    },
  
  
    {
      pattern:
        /^#[0-9A-Fa-f]{6}$/,
  
      display:
        "/^#[0-9A-Fa-f]{6}$/",
  
      hint:
        "It must start with # followed by exactly 6 hexadecimal characters.",
  
      example:
        "#F28FB3"
    },
  
  
    {
      pattern:
        /^[A-Za-z]+@[A-Za-z]+\.(com|net|org)$/,
  
      display:
        "/^[A-Za-z]+@[A-Za-z]+\\.(com|net|org)$/",
  
      hint:
        "It must contain letters before and after @ and must end with .com, .net, or .org.",
  
      example:
        "hello@gmail.com"
    },
  
  
    {
      pattern:
        /^(yes|no)$/i,
  
      display:
        "/^(yes|no)$/i",
  
      hint:
        'It must be exactly "yes" or "no".',
  
      example:
        "YES"
    }
  
  ];
  
  
  
  const TOTAL_QUESTIONS = 10;
  
  
  
  /* =========================
     ELEMENTS
  ========================= */
  
  const startScreen =
    document.getElementById(
      "startScreen"
    );
  
  
  const gameScreen =
    document.getElementById(
      "gameScreen"
    );
  
  
  const endScreen =
    document.getElementById(
      "endScreen"
    );
  
  
  const startBtn =
    document.getElementById(
      "startBtn"
    );
  
  
  const checkBtn =
    document.getElementById(
      "checkBtn"
    );
  
  
  const nextBtn =
    document.getElementById(
      "nextBtn"
    );
  
  
  const restartBtn =
    document.getElementById(
      "restartBtn"
    );
  
  
  const challengeCount =
    document.getElementById(
      "challengeCount"
    );
  
  
  const timerDisplay =
    document.getElementById(
      "timer"
    );
  
  
  const scoreDisplay =
    document.getElementById(
      "score"
    );
  
  
  const regexDisplay =
    document.getElementById(
      "regexDisplay"
    );
  
  
  const hint =
    document.getElementById(
      "hint"
    );
  
  
  const answerInput =
    document.getElementById(
      "answerInput"
    );
  
  
  const feedback =
    document.getElementById(
      "feedback"
    );
  
  
  const progressBar =
    document.getElementById(
      "progressBar"
    );
  
  
  const finalScore =
    document.getElementById(
      "finalScore"
    );
  
  
  const finalMessage =
    document.getElementById(
      "finalMessage"
    );
  
  
  
  /* =========================
     GAME VARIABLES
  ========================= */
  
  let selectedChallenges = [];
  
  let currentQuestion = 0;
  
  let score = 0;
  
  let seconds = 0;
  
  let timerInterval = null;
  
  let currentAnsweredCorrectly =
    false;
  
  
  
  /* =========================
     SHOW SCREEN
  ========================= */
  
  function showScreen(
    screenToShow
  ) {
  
    startScreen
      .classList
      .remove("active");
  
  
    gameScreen
      .classList
      .remove("active");
  
  
    endScreen
      .classList
      .remove("active");
  
  
    screenToShow
      .classList
      .add("active");
  
  }
  
  
  
  /* =========================
     SHUFFLE QUESTIONS
  ========================= */
  
  function shuffleArray(array) {
  
    const shuffled =
      [...array];
  
  
    for (
      let i =
        shuffled.length - 1;
  
      i > 0;
  
      i--
    ) {
  
      const randomIndex =
        Math.floor(
          Math.random()
          *
          (i + 1)
        );
  
  
      [
        shuffled[i],
        shuffled[randomIndex]
      ]
      =
      [
        shuffled[randomIndex],
        shuffled[i]
      ];
  
    }
  
  
    return shuffled;
  
  }
  
  
  
  /* =========================
     START GAME
  ========================= */
  
  function startGame() {
  
    selectedChallenges =
      shuffleArray(
        regexChallenges
      )
      .slice(
        0,
        TOTAL_QUESTIONS
      );
  
  
    currentQuestion =
      0;
  
  
    score =
      0;
  
  
    scoreDisplay.textContent =
      score;
  
  
    showScreen(
      gameScreen
    );
  
  
    loadQuestion();
  
  }
  
  
  
  /* =========================
     LOAD QUESTION
  ========================= */
  
  function loadQuestion() {
  
    clearInterval(
      timerInterval
    );
  
  
    currentAnsweredCorrectly =
      false;
  
  
    seconds =
      0;
  
  
    timerDisplay.textContent =
      seconds;
  
  
    const question =
      selectedChallenges[
        currentQuestion
      ];
  
  
    challengeCount.textContent =
      `${currentQuestion + 1} / ${selectedChallenges.length}`;
  
  
    regexDisplay.textContent =
      question.display;
  
  
    hint.textContent =
      question.hint
      +
      " Example: "
      +
      question.example;
  
  
    answerInput.value =
      "";
  
  
    answerInput.disabled =
      false;
  
  
    answerInput.focus();
  
  
    checkBtn.disabled =
      false;
  
  
    nextBtn
      .classList
      .add("hidden");
  
  
    feedback.textContent =
      "";
  
  
    feedback.className =
      "feedback";
  
  
    /* PROGRESS BAR */
  
    const progress =
      (
        (
          currentQuestion
          +
          1
        )
        /
        selectedChallenges.length
      )
      *
      100;
  
  
    progressBar.style.width =
      progress
      +
      "%";
  
  
    /* START TIMER */
  
    timerInterval =
      setInterval(
        function () {
  
          seconds++;
  
  
          timerDisplay.textContent =
            seconds;
  
        },
        1000
      );
  
  }
  
  
  
  /* =========================
     CHECK ANSWER
  ========================= */
  
  function checkAnswer() {
  
    if (
      currentAnsweredCorrectly
    ) {
  
      return;
  
    }
  
  
    const userAnswer =
      answerInput.value;
  
  
    const question =
      selectedChallenges[
        currentQuestion
      ];
  
  
    /* EMPTY ANSWER */
  
    if (
      userAnswer.trim()
      ===
      ""
    ) {
  
      feedback.textContent =
        "Please enter an answer first.";
  
  
      feedback.className =
        "feedback warning";
  
  
      return;
  
    }
  
  
    question.pattern.lastIndex =
      0;
  
  
    const isCorrect =
      question.pattern.test(
        userAnswer
      );
  
  
  
    /* =========================
       CORRECT ANSWER
    ========================= */
  
    if (isCorrect) {
  
      clearInterval(
        timerInterval
      );
  
  
      currentAnsweredCorrectly =
        true;
  
  
      /*
        TIMER / SCORING
        BASED ON TEACHER'S INSTRUCTION
  
        Correct answer = 10 points maximum.
  
        For EVERY 1 SECOND taken,
        1 POINT is deducted.
  
        0 sec  = 10 points
        1 sec  = 9 points
        2 sec  = 8 points
        3 sec  = 7 points
        4 sec  = 6 points
        5 sec  = 5 points
        6 sec  = 4 points
        7 sec  = 3 points
        8 sec  = 2 points
        9 sec  = 1 point
        10+ sec = 0 points
      */
  
  
      /* =========================
         THIS IS THE PART CHANGED
      ========================= */
  
      const earnedPoints =
        Math.max(
          0,
          10 - seconds
        );
  
  
      score +=
        earnedPoints;
  
  
      scoreDisplay.textContent =
        score;
  
  
      feedback.textContent =
        `Correct! 🎀 You earned ${earnedPoints} point${earnedPoints === 1 ? "" : "s"}.`;
  
  
      feedback.className =
        "feedback success";
  
  
      /* LOCK INPUT */
  
      answerInput.disabled =
        true;
  
  
      checkBtn.disabled =
        true;
  
  
      /* SHOW NEXT BUTTON */
  
      nextBtn
        .classList
        .remove(
          "hidden"
        );
  
    }
  
  
  
    /* =========================
       INCORRECT ANSWER
       NO CHANGE HERE
    ========================= */
  
    else {
  
      /*
        STOP TIMER
      */
  
      clearInterval(
        timerInterval
      );
  
  
      /*
        DO NOT ALLOW ANOTHER TRY
      */
  
      currentAnsweredCorrectly =
        true;
  
  
      /*
        LOCK USER'S ANSWER
      */
  
      answerInput.disabled =
        true;
  
  
      /*
        DISABLE CHECK BUTTON
      */
  
      checkBtn.disabled =
        true;
  
  
      /*
        EXPLAIN WHY IT IS WRONG
        BASED ON THE REGEX RULE
      */
  
      feedback.innerHTML =
        `Incorrect! 🦋<br>
         Your answer does not match the pattern because
         <strong>${question.hint}</strong>`;
  
  
      feedback.className =
        "feedback error";
  
  
      /*
        ALLOW PLAYER TO CONTINUE
      */
  
      nextBtn
        .classList
        .remove(
          "hidden"
        );
  
    }
  
  }
  
  
  
  /* =========================
     NEXT QUESTION
  ========================= */
  
  function nextQuestion() {
  
    clearInterval(
      timerInterval
    );
  
  
    currentQuestion++;
  
  
    if (
      currentQuestion
      <
      selectedChallenges.length
    ) {
  
      loadQuestion();
  
    }
  
  
    else {
  
      endGame();
  
    }
  
  }
  
  
  
  /* =========================
     END GAME
  ========================= */
  
  function endGame() {
  
    clearInterval(
      timerInterval
    );
  
  
    showScreen(
      endScreen
    );
  
  
    finalScore.textContent =
      score;
  
  
    const maximumScore =
      selectedChallenges.length
      *
      10;
  
  
    const percentage =
      Math.round(
        (
          score
          /
          maximumScore
        )
        *
        100
      );
  
  
    if (
      percentage
      >=
      80
    ) {
  
      finalMessage.textContent =
        "Amazing! 🎀 You did an excellent job with the regex challenges!";
  
    }
  
  
    else if (
      percentage
      >=
      60
    ) {
  
      finalMessage.textContent =
        "Great job! 🦋 You are getting really good at regular expressions.";
  
    }
  
  
    else if (
      percentage
      >=
      40
    ) {
  
      finalMessage.textContent =
        "Good effort! 🎀 Keep practicing and you will improve even more.";
  
    }
  
  
    else {
  
      finalMessage.textContent =
        "Nice try! 🦋 Play again and practice the regex patterns.";
  
    }
  
  }
  
  
  
  /* =========================
     BUTTON EVENTS
  ========================= */
  
  startBtn.addEventListener(
    "click",
    startGame
  );
  
  
  checkBtn.addEventListener(
    "click",
    checkAnswer
  );
  
  
  nextBtn.addEventListener(
    "click",
    nextQuestion
  );
  
  
  restartBtn.addEventListener(
    "click",
    startGame
  );
  
  
  
  /* =========================
     PRESS ENTER TO SUBMIT
  ========================= */
  
  answerInput.addEventListener(
    "keydown",
    function (event) {
  
      if (
        event.key
        ===
        "Enter"
        &&
        !checkBtn.disabled
      ) {
  
        checkAnswer();
  
      }
  
    }
  );