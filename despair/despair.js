if (Date.now() / 1000 < 1798185600) {
    document.getElementById("timer").remove();
} else {
    document.getElementById("despair").remove();

    const timerText = document.getElementById("timerText");
    
    const interval = setInterval(()=>{
        let now = Date.now() / 1000;
        let target = 1798441200;
    
        let seconds = target - now;

        if (seconds < 0) {
            window.location.href = "../blinding-headlights/";
            clearInterval(interval);
            return;
        }
    
        var d = Math.floor(seconds / (3600*24));
        var h = Math.floor(seconds % (3600*24) / 3600);
        var m = Math.floor(seconds % 3600 / 60);
        var s = Math.floor(seconds % 60);
    
        timerText.innerText = `${d.toString().padStart(2, "0")}:${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
    },10);
}
