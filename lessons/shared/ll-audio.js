/* LinguaLecta: make the Italian voice play on phones (23 Dec 2026).
   - iPhone: speech is muted by the silent switch unless the page uses the "playback" audio session,
     and nothing plays until the page has been touched once. On the first tap we switch to playback
     (navigator.audioSession, plus a short silent sound for older iOS) and wake up the speech engine.
   - Safari and Chrome sometimes drop an utterance spoken right after speechSynthesis.cancel():
     speak() now waits a moment after a cancel, and resumes a paused engine first.
   Loaded before the page's own scripts, so every existing speak() call gets this. */
(function(){
  var ss = window.speechSynthesis;
  var SILENT = "data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
  function playbackSession(){ try{ if(navigator.audioSession) navigator.audioSession.type = "playback"; }catch(e){} }
  playbackSession();
  if(!ss || ss.__llAudio) return;
  ss.__llAudio = true;
  var speak = ss.speak.bind(ss), cancel = ss.cancel.bind(ss), lastCancel = 0;
  ss.cancel = function(){ lastCancel = Date.now(); return cancel(); };
  ss.speak = function(u){
    try{ if(ss.paused) ss.resume(); }catch(e){}
    var wait = 90 - (Date.now() - lastCancel);
    if(wait > 0) setTimeout(function(){ speak(u); }, wait); else speak(u);
  };
  var unlocked = false;
  function unlock(){
    if(unlocked) return; unlocked = true;
    playbackSession();
    try{ var a = new Audio(SILENT); a.setAttribute("playsinline",""); a.volume = 0.01; var p = a.play(); if(p && p.catch) p.catch(function(){}); }catch(e){}
    try{ if(!ss.speaking && !ss.pending){ var w = new SpeechSynthesisUtterance(" "); w.volume = 0; w.lang = "it-IT"; speak(w); } }catch(e){}
    ["pointerdown","touchend","click","keydown"].forEach(function(t){ document.removeEventListener(t, unlock, true); });
  }
  ["pointerdown","touchend","click","keydown"].forEach(function(t){ document.addEventListener(t, unlock, true); });
  /* back from another app or the lock screen: iOS can leave the engine paused */
  document.addEventListener("visibilitychange", function(){ if(!document.hidden){ playbackSession(); try{ if(ss.paused) ss.resume(); }catch(e){} } });
})();
