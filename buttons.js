const BUTTONS = document.getElementById("button-container")
STYKKE.focus()

function moveCursor(el) {
  if (typeof el.selectionStart == "number") {
      el.selectionStart = el.selectionEnd = el.value.length-1;
  } else if (typeof el.createTextRange != "undefined") {
      el.focus();
      var range = el.createTextRange();
      range.collapse(false);
      range.select();
  }
}

STYKKE.onblur = function (event) { 
    let blurEl = this; 
    setTimeout(function() {
        blurEl.focus()
    }, 10);
}

BUTTONS.addEventListener('click', (event) => {
    const isButton = event.target.nodeName === 'BUTTON';
    if (!isButton) {
      return;
    }
    
    STYKKE.value = STYKKE.value + event.target.innerHTML

    if (event.target.innerHTML == "sqrt()"){
     moveCursor(STYKKE)
    }
  })
  