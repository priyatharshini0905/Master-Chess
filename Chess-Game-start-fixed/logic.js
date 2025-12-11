//inserting the images
function insertImage() {
    document.querySelectorAll('.box').forEach(image => {
        if (image.innerText.length !== 0) {
            if (image.innerText == 'Wpawn' || image.innerText == 'Bpawn') {
                image.innerHTML = `${image.innerText} <img class='all-img all-pown' src="${image.innerText}.png" alt="">`
                image.style.cursor = 'pointer'
            }
            else {
                image.innerHTML = `${image.innerText} <img class='all-img' src="${image.innerText}.png" alt="">`
                image.style.cursor = 'pointer'
            }
        }
    })
}
insertImage()

//Coloring the board

function coloring() {
    const color = document.querySelectorAll('.box')

    color.forEach(color => {
        getId = color.id
        arr = Array.from(getId)
        arr.shift()
        aside = eval(arr.pop())
        aup = eval(arr.shift())
        a = aside + aup

        if (a % 2 == 0) {
            color.style.backgroundColor = 'rgb(232 235 239)'
        }
        if (a % 2 !== 0) {
            color.style.backgroundColor = 'rgb(125 135 150)'
        }
    })
}
coloring()


//function to not remove the same team element

function reddish() {
    document.querySelectorAll('.box').forEach(i1 => {
        if (i1.style.backgroundColor == 'blue') {

            document.querySelectorAll('.box').forEach(i2 => {

                if (i2.style.backgroundColor == 'greenyellow' && i2.innerText.length !== 0) {


                    greenyellowText = i2.innerText

                    blueText = i1.innerText

                    blueColor = ((Array.from(blueText)).shift()).toString()
                    greenyellowColor = ((Array.from(greenyellowText)).shift()).toString()

                    getId = i2.id
                    arr = Array.from(getId)
                    arr.shift()
                    aside = eval(arr.pop())
                    aup = eval(arr.shift())
                    a = aside + aup

                    if (a % 2 == 0 && blueColor == greenyellowColor) {
                        i2.style.backgroundColor = 'rgb(232 235 239)'
                    }
                    if (a % 2 !== 0 && blueColor == greenyellowColor) {
                        i2.style.backgroundColor = 'rgb(125 135 150)'
                    }

                }
            })
        }
    })
}

//reset button
document.getElementById("reset-btn").addEventListener("click", function () {
    location.reload();
});


tog = 1

document.querySelectorAll('.box').forEach(item => {


    item.addEventListener('click', function () {

        if (item.style.backgroundColor == 'greenyellow' && item.innerText.length == 0) {
            tog = tog + 1
        }

        else if (item.style.backgroundColor == 'greenyellow' && item.innerText.length !== 0) {

            document.querySelectorAll('.box').forEach(i => {
                if (i.style.backgroundColor == 'blue') {
                    blueId = i.id
                    blueText = i.innerText

                    document.getElementById(blueId).innerText = ''
                    item.innerText = blueText
                    coloring()
                    insertImage()
                    tog = tog + 1

                }
            })
        }



        getId = item.id
        arr = Array.from(getId)
        arr.shift()
        aside = eval(arr.pop())
        arr.push('0')
        aup = eval(arr.join(''))
        a = aside + aup

        //function to display the available paths for all pieces

        function whosTurn(toggle) {
            // PAWN

            if (item.innerText == `${toggle}pawn`) {
                item.style.backgroundColor = 'blue';

                if (tog % 2 !== 0 && aup < 800) {
                    // First move for white pawns
                    if (document.getElementById(`b${a + 100}`).innerText.length == 0) {
                        document.getElementById(`b${a + 100}`).style.backgroundColor = 'greenyellow';
                        if (document.getElementById(`b${a + 200}`).innerText.length == 0 && aup < 300) {
                            document.getElementById(`b${a + 200}`).style.backgroundColor = 'greenyellow';
                        }
                    }
                    if (aside < 8 && document.getElementById(`b${a + 100 + 1}`).innerText.length !== 0) {
                        document.getElementById(`b${a + 100 + 1}`).style.backgroundColor = 'greenyellow';
                    }
                    if (aside > 1 && document.getElementById(`b${a + 100 - 1}`).innerText.length !== 0) {
                        document.getElementById(`b${a + 100 - 1}`).style.backgroundColor = 'greenyellow';
                    }
                }

                if (tog % 2 == 0 && aup > 100) {
                    // First move for black pawns
                    if (document.getElementById(`b${a - 100}`).innerText.length == 0) {
                        document.getElementById(`b${a - 100}`).style.backgroundColor = 'greenyellow';
                        if (document.getElementById(`b${a - 200}`).innerText.length == 0 && aup > 600) {
                            document.getElementById(`b${a - 200}`).style.backgroundColor = 'greenyellow';
                        }
                    }
                    if (aside < 8 && document.getElementById(`b${a - 100 + 1}`).innerText.length !== 0) {
                        document.getElementById(`b${a - 100 + 1}`).style.backgroundColor = 'greenyellow';
                    }
                    if (aside > 1 && document.getElementById(`b${a - 100 - 1}`).innerText.length !== 0) {
                        document.getElementById(`b${a - 100 - 1}`).style.backgroundColor = 'greenyellow';
                    }
                }
                // Second move for pawns
                if (tog % 2 !== 0 && aup >= 800) {
                    if (document.getElementById(`b${a + 100}`).innerText.length == 0) {
                        document.getElementById(`b${a + 100}`).style.backgroundColor = 'greenyellow';
                    }
                    if (aside < 8 && document.getElementById(`b${a + 100 + 1}`).innerText.length !== 0) {
                        document.getElementById(`b${a + 100 + 1}`).style.backgroundColor = 'greenyellow';
                    }
                    if (aside > 1 && document.getElementById(`b${a + 100 - 1}`).innerText.length !== 0) {
                        document.getElementById(`b${a + 100 - 1}`).style.backgroundColor = 'greenyellow';
                    }
                }
                if (tog % 2 == 0 && aup <= 100) {
                    if (document.getElementById(`b${a - 100}`).innerText.length == 0) {
                        document.getElementById(`b${a - 100}`).style.backgroundColor = 'greenyellow';
                    }
                    if (aside < 8 && document.getElementById(`b${a - 100 + 1}`).innerText.length !== 0) {
                        document.getElementById(`b${a - 100 + 1}`).style.backgroundColor = 'greenyellow';
                    }
                    if (aside > 1 && document.getElementById(`b${a - 100 - 1}`).innerText.length !== 0) {
                        document.getElementById(`b${a - 100 - 1}`).style.backgroundColor = 'greenyellow';
                    }
                }
            }

            // KING

            if (item.innerText == `${toggle}king`) {


                if (aside < 8) {
                    document.getElementById(`b${a + 1}`).style.backgroundColor = 'greenyellow'

                }
                if (aside > 1) {

                    document.getElementById(`b${a - 1}`).style.backgroundColor = 'greenyellow'
                }
                if (aup < 800) {

                    document.getElementById(`b${a + 100}`).style.backgroundColor = 'greenyellow'
                }
                if (aup > 100) {

                    document.getElementById(`b${a - 100}`).style.backgroundColor = 'greenyellow'
                }

                if (aup > 100 && aside < 8) {

                    document.getElementById(`b${a - 100 + 1}`).style.backgroundColor = 'greenyellow'
                }
                if (aup > 100 && aside > 1) {

                    document.getElementById(`b${a - 100 - 1}`).style.backgroundColor = 'greenyellow'
                }
                if (aup < 800 && aside < 8) {

                    document.getElementById(`b${a + 100 + 1}`).style.backgroundColor = 'greenyellow'
                }
                if (aup < 800 && aside > 1) {

                    document.getElementById(`b${a + 100 - 1}`).style.backgroundColor = 'greenyellow'
                }

                item.style.backgroundColor = 'blue'

            }

            // KNIGHT

            if (item.innerText == `${toggle}knight`) {


                if (aside < 7 && aup < 800) {
                    document.getElementById(`b${a + 100 + 2}`).style.backgroundColor = 'greenyellow'
                }
                if (aside < 7 && aup > 200) {
                    document.getElementById(`b${a - 100 + 2}`).style.backgroundColor = 'greenyellow'
                }
                if (aside < 8 && aup < 700) {
                    document.getElementById(`b${a + 200 + 1}`).style.backgroundColor = 'greenyellow'
                }
                if (aside > 1 && aup < 700) {
                    document.getElementById(`b${a + 200 - 1}`).style.backgroundColor = 'greenyellow'
                }
                if (aside > 2 && aup < 800) {
                    document.getElementById(`b${a - 2 + 100}`).style.backgroundColor = 'greenyellow'
                }
                if (aside > 2 && aup > 100) {
                    document.getElementById(`b${a - 2 - 100}`).style.backgroundColor = 'greenyellow'
                }
                if (aside < 8 && aup > 200) {
                    document.getElementById(`b${a - 200 + 1}`).style.backgroundColor = 'greenyellow'
                }
                if (aside > 1 && aup > 200) {
                    document.getElementById(`b${a - 200 - 1}`).style.backgroundColor = 'greenyellow'
                }

                item.style.backgroundColor = 'blue'

            }

            // QUEEN

            if (item.innerText == `${toggle}queen`) {


                for (let i = 1; i < 9; i++) {

                    if ((a + i * 100) < 900 && document.getElementById(`b${a + i * 100}`).innerText == 0) {
                        document.getElementById(`b${a + i * 100}`).style.backgroundColor = 'greenyellow'
                    }
                    else if ((a + i * 100) < 900 && document.getElementById(`b${a + i * 100}`).innerText !== 0) {
                        document.getElementById(`b${a + i * 100}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }

                for (let i = 1; i < 9; i++) {

                    if ((a - i * 100) > 100 && document.getElementById(`b${a - i * 100}`).innerText == 0) {
                        document.getElementById(`b${a - i * 100}`).style.backgroundColor = 'greenyellow'
                    }
                    else if ((a - i * 100) > 100 && document.getElementById(`b${a - i * 100}`).innerText !== 0) {
                        document.getElementById(`b${a - i * 100}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }

                for (let i = 1; i < 9; i++) {

                    if ((a + i) < (aup + 9) && document.getElementById(`b${a + i}`).innerText == 0) {
                        document.getElementById(`b${a + i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if ((a + i) < (aup + 9) && document.getElementById(`b${a + i}`).innerText !== 0) {
                        document.getElementById(`b${a + i}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }

                for (let i = 1; i < 9; i++) {

                    if ((a - i) > (aup) && document.getElementById(`b${a - i}`).innerText == 0) {
                        document.getElementById(`b${a - i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if ((a - i) > (aup) && document.getElementById(`b${a - i}`).innerText !== 0) {
                        document.getElementById(`b${a - i}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }



                for (let i = 1; i < 9; i++) {
                    if (i < (900 - aup) / 100 && i < 9 - aside && document.getElementById(`b${a + i * 100 + i}`).innerText.length == 0) {
                        document.getElementById(`b${a + i * 100 + i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if (i < (900 - aup) / 100 && i < 9 - aside && document.getElementById(`b${a + i * 100 + i}`).innerText.length !== 0) {
                        document.getElementById(`b${a + i * 100 + i}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }


                for (let i = 1; i < 9; i++) {
                    if (i < aup / 100 && i < 9 - aside && document.getElementById(`b${a - i * 100 + i}`).innerText.length == 0) {
                        document.getElementById(`b${a - i * 100 + i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if (i < aup / 100 && i < 9 - aside && document.getElementById(`b${a - i * 100 + i}`).innerText.length !== 0) {
                        document.getElementById(`b${a - i * 100 + i}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }


                for (let i = 1; i < 9; i++) {
                    if (i < (900 - aup) / 100 && i < aside && document.getElementById(`b${a + i * 100 - i}`).innerText.length == 0) {
                        document.getElementById(`b${a + i * 100 - i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if (i < (900 - aup) / 100 && i < aside && document.getElementById(`b${a + i * 100 - i}`).innerText.length !== 0) {
                        document.getElementById(`b${a + i * 100 - i}`).style.backgroundColor = 'greenyellow'
                        break
                    }

                }


                for (let i = 1; i < 9; i++) {
                    if (i < aup / 100 && i < aside && document.getElementById(`b${a - i * 100 - i}`).innerText.length == 0) {
                        document.getElementById(`b${a - i * 100 - i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if (i < aup / 100 && i < aside && document.getElementById(`b${a - i * 100 - i}`).innerText.length !== 0) {
                        document.getElementById(`b${a - i * 100 - i}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }



                item.style.backgroundColor = 'blue'

            }

            // BISHOP

            if (item.innerText == `${toggle}bishop`) {


                for (let i = 1; i < 9; i++) {
                    if (i < (900 - aup) / 100 && i < 9 - aside && document.getElementById(`b${a + i * 100 + i}`).innerText.length == 0) {
                        document.getElementById(`b${a + i * 100 + i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if (i < (900 - aup) / 100 && i < 9 - aside && document.getElementById(`b${a + i * 100 + i}`).innerText.length !== 0) {
                        document.getElementById(`b${a + i * 100 + i}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }


                for (let i = 1; i < 9; i++) {
                    if (i < aup / 100 && i < 9 - aside && document.getElementById(`b${a - i * 100 + i}`).innerText.length == 0) {
                        document.getElementById(`b${a - i * 100 + i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if (i < aup / 100 && i < 9 - aside && document.getElementById(`b${a - i * 100 + i}`).innerText.length !== 0) {
                        document.getElementById(`b${a - i * 100 + i}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }


                for (let i = 1; i < 9; i++) {
                    if (i < (900 - aup) / 100 && i < aside && document.getElementById(`b${a + i * 100 - i}`).innerText.length == 0) {
                        document.getElementById(`b${a + i * 100 - i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if (i < (900 - aup) / 100 && i < aside && document.getElementById(`b${a + i * 100 - i}`).innerText.length !== 0) {
                        document.getElementById(`b${a + i * 100 - i}`).style.backgroundColor = 'greenyellow'
                        break
                    }

                }


                for (let i = 1; i < 9; i++) {
                    if (i < aup / 100 && i < aside && document.getElementById(`b${a - i * 100 - i}`).innerText.length == 0) {
                        document.getElementById(`b${a - i * 100 - i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if (i < aup / 100 && i < aside && document.getElementById(`b${a - i * 100 - i}`).innerText.length !== 0) {
                        document.getElementById(`b${a - i * 100 - i}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }



                item.style.backgroundColor = 'blue'

            }

            // ROOK

            if (item.innerText == `${toggle}rook`) {

                for (let i = 1; i < 9; i++) {

                    if ((a + i * 100) < 900 && document.getElementById(`b${a + i * 100}`).innerText == 0) {
                        document.getElementById(`b${a + i * 100}`).style.backgroundColor = 'greenyellow'
                    }
                    else if ((a + i * 100) < 900 && document.getElementById(`b${a + i * 100}`).innerText !== 0) {
                        document.getElementById(`b${a + i * 100}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }

                for (let i = 1; i < 9; i++) {

                    if ((a - i * 100) > 100 && document.getElementById(`b${a - i * 100}`).innerText == 0) {
                        document.getElementById(`b${a - i * 100}`).style.backgroundColor = 'greenyellow'
                    }
                    else if ((a - i * 100) > 100 && document.getElementById(`b${a - i * 100}`).innerText !== 0) {
                        document.getElementById(`b${a - i * 100}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }

                for (let i = 1; i < 9; i++) {

                    if ((a + i) < (aup + 9) && document.getElementById(`b${a + i}`).innerText == 0) {
                        document.getElementById(`b${a + i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if ((a + i) < (aup + 9) && document.getElementById(`b${a + i}`).innerText !== 0) {
                        document.getElementById(`b${a + i}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }

                for (let i = 1; i < 9; i++) {

                    if ((a - i) > (aup) && document.getElementById(`b${a - i}`).innerText == 0) {
                        document.getElementById(`b${a - i}`).style.backgroundColor = 'greenyellow'
                    }
                    else if ((a - i) > (aup) && document.getElementById(`b${a - i}`).innerText !== 0) {
                        document.getElementById(`b${a - i}`).style.backgroundColor = 'greenyellow'
                        break
                    }
                }

                item.style.backgroundColor = 'blue'
            }

        }

        // Toggling the turn

        if (tog % 2 !== 0) {
            document.getElementById('tog').innerText = "White's Turn"
            whosTurn('W')
        }
        if (tog % 2 == 0) {
            document.getElementById('tog').innerText = "Black's Turn"
            whosTurn('B')
        }

        reddish()



    })
})

// Moving the element
document.querySelectorAll('.box').forEach(hathiTest => {

    hathiTest.addEventListener('click', function () {

        if (hathiTest.style.backgroundColor == 'blue') {

            blueId = hathiTest.id
            blueText = hathiTest.innerText

            document.querySelectorAll('.box').forEach(hathiTest2 => {

                hathiTest2.addEventListener('click', function () {
                    if (hathiTest2.style.backgroundColor == 'greenyellow' && hathiTest2.innerText.length == 0) {
                        document.getElementById(blueId).innerText = ''
                        hathiTest2.innerText = blueText
                        coloring()
                        insertImage()

                    }

                })
            })

        }

    })

})




// Prvents from selecting multiple elements
z = 0
document.querySelectorAll('.box').forEach(ee => {
  ee.addEventListener('click', function () {
      z = z + 1
      if (z % 2 == 0 && ee.style.backgroundColor !== 'greenyellow') {
          coloring()
      }
  })
})






/* --- ADDED: In-page winner modal, restart, and start screen controls --- */
(function(){
  // helper to show modal with text
  function showWinnerModal(text){
    const modal = document.getElementById('winnerModal');
    const winnerText = document.getElementById('winnerText');
    if(winnerText) winnerText.innerText = text;
    if(modal){
      modal.setAttribute('aria-hidden','false');
      // disable game area behind
      const main = document.querySelector('.main') || document.querySelector('.container');
      if(main) main.style.pointerEvents = 'none';
    }
  }
  function hideWinnerModal(){
    const modal = document.getElementById('winnerModal');
    if(modal) modal.setAttribute('aria-hidden','true');
    const main = document.querySelector('.main') || document.querySelector('.container');
    if(main) { main.style.pointerEvents = ''; }
  }

  // Restart by reloading the page (simple and reliable)
  document.addEventListener('click', function(e){
    if(e.target && e.target.id === 'restartBtn'){
      hideWinnerModal();
      // reload to reset game state
      location.reload();
    }
    if(e.target && e.target.id === 'closeBtn'){
      hideWinnerModal();
    }
  });

  // Start screen behavior
  const startScreen = document.getElementById('startScreen');
  const startBtn = document.getElementById('startGameBtn');
  

  // Integrate with existing winner-check logic by observing the result banner if present
  // Some previous patch created a __resultBanner; prefer modal instead.
  const originalBanner = document.getElementById && document.getElementById('__resultBanner');
  if(originalBanner){
    // hide original if found
    originalBanner.style.display = 'none';
  }

  // If older polling function used __checkForWinner and __showResult, we override to use modal
  // Poll for kings and show modal when missing.
  var __patchedGameOver = false;
  function __checkForWinnerModal(){
    if(__patchedGameOver) return;
    const boxes = document.querySelectorAll('.box');
    let hasW = false, hasB = false;
    boxes.forEach(b => {
      const txt = b.innerText || '';
      if(txt.indexOf('Wking') !== -1) hasW = true;
      if(txt.indexOf('Bking') !== -1) hasB = true;
    });
    if(!hasW && !hasB){
      __patchedGameOver = true;
      showWinnerModal('Draw');
    } else if(!hasW){
      __patchedGameOver = true;
      showWinnerModal('Black wins');
    } else if(!hasB){
      __patchedGameOver = true;
      showWinnerModal('White wins');
    }
  }

  setInterval(__checkForWinnerModal, 350);
})();
/* --- END JS PATCH --- */



/* --- Enhanced start behavior, options, and simple AI --- */
(function(){
  // Start screen controls
  const startScreen = document.getElementById('startScreen');
  const startBtn = document.getElementById('startGameBtn');
  const chooseWhite = document.getElementById('chooseWhite');
  const chooseBlack = document.getElementById('chooseBlack');
  const mode2p = document.getElementById('mode2p');
  const modeAIe = document.getElementById('modeAI_easy');
  const modeAIh = document.getElementById('modeAI_hard');
  const soundOnCheckbox = document.getElementById('soundOn');
  const startSound = document.getElementById('startSound');
  let playerSide = 'W'; // 'W' or 'B'
  let playMode = '2P'; // '2P', 'AI_E', 'AI_H'
  // handle selection toggles
  function toggleSelected(group, btn){
    group.forEach(b=> b.classList.remove('selected'));
    btn.classList.add('selected');
  }
  if(chooseWhite && chooseBlack){
    chooseWhite.addEventListener('click', ()=> { toggleSelected([chooseWhite, chooseBlack], chooseWhite); playerSide='W'; });
    chooseBlack.addEventListener('click', ()=> { toggleSelected([chooseWhite, chooseBlack], chooseBlack); playerSide='B'; });
  }
  if(mode2p && modeAIe && modeAIh){
    mode2p.addEventListener('click', ()=> { toggleSelected([mode2p,modeAIe,modeAIh], mode2p); playMode='2P'; });
    modeAIe.addEventListener('click', ()=> { toggleSelected([mode2p,modeAIe,modeAIh], modeAIe); playMode='AI_E'; });
    modeAIh.addEventListener('click', ()=> { toggleSelected([mode2p,modeAIe,modeAIh], modeAIh); playMode='AI_H'; });
  }

  function playStartSound(){
    try{ if(soundOnCheckbox && soundOnCheckbox.checked && startSound && startSound.play) startSound.play(); }catch(e){}
  }

  // fade-out then hide overlay
  if(startBtn && startScreen){
    startBtn.addEventListener('click', function(){
      playStartSound();
      startScreen.classList.add('fade-out');
      // after animation, hide
      setTimeout(()=> { startScreen.style.display='none'; startScreen.classList.remove('fade-out'); 
                        // store selections on window for other scripts
                        window.__playerSide = playerSide; window.__playMode = playMode; }, 750);
    });
  }

  // Simple AI controller for Black side (plays when playMode !== '2P' and AI is assigned black)
  // We'll monitor moves by observing DOM changes: whenever a move happens (a box's innerText changes),
  // we'll schedule an AI move if it's AI's turn.
  let lastBoardSnapshot = '';
  function snapshotBoard(){
    const boxes = document.querySelectorAll('.box');
    let s = '';
    boxes.forEach(b => s += (b.innerText||'') + '|');
    return s;
  }

  function findGreensAndClickRandom(){
    const greens = Array.from(document.querySelectorAll('.box')).filter(b=> b.style.backgroundColor === 'greenyellow' || b.style.backgroundColor === 'rgb(173, 255, 47)');
    if(greens.length === 0) return false;
    const tgt = greens[Math.floor(Math.random()*greens.length)];
    try { tgt.click(); return true; } catch(e){ return false; }
  }

  function aiMakeMoveForBlack(){
    // find black piece that when clicked produces greenyellow targets
    const boxes = Array.from(document.querySelectorAll('.box'));
    // shuffle boxes to randomize
    for(let i=boxes.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [boxes[i],boxes[j]]=[boxes[j],boxes[i]]; }
    for(const b of boxes){
      const txt = b.innerText || '';
      if(txt.startsWith('B')){
        // simulate click to select piece
        b.click();
        // wait a short time for highlights to appear, then pick a random green
        const picked = setTimeout(()=> {
          const done = findGreensAndClickRandom();
          // if no greens, deselect by clicking again (try to clear)
          if(!done) b.click();
        }, 180 + Math.floor(Math.random()*420)); // vary delay 180-600ms
        return true;
      }
    }
    return false;
  }

  // Poll for board changes and auto-move for AI
  setInterval(()=>{
    const mode = window.__playMode || playMode;
    const player = window.__playerSide || playerSide;
    const curr = snapshotBoard();
    if(curr !== lastBoardSnapshot){
      // board changed, maybe a move just happened
      lastBoardSnapshot = curr;
      // if AI is active and it's AI's turn, schedule AI move
      if(mode !== '2P'){
        // determine whose move it is by simple heuristic: count white vs black moves? 
        // Simpler: if player chose White, then AI is Black and should move after player moves.
        // We'll check if it's Black to move by scanning for any highlighted greens that belong to black selection - but simpler heuristic:
        if(mode.startsWith('AI') && player === 'W'){
          // assume player just moved (white), so AI (black) should move
          setTimeout(()=> { aiMakeMoveForBlack(); }, 500 + Math.floor(Math.random()*500));
        } else if(mode.startsWith('AI') && player === 'B'){
          // player chose black, AI plays white, so if a move happened by black, AI should move for white
          setTimeout(()=> { 
            // AI for white: choose a white piece and move (same logic but for W)
            const boxes = Array.from(document.querySelectorAll('.box'));
            for(let i=boxes.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [boxes[i],boxes[j]]=[boxes[j],boxes[i]]; }
            for(const b of boxes){
              const txt = b.innerText || '';
              if(txt.startsWith('W')){
                b.click();
                setTimeout(()=> { const done = findGreensAndClickRandom(); if(!done) b.click(); }, 180 + Math.floor(Math.random()*420));
                return;
              }
            }
          }, 500 + Math.floor(Math.random()*500));
        }
      }
    }
  }, 350);

})(); 
/* --- end enhanced UI/AI --- */




/* --- START FIX: ensure Start Game button works by attaching listener after DOMContentLoaded --- */
(function(){
  function initStartButtonOnce(){
    try{
      var startScreen = document.getElementById('startScreen');
      var startBtn = document.getElementById('startGameBtn');
      var startSound = document.getElementById('startSound');
      if(!startScreen || !startBtn) return false;
      // remove any previously attached click handlers by cloning node
      var newStartBtn = startBtn.cloneNode(true);
      startBtn.parentNode.replaceChild(newStartBtn, startBtn);
      newStartBtn.addEventListener('click', function(e){
        e.preventDefault();
        // play sound if enabled and available
        try{ if(startSound && startSound.play){ startSound.play().catch(function(){/*ignore*/}); } }catch(err){}
        // apply fade-out class for animation, then hide overlay
        startScreen.classList.add('fade-out');
        setTimeout(function(){
          startScreen.style.display = 'none';
          startScreen.classList.remove('fade-out');
          // store selected options if UI exists (keep previous behavior)
          var chooseWhite = document.getElementById('chooseWhite');
          var chooseBlack = document.getElementById('chooseBlack');
          var mode2p = document.getElementById('mode2p');
          var modeAIe = document.getElementById('modeAI_easy');
          var modeAIh = document.getElementById('modeAI_hard');
          var soundOn = document.getElementById('soundOn');
          // set globals for other scripts to read
          if(window){ 
            window.__playerSide = (chooseBlack && chooseBlack.classList.contains('selected')) ? 'B' : 'W';
            if(modeAIe && modeAIe.classList.contains('selected')) window.__playMode = 'AI_E';
            else if(modeAIh && modeAIh.classList.contains('selected')) window.__playMode = 'AI_H';
            else window.__playMode = '2P';
            window.__soundOn = !!(soundOn && soundOn.checked);
          }
        }, 700);
      });
      return true;
    }catch(e){
      return false;
    }
  }

  if(document.readyState === 'complete' || document.readyState === 'interactive'){
    initStartButtonOnce();
  } else {
    document.addEventListener('DOMContentLoaded', initStartButtonOnce);
  }
})();
/* --- END START FIX --- */

