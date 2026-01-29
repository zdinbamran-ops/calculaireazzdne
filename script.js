
<!-- ================= script.js ================= -->
const display = document.getElementById('display');
const historyList = document.getElementById('historyList');
const buttons = document.querySelectorAll('[data-val]');
const equalBtn = document.getElementById('equal');
const clearBtn = document.getElementById('clear');
const backBtn = document.getElementById('back');

let history = JSON.parse(localStorage.getItem('calc_history')) || [];

buttons.forEach(btn=>{
  btn.addEventListener('click',()=>{
    display.value += btn.dataset.val;
  });
});

equalBtn.addEventListener('click',()=>{
  try{
    const expr = display.value;
    const result = eval(expr);
    saveHistory(expr + ' = ' + result);
    display.value = result;
  }catch{
    alert('Erreur dans le calcul');
  }
});

clearBtn.addEventListener('click',()=>{
  display.value = '';
});

backBtn.addEventListener('click',()=>{
  display.value = display.value.slice(0,-1);
});

function saveHistory(op){
  history.unshift(op);
  if(history.length > 3) history.pop();
  localStorage.setItem('calc_history', JSON.stringify(history));
  renderHistory();
}
const toggleHistoryBtn = document.getElementById('toggleHistory');

toggleHistoryBtn.addEventListener('click', () => {
  if(historyList.style.display === 'none'){
    historyList.style.display = 'flex'; // أو 'block' حسب style CSS
    historyList.style.flexDirection = 'column';
  } else {
    historyList.style.display = 'none';
  }
});

function renderHistory(){
  historyList.innerHTML = '';
  history.forEach(h=>{
    const li = document.createElement('li');
    li.textContent = h;
    historyList.appendChild(li);
  });
}

renderHistory();
