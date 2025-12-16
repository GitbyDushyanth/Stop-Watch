let [sec, min, hr] = [0, 0, 0];
let time = document.getElementById('Time');
let timer = null;

function StopWatch() {
    sec++;
    if(sec == 60) {
        sec = 0 ;
        min++;
        if(min == 60){
            min = 0;
            hr++;
        }
    }
    let h = hr < 10?"0"+hr : hr;
    let m = min < 10?"0"+min : min;
    let s = sec < 10?"0"+sec : sec;
    time.innerHTML = h+":"+m+":"+s;

}
function watchStart() {
    if(timer != null){
        clearInterval(timer);
    }
    timer = setInterval(StopWatch, 1000);
}
function stop() {
    clearInterval(timer);
}
function reset() {
    clearInterval(timer);
    [sec, min, hr] = [0, 0, 0];
    time.innerHTML = "00:00:00";
}