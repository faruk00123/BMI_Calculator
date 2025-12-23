const form = document.getElementById('form')
const height = document.getElementById('height')
const weight = document.getElementById('weight')

const score = document.getElementById('score')
const result = document.getElementById('result')


const text = document.getElementById('text')
const startTime = document.getElementById('startTime')


form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let HValue = parseFloat(height.value)
    let WValue = parseFloat(weight.value)
    HValue = HValue / 100;
    let SqrH = HValue * HValue
    let HNewValue = WValue / SqrH;
    score.textContent = HNewValue.toFixed(2);
    if(HNewValue){
       result.style.display = 'block'
    }
    setTimeout(()=>{
        if(HNewValue){
            result.style.display = 'none'
            height.value = '';
            weight.value = '';
            text.textContent = 'Calculation time: 10s'
            startTime.style.display = 'none';
        }
    },10000)
    text.textContent = 'Time start'
    let timeNumber = 0;
    startTime.textContent = timeNumber;

    startTime.style.display = 'block';

    setInterval(() => {
        timeNumber++;
        startTime.textContent = timeNumber;
    }, 1000);
    
    switch (true) {
    case Number(score.textContent) < 18.6:
        score.style.backgroundColor = '#ffeaa7';
        break;
    case Number(score.textContent) < 24.9:
        score.style.backgroundColor = '#55efc4';
        break;
    default:
        score.style.backgroundColor = '#d63031';
        break
}
})