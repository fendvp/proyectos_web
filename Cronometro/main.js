const timer = document.getElementById("timer")
const start = document.getElementById("start")
const stop = document.getElementById("stop")
const pause = document.getElementById("pause")

let data,min,seg;

stop.disabled = true;
pause.disabled = true
data = timer.innerHTML.split(":")

min = parseInt(data[0])
seg = parseInt(data[1])

start.addEventListener("click",()=>{
	const count = setInterval(()=>{
		seg++
		
		if(seg > 59){
			seg = 0;
			min++
		}

		timer.innerHTML = `${min.toString().padStart(2,"0")}:${seg.toString().padStart(2,"0")}`
		
		},1000)
	start.disabled = true;
	stop.disabled = false;
	pause.disabled = false;

	pause.addEventListener("click",()=>{
		start.disabled = false;
		pause.disabled = true;
		clearInterval(count)
	})

	stop.addEventListener("click",()=>{
		start.disabled = false;
		stop.disabled = true;
		pause.disabled = true;
		clearInterval(count)
		min=0;
		seg=0;
		timer.innerHTML = `${min.toString().padStart(2,"0")}:${seg.toString().padStart(2,"0")}`
	})
})
