
        const inp = document.querySelector('.inp');
        const startbtn = document.querySelector('#start');
        const lapbtn = document.querySelector('#lap');
        const stopbtn = document.querySelector('#stop');
        const resetbtn = document.querySelector('#reset');
        const lapdata = document.querySelector('.lapdata');
        const clearTime = document.querySelector('#clearTime');

        let intervalId = null;
        let i = 1;
        let j = 1;

        const handleStart = () => {
            if (intervalId !== null) return; // prevent multiple intervals
            intervalId = setInterval(() => {
                inp.innerHTML = `${i}`;
                i++;
            }, 1000);
        };

        const handleStop = () => {
            clearInterval(intervalId);
            intervalId = null;
        };

        const handleReset = () => {
            handleStop();
            i = 1;
            inp.innerHTML = '0';
        };

        const handleLapData = () => {
            const p = document.createElement('p');
            const data = inp.innerHTML;
            p.innerHTML = `Time Lap ${j} : ${data}`;
            j++;
            lapdata.append(p);
        };

        const handleClearTime = () => {
            lapdata.innerHTML = '';
            j = 1;
        };

        startbtn.addEventListener('click', handleStart);
        stopbtn.addEventListener('click', handleStop);
        resetbtn.addEventListener('click', handleReset);
        lapbtn.addEventListener('click', handleLapData);
        clearTime.addEventListener('click', handleClearTime);
    