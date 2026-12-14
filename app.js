// Simple dynamic counter (demo only)
(function(){
  const initial = 247;
  const saved = localStorage.getItem('fh_signups');
  const countEl = document.getElementById('signup-count');
  if(countEl){
    const total = saved ? parseInt(saved,10) : initial;
    countEl.textContent = total;
  }
})();