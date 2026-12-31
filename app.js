'use strict';
const $ = id => document.getElementById(id);
const key = 'suvy.v1';
const defaults = {income:0,fixed:0,goal:0,saved:0,expenses:[],tasks:[],theme:'dark'};
let state;
try { state = {...defaults,...JSON.parse(localStorage.getItem(key) || '{}')}; } catch (error) { state = {...defaults}; }
if (!Array.isArray(state.expenses)) state.expenses = [];
if (!Array.isArray(state.tasks)) state.tasks = [];
  const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(n);
const value = id => Number($(id).value);
const today = () => { const d = new Date(); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); };
function save(){ try { localStorage.setItem(key,JSON.stringify(state)); } catch(error) { alert('Could not save in this browser. Your changes may be lost when you close the page.'); } }
function render(){
document.documentElement.dataset.theme = state.theme;
$('theme').textContent = state.theme === 'dark' ? '☼ Light mode' : '☾ Dark mode';
$('income').value = state.income; $('fixed').value = state.fixed; $('goal').value = state.goal; $('saved').value = state.saved;
const budget = Number(state.income)-Number(state.fixed);
const spent = state.expenses.filter(e => e.date && e.date.slice(0,7) === today().slice(0,7)).reduce((sum,e) => sum+Number(e.amount),0);
$('dashBudget').textContent = money(budget); $('dashSpent').textContent = money(spent); $('dashLeft').textContent = money(budget-spent); $('dashTasks').textContent = state.tasks.filter(t => !t.done).length;
$('budgetResult').textContent = 'After fixed costs: '+money(budget)+' · After this month’s recorded expenses: '+money(budget-spent);
const percentage = state.goal > 0 ? Math.min(100,Math.max(0,state.saved/state.goal*100)) : 0;
$('progress').value = percentage; $('savingsResult').textContent = state.goal > 0 ? money(state.saved)+' of '+money(state.goal)+' · '+percentage.toFixed(0)+'% complete' : 'Set a goal to see your progress.';
$('expenseList').replaceChildren();
if (!state.expenses.length) { const li = document.createElement('li'); li.textContent = 'No expenses yet.'; $('expenseList').append(li); }
state.expenses.forEach((e,i) => { const li=document.createElement('li'), details=document.createElement('div'), title=document.createElement('strong'), meta=document.createElement('small'), remove=document.createElement('button'); details.className='details'; title.textContent=e.name+' · '+money(Number(e.amount)); meta.textContent=e.category+' · '+e.date; details.append(title,meta); remove.type='button'; remove.className='secondary'; remove.textContent='Delete'; remove.setAttribute('aria-label','Delete expense '+e.name); remove.onclick=()=>{state.expenses.splice(i,1);save();render();}; li.append(details,remove); $('expenseList').append(li); });
$('taskList').replaceChildren();
if (!state.tasks.length) { const li = document.createElement('li'); li.textContent = 'No tasks yet.'; $('taskList').append(li); }
state.tasks.forEach((t,i) => { const li=document.createElement('li'), box=document.createElement('input'), details=document.createElement('div'), title=document.createElement('strong'), meta=document.createElement('small'), remove=document.createElement('button'); box.type='checkbox'; box.checked=!!t.done; box.setAttribute('aria-label','Mark '+t.name+' complete'); box.onchange=()=>{state.tasks[i].done=box.checked;save();render();}; details.className='details'; title.textContent=t.name; if(t.done) title.style.textDecoration='line-through'; meta.textContent=t.date ? 'Due '+t.date : 'No due date'; details.append(title,meta); remove.type='button'; remove.className='secondary'; remove.textContent='Delete'; remove.setAttribute('aria-label','Delete task '+t.name); remove.onclick=()=>{state.tasks.splice(i,1);save();render();}; li.append(box,details,remove); $('taskList').append(li); });
}
$('theme').onclick=()=>{state.theme=state.theme==='dark'?'light':'dark';save();render();};
$('budgetForm').onsubmit=e=>{e.preventDefault();state.income=value('income');state.fixed=value('fixed');save();render();};
$('savingsForm').onsubmit=e=>{e.preventDefault();state.goal=value('goal');state.saved=value('saved');save();render();};
$('expenseForm').onsubmit=e=>{e.preventDefault();const name=$('expenseName').value.trim();if(!name){$('expenseName').focus();return;}state.expenses.push({name,amount:value('expenseAmount'),date:$('expenseDate').value,category:$('expenseCategory').value});save();e.target.reset();$('expenseDate').value=today();render();};
$('taskForm').onsubmit=e=>{e.preventDefault();const name=$('taskName').value.trim();if(!name){$('taskName').focus();return;}state.tasks.push({name,date:$('taskDate').value,done:false});save();e.target.reset();render();};
$('emiForm').onsubmit=e=>{e.preventDefault();const p=value('principal'),r=value('emiRate')/1200,n=value('months');const payment=r===0?p/n:p*r/(1-Math.pow(1+r,-n));$('emiResult').textContent='Monthly EMI: '+money(payment)+' · Total: '+money(payment*n)+' · Interest: '+money(payment*n-p);};
$('sipForm').onsubmit=e=>{e.preventDefault();const p=value('sipAmount'),r=value('sipRate')/1200,n=value('years')*12;const invested=p*n,total=r===0?invested:p*(Math.pow(1+r,n)-1)/r;$('sipResult').textContent='Projected value: '+money(total)+' · Invested: '+money(invested)+' · Estimated gain: '+money(total-invested);};
let remaining=25*60, deadline=0, interval=null;
function showClock(){const m=Math.floor(remaining/60),s=remaining%60;$('clock').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');}
function tick(){remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));showClock();if(remaining===0){clearInterval(interval);interval=null;$('duration').disabled=false;$('timerMessage').textContent='Focus session complete. Take a break!';}}
$('start').onclick=()=>{if(interval!==null)return;if(!$('duration').reportValidity())return;if(remaining<=0)remaining=value('duration')*60;deadline=Date.now()+remaining*1000;$('duration').disabled=true;$('timerMessage').textContent='Focus session running.';interval=setInterval(tick,250);tick();};
$('pause').onclick=()=>{if(interval===null)return;tick();if(interval!==null){clearInterval(interval);interval=null;$('duration').disabled=false;$('timerMessage').textContent='Paused.';}};
$('reset').onclick=()=>{clearInterval(interval);interval=null;$('duration').disabled=false;if(!$('duration').reportValidity())return;remaining=value('duration')*60;showClock();$('timerMessage').textContent='Ready to focus.';};
$('duration').onchange=()=>{if(interval===null && $('duration').checkValidity()){remaining=value('duration')*60;showClock();$('timerMessage').textContent='Ready to focus.';}};
$('expenseDate').value=today();render();showClock();
