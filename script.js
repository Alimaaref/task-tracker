const input = document.querySelector('.input')
const EnterBtn = document.querySelector('.enter-btn')
const taskContainer = document.querySelector('.task-container')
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

