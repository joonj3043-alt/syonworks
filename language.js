(()=>{
 const navHost=document.querySelector('.header .nav-wrap');
 const host=navHost||document.querySelector('main');
 if(!host)return;
 const wrapper=document.createElement('div');wrapper.className='syon-language notranslate';wrapper.setAttribute('translate','no');
 wrapper.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><select aria-label="Language"><option value="ko">한국어</option><option value="en">English</option><option value="ja">日本語</option><option value="zh-CN">简体中文</option></select><div id="syon-translate-engine" aria-hidden="true"></div>';
 if(navHost){host.insertBefore(wrapper,host.querySelector('#menu'));}else{const bar=document.createElement('div');bar.className='syon-language-standalone';bar.append(wrapper);host.prepend(bar);}
 const select=wrapper.querySelector('select'),engine=wrapper.querySelector('#syon-translate-engine');
 const supported=['ko','en','ja','zh-CN'];let lang='ko';try{const saved=localStorage.getItem('syon-language');if(supported.includes(saved))lang=saved;}catch{}select.value=lang;
 const labels={ko:'한국어',en:'English',ja:'日本語','zh-CN':'简体中文'};
 function updateLabel(){wrapper.title='Language · '+labels[lang];select.setAttribute('aria-label','Language · '+labels[lang]);}
 updateLabel();
 function cookie(value){document.cookie='googtrans='+value+'; path=/; SameSite=Lax';if(location.hostname==='syonworks.com'||location.hostname.endsWith('.syonworks.com'))document.cookie='googtrans='+value+'; path=/; domain=.syonworks.com; SameSite=Lax';}
 function apply(){const combo=engine.querySelector('.goog-te-combo');if(combo&&lang!=='ko'){combo.value=lang;combo.dispatchEvent(new Event('change',{bubbles:true}));}}
 let loading=false;
 function load(){if(loading)return;loading=true;window.syonTranslateInit=()=>{new google.translate.TranslateElement({pageLanguage:'ko',includedLanguages:'en,ja,zh-CN',autoDisplay:false},engine.id);let observer=new MutationObserver(()=>{if(engine.querySelector('.goog-te-combo')){observer.disconnect();apply();}});observer.observe(engine,{childList:true,subtree:true});apply();};const script=document.createElement('script');script.src='https://translate.google.com/translate_a/element.js?cb=syonTranslateInit';script.async=true;script.onerror=()=>{loading=false;script.remove();select.value='ko';lang='ko';updateLabel();cookie('/ko/ko');try{localStorage.setItem('syon-language','ko');}catch{}alert('Translation is currently unavailable. Please try again later.');};document.head.append(script);}
 select.addEventListener('change',()=>{lang=select.value;updateLabel();try{localStorage.setItem('syon-language',lang);}catch{}cookie('/ko/'+lang);if(lang==='ko'){location.reload();return;}load();apply();});
 if(lang!=='ko'){cookie('/ko/'+lang);load();}
})();
