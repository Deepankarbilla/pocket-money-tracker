let expenses=[];
let money=0;
let chart;
let timer;

// SIGNUP
function signup(){
localStorage.setItem("user_"+signupName.value, btoa(signupPass.value));
alert("Account created");
showLogin();
}

// LOGIN
function showLogin(){
signupSection.classList.add("hidden");
loginSection.classList.remove("hidden");
}

function login(){
let u=loginName.value;
let p=loginPass.value;

let stored=localStorage.getItem("user_"+u);

if(!stored || atob(stored)!==p){
alert("Invalid login");
return;
}

loginSection.classList.add("hidden");
dashboardSection.classList.remove("hidden");

welcome.innerText="Welcome "+u;
}

// SET BUDGET
function setMoney(){
money=Number(money.value);
update();
}

// ADD EXPENSE
function addExpense(){
let n=expenseName.value;
let a=Number(amount.value);
let loc=document.getElementById("location").value;
let date=new Date().toLocaleDateString();

expenses.push({n,a,loc,date});
update();
}

// UPDATE
function update(){
let spent=expenses.reduce((s,e)=>s+e.a,0);
let balanceVal=money-spent;

balance.innerText="Balance ₹"+balanceVal;

// REWARD
if(spent < money*0.5){
showToast("🏆 Smart Saver!");
}

// LIST
expenseList.innerHTML="";
expenses.forEach((e,i)=>{
expenseList.innerHTML+=`
<div>
${e.n} ₹${e.a} 📍${e.loc} (${e.date})
<button onclick="del(${i})">X</button>
</div>`;
});

drawChart();
showCalendar();
showAI();
showTrend();
}

// DELETE
function del(i){
expenses.splice(i,1);
update();
}

// CHART
function drawChart(){
let map={};
expenses.forEach(e=>map[e.n]=(map[e.n]||0)+e.a);

if(chart) chart.destroy();

chart=new Chart(document.getElementById("chart"),{
type:"pie",
data:{labels:Object.keys(map),datasets:[{data:Object.values(map)}]}
});
}

// INSIGHTS
function showInsights(){
alert("Total expenses: "+expenses.length);
}

// TOAST
function showToast(msg){
let t=document.createElement("div");
t.innerText=msg;
t.style.position="fixed";
t.style.bottom="20px";
t.style.right="20px";
t.style.background="black";
t.style.padding="10px";
document.body.appendChild(t);
setTimeout(()=>t.remove(),2000);
}

// VOICE
function startVoice(){
let rec=new(window.SpeechRecognition||window.webkitSpeechRecognition)();
rec.onresult=e=>{
let text=e.results[0][0].transcript.toLowerCase();
let num=text.match(/\d+/);
if(num) amount.value=num[0];
if(text.includes("food")) expenseName.value="Food";
};
rec.start();
}

// AUTO LOGOUT
document.onclick=resetTimer;
function resetTimer(){
clearTimeout(timer);
timer=setTimeout(()=>{alert("Logged out"); logout();},120000);
}

// CALENDAR
function showCalendar(){
let html="";
expenses.forEach(e=>{
html+=`<div>${e.date}: ₹${e.a}</div>`;
});
calendarView.innerHTML=html;
}

// AI
function showAI(){
if(expenses.length==0) return;
let max=expenses.reduce((a,b)=>a.a>b.a?a:b);
aiBox.innerText="You spend more on "+max.n;
}

// TREND
function showTrend(){
if(expenses.length<2) return;
let first=expenses[0].a;
let last=expenses[expenses.length-1].a;
showToast(last>first?"📈 Increasing":"📉 Decreasing");
}

// CURRENCY
function convertCurrency(){
let rate={INR:1,USD:0.012,EUR:0.011};
let cur=document.getElementById("currency").value;
let total=expenses.reduce((s,e)=>s+e.a,0);
showToast((total*rate[cur]).toFixed(2)+" "+cur);
}

// WHAT IF
function whatIf(){
let val=Number(document.getElementById("whatif").value);
let spent=expenses.reduce((s,e)=>s+e.a,0);
showToast("Balance: "+(money-(spent+val)));
}

// PDF
function downloadPDF(){
window.print();
}

// DARK MODE
function toggleMode(){
document.body.classList.toggle("dark");
}

// SUPPORT
function support(){
alert("Support sent!");
}

// LOGOUT
function logout(){
location.reload();
}