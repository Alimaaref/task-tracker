const input = document.querySelector('.input')
const EnterBtn = document.querySelector('.enter-btn')
const taskContainer = document.querySelector('.task-container')
const time = document.getElementById('time')
const startBtn = document.getElementById('Start')
const stopBtn = document.getElementById('Stop')
const resetBtn = document.getElementById('Reset')
//analysis btn
const numberTask = document.querySelector('.number-task')
const timeSpend = document.getElementById('timespend')
const modeBtn = document.querySelector('.mode-btn')
//task tracker logic start her:)


modeBtn.addEventListener('click',()=>{
    document.body.classList.toggle('darkmode')
})


input.addEventListener('keyup',(event)=>{
    /*const writenTask = event.target.value.trim();*/
    const writenTask = input.value.trim();
    if (event.key === 'Enter' && writenTask !== '' ){
        taskTracker(writenTask)
        input.value = ''
    }

})

EnterBtn.addEventListener('click',()=>{
    const writenTask = input.value.trim();
    if (writenTask.trim() !== ''){
        taskTracker(writenTask)
        input.value = ''
    }
})


function taskTracker(text){
    const div = document.createElement('div')
    div.className = 'tasks'
    const input = document.createElement('input')
    input.className = 'checkbox'
    input.type = 'checkbox'
    input.addEventListener('change', function() {
        this.parentElement.classList.toggle('complete-task');
        if (this.checked){
            taskCounter();
        }
        else{
            taskCounterLess();  
        }
    });
    const p = document.createElement('p')
    p.className = 'task-p'
    p.innerText = text
    const button = document.createElement('button')
    button.className = 'delete-btn'
    button.innerHTML = '<i class="fas fa-trash"></i>'
    button.addEventListener('click', function() {
        this.parentElement.remove();
    });
    div.appendChild(input);
    div.appendChild(p);
    div.appendChild(button);
    taskContainer.appendChild(div)
}

const deleteBtn = document.querySelectorAll('.delete-btn')


deleteBtn.forEach(btn =>{
    btn.addEventListener('click',()=>{
        btn.parentNode.remove()
    })
})
const checkbox = document.querySelectorAll('.checkbox')
checkbox.forEach(box =>{
    box.addEventListener('change',()=>{
        box.parentElement.classList.toggle('complete-task')
        if (box.checked){
            taskCounter();
        }
        else{
            taskCounterLess();  
        }
    })
})

// pomodor logic will start here
//----pomodoro-------


let fulltime = 1500;
let startInterval;
startBtn.addEventListener('click',()=>{
    startInterval = setInterval(startTime,1000)
    startBtn.disabled = true
    
});

stopBtn.addEventListener('click',stopTime);

resetBtn.addEventListener('click',resetTime);

let min = Math.floor(fulltime / 60)
let second = fulltime % 60
time.innerHTML = `${String(min).padStart(2, '0')}:${String(second).padStart(2, '0')}`;

function startTime(){
    fulltime = fulltime - 1
    if (fulltime < 0){
        alert('you complete 25m pomodoro seccusfully!')
        fulltime = 1500
        min = Math.floor(fulltime / 60)
        second = fulltime % 60
        time.innerHTML = `${String(min).padStart(2, '0')}:${String(second).padStart(2, '0')}`;
        clearInterval(startInterval)
        startBtn.disabled = false
        pomodoroCounter()
        return;    
    }
    min = Math.floor(fulltime / 60)
    second = fulltime % 60
    time.innerHTML = `${String(min).padStart(2, '0')}:${String(second).padStart(2, '0')}`;
}

function stopTime(){
    clearInterval(startInterval)
    startBtn.disabled= false
}

function resetTime(){
    fulltime = 1500
    min = Math.floor(fulltime / 60)
    second = fulltime % 60
    time.innerHTML = `${min}:${second == 0 ? '00' : second}`
    clearInterval(startInterval)
    startBtn.disabled = false
}

let c = 0;
numberTask.innerHTML = `<strong>${c}</strong>`
function taskCounter(){
    c = c + 1
    numberTask.innerHTML = `<strong>${c}</strong>`
}
function taskCounterLess(){
    c = c - 1 
    numberTask.innerHTML = `<strong>${c}</strong>`
}

timeSpend.innerText = 0
function pomodoroCounter(){
    timeSpend.innerText =  +timeSpend.innerText + 25

}



