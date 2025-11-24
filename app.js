const paragraphs = [
  "Typing speed is more than just moving your fingers quickly. It's a skill that improves your focus and helps your mind connect ideas faster. When you type without looking at the keyboard, your thoughts flow naturally and without interruption. This is why fast and accurate typing can make your work smoother, especially when you're coding or writing long tasks. Practicing daily, even for a few minutes, can dramatically improve your typing ability over time.",

  "Consistency is the strongest tool you have when learning a new skill. Most people fail not because the skill is hard, but because they stop too early. When you practice something regularly, your brain starts building strong pathways that make learning automatic. Even if you only improve by one percent each day, the progress accumulates into something huge. Small steps are more powerful than big efforts taken once in a while.",

  "Good focus can turn one hour of work into something incredibly productive. The key is to eliminate distractions and give your full attention to the task in front of you. When your mind is calm, your brain processes information faster and with less effort. Over time, this ability to focus becomes a superpower that helps you finish your work quickly and with better results. Focus is a skill, and like any skill, it improves with practice.",

  "Confidence doesn't appear magically. It grows from the tiny moments when you do things even though they feel difficult. Every time you push through confusion or frustration, you're training your brain to stay strong. This is why challenging tasks are important—they build your mindset and make you capable of solving bigger problems. With enough repetition, what once felt impossible becomes easy and comfortable.",

  "Learning to code is a long journey filled with exciting discoveries. At first, everything feels confusing, like you're trying to read a new language. But the more you practice, the more the patterns start becoming familiar. You begin to understand how things connect and why certain solutions work better than others. Soon, writing code will feel natural, and you'll be able to turn your ideas into real projects without hesitation.",

  "Your environment has a huge impact on your productivity. A clean desk, good lighting, and a quiet space can massively improve your concentration. When your workspace feels comfortable, your brain enters a state of flow much faster. It becomes easier to stay focused, make decisions, and think clearly. Set up your environment in a way that supports your goals, and you'll notice a big difference in how you work.",

  "Mistakes are not signs of failure; they are signals that you are improving. Every error teaches you something new, something you didn't know before. Instead of being upset when you make a mistake, look at it as a free lesson that is pushing you forward. The fastest learners are not the ones who avoid mistakes, but the ones who learn from them quickly and keep moving forward without losing momentum.",

  "Your mind works best when it is challenged. If everything you do feels easy, you're probably not improving. Difficult tasks activate the parts of your brain responsible for growth and deep learning. This is why solving hard problems feels so satisfying—it literally makes your brain stronger. Don't run away from difficulty; embrace it. It's a sign that you are leveling up and becoming better.",

  "Success is not determined by how fast you learn, but by how consistently you show up. Some days will be easy, some days will be frustrating, but every day you practice adds a brick to the foundation you are building. Over weeks and months, these small efforts create a powerful momentum that pushes you beyond what you thought was possible. Discipline always beats motivation in the long run.",

  "The best way to learn anything is by doing it. You can read books and watch tutorials, but nothing replaces real practice. When you work on actual projects, you discover challenges that no tutorial can fully prepare you for. These challenges force you to think deeply, experiment, and apply what you've learned. This is where real understanding comes from—the kind of understanding that stays with you forever."
];

const textContainer = document.querySelector('.text')
const tryBtn = document.querySelector('.try-btn')
const showResultsBtn = document.querySelector('.Show-result-btn')
const hiddenInput = document.getElementById('hidden-input')
const mistakesNumbers = document.getElementById("mistakes")
const timerDisplay = document.querySelector(".time span b")
const WPMTag = document.querySelector(".wpm span")
const CMPTag = document.querySelector(".cpm span")
const dialog = document.getElementById('dialog')
const testScreen = document.querySelector(".test-screen")
const resultsScreen = document.querySelector(".results-screen")
const closeResultsScreen = document.getElementById("close-results")
const clearResultsBtn = document.getElementById("clear-results")
const resultsContiner = document.getElementById("results-list")

getRandomText(paragraphs)

let mistakes = 0
let charIdx = 0 

let timer = null

let timeLeft = 60
let isTypingStarted = false; 

let charSpans = textContainer.querySelectorAll("span")
charSpans[charIdx].classList.add("active")


// function to get random text and convert paragraph to letters 
function getRandomText(arr) {
  let randomIndex = Math.floor(Math.random() * arr.length);
  let paragraph = arr[randomIndex]
  textContainer.innerHTML = ""

  paragraph.split("").forEach( char => {
    let span = document.createElement("span")
    span.textContent = char
    textContainer.appendChild(span)
  });
}

// when user start typing
function handleTyping() {
  let typedChar = hiddenInput.value.split("")[charIdx] 
  if (typedChar == null) {
    charIdx--;
    charSpans[charIdx].classList.remove("correct" , "incorrect")
    if (mistakes > 0) mistakes--
    charSpans.forEach(char => char.classList.remove("active"))
    charSpans[charIdx].classList.add("active")
  }
  else {
    if (charSpans[charIdx].textContent === typedChar) {
      charSpans[charIdx].classList.add("correct")
    }
    else {
      charSpans[charIdx].classList.add("incorrect")
      mistakes++
    }
    charIdx++
    charSpans.forEach(char => char.classList.remove("active"))
    charSpans[charIdx].classList.add("active")
  }
  mistakesNumbers.textContent = mistakes
  let cmp =  charIdx - mistakes
  CMPTag.textContent = cmp
  if (timeLeft === 60) {
    WPMTag.textContent = 0
    return
  }
  let wpm = Math.round((((cmp) / 5) / (60 - timeLeft)) * 60)
  WPMTag.textContent = wpm
}


// Timer
function startTimer() {
  timer = setInterval( () => {
    if (timeLeft > 0) {
      timeLeft--
      timerDisplay.textContent = timeLeft
    }
    else {
      clearInterval(timer);
      alert("Time's up! Try Again");
      hiddenInput.disabled = true
      saveToLocalstorage()
    }
  },1000)
}

// update 
function updateText() {
  getRandomText(paragraphs)
  hiddenInput.value = ""
  hiddenInput.disabled = false
  charSpans = document.querySelectorAll("span")
  charIdx = 0
  charSpans[charIdx].classList.add("active")
  mistakes = 0
  mistakesNumbers.textContent = mistakes;

  clearInterval(timer)
  timeLeft = 60 
  timerDisplay.textContent = timeLeft 
  isTypingStarted = false
  CMPTag.textContent = "0"
  WPMTag.textContent = "0"
}

// save results 
function saveToLocalstorage() {

  let cpm =  charIdx - mistakes
  let wpm = Math.round((((cpm) / 5) / (60 - timeLeft)) * 60) 

  const attempts = JSON.parse(localStorage.getItem("attempts")) || [] 

  attempts.push({
    wpm,
    cpm,
    mistakes
  })

  localStorage.setItem("attempts" , JSON.stringify(attempts))
}

function showResults() {
    const results = JSON.parse(localStorage.getItem("attempts")) || []
    resultsContiner.innerHTML = ""
    if(results.length === 0) {
        resultsContiner.innerHTML = '<p class="mt-[50px]" style="text-align: center; color: #666; font-style: italic;">No attempts yet. Take the Test to see your results here!</p>'
        return;
      }
      results.forEach((result ,idx) => {
        resultsContiner.innerHTML += `
              <li class="bg-gray-800 p-3 rounded">
                  <p class="text-center text-xl"><strong>Attempt ${idx + 1}</strong></p>
                  <p><strong>WPM:</strong> ${result.wpm}</p>
                  <p><strong>CPM:</strong> ${result.cpm}</p>
                  <p><strong>Mistakes:</strong> ${result.mistakes}</p>
              </li>
        `
      })
}

function clearResults() {
  localStorage.removeItem("attempts")
}

hiddenInput.addEventListener("input" , () => {
  if (!isTypingStarted) {
    startTimer()
    isTypingStarted = true
  }
    handleTyping()
})

tryBtn.addEventListener('click' , () => {
  updateText() 
})  
showResultsBtn.addEventListener("click" , () => {
  testScreen.classList.add("hidden")
  resultsScreen.classList.remove("hidden")
  showResults()
})
clearResultsBtn.addEventListener("click" , () => {
  clearResults()
  showResults()
})
closeResultsScreen.addEventListener("click" , () => {
  testScreen.classList.remove("hidden")
  resultsScreen.classList.add("hidden")
})

document.addEventListener("keydown" , () => {
  hiddenInput.focus();
})
