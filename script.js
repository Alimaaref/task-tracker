const input = document.querySelector('.input')
const EnterBtn = document.querySelector('.enter-btn')
const taskContainer = document.querySelector('.task-container')
const time = document.getElementById('time')
const startBtn = document.getElementById('Start')
const stopBtn = document.getElementById('Stop')
const resetBtn = document.getElementById('Reset')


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


function startTime(){
    fulltime = fulltime - 1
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
    time.innerHTML = `25:00`
    clearInterval(startInterval)
    startBtn.disabled = false
}