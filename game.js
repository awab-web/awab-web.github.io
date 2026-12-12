let nameNew=document.getElementById('name-new');
let metaOld=document.getElementById('meta-old');

function cartClose () {
  
  if (nameNew.textContent==='متاح للعمل') {nameNew.textContent='مشغول حاليا';
    metaOld.textContent='تحويل الحاله الى مشغول';
  } else {
    nameNew.textContent='متاح للعمل';
    metaOld.textContent='تحويل الحاله الى متاح';
  }

}

metaOld.addEventListener('click',cartClose);




