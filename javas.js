const dataInput = document.getElementById('header.html');

document.addEventListener('DOMContentLoaded',() =>{
    fetch('header.html')
      .then(str => str.text())
      .then(data => {
        dataInput.innerHTML = data ;
      })
    
})


if (document.body.id === "page-1") {
  document.body.style.background = "url('img/2.png') center no-repeat";
  document.body.style.backgroundSize = "cover";
} else if (document.body.id === "page-3") {
  document.body.style.background = "url('img/4.jpg') center no-repeat";
  document.body.style.backgroundSize = "cover";
}



const focuss = document.getElementById('set-timer');
const shortB = document.getElementById('set-break');
const longB = document.getElementById('set-long-Break');
const timerSet = document.querySelector('#timer');
const startedBtn  = document.querySelector('#startbtn');
const restartBtn = document.querySelector('#restart-btn');
const content = document.getElementById('content1');
const classBtn = document.querySelector('#Task');
const current = document.querySelector('#restBtn');

    

let skip = document.createElement('div');


let second = 60;
let minutes = 24;


let leadingsecond = 0;
let leadingminutes = 0;

let Interval = "stopped" ;
let Instatus = null ;

function stoptimer() {
  second--;
  if(second === -1){
    second = 59
    minutes --;
  }

  if(second < 10){
    leadingsecond = "0" + second ;
  }else{
    leadingsecond = second;
  }

  
  if(minutes < 10){
    leadingminutes = "0" + minutes ;
  }else{
    leadingminutes = minutes;
  }

  let timer = timerSet.innerText = leadingminutes + ":" + leadingsecond ;

}

startedBtn.addEventListener('click', ()=>{
       if(Interval === 'started'){
      Instatus = window.setInterval(stoptimer,1000)
      startedBtn.innerHTML = "pause";
      Interval = "stopped";
    }else{
      Instatus = window.clearInterval(Instatus)
      startedBtn.innerHTML = 'Start'
      Interval = "started"
    }
});

restartBtn.addEventListener('click', () => {
    content.style.display = 'flex';

    current.addEventListener =  () => {
        content.style.display = 'none';
        restartBtn.style.transform = 'rotate(360deg)';

        timerSet.innerHTML = "25:00";
        startedBtn.innerHTML = 'Start';

        window.clearInterval(Instatus);

        second = 60;
        minutes = 24;
    };
});

window.addEventListener('click' ,function(e){
   if(e.target === content){
    content.style.display = "none"
   }
});


document.querySelector('.restBtn').addEventListener('click', ()=>{
      content.style.display = 'none'
      restartBtn.style.transform = 'rotate(360deg)';    
      
      timerSet.innerText = "25:00"
       startedBtn.innerHTML = 'Start'
     window.clearInterval(Instatus)
  second = 60;
  minutes = 24;

    })


    
  focuss.style.background = 'rgba(255, 255, 255, 0.35)'
  shortB.style.background = 'transparent'
  longB.style.background = 'transparent'
    // =======================
      // focus
      // ======================

focuss.addEventListener('click', ()=>{
 

  timerSet.innerHTML = '25:00';
  startedBtn.innerHTML = 'Start';
  window.clearInterval(Instatus)
  second = 60;
  minutes = 24;

startedBtn.addEventListener('click', ()=>{
    if(Interval === 'started'){
      Instatus = window.setInterval(stoptimer,1000);
      startedBtn.innerHTML = "pause";
      Interval = "stopped";
    }else{
      Instatus = window.clearInterval(Instatus);
      startedBtn.innerHTML = 'Start';
      Interval = "started";
    }
});

restartBtn.addEventListener('click' , ()=>{
    content.style.display = 'flex'

    document.querySelector('#restBtn').addEventListener('click', ()=>{
      content.style.display = 'none';
      restartBtn.style.transform = 'rotate(360deg)';

      
      timerSet.innerText = "25:00"
       startedBtn.innerHTML = 'Start'
     window.clearInterval(Instatus)
    second = 60;
     minutes = 24;

    });
    

});

document.querySelector('.restBtn').addEventListener('click', ()=>{
      content.style.display = 'none'
      restartBtn.style.transform = 'rotate(360deg)';    
      
      timerSet.innerText = "25:00"
       startedBtn.innerHTML = 'Start'
     window.clearInterval(Instatus)
    second = 60;
    minutes =24;

    });

 focuss.style.background = 'rgba(255, 255, 255, 0.35)'
  shortB.style.background = 'transparent'
  longB.style.background = 'transparent'

  
    skip.innerHTML = ''
    skip.classList.remove('skipBtn');

});




    // =======================
      // long break
      // ======================
 

longB.addEventListener('click', ()=>{
  
  longB.style.background = 'rgba(255, 255, 255, 0.35)';
  shortB.style.background = 'transparent';
  focuss.style.background = 'transparent' ;

    skip.innerHTML = 'skip Break';
    skip.classList.add('skipBtn');
    classBtn.appendChild(skip);

   timerSet.innerText = '10:00'
  startedBtn.innerHTML = 'Start'
  window.clearInterval(Instatus);
  
  second = 60 ;
  minutes = 9 ;  
 
  startedBtn.addEventListener('click', ()=>{
       if(Interval === 'started'){
      Instatus = window.setInterval(stoptimer,1000)
      startedBtn.innerHTML = "pause";
      Interval = "stopped";
    }else{
      Instatus = window.clearInterval(Instatus)
      startedBtn.innerHTML = 'Start'
      Interval = "started"
    };

    
  
    
});
    


restartBtn.addEventListener('click' , ()=>{
    content.style.display = 'flex'

    document.querySelector('#restBtn').addEventListener('click', ()=>{
      content.style.display = 'none';
      restartBtn.style.transform = 'rotate(360deg) ';
      
      timerSet.innerText = "10:00"
       startedBtn.innerHTML = 'Start'
     window.clearInterval(Instatus)
  second = 60;
  minutes = 9;

    });
});



document.querySelector('.restBtn').addEventListener('click', ()=>{
      content.style.display = 'none'
      restartBtn.style.transform = 'rotate(360deg)';    
      
      timerSet.innerText = "10:00"
       startedBtn.innerHTML = 'Start'
     window.clearInterval(Instatus)
    second = 60;
    minutes =9;

    });

});


    // =======================
      // short break
      // ======================

shortB.addEventListener('click', ()=>{


  timerSet.innerHTML = '05:00'
  startedBtn.innerHTML = 'Start'
  window.clearInterval(Instatus);

  second = 60 ;
  minutes = 4 ;  
 
startedBtn.addEventListener('click', ()=>{
    if(Interval === 'started'){
      Instatus = window.setInterval(stoptimer,1000);
      startedBtn.innerHTML = "pause";
      Interval = "stopped";
    }else{
      Instatus = window.clearInterval(Instatus);
      startedBtn.innerHTML = 'Start';
      Interval = "started";
    }
});



restartBtn.addEventListener('click' , ()=>{
    content.style.display = 'flex'

    document.querySelector('#restBtn').addEventListener('click', ()=>{
      content.style.display = 'none';
      restartBtn.style.transform = 'rotate(360deg)';
      
      timerSet.innerText = "5:00"
       startedBtn.innerHTML = 'Start'
     window.clearInterval(Instatus)
  second = 60;
  minutes = 4;

    });
});


document.querySelector('.restBtn').addEventListener('click', ()=>{
      content.style.display = 'none'
      restartBtn.style.transform = 'rotate(360deg)';    
      
      timerSet.innerText = "05:00"
       startedBtn.innerHTML = 'Start'
     window.clearInterval(Instatus)
    second = 60;
    minutes =4;

    });
 


    skip.innerHTML = 'skip Break';
    skip.classList.add('skipBtn');
    classBtn.appendChild(skip);

  shortB.style.background = 'rgba(255, 255, 255, 0.35)'
  focuss.style.background = 'transparent'
  longB.style.background = 'transparent'


});





skip.addEventListener('click' , ()=>{
        skip.innerHTML = ''
    skip.classList.remove('skipBtn');

    
   focuss.style.background = 'rgba(255, 255, 255, 0.35)'
  shortB.style.background = 'transparent'
  longB.style.background = 'transparent'

  timerSet.innerHTML = '25:00'
  startedBtn.innerHTML = 'Start'
  window.clearInterval(Instatus)
  second = 60;
  minutes = 24;

startedBtn.addEventListener('click', ()=>{
    if(Interval === 'started'){
      Instatus = window.setInterval(stoptimer,1000)
      startedBtn.innerHTML = "pause";
      Interval = "stopped";
    }else{
      Instatus = window.clearInterval(Instatus)
      startedBtn.innerHTML = 'Start'
      Interval = "started"
    }
});

restartBtn.addEventListener('click' , ()=>{
    content.style.display = 'flex'

    document.querySelector('#restBtn').addEventListener('click', ()=>{
      content.style.display = 'none';
      restartBtn.style.transform = 'rotate(360deg)';
      
      timerSet.innerText = "25:00"
       startedBtn.innerHTML = 'Start'
     window.clearInterval(Instatus)
  second = 60;
  minutes = 24;

  


    });
});


    })
    

// =======================================
// ======================================
// part 3
// ======================================
const contrs = document.querySelector('#cont-icons');
const mensu = document.getElementById('menubar');
const items = document.querySelectorAll('.menu-items')

  mensu.addEventListener('click', () => {
      contrs.style.display = 'flex';
    });

    document.querySelector('.close-panel').addEventListener('click',()=>{
      contrs.style.display =  'none' ;
    });


  

items.forEach(str => {
  str.addEventListener('click', (e) => {
    e.target.classList.toggle('activ'); // points to clicked element
  });
});


 

document.querySelector('#fagift').addEventListener('click', ()=>{
  document.getElementById('content2').style.display = 'flex'
})

window.addEventListener('click', (e)=>{
   if(e.target === document.querySelector('#content2')){
    document.getElementById('content2').style.display = 'none'
   }
});


//====================================
//  part 3
// ==================================

 
// btn2.addEventListener('click', ()=>{
//     if(instatus === 'started'){
//       interval = window.setInterval(stoptime,1000);
//       btn2.innerHTML = "pause";
//       Interval = "stopped";
//     }else{
//       interval = window.clearInterval(interval);
//       btn2.innerHTML = 'Start';
//       instatus = "started";
//     }
// });


 