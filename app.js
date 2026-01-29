// SPA Navigation
const links=document.querySelectorAll('nav ul li a');
const sections=document.querySelectorAll('main section');
function showSection(hash){
sections.forEach(sec=>sec.classList.remove('active-section'));
const activeSec=document.querySelector(hash);
if(activeSec)activeSec.classList.add('active-section');
links.forEach(link=>link.classList.remove('active'));
const activeLink=document.querySelector('nav ul li a[href="'+hash+'"]');
if(activeLink)activeLink.classList.add('active');
}
links.forEach(link=>{link.addEventListener('click',e=>{e.preventDefault();const hash=link.getAttribute('href');location.hash=hash;showSection(hash);});});
window.addEventListener('load',()=>{showSection(location.hash||'#dashboard');});
window.addEventListener('hashchange',()=>{showSection(location.hash);});

// Tasks CRUD
let tasks=JSON.parse(localStorage.getItem('tasks'))||[];
const taskForm=document.getElementById('task-form');
const taskList=document.getElementById('task-list');
function renderTasks(){taskList.innerHTML='';tasks.forEach(task=>{const li=document.createElement('li');li.innerHTML=`<strong>${task.title}</strong> - ${task.dueDate} [${task.priority}] <button class="complete">${task.completed?'Uncomplete':'Complete'}</button> <button class="edit">Edit</button> <button class="delete">Delete</button>`;li.dataset.id=task.id;taskList.appendChild(li);});}
taskForm.addEventListener('submit',e=>{e.preventDefault();const title=document.getElementById('task-title').value.trim();const desc=document.getElementById('task-desc').value.trim();const due=document.getElementById('task-due').value;const priority=document.getElementById('task-priority').value;if(!title||!due)return alert('Title and Due Date are required!');tasks.push({id:Date.now(),title,description:desc,dueDate:due,priority,completed:false});localStorage.setItem('tasks',JSON.stringify(tasks));taskForm.reset();renderTasks();});
taskList.addEventListener('click',e=>{const id=Number(e.target.parentElement.dataset.id);const task=tasks.find(t=>t.id===id);if(e.target.classList.contains('complete')){task.completed=!task.completed;}if(e.target.classList.contains('delete')){tasks=tasks.filter(t=>t.id!==id);}if(e.target.classList.contains('edit')){document.getElementById('task-title').value=task.title;document.getElementById('task-desc').value=task.description;document.getElementById('task-due').value=task.dueDate;document.getElementById('task-priority').value=task.priority;tasks=tasks.filter(t=>t.id!==id);}localStorage.setItem('tasks',JSON.stringify(tasks));renderTasks();});

// Habits Tracker
let habits=JSON.parse(localStorage.getItem('habits'))||[];
const habitForm=document.getElementById('habit-form');
const habitList=document.getElementById('habit-list');
function renderHabits(){habitList.innerHTML='';habits.forEach(h=>{const div=document.createElement('div');div.innerHTML=`<strong>${h.name}</strong> - Progress: ${h.progress.filter(v=>v).length}/${h.goal}`;habitList.appendChild(div);});}
habitForm.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('habit-name').value.trim();if(!name)return alert('Habit Name required!');habits.push({id:Date.now(),name,progress:[false,false,false,false,false,false,false],goal:7});localStorage.setItem('habits',JSON.stringify(habits));habitForm.reset();renderHabits();});
renderTasks();renderHabits();