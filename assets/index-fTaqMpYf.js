(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={home:`<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>`,book:`<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/>`,brush:`<path d="m14.5 4.5 5 5"/><path d="m4 20 3.4-.8L19.5 7 17 4.5 4.8 16.6z"/><path d="m13.5 6 4.5 4.5"/><path d="M4 20h6"/>`,quiz:`<circle cx="12" cy="12" r="9"/><path d="M9.4 9.2a2.7 2.7 0 1 1 4.2 2.2c-1 .7-1.6 1.2-1.6 2.6"/><circle cx="12" cy="17.2" r=".7" fill="currentColor" stroke="none"/>`,flame:`<path d="M12 22c4 0 7-2.7 7-6.6 0-3-1.8-5-3.7-6.8-.6-.6-1.3-1.4-1.8-2.6-2 1.3-3.1 3.2-3.1 5.2-1-.7-1.5-1.6-1.8-2.8C6.4 10 5 12.3 5 15.4 5 19.3 8 22 12 22z"/><path d="M12 22c-1.8 0-3-1.4-3-3.2 0-1.7 1.1-2.7 2.9-4.6 1.7 1.9 3.1 3 3.1 4.7 0 1.7-1.2 3.1-3 3.1z"/>`,volume:`<path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.2 6.3a7.8 7.8 0 0 1 0 11.4"/>`,arrowRight:`<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>`,arrowLeft:`<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>`,check:`<path d="m5 12.5 4.5 4.5L19 7.5"/>`,play:`<path d="M8 5.5v13l10.5-6.5z"/>`,refresh:`<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20v-4h-4"/>`,eye:`<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`,clock:`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>`,trophy:`<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5v1.5A3.5 3.5 0 0 0 8.5 11"/><path d="M16 6h3v1.5A3.5 3.5 0 0 1 15.5 11"/><path d="M12 13v4"/><path d="M8.5 20h7"/><path d="M10 17h4v3h-4z"/>`,bulb:`<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>`,sparkles:`<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>`,users:`<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5a3.5 3.5 0 0 1 0 7"/><path d="M17 14.5a6.5 6.5 0 0 1 4.5 5.5"/>`,utensils:`<path d="M7 3v8"/><path d="M4 3v4a3 3 0 0 0 6 0V3"/><path d="M7 11v10"/><path d="M17 3c-2 2-3 5-3 8h3v10"/><path d="M17 3v8"/>`,chat:`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8"/><path d="M8 12.5h5"/>`,hash:`<path d="M9 3 7 21"/><path d="M17 3l-2 18"/><path d="M4 9h17"/><path d="M3 15h17"/>`,close:`<path d="M6 6l12 12"/><path d="M18 6 6 18"/>`,star:`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>`,target:`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>`,arrowUpRight:`<path d="M7 17 17 7"/><path d="M8 7h9v9"/>`,menu:`<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>`,shield:`<path d="M12 3 5 6v5c0 4.4 2.8 8 7 10 4.2-2 7-5.6 7-10V6z"/><path d="m9 12 2 2 4-4"/>`,lock:`<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path d="M12 14.5v2.5"/>`,user:`<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>`,map:`<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14"/><path d="M15 6v14"/>`,paw:`<circle cx="6" cy="9" r="2"/><circle cx="10.5" cy="5.5" r="2"/><circle cx="15.5" cy="5.5" r="2"/><circle cx="20" cy="9" r="2"/><path d="M12.8 11.5c-2.4 0-4 1.5-5.4 3.3-1.2 1.5-2.6 3-2.6 4.7 0 1.6 1.2 2.5 2.7 2.5 1.4 0 2.6-.7 4.9-.7s3.7.7 5 .7c1.5 0 2.7-.9 2.7-2.5 0-1.7-1.4-3.2-2.6-4.7-1.4-1.8-2.6-3.3-5-3.3z"/>`,calendar:`<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M3.5 10h17"/><path d="M8 14h2"/><path d="M14 14h2"/><path d="M8 17.2h2"/>`,mic:`<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/>`,hand:`<path d="M8 12V6a1.5 1.5 0 0 1 3 0v5"/><path d="M11 11V5a1.5 1.5 0 0 1 3 0v6"/><path d="M14 11V7a1.5 1.5 0 0 1 3 0v7"/><path d="M17 11.5V10a1.5 1.5 0 0 1 3 0v5.5c0 3.6-2.4 6-6 6h-1.5c-2.2 0-3.7-.7-5.2-2.3L4 15.5a1.6 1.6 0 0 1 2.3-2.2L8 15"/>`};function t(t,n=20,r=``){return`<svg class="icon ${r}" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e[t]??``}</svg>`}var n=`hanzi-kita:progress:v1`,r=()=>({completedLessons:[],masteredHanzi:[],quizBest:0,quizAttempts:0,quizXp:0,activityDates:[],speakingDone:[],pitStopsDone:[],vocabStats:{},reviewXp:0,reviewSessions:0}),i=[1,3,7,14,30];function a(){try{let e=localStorage.getItem(n);if(!e)return r();let t=JSON.parse(e);return{...r(),...t,completedLessons:Array.isArray(t.completedLessons)?t.completedLessons:[],masteredHanzi:Array.isArray(t.masteredHanzi)?t.masteredHanzi:[],quizBest:Number.isFinite(t.quizBest)?t.quizBest:0,quizAttempts:Number.isFinite(t.quizAttempts)?t.quizAttempts:0,quizXp:Number.isFinite(t.quizXp)?t.quizXp:0,activityDates:Array.isArray(t.activityDates)?t.activityDates:[],speakingDone:Array.isArray(t.speakingDone)?t.speakingDone:[],pitStopsDone:Array.isArray(t.pitStopsDone)?t.pitStopsDone:[],vocabStats:t.vocabStats&&typeof t.vocabStats==`object`&&!Array.isArray(t.vocabStats)?t.vocabStats:{},reviewXp:Number.isFinite(t.reviewXp)?t.reviewXp:0,reviewSessions:Number.isFinite(t.reviewSessions)?t.reviewSessions:0}}catch{return r()}}var o=a(),s=new Set;function c(){try{localStorage.setItem(n,JSON.stringify(o))}catch{}for(let e of s)e(o)}function l(){for(let e of s)e(o)}function u(e){return s.add(e),()=>s.delete(e)}function d(){return o}function f(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function p(){let e=f();o.activityDates.includes(e)||(o.activityDates=[...o.activityDates,e].slice(-400))}function m(e=new Date){let t=new Set(o.activityDates);if(t.size===0)return 0;let n=new Date(e.getFullYear(),e.getMonth(),e.getDate());if(!t.has(f(n))&&(n.setDate(n.getDate()-1),!t.has(f(n))))return 0;let r=0;for(;t.has(f(n));)r+=1,n.setDate(n.getDate()-1);return r}function h(){return o.completedLessons.length}function g(){return o.masteredHanzi.length}function _(){return o.completedLessons.length*20+o.masteredHanzi.length*10+o.quizXp+o.reviewXp}function v(e){return o.completedLessons.includes(e)}function y(e){return o.completedLessons.includes(e)?(o.completedLessons=o.completedLessons.filter(t=>t!==e),c(),!1):(o.completedLessons=[...o.completedLessons,e],p(),c(),!0)}function b(e){return o.speakingDone.includes(e)}function x(e){return o.speakingDone.includes(e)?(o.speakingDone=o.speakingDone.filter(t=>t!==e),c(),!1):(o.speakingDone=[...o.speakingDone,e],p(),c(),!0)}function S(e){return o.pitStopsDone.includes(e)}function C(e){return o.pitStopsDone.includes(e)?(o.pitStopsDone=o.pitStopsDone.filter(t=>t!==e),c(),!1):(o.pitStopsDone=[...o.pitStopsDone,e],p(),c(),!0)}function w(e){return o.masteredHanzi.includes(e)}function ee(e){return!o.masteredHanzi.includes(e)&&(o.masteredHanzi=[...o.masteredHanzi,e],p(),c(),!0)}function T(e){let t=e>o.quizBest;return o.quizAttempts+=1,t&&(o.quizBest=e),o.quizXp+=Math.max(0,e)*2,e>0&&p(),c(),{isNewBest:t&&e>0}}function E(e,t=new Date){return f(new Date(t.getFullYear(),t.getMonth(),t.getDate()+e))}function D(){return o.vocabStats}function te(e,t){let n=o.vocabStats[e]??{correct:0,wrong:0,streak:0,due:null,lastSeen:null},r=f(),a={...n,lastSeen:r};return t?(a.correct=n.correct+1,a.streak=n.streak+1,a.due=E(i[Math.min(a.streak,i.length)-1])):(a.wrong=n.wrong+1,a.streak=0,a.due=r),o.vocabStats={...o.vocabStats,[e]:a},p(),c(),a}function O(e){o.reviewSessions+=1,o.reviewXp+=Math.max(0,e)*2,e>0&&p(),c()}function ne(){o=r();try{localStorage.removeItem(n)}catch{}l()}typeof window<`u`&&window.addEventListener(`storage`,e=>{e.key===n&&(o=a(),l())});function k(e=``){return String(e).replace(/[&<>"']/g,e=>{switch(e){case`&`:return`&amp;`;case`<`:return`&lt;`;case`>`:return`&gt;`;case`"`:return`&quot;`;default:return`&#39;`}})}var re=`./audio/`,A=[],j=null,ie=null,M=null;function ae(){typeof window<`u`&&`speechSynthesis`in window&&(A=window.speechSynthesis.getVoices()||[])}typeof window<`u`&&`speechSynthesis`in window&&(ae(),window.speechSynthesis.addEventListener?.(`voiceschanged`,ae));function oe(){return ie||=fetch(`${re}index.json`).then(e=>e.ok?e.json():{}).then(e=>j=e&&typeof e==`object`?e:{}).catch(()=>j={})}oe();function se(){return A.length===0&&ae(),A.find(e=>/^zh[-_]CN/i.test(e.lang))||A.find(e=>/^zh/i.test(e.lang))||A.find(e=>/chinese|mandarin|中文|普通话/i.test(e.name))||null}function N(e){return String(e).replace(/[？?！!。，,、；;：:]/g,` `).replace(/\s+/g,` `).trim()}function ce(){if(M){try{M.pause()}catch{}M=null}}function P(e,t){if(typeof window>`u`||!(`speechSynthesis`in window)||window.SpeechSynthesisUtterance===void 0)return!1;try{ce();let n=new SpeechSynthesisUtterance(e);return n.lang=`zh-CN`,n.rate=.78,n.pitch=1,t&&(n.voice=t),window.speechSynthesis.cancel(),window.speechSynthesis.speak(n),!0}catch{return!1}}function F(e){let t=j?j[e]:null;if(!t||typeof window>`u`||typeof window.Audio!=`function`)return!1;try{ce(),`speechSynthesis`in window&&window.speechSynthesis.cancel();let e=new window.Audio(`${re}${t}`);M=e,e.addEventListener(`ended`,()=>{M===e&&(M=null)});let n=e.play();return n&&typeof n.catch==`function`&&n.catch(()=>{M===e&&(M=null)}),!0}catch{return!1}}function le(e){let t=String(e??``).trim(),n=N(t);if(!n)return!1;let r=typeof window<`u`&&`speechSynthesis`in window&&window.SpeechSynthesisUtterance!==void 0,i=r?se():null;return i?P(n,i):j===null?(oe().then(e=>{e[t]||e[n]?F(e[t]?t:n):r&&P(n,null)}),!0):F(t)||n!==t&&F(n)?!0:r?P(n,null):!1}function I(e,{label:n=``,extraClass:r=``}={}){let i=!!n;return`<button type="button" class="speak-btn ${i?`speak-btn-label`:``} ${r}" data-speak="${k(e)}" aria-label="Dengarkan pelafalan ${k(e)}" title="Dengarkan pelafalan">${t(`volume`,18)}${i?`<span>${k(n)}</span>`:``}</button>`}function L(e,n=`default`){let r=document.getElementById(`toast-region`);if(!r)return;let i=document.createElement(`div`);i.className=`toast toast-${n}`,i.setAttribute(`role`,`status`),i.innerHTML=`${t(n===`success`?`check`:n===`error`?`close`:`sparkles`,18)}<span>${k(e)}</span>`,r.appendChild(i),requestAnimationFrame(()=>i.classList.add(`is-visible`)),window.setTimeout(()=>{i.classList.remove(`is-visible`),window.setTimeout(()=>i.remove(),260)},3200)}function ue({title:e,message:n,confirmText:r=`Ya, lanjutkan`,cancelText:i=`Batal`,danger:a=!1}){return new Promise(o=>{document.getElementById(`dialog-root`)||document.body;let s=document.createElement(`div`);s.className=`dialog-backdrop`,s.innerHTML=`
      <div class="dialog-card" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-desc">
        <div class="dialog-icon ${a?`is-danger`:``}">${t(a?`refresh`:`bulb`,22)}</div>
        <h2 id="dialog-title">${k(e)}</h2>
        <p id="dialog-desc">${k(n)}</p>
        <div class="dialog-actions">
          <button type="button" class="btn btn-outline" data-dialog-action="cancel">${k(i)}</button>
          <button type="button" class="btn ${a?`btn-danger`:`btn-primary`}" data-dialog-action="confirm">${k(r)}</button>
        </div>
      </div>`;let c=document.activeElement,l=e=>{document.removeEventListener(`keydown`,u),s.remove(),c instanceof HTMLElement&&c.focus?.(),o(e)},u=e=>{e.key===`Escape`&&l(!1)};s.addEventListener(`click`,e=>{e.target===s&&l(!1);let t=e.target.closest(`[data-dialog-action]`);t&&l(t.dataset.dialogAction===`confirm`)}),document.addEventListener(`keydown`,u),document.body.appendChild(s),s.querySelector(`[data-dialog-action="confirm"]`)?.focus()})}var de=[{id:`tata-bahasa`,number:`09`,title:`Tata Bahasa Dasar`,subtitle:`Susun kalimat Mandarin pertamamu`,description:`Pahami urutan Subjek–Predikat–Objek, kata ganti orang, kata kerja 是, kata sifat dengan 很, kepemilikan 的, pertanyaan, dan negasi.`,duration:12,icon:`book`,accent:`red`,hanziSet:`tatabahasa`,speaking:{hanzi:`我吃炒饭，你呢？`,pinyin:`Wǒ chī chǎofàn, nǐ ne?`,meaning:`Saya makan nasi goreng, kamu bagaimana?`,tip:`Partikel 呢 (ne) dipakai untuk mengembalikan pertanyaan kepada lawan bicara.`},goals:[`Menyusun kalimat S + P + O sederhana`,`Menggunakan 是, 很, 的, 不, dan 有 dengan tepat`,`Bertanya dengan 吗 dan kata tanya`],vocab:[[`我们`,`wǒmen`,`kami; kita`,`我们学习汉语。`,`Wǒmen xuéxí Hànyǔ.`,`Kami belajar bahasa Mandarin.`],[`你们`,`nǐmen`,`kalian`,`你们是学生吗？`,`Nǐmen shì xuéshēng ma?`,`Apakah kalian murid?`],[`他们`,`tāmen`,`mereka`,`他们喝茶。`,`Tāmen hē chá.`,`Mereka minum teh.`],[`学生`,`xuéshēng`,`pelajar`,`我是学生。`,`Wǒ shì xuéshēng.`,`Saya pelajar.`],[`炒饭`,`chǎofàn`,`nasi goreng`,`我吃炒饭。`,`Wǒ chī chǎofàn.`,`Saya makan nasi goreng.`],[`汉语`,`Hànyǔ`,`bahasa Mandarin`,`我们学习汉语。`,`Wǒmen xuéxí Hànyǔ.`,`Kami belajar bahasa Mandarin.`],[`什么`,`shénme`,`apa`,`你叫什么名字？`,`Nǐ jiào shénme míngzi?`,`Namamu siapa?`],[`谁`,`shéi`,`siapa`,`他是谁？`,`Tā shì shéi?`,`Dia siapa?`],[`哪里`,`nǎlǐ`,`di mana`,`你在哪里？`,`Nǐ zài nǎlǐ?`,`Kamu di mana?`],[`为什么`,`wèishénme`,`mengapa`,`你为什么学习汉语？`,`Nǐ wèishénme xuéxí Hànyǔ?`,`Mengapa kamu belajar bahasa Mandarin?`],[`怎么`,`zěnme`,`bagaimana`,`这个字怎么写？`,`Zhège zì zěnme xiě?`,`Bagaimana cara menulis karakter ini?`],[`喜欢`,`xǐhuan`,`suka`,`我喜欢吃炒饭。`,`Wǒ xǐhuan chī chǎofàn.`,`Saya suka makan nasi goreng.`]],grammar:{title:`Struktur kalimat dasar: S + P + O`,pattern:`Subjek + Predikat + Objek`,explanation:`Urutan kalimat Mandarin sama seperti bahasa Indonesia. Kata kerja tidak berubah bentuk; waktu ditandai dengan kata keterangan.`,examples:[[`我吃炒饭。`,`Wǒ chī chǎofàn.`,`Saya makan nasi goreng.`],[`他喝茶。`,`Tā hē chá.`,`Dia minum teh.`],[`我们学习汉语。`,`Wǒmen xuéxí Hànyǔ.`,`Kami belajar bahasa Mandarin.`]]},grammarPoints:[{title:`Kata ganti orang`,pattern:`我 / 你 / 他 / 她 + 们 (jamak untuk manusia)`,explanation:`们 (men) menandai jamak dan hanya dipakai untuk manusia: 我们 (kami/kita), 你们 (kalian), 他们 (mereka).`,examples:[[`我们是学生。`,`Wǒmen shì xuéshēng.`,`Kami pelajar.`],[`她是老师。`,`Tā shì lǎoshī.`,`Dia guru.`],[`你们喝茶吗？`,`Nǐmen hē chá ma?`,`Apakah kalian minum teh?`]]},{title:`Kata kerja “adalah”: 是 (shì)`,pattern:`A + 是 + B`,explanation:`Pakai 是 untuk menghubungkan dua kata benda. Jangan pakai 是 di depan kata sifat: 我很好 benar, 我是很好 salah.`,examples:[[`我是学生。`,`Wǒ shì xuéshēng.`,`Saya pelajar.`],[`他是老师。`,`Tā shì lǎoshī.`,`Dia guru.`],[`我很好。`,`Wǒ hěn hǎo.`,`Saya baik.`]]},{title:`Kata sifat dengan 很 (hěn)`,pattern:`Subjek + 很 + Kata Sifat`,explanation:`很 sering tidak perlu diterjemahkan “sangat”. Fungsinya menjadi penghubung antara subjek dan kata sifat.`,examples:[[`炒饭很好吃。`,`Chǎofàn hěn hǎochī.`,`Nasi goreng sangat enak.`],[`汉语很难。`,`Hànyǔ hěn nán.`,`Bahasa Mandarin sangat sulit.`],[`我很好。`,`Wǒ hěn hǎo.`,`Saya baik.`]]},{title:`Kepemilikan dengan 的 (de)`,pattern:`Pemilik + 的 + Benda`,explanation:`的 berarti “milik” atau “dari”. Untuk anggota keluarga dekat, 的 sering tidak dipakai.`,examples:[[`我的炒饭`,`wǒ de chǎofàn`,`nasi goreng saya`],[`他的书`,`tā de shū`,`bukunya dia`],[`四川的菜`,`Sìchuān de cài`,`masakan Sichuan`]]},{title:`Bertanya dengan 吗 dan kata tanya`,pattern:`Kalimat + 吗？ · Kata tanya tanpa 吗`,explanation:`Tambahkan 吗 di akhir kalimat untuk pertanyaan ya/tidak. Untuk kata tanya seperti 什么, 谁, 哪里, 为什么, 怎么, jangan tambahkan 吗.`,examples:[[`你吃炒饭吗？`,`Nǐ chī chǎofàn ma?`,`Apakah kamu makan nasi goreng?`],[`你叫什么名字？`,`Nǐ jiào shénme míngzi?`,`Namamu siapa?`],[`你在哪里？`,`Nǐ zài nǎlǐ?`,`Kamu di mana?`]]},{title:`Menyangkal dengan 不 (bù)`,pattern:`不 + Kata Kerja / Kata Sifat · 没有 = belum/tidak punya`,explanation:`不 berubah bunyi menjadi bú sebelum nada ke-4, misalnya 不是 dibaca bú shì. Untuk “belum” atau “tidak punya”, pakai 没有 (méiyǒu).`,examples:[[`我不吃。`,`Wǒ bù chī.`,`Saya tidak makan.`],[`他不高。`,`Tā bù gāo.`,`Dia tidak tinggi.`],[`我没有钱。`,`Wǒ méiyǒu qián.`,`Saya tidak punya uang.`]]},{title:`Kata kerja “ada/punya”: 有 (yǒu)`,pattern:`Subjek + 有 + Benda`,explanation:`有 berarti “punya” atau “ada”. Bentuk negasinya 没有 (méiyǒu).`,examples:[[`我有炒饭。`,`Wǒ yǒu chǎofàn.`,`Saya punya nasi goreng.`],[`这里有餐厅。`,`Zhèlǐ yǒu cāntīng.`,`Di sini ada restoran.`],[`我没有钱。`,`Wǒ méiyǒu qián.`,`Saya tidak punya uang.`]]},{title:`Contoh gabungan`,pattern:`Subjek + 很 + 喜欢 + Objek，因为 …`,explanation:`喜欢 (xǐhuan) = suka, 因为 (yīnwèi) = karena, 它 (tā) = ia untuk benda.`,examples:[[`我很喜欢吃四川炒饭，因为它很好吃。`,`Wǒ hěn xǐhuan chī Sìchuān chǎofàn, yīnwèi tā hěn hǎochī.`,`Saya sangat suka makan nasi goreng Sichuan, karena sangat enak.`]]}]},{id:`aspek-waktu`,number:`10`,title:`Aspek Waktu & Kata Kerja Bantu`,subtitle:`Kapan aksi terjadi dan bagaimana rasanya`,description:`Tandai aksi yang sudah, sedang, akan, ingin, atau pernah terjadi dengan 了, 在, 要, 会, 想, 过, dan 正在.`,duration:12,icon:`clock`,accent:`gold`,hanziSet:`aspekwaktu`,speaking:{hanzi:`我正在学习汉语。`,pinyin:`Wǒ zhèngzài xuéxí Hànyǔ.`,meaning:`Saya sedang belajar bahasa Mandarin.`,tip:`正在 (zhèngzài) membuat aksi yang sedang berlangsung terdengar lebih formal.`},goals:[`Menandai aksi selesai dengan 了 dan menyangkalnya dengan 没`,`Membedakan 要, 会, dan 想`,`Menggunakan 在, 正在, 过, dan kata keterangan waktu`],vocab:[[`了`,`le`,`sudah (partikel)`,`我吃了炒饭。`,`Wǒ chī le chǎofàn.`,`Saya sudah makan nasi goreng.`],[`在`,`zài`,`sedang; di`,`我在家。`,`Wǒ zài jiā.`,`Saya di rumah.`],[`要`,`yào`,`akan; mau`,`我要去餐厅。`,`Wǒ yào qù cāntīng.`,`Saya mau pergi ke restoran.`],[`会`,`huì`,`bisa; akan`,`我会说汉语。`,`Wǒ huì shuō Hànyǔ.`,`Saya bisa bicara bahasa Mandarin.`],[`想`,`xiǎng`,`ingin; pikir`,`我想吃炒饭。`,`Wǒ xiǎng chī chǎofàn.`,`Saya ingin makan nasi goreng.`],[`过`,`guò`,`pernah (partikel)`,`我去过四川。`,`Wǒ qù guò Sìchuān.`,`Saya pernah ke Sichuan.`],[`正在`,`zhèngzài`,`sedang (lebih formal)`,`我正在吃饭。`,`Wǒ zhèngzài chīfàn.`,`Saya sedang makan.`],[`没`,`méi`,`belum; tidak`,`我没吃炒饭。`,`Wǒ méi chī chǎofàn.`,`Saya belum makan nasi goreng.`],[`以后`,`yǐhòu`,`nanti; setelah`,`放学以后我回家。`,`Fàngxué yǐhòu wǒ huí jiā.`,`Setelah sekolah saya pulang.`],[`以前`,`yǐqián`,`dulu; sebelum`,`以前我不会说汉语。`,`Yǐqián wǒ bú huì shuō Hànyǔ.`,`Dulu saya tidak bisa bicara bahasa Mandarin.`]],grammar:{title:`了 (le) = sudah / perubahan keadaan`,pattern:`Kata Kerja + 了`,explanation:`了 menandai aksi yang sudah selesai. Di akhir kalimat, 了 juga bisa menunjukkan perubahan keadaan: 我饿了 = saya jadi lapar, 下雨了 = sekarang hujan. Untuk menyangkal, pakai 没(有) dan hapus 了: 我没吃炒饭 benar, 我没吃了 salah.`,examples:[[`我吃了炒饭。`,`Wǒ chī le chǎofàn.`,`Saya sudah makan nasi goreng.`],[`他来了。`,`Tā lái le.`,`Dia sudah datang.`],[`我饿了。`,`Wǒ è le.`,`Saya jadi lapar.`],[`我没吃炒饭。`,`Wǒ méi chī chǎofàn.`,`Saya belum makan nasi goreng.`]]},grammarPoints:[{title:`在 (zài) + kata kerja = sedang`,pattern:`在 + Kata Kerja · 在 + Tempat`,explanation:`在 sebelum kata kerja berarti “sedang”. 在 juga berarti “di” untuk tempat: 我在家 = saya di rumah.`,examples:[[`我在吃炒饭。`,`Wǒ zài chī chǎofàn.`,`Saya sedang makan nasi goreng.`],[`他在学习。`,`Tā zài xuéxí.`,`Dia sedang belajar.`],[`我在餐厅吃炒饭。`,`Wǒ zài cāntīng chī chǎofàn.`,`Saya makan nasi goreng di restoran.`]]},{title:`要 (yào) / 会 (huì) / 想 (xiǎng)`,pattern:`要 = akan/mau · 会 = bisa/akan · 想 = ingin`,explanation:`要 menyatakan niat yang kuat, 想 keinginan yang lebih halus, dan 会 kemampuan atau kemungkinan. 要 lebih tegas daripada 想.`,examples:[[`我要去。`,`Wǒ yào qù.`,`Saya mau pergi.`],[`我会说汉语。`,`Wǒ huì shuō Hànyǔ.`,`Saya bisa bicara bahasa Mandarin.`],[`我想吃炒饭。`,`Wǒ xiǎng chī chǎofàn.`,`Saya ingin makan nasi goreng.`]]},{title:`过 (guò) = pernah`,pattern:`Kata Kerja + 过 · Negasi: 没 + KK + 过`,explanation:`过 setelah kata kerja menyatakan pengalaman yang pernah dialami.`,examples:[[`我去过四川。`,`Wǒ qù guò Sìchuān.`,`Saya pernah ke Sichuan.`],[`他吃过四川炒饭。`,`Tā chī guò Sìchuān chǎofàn.`,`Dia pernah makan nasi goreng Sichuan.`],[`我没去过四川。`,`Wǒ méi qù guò Sìchuān.`,`Saya belum pernah ke Sichuan.`]]},{title:`正在 (zhèngzài) = sedang (lebih formal)`,pattern:`正在 + Kata Kerja`,explanation:`正在 dipakai untuk aksi yang sedang berlangsung, biasanya dalam bahasa yang lebih formal.`,examples:[[`我正在吃饭。`,`Wǒ zhèngzài chīfàn.`,`Saya sedang makan.`]]},{title:`Ringkasan pola waktu`,pattern:`了 · 没 · 在 · 要/会 · 想 · 过`,explanation:`Sudah: KK + 了. Belum: 没 + KK. Sedang: 在 + KK. Akan: 要/会 + KK. Ingin: 想 + KK. Pernah: KK + 过.`,examples:[[`我吃了。`,`Wǒ chī le.`,`Saya sudah makan.`],[`我没吃。`,`Wǒ méi chī.`,`Saya belum makan.`],[`我在吃。`,`Wǒ zài chī.`,`Saya sedang makan.`],[`我要吃。`,`Wǒ yào chī.`,`Saya mau makan.`],[`我想吃。`,`Wǒ xiǎng chī.`,`Saya ingin makan.`],[`我吃过。`,`Wǒ chī guò.`,`Saya pernah makan.`]]},{title:`Kata keterangan waktu`,pattern:`Waktu + Subjek + Kata Kerja`,explanation:`今天 (hari ini), 明天 (besok), 昨天 (kemarin), 现在 (sekarang), 以后 (nanti/setelah), dan 以前 (dulu/sebelum) biasanya diletakkan di awal kalimat.`,examples:[[`昨天我吃了四川炒饭。`,`Zuótiān wǒ chī le Sìchuān chǎofàn.`,`Kemarin saya sudah makan nasi goreng Sichuan.`],[`明天我要去餐厅。`,`Míngtiān wǒ yào qù cāntīng.`,`Besok saya akan pergi ke restoran.`],[`现在我正在学习汉语。`,`Xiànzài wǒ zhèngzài xuéxí Hànyǔ.`,`Sekarang saya sedang belajar bahasa Mandarin.`]]},{title:`Kalimat gabungan lengkap`,pattern:`Waktu + Subjek + 和 + 朋友 + 去 + 了 + 一家 + 餐厅`,explanation:`和 (hé) = dan untuk kata benda, 一家 (yī jiā) = sebuah untuk restoran atau toko, 朋友 (péngyou) = teman.`,examples:[[`昨天我和朋友去了一家四川餐厅，我们吃了很好吃的炒饭。`,`Zuótiān wǒ hé péngyou qù le yī jiā Sìchuān cāntīng, wǒmen chī le hěn hǎochī de chǎofàn.`,`Kemarin saya dan teman pergi ke sebuah restoran Sichuan, kami makan nasi goreng yang sangat enak.`]]}]},{id:`penghubung`,number:`11`,title:`Kata Penghubung & Kalimat Majemuk`,subtitle:`Gabungkan ide menjadi kalimat panjang`,description:`Pakai 和, 因为…所以…, 虽然…但是…, 如果…就…, 一边…一边…, 不但…而且…, dan partikel akhir untuk membuat kalimat majemuk.`,duration:12,icon:`chat`,accent:`jade`,hanziSet:`penghubung`,speaking:{hanzi:`虽然四川炒饭很辣，但是很好吃。`,pinyin:`Suīrán Sìchuān chǎofàn hěn là, dànshì hěn hǎochī.`,meaning:`Walaupun nasi goreng Sichuan sangat pedas, tetapi sangat enak.`,tip:`Pasangan 虽然…但是… dipakai bersama. Berhenti sebentar setelah klausa pertama.`},goals:[`Menggunakan 和, 但是, 因为…所以…, dan 虽然…但是…`,`Menyusun kalimat dengan 如果…就…, 一边…一边…, dan 不但…而且…`,`Membedakan 或者 dan 还是 serta memakai partikel akhir`],vocab:[[`和`,`hé`,`dan (kata benda)`,`我和朋友吃炒饭。`,`Wǒ hé péngyou chī chǎofàn.`,`Saya dan teman makan nasi goreng.`],[`因为`,`yīnwèi`,`karena`,`因为下雨，所以我没去。`,`Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.`,`Karena hujan, jadi saya tidak pergi.`],[`所以`,`suǒyǐ`,`jadi; karena itu`,`我很饿，所以吃了两碗炒饭。`,`Wǒ hěn è, suǒyǐ chī le liǎng wǎn chǎofàn.`,`Saya sangat lapar, jadi makan dua mangkuk nasi goreng.`],[`但是`,`dànshì`,`tapi`,`炒饭很好吃，但是很辣。`,`Chǎofàn hěn hǎochī, dànshì hěn là.`,`Nasi goreng enak, tapi sangat pedas.`],[`可是`,`kěshì`,`tapi (lebih lisan)`,`我想去，可是我很忙。`,`Wǒ xiǎng qù, kěshì wǒ hěn máng.`,`Saya ingin pergi, tapi saya sibuk.`],[`或者`,`huòzhě`,`atau (pernyataan)`,`我想吃炒饭或者面条。`,`Wǒ xiǎng chī chǎofàn huòzhě miàntiáo.`,`Saya ingin makan nasi goreng atau mi.`],[`还是`,`háishì`,`atau (pertanyaan)`,`你吃炒饭还是面条？`,`Nǐ chī chǎofàn háishì miàntiáo?`,`Kamu makan nasi goreng atau mi?`],[`虽然`,`suīrán`,`walaupun`,`虽然很辣，但是我很喜欢。`,`Suīrán hěn là, dànshì wǒ hěn xǐhuan.`,`Walaupun sangat pedas, tapi saya sangat suka.`],[`如果`,`rúguǒ`,`kalau`,`如果明天下雨，我们就不去。`,`Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù.`,`Kalau besok hujan, kita tidak pergi.`],[`一边`,`yībiān`,`sambil`,`我一边吃炒饭，一边看电视。`,`Wǒ yībiān chī chǎofàn, yībiān kàn diànshì.`,`Saya sambil makan nasi goreng, sambil nonton TV.`],[`还有`,`háiyǒu`,`dan juga; selain itu`,`我吃了炒饭，还有喝了茶。`,`Wǒ chī le chǎofàn, háiyǒu hē le chá.`,`Saya makan nasi goreng, dan juga minum teh.`],[`吧`,`ba`,`yuk; ayo (ajakan)`,`我们明天一起去吧！`,`Wǒmen míngtiān yīqǐ qù ba!`,`Besok kita pergi bersama, yuk!`]],grammar:{title:`Kata penghubung dasar`,pattern:`A + 和 + B · 因为…所以… · …，但是…`,explanation:`和 hanya menghubungkan kata benda, bukan kalimat. 因为…所以… berarti “karena… jadi…”, sedangkan 但是 dan 可是 berarti “tapi” dan diletakkan di awal klausa kedua.`,examples:[[`我和朋友吃炒饭。`,`Wǒ hé péngyou chī chǎofàn.`,`Saya dan teman makan nasi goreng.`],[`因为下雨，所以我没去。`,`Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.`,`Karena hujan, jadi saya tidak pergi.`],[`炒饭很好吃，但是很辣。`,`Chǎofàn hěn hǎochī, dànshì hěn là.`,`Nasi goreng enak, tapi sangat pedas.`]]},grammarPoints:[{title:`因为…所以… (karena… jadi…)`,pattern:`因为 + alasan，所以 + hasil`,explanation:`因为 menjelaskan alasan, lalu 所以 menunjukkan hasilnya.`,examples:[[`因为我很饿，所以我吃了两碗炒饭。`,`Yīnwèi wǒ hěn è, suǒyǐ wǒ chī le liǎng wǎn chǎofàn.`,`Karena saya sangat lapar, jadi saya makan dua mangkuk nasi goreng.`]]},{title:`虽然…但是… (walaupun… tapi…)`,pattern:`虽然 + fakta，但是 + kontras`,explanation:`Pasangan ini menunjukkan fakta dan hal yang berlawanan dengannya.`,examples:[[`虽然四川炒饭很辣，但是我很喜欢。`,`Suīrán Sìchuān chǎofàn hěn là, dànshì wǒ hěn xǐhuan.`,`Walaupun nasi goreng Sichuan sangat pedas, tapi saya sangat suka.`]]},{title:`如果…就… (kalau… maka…)`,pattern:`如果 + syarat，就 + hasil`,explanation:`如果 menentukan syarat, lalu 就 menunjukkan hasil yang mengikuti syarat itu.`,examples:[[`如果你去四川，我就跟你一起去。`,`Rúguǒ nǐ qù Sìchuān, wǒ jiù gēn nǐ yīqǐ qù.`,`Kalau kamu pergi ke Sichuan, saya ikut pergi bersamamu.`],[`如果明天不下雨，我们就去餐厅。`,`Rúguǒ míngtiān bù xià yǔ, wǒmen jiù qù cāntīng.`,`Kalau besok tidak hujan, kita pergi ke restoran.`]]},{title:`一边…一边… (sambil… sambil…)`,pattern:`一边 + KK1，一边 + KK2`,explanation:`Dipakai untuk dua aksi yang dilakukan pada saat yang bersamaan.`,examples:[[`我一边吃炒饭，一边看电视。`,`Wǒ yībiān chī chǎofàn, yībiān kàn diànshì.`,`Saya sambil makan nasi goreng, sambil nonton TV.`]]},{title:`不但…而且… (tidak hanya… tapi juga…)`,pattern:`不但 + A，而且 + B`,explanation:`Menambahkan sifat kedua yang searah atau lebih kuat dari sifat pertama.`,examples:[[`四川炒饭不但很好吃，而且很便宜。`,`Sìchuān chǎofàn bùdàn hěn hǎochī, érqiě hěn piányi.`,`Nasi goreng Sichuan tidak hanya enak, tapi juga murah.`]]},{title:`或者 vs 还是 (atau)`,pattern:`或者 = atau (pernyataan) · 还是 = atau (pertanyaan)`,explanation:`Gunakan 或者 dalam kalimat pernyataan, dan 还是 dalam kalimat pertanyaan.`,examples:[[`我想吃炒饭或者面条。`,`Wǒ xiǎng chī chǎofàn huòzhě miàntiáo.`,`Saya ingin makan nasi goreng atau mi.`],[`你吃炒饭还是面条？`,`Nǐ chī chǎofàn háishì miàntiáo?`,`Kamu makan nasi goreng atau mi?`]]},{title:`还有 (háiyǒu) = dan juga / selain itu`,pattern:`Kalimat 1，还有 + Kalimat 2`,explanation:`还有 menambahkan informasi lain setelah pernyataan pertama.`,examples:[[`我吃了炒饭，还有喝了茶。`,`Wǒ chī le chǎofàn, háiyǒu hē le chá.`,`Saya makan nasi goreng, dan juga minum teh.`]]},{title:`Kalimat majemuk lengkap`,pattern:`虽然…但是…因为…所以…一边…一边…如果…就…`,explanation:`也 (yě) = juga, 那 (nà) = itu, 吧 (ba) = partikel ajakan seperti “yuk”.`,examples:[[`虽然四川炒饭很辣，但是因为它很好吃，所以我一边吃，一边喝水。如果你也想吃，我们明天就一起去那家餐厅吧！`,`Suīrán Sìchuān chǎofàn hěn là, dànshì yīnwèi tā hěn hǎochī, suǒyǐ wǒ yībiān chī, yībiān hē shuǐ. Rúguǒ nǐ yě xiǎng chī, wǒmen míngtiān jiù yīqǐ qù nà jiā cāntīng ba!`,`Walaupun nasi goreng Sichuan sangat pedas, tapi karena sangat enak, jadi saya sambil makan, sambil minum air. Kalau kamu juga ingin makan, besok kita pergi bersama ke restoran itu, yuk!`]]},{title:`Partikel akhir kalimat`,pattern:`吗 · 吧 · 呢 · 啊`,explanation:`吗 = pertanyaan ya/tidak, 吧 = ajakan atau saran, 呢 = “bagaimana dengan…”, 啊 = penekanan atau kejutan.`,examples:[[`你好吗？`,`Nǐ hǎo ma?`,`Apa kabar?`],[`我们去吧！`,`Wǒmen qù ba!`,`Ayo kita pergi!`],[`你呢？`,`Nǐ ne?`,`Kamu bagaimana?`],[`好吃啊！`,`Hǎochī a!`,`Enak banget!`]]}]},{id:`restoran`,number:`12`,title:`Percakapan di Restoran`,subtitle:`Pesan makanan dan bayar dengan percaya diri`,description:`Kuasai kosakata meja makan, frasa memesan, cara minta pedas atau tidak pedas, angka harga, dan dialog lengkap di restoran.`,duration:12,icon:`utensils`,accent:`plum`,hanziSet:`restoran`,speaking:{hanzi:`我要一份四川炒饭，少辣。`,pinyin:`Wǒ yào yī fèn Sìchuān chǎofàn, shǎo là.`,meaning:`Saya mau satu porsi nasi goreng Sichuan, kurang pedas.`,tip:`份 (fèn) dipakai untuk porsi makanan. 少辣 (shǎo là) berarti kurang pedas.`},goals:[`Menyebut peralatan makan dan minuman di restoran`,`Memesan makanan dan mengatur tingkat pedas`,`Menanyakan harga, membayar, dan membungkus makanan`],vocab:[[`餐厅`,`cāntīng`,`restoran`,`这里有餐厅吗？`,`Zhèlǐ yǒu cāntīng ma?`,`Apakah di sini ada restoran?`],[`菜单`,`càidān`,`menu`,`有菜单吗？`,`Yǒu càidān ma?`,`Ada menu?`],[`服务员`,`fúwùyuán`,`pelayan`,`服务员，结账！`,`Fúwùyuán, jiézhàng!`,`Pelayan, bayar!`],[`筷子`,`kuàizi`,`sumpit`,`请给我一双筷子。`,`Qǐng gěi wǒ yì shuāng kuàizi.`,`Tolong beri saya sepasang sumpit.`],[`勺子`,`sháozi`,`sendok`,`我需要一个勺子。`,`Wǒ xūyào yí ge sháozi.`,`Saya perlu satu sendok.`],[`杯子`,`bēizi`,`gelas`,`桌上有杯子。`,`Zhuō shàng yǒu bēizi.`,`Di meja ada gelas.`],[`碗`,`wǎn`,`mangkuk`,`我要一碗米饭。`,`Wǒ yào yì wǎn mǐfàn.`,`Saya mau semangkuk nasi.`],[`盘子`,`pánzi`,`piring`,`盘子很大。`,`Pánzi hěn dà.`,`Piringnya besar.`],[`啤酒`,`píjiǔ`,`bir`,`我要一瓶啤酒。`,`Wǒ yào yì píng píjiǔ.`,`Saya mau sebotol bir.`],[`炒饭`,`chǎofàn`,`nasi goreng`,`四川炒饭很好吃。`,`Sìchuān chǎofàn hěn hǎochī.`,`Nasi goreng Sichuan sangat enak.`],[`辣`,`là`,`pedas`,`这个辣吗？`,`Zhège là ma?`,`Ini pedas?`],[`结账`,`jiézhàng`,`bayar; minta bon`,`服务员，结账！`,`Fúwùyuán, jiézhàng!`,`Pelayan, bayar!`],[`打包`,`dǎbāo`,`bungkus`,`请打包，谢谢。`,`Qǐng dǎbāo, xièxie.`,`Tolong bungkus, terima kasih.`],[`推荐`,`tuījiàn`,`rekomendasi`,`你们有什么推荐？`,`Nǐmen yǒu shénme tuījiàn?`,`Apa rekomendasi kalian?`],[`请问`,`qǐngwèn`,`permisi (mau tanya)`,`请问，洗手间在哪里？`,`Qǐngwèn, xǐshǒujiān zài nǎlǐ?`,`Permisi, di mana toilet?`],[`好吃`,`hǎochī`,`enak`,`这碗面条很好吃。`,`Zhè wǎn miàntiáo hěn hǎochī.`,`Semangkuk mi ini sangat enak.`],[`便宜`,`piányi`,`murah`,`这家餐厅很便宜。`,`Zhè jiā cāntīng hěn piányi.`,`Restoran ini murah.`],[`一共`,`yīgòng`,`totalnya; seluruhnya`,`一共多少钱？`,`Yīgòng duōshao qián?`,`Totalnya berapa?`],[`可以`,`kěyǐ`,`bisa; boleh`,`可以刷卡吗？`,`Kěyǐ shuā kǎ ma?`,`Bisa bayar pakai kartu?`]],grammar:{title:`Frasa memesan makanan`,pattern:`我要 + 一份 / 一杯 / 一碗 + makanan/minuman`,explanation:`份 (fèn) = porsi makanan, 杯 (bēi) = gelas untuk minuman, 碗 (wǎn) = mangkuk untuk nasi atau mi. Untuk tingkat pedas, pakai 不要辣 (tidak pedas), 少辣 (kurang pedas), atau 多辣 (lebih pedas).`,examples:[[`我要一份炒饭。`,`Wǒ yào yī fèn chǎofàn.`,`Saya mau satu porsi nasi goreng.`],[`这个辣吗？`,`Zhège là ma?`,`Ini pedas?`],[`我要一杯茶。`,`Wǒ yào yī bēi chá.`,`Saya mau satu gelas teh.`],[`再来一份。`,`Zài lái yī fèn.`,`Tambah satu porsi lagi.`]]},grammarPoints:[{title:`Frasa memesan lainnya`,pattern:`有菜单吗？ · 你们有什么推荐？ · 不要辣 / 少辣 / 多辣`,explanation:`我要这个 = saya mau ini. 不要辣 berarti jangan pedas, 少辣 kurang pedas, 多辣 lebih pedas.`,examples:[[`有菜单吗？`,`Yǒu càidān ma?`,`Ada menu?`],[`你们有什么推荐？`,`Nǐmen yǒu shénme tuījiàn?`,`Apa rekomendasi kalian?`],[`不要辣。`,`Bù yào là.`,`Jangan pedas.`],[`少辣。`,`Shǎo là.`,`Kurang pedas.`],[`我要这个。`,`Wǒ yào zhège.`,`Saya mau ini.`]]},{title:`Frasa penting lainnya`,pattern:`请问 · 几位？ · 请稍等 · 一共多少钱？ · 可以刷卡吗？`,explanation:`现金 (xiànjīn) = tunai, 发票 (fāpiào) = struk/faktur. 我吃饱了 berarti saya kenyang, dan 太辣了 berarti terlalu pedas.`,examples:[[`请问，几位？`,`Qǐngwèn, jǐ wèi?`,`Permisi, berapa orang?`],[`请稍等。`,`Qǐng shāo děng.`,`Mohon tunggu sebentar.`],[`一共多少钱？`,`Yīgòng duōshao qián?`,`Totalnya berapa?`],[`可以刷卡吗？`,`Kěyǐ shuā kǎ ma?`,`Bisa bayar pakai kartu?`],[`我吃饱了。`,`Wǒ chī bǎo le.`,`Saya kenyang.`]]},{title:`Angka untuk harga`,pattern:`二 (èr) untuk angka · 两 (liǎng) + satuan`,explanation:`两 dipakai sebelum satuan: 两碗 = dua mangkuk, 两位 = dua orang. 二 dipakai untuk angka dan nomor: 二十 = 20, 二月 = Februari.`,examples:[[`两碗面条`,`liǎng wǎn miàntiáo`,`dua mangkuk mi`],[`二十`,`èrshí`,`dua puluh`],[`五十`,`wǔshí`,`lima puluh`],[`一百`,`yībǎi`,`seratus`]]},{title:`Kalimat gabungan di restoran`,pattern:`如果 … 就 … · 虽然 … 但是 … · 以后`,explanation:`点 (diǎn) = pesan makanan, 能 (néng) = bisa, 吃完 (chī wán) = selesai makan.`,examples:[[`你可以点一份四川炒饭。`,`Nǐ kěyǐ diǎn yī fèn Sìchuān chǎofàn.`,`Kamu bisa pesan satu porsi nasi goreng Sichuan.`],[`如果你不能吃辣，你可以说“少辣”。`,`Rúguǒ nǐ bù néng chī là, nǐ kěyǐ shuō “shǎo là”.`,`Kalau kamu tidak bisa makan pedas, kamu bisa bilang “kurang pedas”.`],[`吃完以后，你要说“服务员，结账！”`,`Chī wán yǐhòu, nǐ yào shuō “fúwùyuán, jiézhàng!”`,`Setelah selesai makan, kamu harus bilang “pelayan, bayar!”`]]}]},{id:`kata-kerja`,number:`13`,title:`Kata Kerja Umum`,subtitle:`Aksi sehari-hari dalam bahasa Mandarin`,description:`Perluas kosakata dengan kata kerja yang sering dipakai: makan, minum, pergi, datang, melihat, mendengar, berbicara, dan banyak lagi.`,duration:10,icon:`play`,accent:`red`,hanziSet:`katakerja`,speaking:{hanzi:`我喜欢学习汉语。`,pinyin:`Wǒ xǐhuan xuéxí Hànyǔ.`,meaning:`Saya suka belajar bahasa Mandarin.`,tip:`喜欢 (xǐhuan) diikuti kata kerja lain: 喜欢学习 = suka belajar.`},goals:[`Mengenali 16 kata kerja umum`,`Memakai kata kerja dalam kalimat sederhana`,`Menyusun kata kerja setelah subjek`],vocab:[[`吃`,`chī`,`makan`,`我吃米饭。`,`Wǒ chī mǐfàn.`,`Saya makan nasi.`],[`喝`,`hē`,`minum`,`你喝茶吗？`,`Nǐ hē chá ma?`,`Apakah kamu minum teh?`],[`去`,`qù`,`pergi`,`明天我去学校。`,`Míngtiān wǒ qù xuéxiào.`,`Besok saya pergi ke sekolah.`],[`来`,`lái`,`datang`,`他来了。`,`Tā lái le.`,`Dia sudah datang.`],[`看`,`kàn`,`lihat; nonton`,`晚上我看书。`,`Wǎnshang wǒ kàn shū.`,`Malam hari saya membaca buku.`],[`听`,`tīng`,`dengar`,`我听音乐。`,`Wǒ tīng yīnyuè.`,`Saya mendengar musik.`],[`说`,`shuō`,`bicara`,`我会说汉语。`,`Wǒ huì shuō Hànyǔ.`,`Saya bisa bicara bahasa Mandarin.`],[`写`,`xiě`,`tulis`,`我写汉字。`,`Wǒ xiě Hànzì.`,`Saya menulis huruf Han.`],[`读`,`dú`,`baca`,`我读课文。`,`Wǒ dú kèwén.`,`Saya membaca teks pelajaran.`],[`学习`,`xuéxí`,`belajar`,`我们学习汉语。`,`Wǒmen xuéxí Hànyǔ.`,`Kami belajar bahasa Mandarin.`],[`买`,`mǎi`,`beli`,`我买四本书。`,`Wǒ mǎi sì běn shū.`,`Saya membeli empat buku.`],[`做`,`zuò`,`buat; lakukan`,`你做什么？`,`Nǐ zuò shénme?`,`Kamu sedang melakukan apa?`],[`喜欢`,`xǐhuan`,`suka`,`我喜欢喝茶。`,`Wǒ xǐhuan hē chá.`,`Saya suka minum teh.`],[`想`,`xiǎng`,`ingin; pikir`,`我想吃炒饭。`,`Wǒ xiǎng chī chǎofàn.`,`Saya ingin makan nasi goreng.`],[`知道`,`zhīdào`,`tahu`,`我知道他的名字。`,`Wǒ zhīdào tā de míngzi.`,`Saya tahu namanya.`],[`认识`,`rènshi`,`kenal`,`认识你很高兴。`,`Rènshi nǐ hěn gāoxìng.`,`Senang berkenalan denganmu.`]],grammar:{title:`Kata kerja dalam kalimat`,pattern:`Subjek + Kata Kerja + Objek`,explanation:`Kata kerja Mandarin tidak berubah bentuk. Letakkan kata kerja setelah subjek, lalu objek setelah kata kerja. Waktu dijelaskan dengan kata keterangan atau partikel seperti 了 dan 在.`,examples:[[`我吃炒饭。`,`Wǒ chī chǎofàn.`,`Saya makan nasi goreng.`],[`他喝茶。`,`Tā hē chá.`,`Dia minum teh.`],[`我们学习汉语。`,`Wǒmen xuéxí Hànyǔ.`,`Kami belajar bahasa Mandarin.`]]}},{id:`kata-sifat`,number:`14`,title:`Kata Sifat Umum`,subtitle:`Deskripsikan benda dan suasana`,description:`Gunakan kata sifat untuk menyebut ukuran, harga, rasa, cuaca, dan kondisi benda. Lengkap dengan pola 很 dan bentuk penyangkalannya.`,duration:10,icon:`sparkles`,accent:`gold`,hanziSet:`katasifat`,speaking:{hanzi:`这个苹果很便宜。`,pinyin:`Zhège píngguǒ hěn piányi.`,meaning:`Apel ini murah.`,tip:`很 (hěn) menghubungkan subjek dengan kata sifat. Bunyinya tidak harus “sangat”.`},goals:[`Mengenali 12 kata sifat umum`,`Memakai pola Subjek + 很 + Kata Sifat`,`Menyangkal kata sifat dengan 不`],vocab:[[`好`,`hǎo`,`baik; bagus`,`今天天气很好。`,`Jīntiān tiānqì hěn hǎo.`,`Hari ini cuacanya sangat baik.`],[`大`,`dà`,`besar`,`这个盘子很大。`,`Zhège pánzi hěn dà.`,`Piring ini besar.`],[`小`,`xiǎo`,`kecil`,`我的猫很小。`,`Wǒ de māo hěn xiǎo.`,`Kucing saya kecil.`],[`多`,`duō`,`banyak`,`这里的人很多。`,`Zhèlǐ de rén hěn duō.`,`Di sini orangnya banyak.`],[`少`,`shǎo`,`sedikit`,`今天人很少。`,`Jīntiān rén hěn shǎo.`,`Hari ini orangnya sedikit.`],[`高`,`gāo`,`tinggi`,`爸爸很高。`,`Bàba hěn gāo.`,`Ayah tinggi.`],[`便宜`,`piányi`,`murah`,`这家餐厅很便宜。`,`Zhè jiā cāntīng hěn piányi.`,`Restoran ini murah.`],[`贵`,`guì`,`mahal`,`这本书很贵。`,`Zhè běn shū hěn guì.`,`Buku ini mahal.`],[`热`,`rè`,`panas`,`今天很热。`,`Jīntiān hěn rè.`,`Hari ini panas.`],[`冷`,`lěng`,`dingin`,`今天很冷。`,`Jīntiān hěn lěng.`,`Hari ini dingin.`],[`新`,`xīn`,`baru`,`他的手机很新。`,`Tā de shǒujī hěn xīn.`,`Ponselnya baru.`],[`旧`,`jiù`,`lama`,`这个桌子很旧。`,`Zhège zhuōzi hěn jiù.`,`Meja ini lama.`]],grammar:{title:`Kata sifat dengan 很`,pattern:`Subjek + 很 + Kata Sifat`,explanation:`Kata sifat biasanya didahului 很. Untuk menyangkal, ganti 很 dengan 不: 不贵 (tidak mahal), 不冷 (tidak dingin).`,examples:[[`今天很热。`,`Jīntiān hěn rè.`,`Hari ini panas.`],[`这本书很便宜。`,`Zhè běn shū hěn piányi.`,`Buku ini murah.`],[`他的手机不新。`,`Tā de shǒujī bù xīn.`,`Ponselnya tidak baru.`]]}},{id:`kata-tanya`,number:`15`,title:`Kata Tanya`,subtitle:`Tanyakan apa saja dengan tepat`,description:`Latih kata tanya 什么, 谁, 哪里, 什么时候, 为什么, 怎么, 多少, dan 几. Letakkan kata tanya di posisi jawaban, tanpa 吗.`,duration:9,icon:`target`,accent:`jade`,hanziSet:`kata-tanya`,speaking:{hanzi:`你什么时候去中国？`,pinyin:`Nǐ shénme shíhou qù Zhōngguó?`,meaning:`Kapan kamu pergi ke Tiongkok?`,tip:`什么时候 (shénme shíhou) berarti “kapan” dan diletakkan sebelum kata kerja.`},goals:[`Mengenali 8 kata tanya penting`,`Meletakkan kata tanya di posisi jawaban`,`Membedakan 几 dan 多少 untuk menanyakan jumlah`],vocab:[[`什么`,`shénme`,`apa`,`你喜欢什么？`,`Nǐ xǐhuan shénme?`,`Kamu suka apa?`],[`谁`,`shéi`,`siapa`,`他是谁？`,`Tā shì shéi?`,`Dia siapa?`],[`哪里`,`nǎlǐ`,`di mana`,`你在哪里？`,`Nǐ zài nǎlǐ?`,`Kamu di mana?`],[`什么时候`,`shénme shíhou`,`kapan`,`你什么时候去中国？`,`Nǐ shénme shíhou qù Zhōngguó?`,`Kapan kamu pergi ke Tiongkok?`],[`为什么`,`wèishénme`,`mengapa`,`你为什么学习汉语？`,`Nǐ wèishénme xuéxí Hànyǔ?`,`Mengapa kamu belajar bahasa Mandarin?`],[`怎么`,`zěnme`,`bagaimana`,`这个字怎么写？`,`Zhège zì zěnme xiě?`,`Bagaimana cara menulis karakter ini?`],[`多少`,`duōshao`,`berapa (jumlah)`,`一共多少钱？`,`Yīgòng duōshao qián?`,`Totalnya berapa?`],[`几`,`jǐ`,`berapa (kecil)`,`你有几个朋友？`,`Nǐ yǒu jǐ ge péngyou?`,`Kamu punya berapa teman?`]],grammar:{title:`Kata tanya menggantikan jawaban`,pattern:`Subjek + Kata Kerja + Kata Tanya`,explanation:`Letakkan kata tanya di posisi tempat jawaban seharusnya muncul. Jangan tambahkan 吗 jika kalimat sudah memakai kata tanya. 几 dipakai untuk jumlah kecil; 多少 untuk jumlah yang tidak pasti atau harga.`,examples:[[`你去哪里？`,`Nǐ qù nǎlǐ?`,`Kamu pergi ke mana?`],[`你什么时候来？`,`Nǐ shénme shíhou lái?`,`Kapan kamu datang?`],[`你有几个朋友？`,`Nǐ yǒu jǐ ge péngyou?`,`Kamu punya berapa teman?`]]}}],fe=[{id:`tatabahasa`,label:`Tata Bahasa`,lessonId:`tata-bahasa`},{id:`aspekwaktu`,label:`Aspek Waktu`,lessonId:`aspek-waktu`},{id:`penghubung`,label:`Penghubung`,lessonId:`penghubung`},{id:`restoran`,label:`Restoran`,lessonId:`restoran`},{id:`katakerja`,label:`Kata Kerja`,lessonId:`kata-kerja`},{id:`katasifat`,label:`Kata Sifat`,lessonId:`kata-sifat`},{id:`kata-tanya`,label:`Kata Tanya`,lessonId:`kata-tanya`}],pe=[{char:`学`,pinyin:`xué`,meaning:`belajar`,set:`tatabahasa`},{char:`习`,pinyin:`xí`,meaning:`berlatih`,set:`tatabahasa`},{char:`汉`,pinyin:`hàn`,meaning:`Tionghoa`,set:`tatabahasa`},{char:`语`,pinyin:`yǔ`,meaning:`bahasa`,set:`tatabahasa`},{char:`说`,pinyin:`shuō`,meaning:`bicara`,set:`tatabahasa`},{char:`问`,pinyin:`wèn`,meaning:`bertanya`,set:`tatabahasa`},{char:`写`,pinyin:`xiě`,meaning:`menulis`,set:`tatabahasa`},{char:`字`,pinyin:`zì`,meaning:`huruf; karakter`,set:`tatabahasa`},{char:`去`,pinyin:`qù`,meaning:`pergi`,set:`aspekwaktu`},{char:`来`,pinyin:`lái`,meaning:`datang`,set:`aspekwaktu`},{char:`过`,pinyin:`guò`,meaning:`melewati; pernah`,set:`aspekwaktu`},{char:`会`,pinyin:`huì`,meaning:`bisa; akan`,set:`aspekwaktu`},{char:`想`,pinyin:`xiǎng`,meaning:`ingin; pikir`,set:`aspekwaktu`},{char:`要`,pinyin:`yào`,meaning:`mau; akan`,set:`aspekwaktu`},{char:`在`,pinyin:`zài`,meaning:`di; sedang`,set:`aspekwaktu`},{char:`没`,pinyin:`méi`,meaning:`belum; tidak`,set:`aspekwaktu`},{char:`和`,pinyin:`hé`,meaning:`dan`,set:`penghubung`},{char:`因`,pinyin:`yīn`,meaning:`sebab`,set:`penghubung`},{char:`为`,pinyin:`wèi`,meaning:`untuk`,set:`penghubung`},{char:`所`,pinyin:`suǒ`,meaning:`tempat`,set:`penghubung`},{char:`以`,pinyin:`yǐ`,meaning:`dengan`,set:`penghubung`},{char:`但`,pinyin:`dàn`,meaning:`tetapi`,set:`penghubung`},{char:`还`,pinyin:`hái`,meaning:`masih; juga`,set:`penghubung`},{char:`或`,pinyin:`huò`,meaning:`atau`,set:`penghubung`},{char:`餐`,pinyin:`cān`,meaning:`makan; santapan`,set:`restoran`},{char:`厅`,pinyin:`tīng`,meaning:`ruang; aula`,set:`restoran`},{char:`菜`,pinyin:`cài`,meaning:`sayur; masakan`,set:`restoran`},{char:`单`,pinyin:`dān`,meaning:`daftar; satu`,set:`restoran`},{char:`筷`,pinyin:`kuài`,meaning:`sumpit`,set:`restoran`},{char:`碗`,pinyin:`wǎn`,meaning:`mangkuk`,set:`restoran`},{char:`盘`,pinyin:`pán`,meaning:`piring`,set:`restoran`},{char:`辣`,pinyin:`là`,meaning:`pedas`,set:`restoran`},{char:`结`,pinyin:`jié`,meaning:`mengikat; menutup`,set:`restoran`},{char:`账`,pinyin:`zhàng`,meaning:`tagihan`,set:`restoran`},{char:`看`,pinyin:`kàn`,meaning:`melihat`,set:`katakerja`},{char:`听`,pinyin:`tīng`,meaning:`mendengar`,set:`katakerja`},{char:`读`,pinyin:`dú`,meaning:`membaca`,set:`katakerja`},{char:`买`,pinyin:`mǎi`,meaning:`membeli`,set:`katakerja`},{char:`做`,pinyin:`zuò`,meaning:`membuat; melakukan`,set:`katakerja`},{char:`知`,pinyin:`zhī`,meaning:`tahu`,set:`katakerja`},{char:`道`,pinyin:`dào`,meaning:`jalan; tahu`,set:`katakerja`},{char:`认`,pinyin:`rèn`,meaning:`mengenal`,set:`katakerja`},{char:`识`,pinyin:`shí`,meaning:`mengetahui`,set:`katakerja`},{char:`多`,pinyin:`duō`,meaning:`banyak`,set:`katasifat`},{char:`少`,pinyin:`shǎo`,meaning:`sedikit`,set:`katasifat`},{char:`高`,pinyin:`gāo`,meaning:`tinggi`,set:`katasifat`},{char:`贵`,pinyin:`guì`,meaning:`mahal`,set:`katasifat`},{char:`热`,pinyin:`rè`,meaning:`panas`,set:`katasifat`},{char:`冷`,pinyin:`lěng`,meaning:`dingin`,set:`katasifat`},{char:`新`,pinyin:`xīn`,meaning:`baru`,set:`katasifat`},{char:`旧`,pinyin:`jiù`,meaning:`lama`,set:`katasifat`},{char:`便`,pinyin:`biàn`,meaning:`mudah; murah`,set:`katasifat`},{char:`宜`,pinyin:`yí`,meaning:`sesuai; pantas`,set:`katasifat`},{char:`谁`,pinyin:`shéi`,meaning:`siapa`,set:`kata-tanya`},{char:`哪`,pinyin:`nǎ`,meaning:`mana`,set:`kata-tanya`},{char:`什`,pinyin:`shén`,meaning:`apa (bagian kata)`,set:`kata-tanya`},{char:`么`,pinyin:`me`,meaning:`partikel tanya`,set:`kata-tanya`},{char:`候`,pinyin:`hòu`,meaning:`waktu; menunggu`,set:`kata-tanya`}],me=[{id:`tata-bahasa-waktu`,number:`5`,title:`Tata Bahasa & Waktu`,subtitle:`Susun kalimat dan tandai waktu aksi`,accent:`gold`,lessonIds:[`tata-bahasa`,`aspek-waktu`],pitStop:{storyId:`rencana-akhir-pekan`,speaking:{hanzi:`我一边吃饭，一边听音乐。`,pinyin:`Wǒ yībiān chīfàn, yībiān tīng yīnyuè.`,meaning:`Saya sambil makan, sambil mendengar musik.`,tip:`一边…一边… dipakai untuk dua aksi yang berlangsung bersamaan.`},review:[[`喜欢`,`xǐhuan`,`suka`],[`但是`,`dànshì`,`tapi`],[`因为`,`yīnwèi`,`karena`],[`炒饭`,`chǎofàn`,`nasi goreng`]]}},{id:`hubungan-restoran`,number:`6`,title:`Penghubung & Restoran`,subtitle:`Kalimat majemuk dan percakapan di restoran`,accent:`jade`,lessonIds:[`penghubung`,`restoran`],pitStop:{storyId:`restoran-sichuan`,speaking:{hanzi:`请问，一共多少钱？`,pinyin:`Qǐngwèn, yīgòng duōshao qián?`,meaning:`Permisi, totalnya berapa?`,tip:`请问 (qǐngwèn) dipakai di awal pertanyaan agar terdengar sopan.`},review:[[`虽然`,`suīrán`,`walaupun`],[`如果`,`rúguǒ`,`kalau`],[`餐厅`,`cāntīng`,`restoran`],[`菜单`,`càidān`,`menu`]]}},{id:`kosakata-harian`,number:`7`,title:`Kosakata Tambahan`,subtitle:`Kata kerja, kata sifat, dan kata tanya sehari-hari`,accent:`plum`,lessonIds:[`kata-kerja`,`kata-sifat`,`kata-tanya`],pitStop:{storyId:`hari-sibuk`,speaking:{hanzi:`请问，这个字怎么写？`,pinyin:`Qǐngwèn, zhège zì zěnme xiě?`,meaning:`Permisi, bagaimana cara menulis karakter ini?`,tip:`怎么写 (zěnme xiě) berarti “bagaimana cara menulis”.`},review:[[`汉语`,`Hànyǔ`,`bahasa Mandarin`],[`学习`,`xuéxí`,`belajar`],[`便宜`,`piányi`,`murah`],[`什么时候`,`shénme shíhou`,`kapan`]]}}],he=[{id:`rencana-akhir-pekan`,title:`Rencana Akhir Pekan`,subtitle:`Bab 5 · Ana dan Xiaoming merencanakan akhir pekan.`,level:`Bab 5`,char:`时`,accent:`gold`,lines:[[`小明`,`明天你要去哪里？`,`Míngtiān nǐ yào qù nǎlǐ?`,`Besok kamu mau pergi ke mana?`],[`Ana`,`我想去四川餐厅。你去过四川吗？`,`Wǒ xiǎng qù Sìchuān cāntīng. Nǐ qù guò Sìchuān ma?`,`Saya ingin pergi ke restoran Sichuan. Apakah kamu pernah ke Sichuan?`],[`小明`,`我没去过四川，但是我很喜欢吃四川炒饭。`,`Wǒ méi qù guò Sìchuān, dànshì wǒ hěn xǐhuan chī Sìchuān chǎofàn.`,`Saya belum pernah ke Sichuan, tapi saya sangat suka makan nasi goreng Sichuan.`],[`Ana`,`太好了！明天我们一起去吧。`,`Tài hǎo le! Míngtiān wǒmen yīqǐ qù ba.`,`Bagus sekali! Besok kita pergi bersama, yuk.`],[`小明`,`好！我正在学汉语，我可以点菜。`,`Hǎo! Wǒ zhèngzài xué Hànyǔ, wǒ kěyǐ diǎn cài.`,`Baik! Saya sedang belajar bahasa Mandarin, saya bisa memesan makanan.`],[`Ana`,`我们可以一边吃炒饭，一边喝茶。`,`Wǒmen kěyǐ yībiān chī chǎofàn, yībiān hē chá.`,`Kita bisa sambil makan nasi goreng, sambil minum teh.`]]},{id:`restoran-sichuan`,title:`Di Restoran Sichuan`,subtitle:`Bab 6 · Memesan makanan, minta kurang pedas, lalu membayar.`,level:`Bab 6`,char:`食`,accent:`jade`,lines:[[`服务员`,`你好！请问几位？`,`Nǐ hǎo! Qǐngwèn jǐ wèi?`,`Halo! Permisi, berapa orang?`],[`小明`,`两位。`,`Liǎng wèi.`,`Dua orang.`],[`服务员`,`请这边坐。这是菜单。`,`Qǐng zhèbiān zuò. Zhè shì càidān.`,`Silakan duduk di sini. Ini menunya.`],[`Ana`,`谢谢。你们有什么推荐？`,`Xièxie. Nǐmen yǒu shénme tuījiàn?`,`Terima kasih. Apa rekomendasi kalian?`],[`服务员`,`我们的四川炒饭很好吃，但是很辣。`,`Wǒmen de Sìchuān chǎofàn hěn hǎochī, dànshì hěn là.`,`Nasi goreng Sichuan kami sangat enak, tapi sangat pedas.`],[`小明`,`那我要一份四川炒饭，少辣。还要一杯茶。`,`Nà wǒ yào yī fèn Sìchuān chǎofàn, shǎo là. Háiyào yī bēi chá.`,`Kalau begitu saya mau satu porsi nasi goreng Sichuan, kurang pedas. Juga satu gelas teh.`],[`服务员`,`好的，请稍等。`,`Hǎo de, qǐng shāo děng.`,`Baik, mohon tunggu sebentar.`],[`Ana`,`服务员，结账！一共多少钱？`,`Fúwùyuán, jiézhàng! Yīgòng duōshao qián?`,`Pelayan, bayar! Totalnya berapa?`],[`服务员`,`一共五十块。`,`Yīgòng wǔshí kuài.`,`Totalnya 50 yuan.`],[`小明`,`可以刷卡吗？`,`Kěyǐ shuā kǎ ma?`,`Bisa bayar pakai kartu?`],[`服务员`,`可以。谢谢！`,`Kěyǐ. Xièxie!`,`Bisa. Terima kasih!`]]},{id:`hari-sibuk`,title:`Hari yang Sibuk`,subtitle:`Bab 7 · Ana bercerita tentang kegiatannya hari ini.`,level:`Bab 7`,char:`学`,accent:`plum`,lines:[[`小明`,`你今天做什么？`,`Nǐ jīntiān zuò shénme?`,`Kamu hari ini melakukan apa?`],[`Ana`,`早上我去学校学习汉语。`,`Zǎoshang wǒ qù xuéxiào xuéxí Hànyǔ.`,`Pagi saya pergi ke sekolah belajar bahasa Mandarin.`],[`小明`,`汉语难吗？`,`Hànyǔ nán ma?`,`Apakah bahasa Mandarin sulit?`],[`Ana`,`汉语很难，但是很有意思。`,`Hànyǔ hěn nán, dànshì hěn yǒu yìsi.`,`Bahasa Mandarin sulit, tapi sangat menarik.`],[`小明`,`下午你去哪里？`,`Xiàwǔ nǐ qù nǎlǐ?`,`Sore kamu pergi ke mana?`],[`Ana`,`下午我去买新书，然后在家听音乐。`,`Xiàwǔ wǒ qù mǎi xīn shū, ránhòu zài jiā tīng yīnyuè.`,`Sore saya pergi membeli buku baru, lalu di rumah mendengar musik.`],[`小明`,`你真喜欢学习！`,`Nǐ zhēn xǐhuan xuéxí!`,`Kamu benar-benar suka belajar!`],[`Ana`,`谢谢！我们明天一起读课文吧。`,`Xièxie! Wǒmen míngtiān yīqǐ dú kèwén ba.`,`Terima kasih! Besok kita membaca teks pelajaran bersama, yuk.`]]}],R=[{id:`pinyin`,number:`01`,title:`Pinyin & Nada`,subtitle:`Kursus bunyi Mandarin`,description:`Kenali awalan, akhiran, dan empat nada Mandarin. Ini fondasi bunyi sebelum kamu masuk ke percakapan.`,duration:8,icon:`volume`,accent:`red`,hanziSet:`dasar`,speaking:{hanzi:`你好！`,pinyin:`Nǐ hǎo!`,meaning:`Halo!`,tip:`Ucapkan “ní hǎo”. Dua nada 3 berdampingan, jadi nada pertama naik seperti nada 2.`},goals:[`Mengenali awalan dan akhiran pinyin`,`Membedakan empat nada Mandarin`,`Mengucapkan sapaan pertama dengan nada tepat`],soundBoard:{intro:`Bahasa Mandarin punya sekitar 400 suku kata. Suku kata dibentuk dari awalan (konsonan awal) dan akhiran (vokal atau vokal + konsonan).`,groups:[{title:`Awalan (initial)`,items:[`b`,`p`,`m`,`f`,`d`,`t`,`n`,`l`,`g`,`k`,`h`,`j`,`q`,`x`,`zh`,`ch`,`sh`,`r`,`z`,`c`,`s`]},{title:`Akhiran (final)`,items:`a.o.e.i.u.ü.ai.ei.ao.ou.an.en.ang.eng.ong.ia.ie.iao.iu.ian.in.iang.ing.ua.uo.uai.ui.uan.un.uang`.split(`.`)}],tricky:[[`j · q · x`,`Bunyi mirip “ci”, “chi”, “si”, tetapi lidah di depan. Bagian depan lidah naik ke langit-langit.`],[`zh · ch · sh`,`Tarik ujung lidah ke belakang, lalu sentuh langit-langit di belakang gusi.`],[`z · c · s`,`Ujung lidah ada di belakang gigi depan bawah. Suaranya lebih tipis dari zh · ch · sh.`]]},tones:[{tone:1,mark:`mā`,title:`Nada 1 · Datar`,desc:`Suara tinggi dan rata. Tahan seperti sedang menyanyi satu nada.`,word:`妈`,meaning:`ibu`},{tone:2,mark:`má`,title:`Nada 2 · Naik`,desc:`Suara naik seperti saat bertanya “ha?”.`,word:`麻`,meaning:`rami`},{tone:3,mark:`mǎ`,title:`Nada 3 · Turun lalu naik`,desc:`Suara turun dulu, lalu naik sedikit. Nada ini terasa paling panjang.`,word:`马`,meaning:`kuda`},{tone:4,mark:`mà`,title:`Nada 4 · Turun tajam`,desc:`Suara turun cepat dan tegas, seperti memberi perintah.`,word:`骂`,meaning:`memarahi`}],vocab:[[`你好`,`nǐ hǎo`,`halo`,`你好，我叫 Ana。`,`Nǐ hǎo, wǒ jiào Ana.`,`Halo, nama saya Ana.`],[`谢谢`,`xièxie`,`terima kasih`,`谢谢你！`,`Xièxie nǐ!`,`Terima kasih!`],[`我`,`wǒ`,`saya`,`我是学生。`,`Wǒ shì xuéshēng.`,`Saya murid.`],[`人`,`rén`,`orang`,`他是中国人。`,`Tā shì Zhōngguórén.`,`Dia orang Tionghoa.`],[`妈妈`,`māma`,`ibu`,`这是我妈妈。`,`Zhè shì wǒ māma.`,`Ini ibu saya.`],[`马`,`mǎ`,`kuda`,`我有一匹马。`,`Wǒ yǒu yì pǐ mǎ.`,`Saya punya seekor kuda.`],[`你好吗？`,`nǐ hǎo ma?`,`apa kabar?`,`我很好，谢谢。`,`Wǒ hěn hǎo, xièxie.`,`Saya baik, terima kasih.`],[`再见`,`zàijiàn`,`sampai jumpa`,`明天见！`,`Míngtiān jiàn!`,`Sampai besok!`]],grammar:{title:`Aturan nada yang sering dipakai`,pattern:`Nada 3 + Nada 3 → Nada 2 + Nada 3`,explanation:`Kalau dua suku kata bernada 3 berdampingan, suku kata pertama berubah menjadi nada 2. Jadi 你好 dibaca ní hǎo, bukan nǐ hǎo.`,examples:[[`你好`,`ní hǎo`,`halo`],[`很好`,`hén hǎo`,`sangat baik`],[`你好吗？`,`ní hǎo ma?`,`apa kabar?`]]}},{id:`sapaan`,number:`02`,title:`Sapaan Pertama`,subtitle:`Kenalan dan bersikap sopan`,description:`Sapa orang baru, ucapkan terima kasih, minta maaf, dan berpamitan dengan percaya diri.`,duration:9,icon:`chat`,accent:`gold`,hanziSet:`sapaan`,speaking:{hanzi:`认识你很高兴。`,pinyin:`Rènshi nǐ hěn gāoxìng.`,meaning:`Senang berkenalan denganmu.`,tip:`Ucapkan perlahan. Berhenti sebentar setelah 认识 (rènshi).`},goals:[`Menyapa dengan 你好 dan 您好`,`Mengucapkan terima kasih dan maaf`,`Menggunakan 是 dan 不是`],vocab:[[`你好`,`nǐ hǎo`,`halo`,`你好，认识你很高兴。`,`Nǐ hǎo, rènshi nǐ hěn gāoxìng.`,`Halo, senang berkenalan denganmu.`],[`您好`,`nín hǎo`,`halo (hormat)`,`您好，老师！`,`Nín hǎo, lǎoshī!`,`Halo, Guru!`],[`谢谢`,`xièxie`,`terima kasih`,`谢谢你的帮助。`,`Xièxie nǐ de bāngzhù.`,`Terima kasih atas bantuanmu.`],[`不客气`,`bú kèqi`,`sama-sama`,`不客气，没关系。`,`Bú kèqi, méi guānxi.`,`Sama-sama, tidak apa-apa.`],[`对不起`,`duìbuqǐ`,`maaf`,`对不起，我来晚了。`,`Duìbuqǐ, wǒ lái wǎn le.`,`Maaf, saya datang terlambat.`],[`再见`,`zàijiàn`,`sampai jumpa`,`再见，明天见！`,`Zàijiàn, míngtiān jiàn!`,`Sampai jumpa, sampai besok!`],[`是`,`shì`,`adalah; ya`,`我是印尼人。`,`Wǒ shì Yìnnírén.`,`Saya orang Indonesia.`],[`不是`,`bú shì`,`bukan; tidak`,`他不是我哥哥。`,`Tā bú shì wǒ gēge.`,`Dia bukan kakak laki-laki saya.`]],grammar:{title:`Mengubah pernyataan menjadi pertanyaan`,pattern:`Pernyataan + 吗 (ma) = pertanyaan ya/tidak`,explanation:`Tambahkan 吗 di akhir kalimat untuk bertanya. Urutan kata tidak berubah dan tidak perlu kata tanya tambahan.`,examples:[[`你好吗？`,`Nǐ hǎo ma?`,`Apa kabar?`],[`你是老师吗？`,`Nǐ shì lǎoshī ma?`,`Apakah kamu guru?`],[`他是你朋友吗？`,`Tā shì nǐ péngyou ma?`,`Apakah dia temanmu?`]]}},{id:`keluarga`,number:`03`,title:`Keluarga & Teman`,subtitle:`Memperkenalkan orang terdekat`,description:`Perkenalkan keluarga dan temanmu, serta bedakan 他 dan 她 dalam percakapan.`,duration:9,icon:`users`,accent:`plum`,hanziSet:`keluarga`,speaking:{hanzi:`这是我妈妈。`,pinyin:`Zhè shì wǒ māma.`,meaning:`Ini ibu saya.`,tip:`妈妈 (māma) diucapkan dengan suku kata kedua lebih ringan.`},goals:[`Menyebut anggota keluarga inti`,`Membedakan 他 dan 她`,`Menunjukkan kepemilikan dengan 的`],vocab:[[`我`,`wǒ`,`saya`,`我叫 Sari。`,`Wǒ jiào Sari.`,`Nama saya Sari.`],[`你`,`nǐ`,`kamu`,`你是哪里人？`,`Nǐ shì nǎlǐ rén?`,`Kamu orang mana?`],[`他`,`tā`,`dia (laki-laki)`,`他是我爸爸。`,`Tā shì wǒ bàba.`,`Dia ayah saya.`],[`她`,`tā`,`dia (perempuan)`,`她是我妈妈。`,`Tā shì wǒ māma.`,`Dia ibu saya.`],[`妈妈`,`māma`,`ibu`,`我妈妈是老师。`,`Wǒ māma shì lǎoshī.`,`Ibu saya guru.`],[`爸爸`,`bàba`,`ayah`,`我爸爸喜欢喝茶。`,`Wǒ bàba xǐhuan hē chá.`,`Ayah saya suka minum teh.`],[`朋友`,`péngyou`,`teman`,`他是我的好朋友。`,`Tā shì wǒ de hǎo péngyou.`,`Dia teman baik saya.`],[`老师`,`lǎoshī`,`guru`,`老师，早上好！`,`Lǎoshī, zǎoshang hǎo!`,`Guru, selamat pagi!`]],grammar:{title:`Menunjukkan kepemilikan dengan 的 (de)`,pattern:`Pemilik + 的 + yang dimiliki`,explanation:`Partikel 的 berarti “milik” atau “dari”. Untuk anggota keluarga dekat, 的 sering tidak dipakai. Contoh: 我妈妈 = ibu saya.`,examples:[[`我的妈妈`,`wǒ de māma`,`ibu saya`],[`他是我的朋友`,`tā shì wǒ de péngyou`,`dia teman saya`],[`这是老师的书`,`zhè shì lǎoshī de shū`,`ini buku guru`]]}},{id:`hewan`,number:`04`,title:`Hewan Peliharaan`,subtitle:`Bicara tentang hewan di sekitarmu`,description:`Sebut hewan yang sering kamu lihat, lalu ceritakan hewan peliharaanmu dengan pola 有.`,duration:8,icon:`paw`,accent:`jade`,hanziSet:`hewan`,speaking:{hanzi:`我有一只小猫。`,pinyin:`Wǒ yǒu yì zhī xiǎo māo.`,meaning:`Saya punya seekor kucing kecil.`,tip:`只 (zhī) dipakai untuk hewan. Bunyinya seperti “ce” dengan lidah di belakang.`},goals:[`Menyebut hewan umum dalam bahasa Mandarin`,`Menggunakan 有 untuk menyatakan kepunyaan`,`Bertanya dengan 你有…吗？`],vocab:[[`猫`,`māo`,`kucing`,`我有一只猫。`,`Wǒ yǒu yì zhī māo.`,`Saya punya seekor kucing.`],[`狗`,`gǒu`,`anjing`,`他的狗很小。`,`Tā de gǒu hěn xiǎo.`,`Anjingnya kecil.`],[`鸟`,`niǎo`,`burung`,`树上有两只鸟。`,`Shù shàng yǒu liǎng zhī niǎo.`,`Di pohon ada dua burung.`],[`鱼`,`yú`,`ikan`,`我喜欢鱼。`,`Wǒ xǐhuan yú.`,`Saya suka ikan.`],[`马`,`mǎ`,`kuda`,`他有一匹马。`,`Tā yǒu yì pǐ mǎ.`,`Dia punya seekor kuda.`],[`大`,`dà`,`besar`,`这只狗很大。`,`Zhè zhī gǒu hěn dà.`,`Anjing ini besar.`],[`小`,`xiǎo`,`kecil`,`我的猫很小。`,`Wǒ de māo hěn xiǎo.`,`Kucing saya kecil.`],[`有`,`yǒu`,`punya; ada`,`你有狗吗？`,`Nǐ yǒu gǒu ma?`,`Apakah kamu punya anjing?`]],grammar:{title:`Menyatakan kepunyaan dengan 有 (yǒu)`,pattern:`Subjek + 有 + jumlah + 只 + hewan`,explanation:`有 berarti “punya” atau “ada”. Untuk menghitung hewan, gunakan 只 (zhī): 一只猫 = satu kucing, 两只狗 = dua anjing. Tambahkan 吗 di akhir untuk bertanya.`,examples:[[`我有一只猫。`,`Wǒ yǒu yì zhī māo.`,`Saya punya seekor kucing.`],[`你有狗吗？`,`Nǐ yǒu gǒu ma?`,`Apakah kamu punya anjing?`],[`他的狗很大。`,`Tā de gǒu hěn dà.`,`Anjingnya besar.`]]}},{id:`makanan`,number:`05`,title:`Makan & Minum`,subtitle:`Pesan makanan dan minuman`,description:`Sebutkan makanan dan minuman favoritmu, lalu praktikkan cara memesan dengan sopan.`,duration:10,icon:`utensils`,accent:`gold`,hanziSet:`makanan`,speaking:{hanzi:`我要喝茶。`,pinyin:`Wǒ yào hē chá.`,meaning:`Saya mau minum teh.`,tip:`要 (yào) memakai nada 4 yang turun tajam. 茶 (chá) memakai nada 2 yang naik.`},goals:[`Menyebut makanan dan minuman umum`,`Menggunakan 吃 dan 喝 dengan tepat`,`Memesan dengan pola 我要…`],vocab:[[`水`,`shuǐ`,`air`,`请给我一杯水。`,`Qǐng gěi wǒ yì bēi shuǐ.`,`Tolong beri saya segelas air.`],[`茶`,`chá`,`teh`,`我喜欢喝中国茶。`,`Wǒ xǐhuan hē Zhōngguó chá.`,`Saya suka minum teh Tiongkok.`],[`米饭`,`mǐfàn`,`nasi`,`我想吃米饭。`,`Wǒ xiǎng chī mǐfàn.`,`Saya ingin makan nasi.`],[`面条`,`miàntiáo`,`mi`,`这碗面条很好吃。`,`Zhè wǎn miàntiáo hěn hǎochī.`,`Semangkuk mi ini sangat enak.`],[`苹果`,`píngguǒ`,`apel`,`我每天吃一个苹果。`,`Wǒ měitiān chī yí ge píngguǒ.`,`Saya makan satu apel setiap hari.`],[`鸡蛋`,`jīdàn`,`telur`,`早餐我吃鸡蛋。`,`Zǎocān wǒ chī jīdàn.`,`Untuk sarapan saya makan telur.`],[`吃`,`chī`,`makan`,`我们一起吃午饭吧。`,`Wǒmen yìqǐ chī wǔfàn ba.`,`Ayo kita makan siang bersama.`],[`喝`,`hē`,`minum`,`你喝茶吗？`,`Nǐ hē chá ma?`,`Apakah kamu minum teh?`]],grammar:{title:`Memesan dengan 要 (yào)`,pattern:`Subjek + 要 + makanan/minuman`,explanation:`要 berarti “ingin” atau “mau”. Gunakan 喝 untuk minuman dan 吃 untuk makanan. Tambahkan 吧 (ba) agar ajakan terdengar ramah.`,examples:[[`我要喝茶。`,`Wǒ yào hē chá.`,`Saya mau minum teh.`],[`你吃米饭吗？`,`Nǐ chī mǐfàn ma?`,`Apakah kamu makan nasi?`],[`我们吃面条吧！`,`Wǒmen chī miàntiáo ba!`,`Ayo kita makan mi!`]]}},{id:`angka`,number:`06`,title:`Angka 1–10`,subtitle:`Hitung benda di sekitarmu`,description:`Hafalkan angka satu sampai sepuluh, lalu susun angka belasan dan puluhan dengan mudah.`,duration:8,icon:`hash`,accent:`jade`,hanziSet:`angka`,speaking:{hanzi:`我家有三个人。`,pinyin:`Wǒ jiā yǒu sān ge rén.`,meaning:`Keluarga saya ada tiga orang.`,tip:`Perhatikan 三 (sān) memakai nada 1 yang datar dan panjang.`},goals:[`Menyebut angka 1–10 dengan nada tepat`,`Menyusun angka 11–99`,`Menggunakan angka dalam kalimat sederhana`],vocab:[[`一`,`yī`,`satu`,`我有一个哥哥。`,`Wǒ yǒu yí ge gēge.`,`Saya punya satu kakak laki-laki.`],[`二`,`èr`,`dua`,`我在二月去中国。`,`Wǒ zài Èryuè qù Zhōngguó.`,`Saya pergi ke Tiongkok pada bulan Februari.`],[`三`,`sān`,`tiga`,`我家有三个人。`,`Wǒ jiā yǒu sān ge rén.`,`Keluarga saya ada tiga orang.`],[`四`,`sì`,`empat`,`我买四本书。`,`Wǒ mǎi sì běn shū.`,`Saya membeli empat buku.`],[`五`,`wǔ`,`lima`,`桌上有五杯茶。`,`Zhuō shàng yǒu wǔ bēi chá.`,`Di meja ada lima cangkir teh.`],[`六`,`liù`,`enam`,`我六点起床。`,`Wǒ liù diǎn qǐchuáng.`,`Saya bangun jam enam.`],[`七`,`qī`,`tujuh`,`一周有七天。`,`Yì zhōu yǒu qī tiān.`,`Satu minggu ada tujuh hari.`],[`八`,`bā`,`delapan`,`我八点上课。`,`Wǒ bā diǎn shàngkè.`,`Saya mulai kelas jam delapan.`],[`九`,`jiǔ`,`sembilan`,`九月天气很好。`,`Jiǔyuè tiānqì hěn hǎo.`,`Cuaca bulan September sangat baik.`],[`十`,`shí`,`sepuluh`,`我十点睡觉。`,`Wǒ shí diǎn shuìjiào.`,`Saya tidur jam sepuluh.`]],grammar:{title:`Menyusun angka 11–99`,pattern:`十 (shí) + angka satuan`,explanation:`Angka 11–19 dibentuk dari 十 + angka satuan. Untuk 20 ke atas, tulis angka puluhan + 十 + satuan. Contoh: 十一 = 11, 二十 = 20, 二十五 = 25.`,examples:[[`十一`,`shíyī`,`sebelas`],[`二十`,`èrshí`,`dua puluh`],[`二十五`,`èrshíwǔ`,`dua puluh lima`]]}},{id:`waktu`,number:`07`,title:`Waktu & Sehari-hari`,subtitle:`Bicara tentang hari dan jam`,description:`Gunakan kata waktu seperti hari ini, besok, pagi, dan malam dalam kalimat sederhana.`,duration:9,icon:`clock`,accent:`plum`,hanziSet:`waktu`,speaking:{hanzi:`今天天气很好。`,pinyin:`Jīntiān tiānqì hěn hǎo.`,meaning:`Hari ini cuacanya sangat baik.`,tip:`很好 dibaca hén hǎo karena dua nada 3 berdampingan.`},goals:[`Menyebut hari ini, kemarin, dan besok`,`Membagi hari menjadi pagi, sore, dan malam`,`Meletakkan kata waktu di awal kalimat`],vocab:[[`今天`,`jīntiān`,`hari ini`,`今天天气很好。`,`Jīntiān tiānqì hěn hǎo.`,`Hari ini cuacanya sangat baik.`],[`明天`,`míngtiān`,`besok`,`明天我去学校。`,`Míngtiān wǒ qù xuéxiào.`,`Besok saya pergi ke sekolah.`],[`昨天`,`zuótiān`,`kemarin`,`昨天我很忙。`,`Zuótiān wǒ hěn máng.`,`Kemarin saya sibuk.`],[`早上`,`zǎoshang`,`pagi`,`早上好！`,`Zǎoshang hǎo!`,`Selamat pagi!`],[`上午`,`shàngwǔ`,`pagi menjelang siang`,`上午我有课。`,`Shàngwǔ wǒ yǒu kè.`,`Pagi ini saya ada kelas.`],[`下午`,`xiàwǔ`,`sore`,`下午我们喝茶吧。`,`Xiàwǔ wǒmen hē chá ba.`,`Sore nanti kita minum teh, yuk.`],[`晚上`,`wǎnshang`,`malam`,`晚上我看书。`,`Wǎnshang wǒ kàn shū.`,`Malam hari saya membaca buku.`],[`现在`,`xiànzài`,`sekarang`,`现在几点？`,`Xiànzài jǐ diǎn?`,`Sekarang jam berapa?`]],grammar:{title:`Urutan waktu dalam kalimat`,pattern:`Waktu + Subjek + Kata kerja`,explanation:`Keterangan waktu biasanya diletakkan di awal kalimat, sebelum subjek. Pola ini membuat kalimatmu terdengar alami.`,examples:[[`今天我很忙。`,`Jīntiān wǒ hěn máng.`,`Hari ini saya sibuk.`],[`明天见！`,`Míngtiān jiàn!`,`Sampai besok!`],[`现在几点了？`,`Xiànzài jǐ diǎn le?`,`Sekarang jam berapa?`]]}},{id:`tanggal`,number:`08`,title:`Hari & Tanggal`,subtitle:`Menyebut hari, tanggal, dan bulan`,description:`Tanyakan hari apa dan tanggal berapa, lalu ceritakan rencana ulang tahunmu.`,duration:9,icon:`calendar`,accent:`red`,hanziSet:`tanggal`,speaking:{hanzi:`今天星期几？`,pinyin:`Jīntiān xīngqī jǐ?`,meaning:`Hari ini hari apa?`,tip:`几 (jǐ) dipakai untuk menanyakan angka kecil, termasuk hari dan tanggal.`},goals:[`Menyebut hari dalam seminggu dengan 星期`,`Menyebut tanggal dengan urutan bulan lalu tanggal`,`Menanyakan hari dan tanggal`],vocab:[[`星期`,`xīngqī`,`minggu (pekan)`,`一个星期有七天。`,`Yí ge xīngqī yǒu qī tiān.`,`Satu minggu ada tujuh hari.`],[`星期一`,`xīngqīyī`,`hari Senin`,`星期一我去学校。`,`Xīngqīyī wǒ qù xuéxiào.`,`Hari Senin saya pergi ke sekolah.`],[`星期六`,`xīngqīliù`,`hari Sabtu`,`星期六我在家。`,`Xīngqīliù wǒ zài jiā.`,`Hari Sabtu saya di rumah.`],[`星期天`,`xīngqītiān`,`hari Minggu`,`星期天我们喝茶吧。`,`Xīngqītiān wǒmen hē chá ba.`,`Hari Minggu kita minum teh, yuk.`],[`号`,`hào`,`tanggal (dalam bulan)`,`今天是几号？`,`Jīntiān shì jǐ hào?`,`Hari ini tanggal berapa?`],[`月`,`yuè`,`bulan`,`五月天气很好。`,`Wǔyuè tiānqì hěn hǎo.`,`Bulan Mei cuacanya sangat baik.`],[`年`,`nián`,`tahun`,`今年我学中文。`,`Jīnnián wǒ xué Zhōngwén.`,`Tahun ini saya belajar bahasa Mandarin.`],[`生日`,`shēngrì`,`ulang tahun`,`今天是我的生日。`,`Jīntiān shì wǒ de shēngrì.`,`Hari ini ulang tahun saya.`]],grammar:{title:`Menyebut hari dan tanggal`,pattern:`…月 (bulan) + …号 (tanggal) · 星期 + angka`,explanation:`Nama hari dibentuk dari 星期 + angka 1–6, lalu 星期天 untuk hari Minggu. Tanggal dibaca bulan dulu, baru tanggal: 九月一号 = 1 September. Untuk bertanya, pakai 几.`,examples:[[`今天几月几号？`,`Jīntiān jǐ yuè jǐ hào?`,`Hari ini tanggal berapa?`],[`今天九月一号。`,`Jīntiān jiǔyuè yī hào.`,`Hari ini tanggal 1 September.`],[`今天星期几？`,`Jīntiān xīngqī jǐ?`,`Hari ini hari apa?`]]}},...de];for(let e of R)e.vocab=e.vocab.map((t,n)=>({id:`${e.id}-${n+1}`,hanzi:t[0],pinyin:t[1],meaning:t[2],example:t[3],examplePinyin:t[4],exampleMeaning:t[5]})),e.grammar.examples=e.grammar.examples.map(e=>({hanzi:e[0],pinyin:e[1],meaning:e[2]})),e.grammarPoints&&=e.grammarPoints.map(e=>({...e,examples:e.examples.map(e=>({hanzi:e[0],pinyin:e[1],meaning:e[2]}))}));var ge=[{id:`dasar`,label:`Dasar`,lessonId:`pinyin`},{id:`sapaan`,label:`Sapaan`,lessonId:`sapaan`},{id:`keluarga`,label:`Keluarga`,lessonId:`keluarga`},{id:`hewan`,label:`Hewan`,lessonId:`hewan`},{id:`makanan`,label:`Makanan`,lessonId:`makanan`},{id:`angka`,label:`Angka`,lessonId:`angka`},{id:`waktu`,label:`Waktu`,lessonId:`waktu`},{id:`tanggal`,label:`Tanggal`,lessonId:`tanggal`},...fe],z=[{char:`一`,pinyin:`yī`,meaning:`satu`,set:`dasar`},{char:`二`,pinyin:`èr`,meaning:`dua`,set:`dasar`},{char:`三`,pinyin:`sān`,meaning:`tiga`,set:`dasar`},{char:`十`,pinyin:`shí`,meaning:`sepuluh`,set:`dasar`},{char:`人`,pinyin:`rén`,meaning:`orang`,set:`dasar`},{char:`口`,pinyin:`kǒu`,meaning:`mulut`,set:`dasar`},{char:`日`,pinyin:`rì`,meaning:`matahari; hari`,set:`dasar`},{char:`月`,pinyin:`yuè`,meaning:`bulan`,set:`dasar`},{char:`你`,pinyin:`nǐ`,meaning:`kamu`,set:`sapaan`},{char:`好`,pinyin:`hǎo`,meaning:`baik; bagus`,set:`sapaan`},{char:`我`,pinyin:`wǒ`,meaning:`saya`,set:`sapaan`},{char:`是`,pinyin:`shì`,meaning:`adalah`,set:`sapaan`},{char:`谢`,pinyin:`xiè`,meaning:`terima kasih`,set:`sapaan`},{char:`见`,pinyin:`jiàn`,meaning:`melihat; bertemu`,set:`sapaan`},{char:`妈`,pinyin:`mā`,meaning:`ibu`,set:`keluarga`},{char:`爸`,pinyin:`bà`,meaning:`ayah`,set:`keluarga`},{char:`朋`,pinyin:`péng`,meaning:`teman`,set:`keluarga`},{char:`友`,pinyin:`yǒu`,meaning:`sahabat`,set:`keluarga`},{char:`老`,pinyin:`lǎo`,meaning:`tua; senior`,set:`keluarga`},{char:`师`,pinyin:`shī`,meaning:`guru`,set:`keluarga`},{char:`猫`,pinyin:`māo`,meaning:`kucing`,set:`hewan`},{char:`狗`,pinyin:`gǒu`,meaning:`anjing`,set:`hewan`},{char:`鸟`,pinyin:`niǎo`,meaning:`burung`,set:`hewan`},{char:`鱼`,pinyin:`yú`,meaning:`ikan`,set:`hewan`},{char:`马`,pinyin:`mǎ`,meaning:`kuda`,set:`hewan`},{char:`大`,pinyin:`dà`,meaning:`besar`,set:`hewan`},{char:`小`,pinyin:`xiǎo`,meaning:`kecil`,set:`hewan`},{char:`有`,pinyin:`yǒu`,meaning:`punya; ada`,set:`hewan`},{char:`水`,pinyin:`shuǐ`,meaning:`air`,set:`makanan`},{char:`茶`,pinyin:`chá`,meaning:`teh`,set:`makanan`},{char:`吃`,pinyin:`chī`,meaning:`makan`,set:`makanan`},{char:`喝`,pinyin:`hē`,meaning:`minum`,set:`makanan`},{char:`米`,pinyin:`mǐ`,meaning:`beras`,set:`makanan`},{char:`果`,pinyin:`guǒ`,meaning:`buah`,set:`makanan`},{char:`四`,pinyin:`sì`,meaning:`empat`,set:`angka`},{char:`五`,pinyin:`wǔ`,meaning:`lima`,set:`angka`},{char:`六`,pinyin:`liù`,meaning:`enam`,set:`angka`},{char:`七`,pinyin:`qī`,meaning:`tujuh`,set:`angka`},{char:`八`,pinyin:`bā`,meaning:`delapan`,set:`angka`},{char:`九`,pinyin:`jiǔ`,meaning:`sembilan`,set:`angka`},{char:`今`,pinyin:`jīn`,meaning:`sekarang; ini`,set:`waktu`},{char:`天`,pinyin:`tiān`,meaning:`hari; langit`,set:`waktu`},{char:`明`,pinyin:`míng`,meaning:`terang; besok`,set:`waktu`},{char:`早`,pinyin:`zǎo`,meaning:`pagi; awal`,set:`waktu`},{char:`晚`,pinyin:`wǎn`,meaning:`malam; lambat`,set:`waktu`},{char:`时`,pinyin:`shí`,meaning:`waktu`,set:`waktu`},{char:`星`,pinyin:`xīng`,meaning:`bintang`,set:`tanggal`},{char:`期`,pinyin:`qī`,meaning:`periode; waktu`,set:`tanggal`},{char:`号`,pinyin:`hào`,meaning:`nomor; tanggal`,set:`tanggal`},{char:`年`,pinyin:`nián`,meaning:`tahun`,set:`tanggal`},{char:`生`,pinyin:`shēng`,meaning:`hidup; lahir`,set:`tanggal`},...pe],_e=[{hanzi:`你好！`,pinyin:`Nǐ hǎo!`,meaning:`Halo!`,tip:`Dibaca “ní hǎo” karena dua nada 3 berdampingan.`},{hanzi:`谢谢你！`,pinyin:`Xièxie nǐ!`,meaning:`Terima kasih!`,tip:`Ucapkan dengan senyum, nada 4 diturunkan dengan tegas.`},{hanzi:`对不起。`,pinyin:`Duìbuqǐ.`,meaning:`Maaf.`,tip:`Dipakai saat kamu membuat kesalahan kecil atau datang terlambat.`},{hanzi:`我们喝茶吧！`,pinyin:`Wǒmen hē chá ba!`,meaning:`Ayo kita minum teh!`,tip:`Partikel 吧 (ba) membuat ajakan terdengar ramah.`},{hanzi:`明天见！`,pinyin:`Míngtiān jiàn!`,meaning:`Sampai besok!`,tip:`Cara singkat dan hangat untuk berpamitan.`}],ve=R.flatMap(e=>e.vocab.map(t=>({...t,lessonId:e.id})));function ye(e){return R.find(t=>t.id===e)}var be=[{id:`dasar-sapaan`,number:`1`,title:`Dasar & Sapaan`,subtitle:`Bunyi, nada, dan sapaan pertama`,accent:`red`,lessonIds:[`pinyin`,`sapaan`],pitStop:{storyId:`kenalan`,speaking:{hanzi:`你好，认识你很高兴！`,pinyin:`Nǐ hǎo, rènshi nǐ hěn gāoxìng!`,meaning:`Halo, senang berkenalan denganmu!`,tip:`Ucapkan 你好 sebagai “ní hǎo”, lalu lanjutkan dengan tenang.`},review:[[`你好`,`nǐ hǎo`,`halo`],[`谢谢`,`xièxie`,`terima kasih`],[`是`,`shì`,`adalah; ya`],[`再见`,`zàijiàn`,`sampai jumpa`]]}},{id:`keluarga-hewan`,number:`2`,title:`Keluarga & Hewan`,subtitle:`Perkenalkan orang terdekat dan hewan peliharaan`,accent:`jade`,lessonIds:[`keluarga`,`hewan`],pitStop:{storyId:`keluarga-hewan`,speaking:{hanzi:`我家有一只小猫。`,pinyin:`Wǒ jiā yǒu yì zhī xiǎo māo.`,meaning:`Keluarga saya punya seekor kucing kecil.`,tip:`只 (zhī) dipakai untuk hewan. 一只 dibaca “yì zhī”.`},review:[[`我是`,`wǒ shì`,`saya adalah`],[`妈妈`,`māma`,`ibu`],[`朋友`,`péngyou`,`teman`],[`有`,`yǒu`,`punya; ada`]]}},{id:`makanan-angka`,number:`3`,title:`Makanan & Angka`,subtitle:`Pesan makanan dan hitung jumlahnya`,accent:`gold`,lessonIds:[`makanan`,`angka`],pitStop:{storyId:`makan-siang`,speaking:{hanzi:`我要一碗米饭和一杯茶。`,pinyin:`Wǒ yào yì wǎn mǐfàn hé yì bēi chá.`,meaning:`Saya mau semangkuk nasi dan secangkir teh.`,tip:`碗 (wǎn) untuk mangkuk, 杯 (bēi) untuk cangkir.`},review:[[`猫`,`māo`,`kucing`],[`大`,`dà`,`besar`],[`喝茶`,`hē chá`,`minum teh`],[`三`,`sān`,`tiga`]]}},{id:`waktu-tanggal`,number:`4`,title:`Waktu & Tanggal`,subtitle:`Bicara soal hari, jam, dan tanggal`,accent:`plum`,lessonIds:[`waktu`,`tanggal`],pitStop:{storyId:`ulang-tahun`,speaking:{hanzi:`今天九月一号，星期六。`,pinyin:`Jīntiān jiǔyuè yī hào, xīngqīliù.`,meaning:`Hari ini tanggal 1 September, hari Sabtu.`,tip:`Sebut bulan dulu, baru tanggal. Berhenti sebentar sebelum nama hari.`},review:[[`老师`,`lǎoshī`,`guru`],[`米饭`,`mǐfàn`,`nasi`],[`五`,`wǔ`,`lima`],[`明天`,`míngtiān`,`besok`]]}},...me],B=[{id:`kenalan`,title:`Kenalan di Kafe`,subtitle:`Bab 1 · Dua orang baru bertemu dan berkenalan.`,level:`Bab 1`,char:`友`,accent:`red`,lines:[[`Ana`,`你好！我叫 Ana。`,`Nǐ hǎo! Wǒ jiào Ana.`,`Halo! Nama saya Ana.`],[`小明`,`你好，Ana！我叫小明。`,`Nǐ hǎo, Ana! Wǒ jiào Xiǎomíng.`,`Halo, Ana! Nama saya Xiaoming.`],[`Ana`,`认识你很高兴。`,`Rènshi nǐ hěn gāoxìng.`,`Senang berkenalan denganmu.`],[`小明`,`我也是。你是学生吗？`,`Wǒ yě shì. Nǐ shì xuéshēng ma?`,`Saya juga. Apakah kamu murid?`],[`Ana`,`是，我是学生。`,`Shì, wǒ shì xuéshēng.`,`Ya, saya murid.`],[`小明`,`再见，明天见！`,`Zàijiàn, míngtiān jiàn!`,`Sampai jumpa, sampai besok!`]]},{id:`keluarga-hewan`,title:`Keluarga dan Kucing`,subtitle:`Bab 2 · Ana menunjukkan foto keluarganya.`,level:`Bab 2`,char:`家`,accent:`jade`,lines:[[`小明`,`这是你妈妈吗？`,`Zhè shì nǐ māma ma?`,`Apakah ini ibumu?`],[`Ana`,`是，这是我妈妈。`,`Shì, zhè shì wǒ māma.`,`Ya, ini ibu saya.`],[`小明`,`她有一只猫吗？`,`Tā yǒu yì zhī māo ma?`,`Apakah dia punya kucing?`],[`Ana`,`有。她的猫很小。`,`Yǒu. Tā de māo hěn xiǎo.`,`Punya. Kucingnya kecil.`],[`小明`,`我家有一只大狗。`,`Wǒ jiā yǒu yì zhī dà gǒu.`,`Keluarga saya punya seekor anjing besar.`],[`Ana`,`我喜欢狗！`,`Wǒ xǐhuan gǒu!`,`Saya suka anjing!`]]},{id:`makan-siang`,title:`Makan Siang`,subtitle:`Bab 3 · Memesan makanan dan minuman sederhana.`,level:`Bab 3`,char:`食`,accent:`gold`,lines:[[`小明`,`你吃什么？`,`Nǐ chī shénme?`,`Kamu makan apa?`],[`Ana`,`我吃米饭和鸡蛋。`,`Wǒ chī mǐfàn hé jīdàn.`,`Saya makan nasi dan telur.`],[`小明`,`你喝茶吗？`,`Nǐ hē chá ma?`,`Apakah kamu minum teh?`],[`Ana`,`我喝水，谢谢。`,`Wǒ hē shuǐ, xièxie.`,`Saya minum air, terima kasih.`],[`小明`,`我要两碗面条。`,`Wǒ yào liǎng wǎn miàntiáo.`,`Saya mau dua mangkuk mi.`],[`Ana`,`好，我们吃吧！`,`Hǎo, wǒmen chī ba!`,`Baik, ayo kita makan!`]]},{id:`ulang-tahun`,title:`Hari Ulang Tahun`,subtitle:`Bab 4 · Ana bertanya hari dan tanggal.`,level:`Bab 4`,char:`日`,accent:`plum`,lines:[[`小明`,`今天几月几号？`,`Jīntiān jǐ yuè jǐ hào?`,`Hari ini tanggal berapa?`],[`Ana`,`今天九月一号。`,`Jīntiān jiǔyuè yī hào.`,`Hari ini tanggal 1 September.`],[`小明`,`今天是星期几？`,`Jīntiān shì xīngqī jǐ?`,`Hari ini hari apa?`],[`Ana`,`星期六。今天是我的生日！`,`Xīngqīliù. Jīntiān shì wǒ de shēngrì!`,`Hari Sabtu. Hari ini ulang tahun saya!`],[`小明`,`太好了！晚上我们喝茶吧！`,`Tài hǎo le! Wǎnshang wǒmen hē chá ba!`,`Bagus sekali! Nanti malam kita minum teh, yuk!`],[`Ana`,`好，晚上见！`,`Hǎo, wǎnshang jiàn!`,`Baik, sampai nanti malam!`]]},...he];for(let e of B)e.lines=e.lines.map(e=>({speaker:e[0],hanzi:e[1],pinyin:e[2],meaning:e[3]}));function xe(e){return B.find(t=>t.id===e)??null}function Se(e){let t=R.findIndex(t=>t.id===e.id),n=v(e.id),r=t>0?R[t-1]:null;return{done:n,unlocked:t===0||!!(r&&v(r.id))}}function Ce(e,n){let{done:r,unlocked:i}=Se(e),a=z.filter(t=>t.set===e.hanziSet).length,o=r?`is-done`:i?`is-open`:`is-locked`,s=r?t(`check`,22):i?t(e.icon,22):t(`lock`,20),c=r?`Selesai`:i?`Mulai`:`Terkunci`,l=`
    <span class="path-dot">${s}</span>
    <span class="path-node-body">
      <span class="path-node-kicker">Pelajaran ${e.number}${n?` · lanjutkan di sini`:``}</span>
      <strong>${k(e.title)}</strong>
      <span class="path-node-meta">${e.duration} menit · ${e.vocab.length} kosakata · ${a} hanzi</span>
    </span>
    <span class="path-node-state">${c}</span>`;return i?`<li class="path-node ${o} ${n?`is-current`:``}">
        <a class="path-node-link" href="#/materi/${e.id}">${l}</a>
      </li>`:`<li class="path-node ${o}">
        <div class="path-node-link" aria-disabled="true">${l}</div>
      </li>`}function we(e){let n=S(e.id);return`
    <span class="speak-stop-status ${n?`is-done`:``}">${n?`${t(`check`,14)} Pit stop selesai`:`Belum ditandai`}</span>
    <button type="button" class="btn ${n?`btn-outline`:`btn-primary`}" data-action="toggle-pitstop" data-unit="${e.id}" aria-pressed="${n}">
      ${t(n?`refresh`:`check`,18)}
      ${n?`Batalkan tanda selesai`:`Tandai pit stop selesai`}
    </button>`}function Te(e){let n=e.pitStop,r=xe(n.storyId),i=S(e.id),a=n.review.map(e=>`
      <li class="pit-stop-word">
        <span class="pit-stop-word-hanzi" lang="zh-CN">${k(e[0])}</span>
        <span class="pit-stop-word-pinyin">${k(e[1])}</span>
        <span class="pit-stop-word-meaning">${k(e[2])}</span>
      </li>`).join(``);return`
    <div class="pit-stop accent-${e.accent} ${i?`is-done`:``}" data-pit-stop="${e.id}">
      <div class="pit-stop-head">
        <span class="pit-stop-badge">${t(`sparkles`,16)} Pit stop · Bab ${e.number}</span>
        <span class="pit-stop-sub">Cerita, latihan bicara, dan ulangan dalam satu tempat.</span>
      </div>
      <div class="pit-stop-grid">
        ${r?`<a class="pit-stop-part pit-stop-story" href="#/cerita/${r.id}">
                <span class="pit-stop-part-icon">${t(`chat`,18)}</span>
                <span class="pit-stop-part-kicker">1 · Cerita</span>
                <strong>${k(r.title)}</strong>
                <span class="pit-stop-part-note">${r.lines.length} baris dialog</span>
                <span class="pit-stop-link">Baca cerita ${t(`arrowRight`,15)}</span>
              </a>`:``}
        <div class="pit-stop-part pit-stop-speak">
          <span class="pit-stop-part-icon">${t(`mic`,18)}</span>
          <span class="pit-stop-part-kicker">2 · Latihan bicara</span>
          <p class="pit-stop-hanzi" lang="zh-CN">${k(n.speaking.hanzi)}</p>
          <p class="pit-stop-pinyin">${k(n.speaking.pinyin)}</p>
          <p class="pit-stop-meaning">${k(n.speaking.meaning)}</p>
          <p class="pit-stop-tip">${t(`bulb`,15)}<span>${k(n.speaking.tip)}</span></p>
          <div class="pit-stop-listen">${I(n.speaking.hanzi,{label:`Dengarkan contoh`})}</div>
        </div>
        <div class="pit-stop-part pit-stop-review">
          <span class="pit-stop-part-icon">${t(`refresh`,18)}</span>
          <span class="pit-stop-part-kicker">3 · Ulangan</span>
          <ul class="pit-stop-words">${a}</ul>
        </div>
      </div>
      <div class="pit-stop-foot">
        <div class="pit-stop-done" data-pit-stop-done>${we(e)}</div>
        <a class="text-link" href="#/kuis">Uji dengan kuis kilat ${t(`arrowRight`,16)}</a>
      </div>
    </div>`}function Ee(){let e=h(),n=Math.round(e/R.length*100),r=R.find(e=>{let{done:t,unlocked:n}=Se(e);return n&&!t})??null,i=new Date,a=new Date(i.getFullYear(),0,0),o=_e[Math.floor((i-a)/864e5)%_e.length],s=be.map(e=>{let t=e.lessonIds.map(ye).filter(Boolean),n=t.filter(e=>v(e.id)).length,i=t.map(e=>Ce(e,r?.id===e.id)).join(``);return`
        <section class="path-unit accent-${e.accent} reveal" aria-labelledby="unit-${e.id}">
          <header class="unit-head">
            <span class="unit-badge">Bab ${e.number}</span>
            <div class="unit-head-copy">
              <h2 id="unit-${e.id}">${k(e.title)}</h2>
              <p>${k(e.subtitle)}</p>
            </div>
            <span class="unit-count">${n}/${t.length}</span>
          </header>
          <ol class="path-list">${i}</ol>
          ${e.pitStop?Te(e):``}
        </section>`}).join(``);return{title:`Belajar`,activeNav:`belajar`,html:`
    <section class="page-head path-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Jalur belajar</p>
        <h1>Belajar Mandarin,<br><span class="text-accent">satu bab demi satu.</span></h1>
        <p class="page-lead">Ikuti urutan dari atas ke bawah. Selesaikan satu pelajaran untuk membuka pelajaran berikutnya.</p>
      </div>
      <div class="path-summary panel">
        <div class="ring" style="--value:${n*3.6}deg" role="img" aria-label="${n}% jalur selesai">
          <div class="ring-inner"><strong>${n}%</strong><span>selesai</span></div>
        </div>
        <div class="path-summary-copy">
          <p class="eyebrow">Progres jalur</p>
          <p class="overall-progress-value">${e} <span>/ ${R.length} pelajaran</span></p>
          <p class="overall-progress-note">${m()} hari runtunan · ${_()} XP</p>
        </div>
      </div>
    </section>

    ${r?`<a class="path-continue accent-${r.accent}" href="#/materi/${r.id}">
            <span class="path-continue-icon">${t(`play`,22)}</span>
            <span class="path-continue-copy">
              <span class="path-continue-kicker">${e===0?`Mulai dari sini`:`Lanjutkan belajar`}</span>
              <strong>${k(r.title)}</strong>
              <span class="path-continue-meta">Pelajaran ${r.number} · ${r.duration} menit</span>
            </span>
            ${t(`arrowRight`,20)}
          </a>`:`<div class="path-continue is-done">
            <span class="path-continue-icon">${t(`trophy`,22)}</span>
            <span class="path-continue-copy">
              <span class="path-continue-kicker">Semua bab selesai</span>
              <strong>Jaga ingatan dengan ulangan</strong>
              <span class="path-continue-meta">Kuis kilat dan latihan menulis menunggumu</span>
            </span>
            <a class="btn btn-cream" href="#/ulangi">Ulangi</a>
          </div>`}

    <div class="path-units">${s}</div>

    <section class="daily-phrase reveal" aria-labelledby="phrase-heading">
      <div class="phrase-deco" aria-hidden="true">“</div>
      <div class="phrase-copy">
        <p class="eyebrow eyebrow-light" id="phrase-heading">Frasa hari ini</p>
        <div class="phrase-hanzi">${k(o.hanzi)}</div>
        <div class="phrase-pinyin">${k(o.pinyin)}</div>
        <div class="phrase-meaning">${k(o.meaning)}</div>
        <p class="phrase-tip">${t(`bulb`,16)} ${k(o.tip)}</p>
      </div>
      <div class="phrase-actions">
        ${I(o.hanzi,{label:`Dengarkan`,extraClass:`btn-on-dark-ghost`})}
        <a href="#/materi" class="btn btn-cream">Lihat semua materi ${t(`arrowRight`,16)}</a>
      </div>
    </section>
  `,mount(e){let t=e=>{let t=e.target.closest(`[data-action="toggle-pitstop"]`);if(!t)return;let n=be.find(e=>e.id===t.dataset.unit);if(!n)return;let r=C(n.id),i=t.closest(`[data-pit-stop]`),a=i?.querySelector(`[data-pit-stop-done]`);a&&(a.innerHTML=we(n)),i?.classList.toggle(`is-done`,r),L(r?`Pit stop selesai! Cerita, ucapan, dan ulangan sudah kamu lalui.`:`Tanda pit stop dibatalkan.`,r?`success`:`default`)};return e.addEventListener(`click`,t),()=>e.removeEventListener(`click`,t)}}}var De={pinyin:{char:`学`,pinyin:`xué`},sapaan:{char:`好`,pinyin:`hǎo`},keluarga:{char:`家`,pinyin:`jiā`},hewan:{char:`猫`,pinyin:`māo`},makanan:{char:`食`,pinyin:`shí`},angka:{char:`数`,pinyin:`shù`},waktu:{char:`时`,pinyin:`shí`},tanggal:{char:`日`,pinyin:`rì`},"tata-bahasa":{char:`语`,pinyin:`yǔ`},"aspek-waktu":{char:`时`,pinyin:`shí`},penghubung:{char:`和`,pinyin:`hé`},restoran:{char:`餐`,pinyin:`cān`},"kata-kerja":{char:`写`,pinyin:`xiě`},"kata-sifat":{char:`高`,pinyin:`gāo`},"kata-tanya":{char:`问`,pinyin:`wèn`}},Oe={1:`M9 16 H91`,2:`M9 27 C34 24 62 16 91 6`,3:`M9 10 C28 29 48 29 61 22 C72 16 82 11 91 11`,4:`M9 6 C34 10 64 21 91 28`},ke={1:`Datar`,2:`Naik`,3:`Turun lalu naik`,4:`Turun tajam`};function Ae(e,n){let r=v(e.id);return`
    <div class="complete-status">
      <span class="complete-dot ${r?`is-done`:``}">${r?t(`check`,14):``}</span>
      <div>
        <strong>${r?`Pelajaran selesai!`:`Sudah selesai membaca?`}</strong>
        <p>${r?`Hebat! Pelajaran ini memberi +20 XP.`:`Tandai pelajaran ini setelah kamu memahami kosakata dan polanya.`}</p>
      </div>
    </div>
    <button type="button" class="btn ${r?`btn-outline`:`btn-primary`} btn-block" data-action="toggle-complete">
      ${t(r?`refresh`:`check`,18)}
      ${r?`Batalkan tanda selesai`:`Tandai selesai · +20 XP`}
    </button>
    ${r&&n?`<a class="btn btn-soft btn-block" href="#/materi/${n.id}">Lanjut ke ${k(n.title)} ${t(`arrowRight`,16)}</a>`:``}
    ${r&&!n?`<a class="btn btn-soft btn-block" href="#/kuis">Uji dengan kuis kilat ${t(`arrowRight`,16)}</a>`:``}`}function je(){let e=h(),n=Math.round(e/R.length*100),r=R.map(e=>{let n=v(e.id),r=z.filter(t=>t.set===e.hanziSet).length;return`
        <article class="lesson-card accent-${e.accent} reveal">
          <div class="lesson-card-head">
            <span class="icon-badge accent-${e.accent}">${t(e.icon,25)}</span>
            <span class="lesson-number">Pelajaran ${e.number}</span>
          </div>
          <p class="lesson-kicker">${k(e.subtitle)}</p>
          <h2>${k(e.title)}</h2>
          <p class="lesson-desc">${k(e.description)}</p>
          <div class="lesson-meta">
            <span>${t(`clock`,15)} ${e.duration} menit</span>
            <span>${e.vocab.length} kosakata</span>
            <span>${r} hanzi</span>
          </div>
          <div class="lesson-card-foot">
            <span class="status-chip ${n?`is-done`:``}">${n?`${t(`check`,14)} Selesai`:`Belum dimulai`}</span>
            <a class="btn btn-soft" href="#/materi/${e.id}">Buka pelajaran ${t(`arrowRight`,16)}</a>
          </div>
        </article>`}).join(``);return{title:`Materi Belajar`,activeNav:`belajar`,html:`
      <section class="page-head">
        <div class="page-head-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> Materi belajar</p>
          <h1>Lima belas langkah kecil,<br><span class="text-accent">jadi terbiasa.</span></h1>
          <p class="page-lead">Ikuti urutan pelajaran dari atas ke bawah. Setiap bab berisi kosakata inti, contoh kalimat, pola bahasa, latihan menulis Hanzi, dan ditutup dengan Pit stop: cerita, latihan bicara, dan ulangan.</p>
        </div>
        <div class="overall-progress panel">
          <div class="ring" style="--value:${n*3.6}deg" role="img" aria-label="${n}% materi selesai">
            <div class="ring-inner"><strong>${n}%</strong><span>selesai</span></div>
          </div>
          <div>
            <p class="eyebrow">Progres materi</p>
            <p class="overall-progress-value">${e} <span>/ ${R.length} pelajaran</span></p>
            <p class="overall-progress-note">${e===0?`Mulai dari pelajaran 01, lalu lanjut bertahap.`:e===R.length?`Semua pelajaran sudah selesai. Keren!`:`Terus lanjut, satu pelajaran sehari sudah cukup.`}</p>
          </div>
        </div>
      </section>

      <section class="lesson-grid" aria-label="Daftar pelajaran">
        ${r}
      </section>

      <section class="quiz-teaser reveal">
        <div class="quiz-teaser-icon">${t(`quiz`,30)}</div>
        <div>
          <p class="eyebrow eyebrow-light">Sudah belajar beberapa bab?</p>
          <h2>Uji ingatanmu dengan kuis kilat.</h2>
          <p>Sepuluh soal acak tentang arti, pinyin, dan hanzi. Tanpa batas waktu.</p>
        </div>
        <a href="#/kuis" class="btn btn-cream">Coba kuis ${t(`arrowRight`,16)}</a>
      </section>
    `}}function Me(e){let n=b(e.id);return`
    <span class="speak-stop-status ${n?`is-done`:``}">${n?`${t(`check`,14)} Sudah diucapkan`:`Belum ditandai`}</span>
    <button type="button" class="btn ${n?`btn-outline`:`btn-primary`} btn-block" data-action="toggle-speaking" aria-pressed="${n}">
      ${t(n?`refresh`:`check`,18)}
      ${n?`Batalkan tanda selesai`:`Tandai sudah diucapkan`}
    </button>`}function Ne(e){let n=e.speaking,r=b(e.id);return`
    <section class="speak-stop accent-${e.accent} ${r?`is-done`:``}" data-speaking-stop aria-labelledby="speak-heading">
      <div class="speak-stop-head">
        <span class="speak-stop-badge">${t(`mic`,16)} Latihan bicara</span>
        <span class="speak-stop-count">1 frasa</span>
      </div>
      <div class="speak-stop-body">
        <div class="speak-stop-phrase">
          <p class="eyebrow" id="speak-heading">Ucapkan frasa ini</p>
          <p class="speak-stop-hanzi" lang="zh-CN">${k(n.hanzi)}</p>
          <p class="speak-stop-pinyin">${k(n.pinyin)}</p>
          <p class="speak-stop-meaning">${k(n.meaning)}</p>
          <p class="speak-stop-tip">${t(`bulb`,16)}<span>${k(n.tip)}</span></p>
        </div>
        <div class="speak-stop-side">
          <div class="speak-stop-listen">
            ${I(n.hanzi,{label:`Dengarkan contoh`})}
          </div>
          <div class="speak-stop-done" data-speaking-done>${Me(e)}</div>
          <p class="speak-stop-note">${t(`shield`,15)}<span>Pemeriksa suara otomatis belum tentu tersedia di browser. Tandai selesai setelah kamu mengucapkannya.</span></p>
        </div>
      </div>
    </section>`}function Pe(e){let n=e.soundBoard,r=n.groups.map(e=>`
      <div class="sound-group">
        <h3>${k(e.title)}</h3>
        <div class="sound-chips">
          ${e.items.map(e=>`<span class="sound-chip" lang="zh-Latn">${k(e)}</span>`).join(``)}
        </div>
      </div>`).join(``),i=n.tricky.map(e=>`
      <div class="sound-tricky-row">
        <strong lang="zh-Latn">${k(e[0])}</strong>
        <p>${k(e[1])}</p>
      </div>`).join(``);return`
    <section class="content-block sound-board" aria-labelledby="sound-heading">
      <div class="block-head">
        <div>
          <p class="eyebrow">Peta bunyi</p>
          <h2 id="sound-heading">Awalan dan akhiran</h2>
        </div>
        <p class="block-note">${t(`volume`,15)} Baca tiap bunyi dengan nada 1 yang datar.</p>
      </div>
      <p class="sound-intro">${k(n.intro)}</p>
      <div class="sound-groups">${r}</div>
      <div class="sound-tricky">
        <p class="eyebrow">Bunyi yang mirip</p>
        ${i}
      </div>
    </section>`}function Fe(e){return`
    <section class="tone-section" aria-labelledby="tone-heading">
      <div class="block-head">
        <div>
          <p class="eyebrow">Peta nada</p>
          <h2 id="tone-heading">Empat nada, empat rasa</h2>
        </div>
        <p class="block-note">Tekan tombol suara, lalu tirukan. Perhatikan arah nadanya.</p>
      </div>
      <div class="tone-grid">
        ${e.tones.map(e=>`
          <article class="tone-card tone-${e.tone}">
            <div class="tone-top">
              <span class="tone-pill">Nada ${e.tone}</span>
              ${I(e.word)}
            </div>
            <div class="tone-mark">${k(e.mark)}</div>
            <svg class="tone-curve" viewBox="0 0 100 34" aria-hidden="true">
              <path d="${Oe[e.tone]}" />
            </svg>
            <h3>${ke[e.tone]}</h3>
            <p>${k(e.desc)}</p>
            <div class="tone-word">
              <span class="tone-word-char">${e.word}</span>
              <span><strong>${k(e.mark)}</strong> · ${k(e.meaning)}</span>
            </div>
          </article>`).join(``)}
      </div>
    </section>`}function Ie(e){return[e.grammar,...e.grammarPoints??[]].map((n,r)=>{let i=r===0?`grammar-heading`:`grammar-heading-${r}`,a=n.examples.map(e=>`
      <div class="grammar-example">
        <div>
          <p class="grammar-example-hanzi" lang="zh-CN">${k(e.hanzi)}</p>
          <p class="grammar-example-pinyin">${k(e.pinyin)}</p>
          <p class="grammar-example-meaning">${k(e.meaning)}</p>
        </div>
        ${I(e.hanzi)}
      </div>`).join(``);return`
          <section class="grammar-card" aria-labelledby="${i}">
            <div class="grammar-head">
              <span class="icon-badge accent-${e.accent}">${t(`bulb`,24)}</span>
              <div>
                <p class="eyebrow">Pola kalimat${r>0?` ${r+1}`:``}</p>
                <h2 id="${i}">${k(n.title)}</h2>
              </div>
            </div>
            <div class="pattern-box">
              <span>Rumus</span>
              <p lang="zh-CN">${k(n.pattern)}</p>
            </div>
            <p class="grammar-explain">${k(n.explanation)}</p>
            <div class="grammar-examples">${a}</div>
          </section>`}).join(``)}function Le(e){let n=ye(e);if(!n)return{title:`Pelajaran tidak ditemukan`,activeNav:`belajar`,html:`
        <section class="empty-state panel">
          <span class="empty-icon">${t(`book`,34)}</span>
          <p class="eyebrow">Halaman tidak ditemukan</p>
          <h1>Pelajaran ini tidak tersedia.</h1>
          <p>Mungkin alamatnya salah. Kembali ke daftar materi untuk memilih pelajaran.</p>
          <a class="btn btn-primary" href="#/materi">${t(`arrowLeft`,18)} Kembali ke materi</a>
        </section>`};let r=R[R.indexOf(n)+1]??null,i=z.filter(e=>e.set===n.hanziSet),a=De[n.id],o=n.vocab.map(e=>`
      <article class="vocab-card">
        <div class="vocab-top">
          <div>
            <div class="vocab-hanzi" lang="zh-CN">${k(e.hanzi)}</div>
            <div class="vocab-pinyin">${k(e.pinyin)}</div>
            <div class="vocab-meaning">${k(e.meaning)}</div>
          </div>
          ${I(e.hanzi)}
        </div>
        <div class="vocab-example">
          <p class="example-hanzi" lang="zh-CN">${k(e.example)}</p>
          <p class="example-pinyin">${k(e.examplePinyin)}</p>
          <p class="example-meaning">${k(e.exampleMeaning)}</p>
        </div>
      </article>`).join(``),s=`
    <div class="lesson-page">
      <a class="back-link" href="#/materi">${t(`arrowLeft`,18)} Semua materi</a>

      <section class="lesson-hero accent-${n.accent}">
        <div class="lesson-hero-copy">
          <p class="eyebrow">${t(n.icon,16)} Pelajaran ${n.number} · ${k(n.subtitle)}</p>
          <h1>${k(n.title)}</h1>
          <p class="lesson-hero-lead">${k(n.description)}</p>
          <div class="lesson-meta lesson-meta-strong">
            <span>${t(`clock`,15)} ${n.duration} menit</span>
            <span>${n.vocab.length} kosakata</span>
            <span>${i.length} hanzi</span>
          </div>
          <ul class="goal-list">
            ${n.goals.map(e=>`<li><span>${t(`check`,13)}</span>${k(e)}</li>`).join(``)}
          </ul>
        </div>
        <div class="lesson-hero-art" aria-hidden="true">
          <div class="hero-char-card">
            <span class="hero-char-grid"></span>
            <span class="hero-char" lang="zh-CN">${a.char}</span>
            <span class="hero-char-pinyin">${a.pinyin}</span>
          </div>
          <span class="lesson-hero-stamp">Pelajaran ${n.number}</span>
        </div>
      </section>

      <div class="lesson-layout">
        <div class="lesson-main">
          ${n.soundBoard?Pe(n):``}
          ${n.tones?Fe(n):``}

          <section class="content-block" aria-labelledby="vocab-heading">
            <div class="block-head">
              <div>
                <p class="eyebrow">Kosakata inti</p>
                <h2 id="vocab-heading">Kata-kata penting</h2>
              </div>
              <p class="block-note">${t(`volume`,15)} Tekan ikon suara untuk mendengar pelafalan.</p>
            </div>
            <div class="vocab-grid">${o}</div>
          </section>

          ${Ne(n)}

          <div class="grammar-stack">${Ie(n)}</div>
        </div>

        <aside class="lesson-aside" aria-label="Aksi pelajaran">
          <div class="aside-card">
            <p class="eyebrow">Progres pelajaran</p>
            <div data-complete-panel>${Ae(n,r)}</div>
            <div class="aside-links">
              <a class="aside-link" href="#/tulis/${n.hanziSet}">
                <span class="aside-link-icon accent-${n.accent}">${t(`brush`,18)}</span>
                <span><strong>Latih hanzi bab ini</strong><small>${i.length} karakter untuk ditebalkan</small></span>
                ${t(`arrowRight`,16)}
              </a>
              <a class="aside-link" href="#/kuis">
                <span class="aside-link-icon accent-gold">${t(`quiz`,18)}</span>
                <span><strong>Kuis kilat</strong><small>Uji semua kosakata</small></span>
                ${t(`arrowRight`,16)}
              </a>
            </div>
          </div>
          <p class="aside-note">${t(`shield`,16)} <span>Progres tersimpan otomatis di perangkat ini.</span></p>
        </aside>
      </div>
    </div>`;return{title:n.title,activeNav:`belajar`,html:s,mount(e){let t=e.querySelector(`[data-complete-panel]`),i=e.querySelector(`[data-speaking-stop]`),a=e.querySelector(`[data-speaking-done]`),o=e=>{if(!e.target.closest(`[data-action="toggle-complete"]`))return;let i=y(n.id);t.innerHTML=Ae(n,r),L(i?`Pelajaran selesai! +20 XP`:`Tanda selesai dibatalkan.`,i?`success`:`default`)},s=e=>{if(!e.target.closest(`[data-action="toggle-speaking"]`))return;let t=x(n.id);a.innerHTML=Me(n),i.classList.toggle(`is-done`,t),L(t?`Latihan bicara ditandai selesai.`:`Tanda latihan bicara dibatalkan.`,t?`success`:`default`)};return t?.addEventListener(`click`,o),i?.addEventListener(`click`,s),()=>{t?.removeEventListener(`click`,o),i?.removeEventListener(`click`,s)}}}}function Re(){return{title:`Halaman tidak ditemukan`,activeNav:`belajar`,html:`
      <section class="empty-state panel">
        <span class="empty-icon">${t(`target`,34)}</span>
        <p class="eyebrow">Halaman tidak ditemukan</p>
        <h1>Sepertinya kamu tersesat.</h1>
        <p>Halaman yang kamu cari tidak ada. Kembali ke beranda dan lanjutkan belajar.</p>
        <a class="btn btn-primary" href="#/beranda">${t(`home`,18)} Kembali ke beranda</a>
      </section>`}}var V=typeof window>`u`?global:window,ze=V.performance&&(()=>V.performance.now())||(()=>Date.now()),Be=V.requestAnimationFrame?.bind(V)||(e=>setTimeout(()=>e(ze()),1e3/60)),Ve=V.cancelAnimationFrame?.bind(V)||clearTimeout;function H(e){return e[e.length-1]}var He=(e,t)=>e<0?t+e:e,Ue=(e,t)=>e[He(t,e.length)];function We(e,t){let n={...e};for(let r in t){let i=e[r],a=t[r];i!==a&&(n[r]=i&&a&&typeof i==`object`&&typeof a==`object`&&!Array.isArray(a)?We(i,a):a)}return n}function Ge(e,t){let n=e.split(`.`),r={},i=r;for(let e=0;e<n.length;e++){let r=e===n.length-1?t:{};i[n[e]]=r,i=r}return r}var Ke=0;function qe(){return Ke++,Ke}function U(e){return e.reduce((e,t)=>t+e,0)/e.length}function W(e){let t=e.toUpperCase().trim();if(/^#([A-F0-9]{3}){1,2}$/.test(t)){let e=t.substring(1).split(``);e.length===3&&(e=[e[0],e[0],e[1],e[1],e[2],e[2]]);let n=`${e.join(``)}`;return{r:parseInt(n.slice(0,2),16),g:parseInt(n.slice(2,4),16),b:parseInt(n.slice(4,6),16),a:1}}let n=t.match(/^RGBA?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+))?\)$/);if(n)return{r:parseInt(n[1],10),g:parseInt(n[2],10),b:parseInt(n[3],10),a:parseFloat(n[4]||1,10)};throw Error(`Invalid color: ${e}`)}var Je=e=>e.replace(/^\s+/,``).replace(/\s+$/,``);function G(e,t){let n={};for(let r=0;r<t;r++)n[r]=e;return n}function Ye(e,t){let n={};for(let r=0;r<e;r++)n[r]=t(r);return n}var Xe=V.navigator?.userAgent||``,Ze=Xe.indexOf(`MSIE `)>0||Xe.indexOf(`Trident/`)>0||Xe.indexOf(`Edge/`)>0,Qe=()=>{},$e=class{constructor(e,t,n=Qe){this._mutationChains=[],this._onStateChange=n,this.state={options:{drawingFadeDuration:t.drawingFadeDuration,drawingWidth:t.drawingWidth,drawingColor:W(t.drawingColor),strokeColor:W(t.strokeColor),outlineColor:W(t.outlineColor),radicalColor:W(t.radicalColor||t.strokeColor),highlightColor:W(t.highlightColor)},character:{main:{opacity:+!!t.showCharacter,strokes:{}},outline:{opacity:+!!t.showOutline,strokes:{}},highlight:{opacity:1,strokes:{}}},userStrokes:null};for(let t=0;t<e.strokes.length;t++)this.state.character.main.strokes[t]={opacity:1,displayPortion:1},this.state.character.outline.strokes[t]={opacity:1,displayPortion:1},this.state.character.highlight.strokes[t]={opacity:0,displayPortion:1}}overwriteOnStateChange(e){this._onStateChange=e}updateState(e){let t=We(this.state,e);this._onStateChange(t,this.state),this.state=t}run(e,t={}){let n=e.map(e=>e.scope);return this.cancelMutations(n),new Promise(r=>{let i={_isActive:!0,_index:0,_resolve:r,_mutations:e,_loop:t.loop,_scopes:n};this._mutationChains.push(i),this._run(i)})}_run(e){if(!e._isActive)return;let t=e._mutations;if(e._index>=t.length){if(e._loop)e._index=0;else{e._isActive=!1,this._mutationChains=this._mutationChains.filter(t=>t!==e),e._resolve({canceled:!1});return}}e._mutations[e._index].run(this).then(()=>{e._isActive&&(e._index++,this._run(e))})}_getActiveMutations(){return this._mutationChains.map(e=>e._mutations[e._index])}pauseAll(){this._getActiveMutations().forEach(e=>e.pause())}resumeAll(){this._getActiveMutations().forEach(e=>e.resume())}cancelMutations(e){for(let t of this._mutationChains)for(let n of t._scopes)for(let r of e)(n.startsWith(r)||r.startsWith(n))&&this._cancelMutationChain(t)}cancelAll(){this.cancelMutations([``])}_cancelMutationChain(e){var t;e._isActive=!1;for(let t=e._index;t<e._mutations.length;t++)e._mutations[t].cancel(this);(t=e._resolve)==null||t.call(e,{canceled:!0}),this._mutationChains=this._mutationChains.filter(t=>t!==e)}},K=(e,t)=>({x:e.x-t.x,y:e.y-t.y}),et=e=>Math.sqrt(e.x**2+e.y**2),q=(e,t)=>et(K(e,t)),tt=(e,t)=>e.x===t.x&&e.y===t.y,nt=(e,t=1)=>{let n=t*10;return{x:Math.round(n*e.x)/n,y:Math.round(n*e.y)/n}},rt=e=>{let t=e[0];return e.slice(1).reduce((e,n)=>{let r=q(n,t);return t=n,e+r},0)},it=(e,t)=>(e.x*t.x+e.y*t.y)/et(e)/et(t),at=(e,t,n)=>{let r=K(t,e),i=n/et(r);return{x:t.x+i*r.x,y:t.y+i*r.y}},ot=(e,t)=>{let n=e.length>=t.length?e:t,r=e.length>=t.length?t:e,i=(e,t,i,a)=>{if(e===0&&t===0)return q(n[0],r[0]);if(e>0&&t===0)return Math.max(i[0],q(n[e],r[0]));let o=a[a.length-1];return e===0&&t>0?Math.max(o,q(n[0],r[t])):Math.max(Math.min(i[t],i[t-1],o),q(n[e],r[t]))},a=[];for(let e=0;e<n.length;e++){let t=[];for(let n=0;n<r.length;n++)t.push(i(e,n,a,t));a=t}return a[r.length-1]},st=(e,t=.05)=>{let n=e.slice(0,1);for(let r of e.slice(1)){let e=n[n.length-1],i=q(r,e);if(i>t){let a=Math.ceil(i/t),o=i/a;for(let t=0;t<a;t++)n.push(at(r,e,-1*o*(t+1)))}else n.push(r)}return n},ct=(e,t=30)=>{let n=rt(e)/(t-1),r=[e[0]],i=H(e),a=e.slice(1);for(let e=0;e<t-2;e++){let e=H(r),t=n,i=!1;for(;!i;){let n=q(e,a[0]);if(n<t)t-=n,e=a.shift();else{let o=at(e,a[0],t-n);r.push(o),i=!0}}}return r.push(i),r},lt=e=>{let t=ct(e),n={x:U(t.map(e=>e.x)),y:U(t.map(e=>e.y))},r=t.map(e=>K(e,n)),i=Math.sqrt(U([r[0].x**2+r[0].y**2,H(r).x**2+H(r).y**2]));return st(r.map(e=>({x:e.x/i,y:e.y/i})))},ut=(e,t)=>e.map(e=>({x:Math.cos(t)*e.x-Math.sin(t)*e.y,y:Math.sin(t)*e.x+Math.cos(t)*e.y})),dt=e=>{if(e.length<3)return e;let t=[e[0],e[1]];return e.slice(2).forEach(e=>{let n=t.length,r=K(e,t[n-1]),i=K(t[n-1],t[n-2]);r.y*i.x-r.x*i.y===0&&t.pop(),t.push(e)}),t};function ft(e,t=!1){let n=nt(e[0]),r=e.slice(1),i=`M ${n.x} ${n.y}`;return r.forEach(e=>{let t=nt(e);i+=` L ${t.x} ${t.y}`}),t&&(i+=`Z`),i}var pt=(e,t)=>{let n=dt(e);if(n.length<2)return n;let r=at(n[1],n[0],t),i=n.slice(1);return i.unshift(r),i},mt=class{constructor(e,t,n,r=!1){this.path=e,this.points=t,this.strokeNum=n,this.isInRadical=r}getStartingPoint(){return this.points[0]}getEndingPoint(){return this.points[this.points.length-1]}getLength(){return rt(this.points)}getVectors(){let e=this.points[0];return this.points.slice(1).map(t=>{let n=K(t,e);return e=t,n})}getDistance(e){let t=this.points.map(t=>q(t,e));return Math.min(...t)}getAverageDistance(e){return e.reduce((e,t)=>e+this.getDistance(t),0)/e.length}},ht=class{constructor(e,t){this.symbol=e,this.strokes=t}};function gt({radStrokes:e,strokes:t,medians:n}){let r=t=>(e?.indexOf(t)??-1)>=0;return t.map((e,t)=>new mt(e,n[t].map(e=>{let[t,n]=e;return{x:t,y:n}}),t,r(t)))}function _t(e,t){return new ht(e,gt(t))}var[vt,yt]=[{x:0,y:-124},{x:1024,y:900}],bt=yt.x-vt.x,xt=yt.y-vt.y,St=class{constructor(e){let{padding:t,width:n,height:r}=e;this.padding=t,this.width=n,this.height=r;let i=n-2*t,a=r-2*t,o=i/bt,s=a/xt;this.scale=Math.min(o,s);let c=t+(i-this.scale*bt)/2,l=t+(a-this.scale*xt)/2;this.xOffset=-1*vt.x*this.scale+c,this.yOffset=-1*vt.y*this.scale+l}convertExternalPoint(e){return{x:(e.x-this.xOffset)/this.scale,y:(this.height-this.yOffset-e.y)/this.scale}}},Ct=0,wt=250,Tt=.4,Et=.35;function Dt(e,t,n,r={}){let i=t.strokes,a=Mt(e.points);if(a.length<2)return{isMatch:!1,meta:{isStrokeBackwards:!1}};let{isMatch:o,meta:s,avgDist:c}=Ft(a,i[n],r);if(!o)return{isMatch:o,meta:s};let l=i.slice(n+1),u=c;for(let e=0;e<l.length;e++){let{isMatch:t,avgDist:n}=Ft(a,l[e],{...r,checkBackwards:!1});t&&n<u&&(u=n)}if(u<c){let e=.6*(u+c)/(2*c),{isMatch:t,meta:o}=Ft(a,i[n],{...r,leniency:(r.leniency||1)*e});return{isMatch:t,meta:o}}return{isMatch:o,meta:s}}var Ot=(e,t,n)=>{let r=q(t.getStartingPoint(),e[0]),i=q(t.getEndingPoint(),e[e.length-1]);return r<=wt*n&&i<=wt*n},kt=e=>{let t=[],n=e[0];return e.slice(1).forEach(e=>{t.push(K(e,n)),n=e}),t},At=(e,t)=>{let n=kt(e),r=t.getVectors();return U(n.map(e=>{let t=r.map(t=>it(t,e));return Math.max(...t)}))>Ct},jt=(e,t,n)=>n*(rt(e)+25)/(t.getLength()+25)>=Et,Mt=e=>{if(e.length<2)return e;let[t,...n]=e,r=[t];for(let e of n)tt(e,r[r.length-1])||r.push(e);return r},Nt=[Math.PI/16,Math.PI/32,0,-1*Math.PI/32,-1*Math.PI/16],Pt=(e,t,n)=>{let r=lt(e),i=lt(t),a=1/0;return Nt.forEach(e=>{let t=ot(r,ut(i,e));t<a&&(a=t)}),a<=Tt*n},Ft=(e,t,n)=>{let{leniency:r=1,isOutlineVisible:i=!1,checkBackwards:a=!0,averageDistanceThreshold:o=350}=n,s=t.getAverageDistance(e),c=s<=o*(i||t.strokeNum>0?.5:1)*r;if(!c)return{isMatch:!1,avgDist:s,meta:{isStrokeBackwards:!1}};let l=Ot(e,t,r),u=At(e,t),d=Pt(e,t.points,r),f=jt(e,t,r),p=c&&l&&u&&d&&f;return a&&!p&&Ft([...e].reverse(),t,{...n,checkBackwards:!1}).isMatch?{isMatch:p,avgDist:s,meta:{isStrokeBackwards:!0}}:{isMatch:p,avgDist:s,meta:{isStrokeBackwards:!1}}},It=class{constructor(e,t,n){this.id=e,this.points=[t],this.externalPoints=[n]}appendPoint(e,t){this.points.push(e),this.externalPoints.push(t)}},Lt=class{constructor(e){this._duration=e,this._startTime=null,this._paused=!1,this.scope=`delay.${e}`}run(){return this._startTime=ze(),this._runningPromise=new Promise(e=>{this._resolve=e,this._timeout=setTimeout(()=>this.cancel(),this._duration)}),this._runningPromise}pause(){if(this._paused)return;let e=performance.now()-(this._startTime||0);this._duration=Math.max(0,this._duration-e),clearTimeout(this._timeout),this._paused=!0}resume(){this._paused&&=(this._startTime=performance.now(),this._timeout=setTimeout(()=>this.cancel(),this._duration),!1)}cancel(){clearTimeout(this._timeout),this._resolve&&this._resolve(),this._resolve=void 0}},J=class{constructor(e,t,n={}){this._tick=e=>{if(this._startPauseTime!==null)return;let t=Math.min(1,(e-this._startTime-this._pausedDuration)/this._duration);if(t===1)this._renderState.updateState(this._values),this._frameHandle=void 0,this.cancel(this._renderState);else{let e=Bt(t),n=Rt(this._startState,this._values,e);this._renderState.updateState(n),this._frameHandle=Be(this._tick)}},this.scope=e,this._valuesOrCallable=t,this._duration=n.duration||0,this._force=n.force,this._pausedDuration=0,this._startPauseTime=null}run(e){return this._values||this._inflateValues(e),this._duration===0&&e.updateState(this._values),this._duration===0||zt(e.state,this._values)?Promise.resolve():(this._renderState=e,this._startState=e.state,this._startTime=performance.now(),this._frameHandle=Be(this._tick),new Promise(e=>{this._resolve=e}))}_inflateValues(e){let t=this._valuesOrCallable;typeof this._valuesOrCallable==`function`&&(t=this._valuesOrCallable(e.state)),this._values=Ge(this.scope,t)}pause(){this._startPauseTime===null&&(this._frameHandle&&Ve(this._frameHandle),this._startPauseTime=performance.now())}resume(){this._startPauseTime!==null&&(this._frameHandle=Be(this._tick),this._pausedDuration+=performance.now()-this._startPauseTime,this._startPauseTime=null)}cancel(e){var t;(t=this._resolve)==null||t.call(this),this._resolve=void 0,Ve(this._frameHandle||-1),this._frameHandle=void 0,this._force&&(this._values||this._inflateValues(e),e.updateState(this._values))}};J.Delay=Lt;function Rt(e,t,n){let r={};for(let i in t){let a=t[i],o=e?.[i];r[i]=typeof o==`number`&&typeof a==`number`&&a>=0?n*(a-o)+o:Rt(o,a,n)}return r}function zt(e,t){for(let n in t){let r=t[n],i=e?.[n];if(r>=0){if(r!==i)return!1}else if(!zt(i,r))return!1}return!0}var Bt=e=>-Math.cos(e*Math.PI)/2+.5,Vt=(e,t,n)=>[new J(`character.${e}.strokes`,G({opacity:1,displayPortion:1},t.strokes.length),{duration:n,force:!0})],Ht=(e,t,n)=>[new J(`character.${e}`,{opacity:1,strokes:G({opacity:1,displayPortion:1},t.strokes.length)},{duration:n,force:!0})],Y=(e,t,n)=>[new J(`character.${e}.opacity`,0,{duration:n,force:!0}),...Vt(e,t,0)],Ut=(e,t,n)=>[new J(`options.${e}`,t,{duration:n})],Wt=(e,t,n)=>{let r=e.strokeNum,i=(e.getLength()+600)/(3*n);return[new J(`options.highlightColor`,t),new J(`character.highlight`,{opacity:1,strokes:{[r]:{displayPortion:0,opacity:0}}}),new J(`character.highlight.strokes.${r}`,{displayPortion:1,opacity:1},{duration:i}),new J(`character.highlight.strokes.${r}.opacity`,0,{duration:i,force:!0})]},Gt=(e,t,n)=>{let r=t.strokeNum,i=(t.getLength()+600)/(3*n);return[new J(`character.${e}`,{opacity:1,strokes:{[r]:{displayPortion:0,opacity:1}}}),new J(`character.${e}.strokes.${r}.displayPortion`,1,{duration:i})]},Kt=(e,t,n,r)=>{let i=n=>{let r=n.character[e],i={opacity:1,strokes:{}};for(let e=0;e<t.strokes.length;e++)i.strokes[e]={opacity:r.opacity*r.strokes[e].opacity};return i},a=t.strokes[n];return[new J(`character.${e}`,i),...Gt(e,a,r)]},qt=(e,t,n)=>[new J(`character.${e}.strokes.${t}`,{displayPortion:1,opacity:1},{duration:n,force:!0})],Jt=(e,t,n,r,i)=>{let a=Y(e,t,n);return a=a.concat(Vt(e,t,0)),a.push(new J(`character.${e}`,{opacity:1,strokes:G({opacity:0},t.strokes.length)},{force:!0})),t.strokes.forEach((t,n)=>{n>0&&a.push(new J.Delay(i)),a=a.concat(Gt(e,t,r))}),a},Yt=(e,t,n,r,i,a)=>{let o=Jt(e,t,n,r,i);return o.push(new J.Delay(a)),o},Xt=(e,t,n)=>[...Y(`main`,e,t),new J(`character.highlight`,{opacity:1,strokes:G({opacity:0},e.strokes.length)},{force:!0}),new J(`character.main`,{opacity:1,strokes:Ye(e.strokes.length,e=>({opacity:+(e<n)}))},{force:!0})],Zt=(e,t)=>[new J(`quiz.activeUserStrokeId`,e,{force:!0}),new J(`userStrokes.${e}`,{points:[t],opacity:1},{force:!0})],Qt=(e,t)=>[new J(`userStrokes.${e}.points`,t,{force:!0})],$t=(e,t)=>[new J(`userStrokes.${e}.opacity`,0,{duration:t})],en=e=>e?.map(e=>new J(`userStrokes.${e}`,null,{force:!0}))||[],tn=(e,t,n)=>[new J(`options.highlightColor`,t),...Y(`highlight`,e),...Ht(`highlight`,e,n/2),...Y(`highlight`,e,n/2)],nn=e=>({pathString:ft(e.externalPoints),points:e.points.map(e=>nt(e))}),rn=class{constructor(e,t,n){this._currentStrokeIndex=0,this._mistakesOnStroke=0,this._totalMistakes=0,this._character=e,this._renderState=t,this._isActive=!1,this._positioner=n}startQuiz(e){this._userStrokesIds&&this._renderState.run(en(this._userStrokesIds)),this._userStrokesIds=[],this._isActive=!0,this._options=e;let t=He(e.quizStartStrokeNum,this._character.strokes.length);return this._currentStrokeIndex=Math.min(t,this._character.strokes.length-1),this._mistakesOnStroke=0,this._totalMistakes=0,this._renderState.run(Xt(this._character,e.strokeFadeDuration,this._currentStrokeIndex))}startUserStroke(e){var t;if(!this._isActive)return null;if(this._userStroke)return this.endUserStroke();let n=this._positioner.convertExternalPoint(e),r=qe();return this._userStroke=new It(r,n,e),(t=this._userStrokesIds)==null||t.push(r),this._renderState.run(Zt(r,n))}continueUserStroke(e){if(!this._userStroke)return Promise.resolve();let t=this._positioner.convertExternalPoint(e);this._userStroke.appendPoint(t,e);let n=this._userStroke.points.slice(0);return this._renderState.run(Qt(this._userStroke.id,n))}setPositioner(e){this._positioner=e}endUserStroke(){if(!this._userStroke)return;if(this._renderState.run($t(this._userStroke.id,this._options.drawingFadeDuration??300)),this._userStroke.points.length===1){this._userStroke=void 0;return}let{acceptBackwardsStrokes:e,markStrokeCorrectAfterMisses:t}=this._options,n=this._getCurrentStroke(),{isMatch:r,meta:i}=Dt(this._userStroke,this._character,this._currentStrokeIndex,{isOutlineVisible:this._renderState.state.character.outline.opacity>0,leniency:this._options.leniency,averageDistanceThreshold:this._options.averageDistanceThreshold}),a=t&&this._mistakesOnStroke+1>=t;if(r||a||i.isStrokeBackwards&&e)this._handleSuccess(i);else{this._handleFailure(i);let{showHintAfterMisses:e,highlightColor:t,strokeHighlightSpeed:r}=this._options;e!==!1&&this._mistakesOnStroke>=e&&this._renderState.run(Wt(n,W(t),r))}this._userStroke=void 0}cancel(){this._isActive=!1,this._userStrokesIds&&this._renderState.run(en(this._userStrokesIds))}_getStrokeData({isCorrect:e,meta:t}){return{character:this._character.symbol,strokeNum:this._currentStrokeIndex,mistakesOnStroke:this._mistakesOnStroke,totalMistakes:this._totalMistakes,strokesRemaining:this._character.strokes.length-this._currentStrokeIndex-+!!e,drawnPath:nn(this._userStroke),isBackwards:t.isStrokeBackwards}}nextStroke(){if(!this._options)return;let{strokes:e,symbol:t}=this._character,{onComplete:n,highlightOnComplete:r,strokeFadeDuration:i,highlightCompleteColor:a,highlightColor:o,strokeHighlightDuration:s}=this._options,c=qt(`main`,this._currentStrokeIndex,i);this._mistakesOnStroke=0,this._currentStrokeIndex+=1,this._currentStrokeIndex===e.length&&(this._isActive=!1,n?.({character:t,totalMistakes:this._totalMistakes}),r&&(c=c.concat(tn(this._character,W(a||o),(s||0)*2)))),this._renderState.run(c)}_handleSuccess(e){if(!this._options)return;let{onCorrectStroke:t}=this._options;t?.({...this._getStrokeData({isCorrect:!0,meta:e})}),this.nextStroke()}_handleFailure(e){var t,n;this._mistakesOnStroke+=1,this._totalMistakes+=1,(t=(n=this._options).onMistake)==null||t.call(n,this._getStrokeData({isCorrect:!1,meta:e}))}_getCurrentStroke(){return this._character.strokes[this._currentStrokeIndex]}};function X(e){return document.createElementNS(`http://www.w3.org/2000/svg`,e)}function Z(e,t,n){e.setAttributeNS(null,t,n)}function an(e,t){Object.keys(t).forEach(n=>Z(e,n,t[n]))}function on(e){let t=``;return window.location&&window.location.href&&(t=window.location.href.replace(/#[^#]*$/,``).replace(/"/gi,`%22`)),`url("${t}#${e}")`}function sn(e){var t;e==null||(t=e.parentNode)==null||t.removeChild(e)}var Q=class e{constructor(t){this.stroke=t,this._pathLength=t.getLength()+e.STROKE_WIDTH/2}_getStrokeDashoffset(e){return this._pathLength*.999*(1-e)}_getColor({strokeColor:e,radicalColor:t}){return t&&this.stroke.isInRadical?t:e}};Q.STROKE_WIDTH=200;var cn=200,ln=class extends Q{constructor(e){super(e),this._oldProps=void 0}mount(e){this._animationPath=X(`path`),this._clip=X(`clipPath`),this._strokePath=X(`path`);let t=`mask-${qe()}`;Z(this._clip,`id`,t),Z(this._strokePath,`d`,this.stroke.path),this._animationPath.style.opacity=`0`,Z(this._animationPath,`clip-path`,on(t));let n=pt(this.stroke.points,cn/2);return Z(this._animationPath,`d`,ft(n)),an(this._animationPath,{stroke:`#FFFFFF`,"stroke-width":cn.toString(),fill:`none`,"stroke-linecap":`round`,"stroke-linejoin":`miter`,"stroke-dasharray":`${this._pathLength},${this._pathLength}`}),this._clip.appendChild(this._strokePath),e.defs.appendChild(this._clip),e.svg.appendChild(this._animationPath),this}render(e){if(e===this._oldProps||!this._animationPath)return;e.displayPortion!==this._oldProps?.displayPortion&&(this._animationPath.style.strokeDashoffset=this._getStrokeDashoffset(e.displayPortion).toString());let t=this._getColor(e);if(!this._oldProps||t!==this._getColor(this._oldProps)){let{r:e,g:n,b:r,a:i}=t;an(this._animationPath,{stroke:`rgba(${e},${n},${r},${i})`})}e.opacity!==this._oldProps?.opacity&&(this._animationPath.style.opacity=e.opacity.toString()),this._oldProps=e}},un=class{constructor(e){this._oldProps=void 0,this._strokeRenderers=e.strokes.map(e=>new ln(e))}mount(e){let t=e.createSubRenderTarget();this._group=t.svg,this._strokeRenderers.forEach(e=>{e.mount(t)})}render(e){if(e===this._oldProps||!this._group)return;let{opacity:t,strokes:n,strokeColor:r,radicalColor:i=null}=e;t!==this._oldProps?.opacity&&(this._group.style.opacity=t.toString(),!Ze)&&(t===0?this._group.style.display=`none`:this._oldProps?.opacity===0&&this._group.style.removeProperty(`display`));let a=!this._oldProps||r!==this._oldProps.strokeColor||i!==this._oldProps.radicalColor;if(a||n!==this._oldProps?.strokes)for(let e=0;e<this._strokeRenderers.length;e++){var o;(a||(o=this._oldProps)==null||!o.strokes||n[e]!==this._oldProps.strokes[e])&&this._strokeRenderers[e].render({strokeColor:r,radicalColor:i,opacity:n[e].opacity,displayPortion:n[e].displayPortion})}this._oldProps=e}},dn=class{constructor(){this._oldProps=void 0}mount(e){this._path=X(`path`),e.svg.appendChild(this._path)}render(e){if(this._path&&e!==this._oldProps){if(e.strokeColor!==this._oldProps?.strokeColor||e.strokeWidth!==this._oldProps?.strokeWidth){let{r:t,g:n,b:r,a:i}=e.strokeColor;an(this._path,{fill:`none`,stroke:`rgba(${t},${n},${r},${i})`,"stroke-width":e.strokeWidth.toString(),"stroke-linecap":`round`,"stroke-linejoin":`round`})}e.opacity!==this._oldProps?.opacity&&Z(this._path,`opacity`,e.opacity.toString()),e.points!==this._oldProps?.points&&Z(this._path,`d`,ft(e.points)),this._oldProps=e}}destroy(){sn(this._path)}},fn=class{constructor(e,t){this._character=e,this._positioner=t,this._mainCharRenderer=new un(e),this._outlineCharRenderer=new un(e),this._highlightCharRenderer=new un(e),this._userStrokeRenderers={}}mount(e){let t=e.createSubRenderTarget(),n=t.svg,{xOffset:r,yOffset:i,height:a,scale:o}=this._positioner;Z(n,`transform`,`translate(${r}, ${a-i}) scale(${o}, ${-1*o})`),this._outlineCharRenderer.mount(t),this._mainCharRenderer.mount(t),this._highlightCharRenderer.mount(t),this._positionedTarget=t}render(e){let{main:t,outline:n,highlight:r}=e.character,{outlineColor:i,radicalColor:a,highlightColor:o,strokeColor:s,drawingWidth:c,drawingColor:l}=e.options;this._outlineCharRenderer.render({opacity:n.opacity,strokes:n.strokes,strokeColor:i}),this._mainCharRenderer.render({opacity:t.opacity,strokes:t.strokes,strokeColor:s,radicalColor:a}),this._highlightCharRenderer.render({opacity:r.opacity,strokes:r.strokes,strokeColor:o});let u=e.userStrokes||{};for(let e in this._userStrokeRenderers)if(!u[e]){var d;(d=this._userStrokeRenderers[e])==null||d.destroy(),delete this._userStrokeRenderers[e]}for(let e in u){let t=u[e];if(!t)continue;let n={strokeWidth:c,strokeColor:l,...t};(()=>{if(this._userStrokeRenderers[e])return this._userStrokeRenderers[e];let t=new dn;return t.mount(this._positionedTarget),this._userStrokeRenderers[e]=t,t})().render(n)}}destroy(){sn(this._positionedTarget.svg),this._positionedTarget.defs.innerHTML=``}},pn=class{constructor(e){this.node=e}addPointerStartListener(e){this.node.addEventListener(`mousedown`,t=>{e(this._eventify(t,this._getMousePoint))}),this.node.addEventListener(`touchstart`,t=>{e(this._eventify(t,this._getTouchPoint))})}addPointerMoveListener(e){this.node.addEventListener(`mousemove`,t=>{e(this._eventify(t,this._getMousePoint))}),this.node.addEventListener(`touchmove`,t=>{e(this._eventify(t,this._getTouchPoint))})}addPointerEndListener(e){document.addEventListener(`mouseup`,e),document.addEventListener(`touchend`,e)}getBoundingClientRect(){return this.node.getBoundingClientRect()}updateDimensions(e,t){this.node.setAttribute(`width`,`${e}`),this.node.setAttribute(`height`,`${t}`)}_eventify(e,t){return{getPoint:()=>t.call(this,e),preventDefault:()=>e.preventDefault()}}_getMousePoint(e){let{left:t,top:n}=this.getBoundingClientRect();return{x:e.clientX-t,y:e.clientY-n}}_getTouchPoint(e){let{left:t,top:n}=this.getBoundingClientRect();return{x:e.touches[0].clientX-t,y:e.touches[0].clientY-n}}},mn={HanziWriterRenderer:fn,createRenderTarget:class e extends pn{constructor(e,t){super(e),this.svg=e,this.defs=t,`createSVGPoint`in e&&(this._pt=e.createSVGPoint())}static init(t,n=`100%`,r=`100%`){let i=typeof t==`string`?document.getElementById(t):t;if(!i)throw Error(`HanziWriter target element not found: ${t}`);let a=i.nodeName.toUpperCase(),o=(()=>{if(a===`SVG`||a===`G`)return i;{let e=X(`svg`);return i.appendChild(e),e}})();an(o,{width:n,height:r});let s=X(`defs`);return o.appendChild(s),new e(o,s)}createSubRenderTarget(){let t=X(`g`);return this.svg.appendChild(t),new e(t,this.defs)}_getMousePoint(e){if(this._pt&&(this._pt.x=e.clientX,this._pt.y=e.clientY,`getScreenCTM`in this.node)){let e=this._pt.matrixTransform(this.node.getScreenCTM()?.inverse());return{x:e.x,y:e.y}}return super._getMousePoint.call(this,e)}_getTouchPoint(e){if(this._pt&&(this._pt.x=e.touches[0].clientX,this._pt.y=e.touches[0].clientY,`getScreenCTM`in this.node)){let e=this._pt.matrixTransform(this.node.getScreenCTM()?.inverse());return{x:e.x,y:e.y}}return super._getTouchPoint(e)}}.init},hn=(e,t)=>{e.beginPath();let n=t[0],r=t.slice(1);e.moveTo(n.x,n.y);for(let t of r)e.lineTo(t.x,t.y);e.stroke()},gn=e=>{let t=e.split(/(^|\s+)(?=[A-Z])/).filter(e=>e!==` `),n=[e=>e.beginPath()];for(let e of t){let[t,...r]=e.split(/\s+/),i=r.map(e=>parseFloat(e));t===`M`?n.push(e=>e.moveTo(...i)):t===`L`?n.push(e=>e.lineTo(...i)):t===`C`?n.push(e=>e.bezierCurveTo(...i)):t===`Q`&&n.push(e=>e.quadraticCurveTo(...i))}return e=>n.forEach(t=>t(e))},_n=class extends Q{constructor(e,t=!0){super(e),t&&Path2D?this._path2D=new Path2D(this.stroke.path):this._pathCmd=gn(this.stroke.path),this._extendedMaskPoints=pt(this.stroke.points,Q.STROKE_WIDTH/2)}render(e,t){if(t.opacity<.05)return;if(e.save(),this._path2D)e.clip(this._path2D);else{var n;(n=this._pathCmd)==null||n.call(this,e),e.globalAlpha=0,e.stroke(),e.clip()}let{r,g:i,b:a,a:o}=this._getColor(t),s=o===1?`rgb(${r},${i},${a})`:`rgb(${r},${i},${a},${o})`,c=this._getStrokeDashoffset(t.displayPortion);e.globalAlpha=t.opacity,e.strokeStyle=s,e.fillStyle=s,e.lineWidth=Q.STROKE_WIDTH,e.lineCap=`round`,e.lineJoin=`round`,e.setLineDash([this._pathLength,this._pathLength],c),e.lineDashOffset=c,hn(e,this._extendedMaskPoints),e.restore()}},vn=class{constructor(e){this._strokeRenderers=e.strokes.map(e=>new _n(e))}render(e,t){if(t.opacity<.05)return;let{opacity:n,strokeColor:r,radicalColor:i,strokes:a}=t;for(let t=0;t<this._strokeRenderers.length;t++)this._strokeRenderers[t].render(e,{strokeColor:r,radicalColor:i,opacity:a[t].opacity*n,displayPortion:a[t].displayPortion||0})}};function yn(e,t){if(t.opacity<.05)return;let{opacity:n,strokeWidth:r,strokeColor:i,points:a}=t,{r:o,g:s,b:c,a:l}=i;e.save(),e.globalAlpha=n,e.lineWidth=r,e.strokeStyle=`rgba(${o},${s},${c},${l})`,e.lineCap=`round`,e.lineJoin=`round`,hn(e,a),e.restore()}var bn={HanziWriterRenderer:class{constructor(e,t){this.destroy=Qe,this._character=e,this._positioner=t,this._mainCharRenderer=new vn(e),this._outlineCharRenderer=new vn(e),this._highlightCharRenderer=new vn(e)}mount(e){this._target=e}_animationFrame(e){let{width:t,height:n,scale:r,xOffset:i,yOffset:a}=this._positioner,o=this._target.getContext();o.clearRect(0,0,t,n),o.save(),o.translate(i,n-a),o.transform(1,0,0,-1,0,0),o.scale(r,r),e(o),o.restore(),o.draw&&o.draw()}render(e){let{outline:t,main:n,highlight:r}=e.character,{outlineColor:i,strokeColor:a,radicalColor:o,highlightColor:s,drawingColor:c,drawingWidth:l}=e.options;this._animationFrame(u=>{this._outlineCharRenderer.render(u,{opacity:t.opacity,strokes:t.strokes,strokeColor:i}),this._mainCharRenderer.render(u,{opacity:n.opacity,strokes:n.strokes,strokeColor:a,radicalColor:o}),this._highlightCharRenderer.render(u,{opacity:r.opacity,strokes:r.strokes,strokeColor:s});let d=e.userStrokes||{};for(let e in d){let t=d[e];t&&yn(u,{strokeWidth:l,strokeColor:c,...t})}})}},createRenderTarget:class e extends pn{constructor(e){super(e)}static init(t,n=`100%`,r=`100%`){let i=typeof t==`string`?document.getElementById(t):t;if(!i)throw Error(`HanziWriter target element not found: ${t}`);let a=i.nodeName.toUpperCase(),o=(()=>{if(a===`CANVAS`)return i;let e=document.createElement(`canvas`);return i.appendChild(e),e})();return o.setAttribute(`width`,n),o.setAttribute(`height`,r),new e(o)}getContext(){return this.node.getContext(`2d`)}}.init},xn=`2.0.1`,Sn=e=>`https://cdn.jsdelivr.net/npm/hanzi-writer-data@${xn}/${e}.json`,Cn={charDataLoader:(e,t,n)=>{let r=new XMLHttpRequest;r.overrideMimeType&&r.overrideMimeType(`application/json`),r.open(`GET`,Sn(e),!0),r.onerror=e=>{n(r,e)},r.onreadystatechange=()=>{r.readyState===4&&(r.status===200?t(JSON.parse(r.responseText)):r.status!==0&&n&&n(r))},r.send(null)},onLoadCharDataError:null,onLoadCharDataSuccess:null,showOutline:!0,showCharacter:!0,renderer:`svg`,width:0,height:0,padding:20,strokeAnimationSpeed:1,strokeFadeDuration:400,strokeHighlightDuration:200,strokeHighlightSpeed:2,delayBetweenStrokes:1e3,delayBetweenLoops:2e3,strokeColor:`#555`,radicalColor:null,highlightColor:`#AAF`,outlineColor:`#DDD`,drawingColor:`#333`,leniency:1,showHintAfterMisses:3,highlightOnComplete:!0,highlightCompleteColor:null,markStrokeCorrectAfterMisses:!1,acceptBackwardsStrokes:!1,quizStartStrokeNum:0,averageDistanceThreshold:350,drawingFadeDuration:300,drawingWidth:4,strokeWidth:2,outlineWidth:2,rendererOverride:{}},wn=class{constructor(e){this._loadCounter=0,this._isLoading=!1,this.loadingFailed=!1,this._options=e}_debouncedLoad(e,t){let n=e=>{if(t===this._loadCounter){var n;(n=this._resolve)==null||n.call(this,e)}},r=e=>{if(t===this._loadCounter){var n;(n=this._reject)==null||n.call(this,e)}},i=this._options.charDataLoader(e,n,r);i&&(`then`in i?i.then(n).catch(r):n(i))}_setupLoadingPromise(){return new Promise((e,t)=>{this._resolve=e,this._reject=t}).then(e=>{var t,n;return this._isLoading=!1,(t=(n=this._options).onLoadCharDataSuccess)==null||t.call(n,e),e}).catch(e=>{if(this._isLoading=!1,this.loadingFailed=!0,this._options.onLoadCharDataError){this._options.onLoadCharDataError(e);return}if(e instanceof Error)throw e;let t=Error(`Failed to load char data for ${this._loadingChar}`);throw t.reason=e,t})}loadCharData(e){this._loadingChar=e;let t=this._setupLoadingPromise();return this.loadingFailed=!1,this._isLoading=!0,this._loadCounter++,this._debouncedLoad(e,this._loadCounter),t}},Tn=class e{constructor(e,t={}){let{HanziWriterRenderer:n,createRenderTarget:r}=t.renderer===`canvas`?bn:mn,i=t.rendererOverride||{};this._renderer={HanziWriterRenderer:i.HanziWriterRenderer||n,createRenderTarget:i.createRenderTarget||r},this.target=this._renderer.createRenderTarget(e,t.width,t.height),this._options=this._assignOptions(t),this._loadingManager=new wn(this._options),this._setupListeners()}static create(t,n,r){let i=new e(t,r);return i.setCharacter(n),i}static loadCharacterData(t,n={}){let r=(()=>{let{_loadingManager:r,_loadingOptions:i}=e;return r?._loadingChar===t&&i===n?r:new wn({...Cn,...n})})();return e._loadingManager=r,e._loadingOptions=n,r.loadCharData(t)}static getScalingTransform(e,t,n=0){let r=new St({width:e,height:t,padding:n});return{x:r.xOffset,y:r.yOffset,scale:r.scale,transform:Je(`
        translate(${r.xOffset}, ${r.height-r.yOffset})
        scale(${r.scale}, ${-1*r.scale})
      `).replace(/\s+/g,` `)}}showCharacter(e={}){return this._options.showCharacter=!0,this._withData(()=>this._renderState?.run(Ht(`main`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}hideCharacter(e={}){return this._options.showCharacter=!1,this._withData(()=>this._renderState?.run(Y(`main`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}animateCharacter(e={}){return this.cancelQuiz(),this._withData(()=>this._renderState?.run(Jt(`main`,this._character,this._options.strokeFadeDuration,this._options.strokeAnimationSpeed,this._options.delayBetweenStrokes)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}animateStroke(e,t={}){return this.cancelQuiz(),this._withData(()=>this._renderState?.run(Kt(`main`,this._character,He(e,this._character.strokes.length),this._options.strokeAnimationSpeed)).then(e=>{var n;return(n=t.onComplete)==null||n.call(t,e),e}))}highlightStroke(e,t={}){return this._withData(()=>{if(this._character&&this._renderState)return this._renderState.run(Wt(Ue(this._character.strokes,e),W(this._options.highlightColor),this._options.strokeHighlightSpeed)).then(e=>{var n;return(n=t.onComplete)==null||n.call(t,e),e})})}async loopCharacterAnimation(){return this.cancelQuiz(),this._withData(()=>this._renderState.run(Yt(`main`,this._character,this._options.strokeFadeDuration,this._options.strokeAnimationSpeed,this._options.delayBetweenStrokes,this._options.delayBetweenLoops),{loop:!0}))}pauseAnimation(){return this._withData(()=>this._renderState?.pauseAll())}resumeAnimation(){return this._withData(()=>this._renderState?.resumeAll())}showOutline(e={}){return this._options.showOutline=!0,this._withData(()=>this._renderState?.run(Ht(`outline`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}hideOutline(e={}){return this._options.showOutline=!1,this._withData(()=>this._renderState?.run(Y(`outline`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}updateDimensions({width:e,height:t,padding:n}){if(e!==void 0&&(this._options.width=e),t!==void 0&&(this._options.height=t),n!==void 0&&(this._options.padding=n),this.target.updateDimensions(this._options.width,this._options.height),this._character&&this._renderState&&this._hanziWriterRenderer&&this._positioner){this._hanziWriterRenderer.destroy();let e=this._initAndMountHanziWriterRenderer(this._character);this._renderState.overwriteOnStateChange(t=>e.render(t)),e.render(this._renderState.state),this._quiz&&this._quiz.setPositioner(this._positioner)}}updateColor(e,t,n={}){let r=[],i=W(e===`radicalColor`&&!t?this._options.strokeColor:t);this._options[e]=t;let a=n.duration??this._options.strokeFadeDuration;return r=r.concat(Ut(e,i,a)),e===`radicalColor`&&!t&&(r=r.concat(Ut(e,null,0))),this._withData(()=>this._renderState?.run(r).then(e=>{var t;return(t=n.onComplete)==null||t.call(n,e),e}))}quiz(e={}){return this._withData(async()=>{this._character&&this._renderState&&this._positioner&&(this.cancelQuiz(),this._quiz=new rn(this._character,this._renderState,this._positioner),this._options={...this._options,...e},this._quiz.startQuiz(this._options))})}skipQuizStroke(){this._quiz&&this._quiz.nextStroke()}cancelQuiz(){this._quiz&&=(this._quiz.cancel(),void 0)}setCharacter(e){return this.cancelQuiz(),this._char=e,this._hanziWriterRenderer&&this._hanziWriterRenderer.destroy(),this._renderState&&this._renderState.cancelAll(),this._hanziWriterRenderer=null,this._withDataPromise=this._loadingManager.loadCharData(e).then(t=>{if(!t||this._loadingManager.loadingFailed)return;this._character=_t(e,t),this._renderState=new $e(this._character,this._options,e=>n.render(e));let n=this._initAndMountHanziWriterRenderer(this._character);n.render(this._renderState.state)}),this._withDataPromise}_initAndMountHanziWriterRenderer(e){let{width:t,height:n,padding:r}=this._options;this._positioner=new St({width:t,height:n,padding:r});let i=new this._renderer.HanziWriterRenderer(e,this._positioner);return i.mount(this.target),this._hanziWriterRenderer=i,i}async getCharacterData(){if(!this._char)throw Error(`setCharacter() must be called before calling getCharacterData()`);return await this._withData(()=>this._character)}_assignOptions(e){let t={...Cn,...e};return e.strokeAnimationDuration&&!e.strokeAnimationSpeed&&(t.strokeAnimationSpeed=500/e.strokeAnimationDuration),e.strokeHighlightDuration&&!e.strokeHighlightSpeed&&(t.strokeHighlightSpeed=500/t.strokeHighlightDuration),e.highlightCompleteColor||(t.highlightCompleteColor=t.highlightColor),this._fillWidthAndHeight(t)}_fillWidthAndHeight(e){let t={...e};if(t.width&&!t.height)t.height=t.width;else if(t.height&&!t.width)t.width=t.height;else if(!t.width&&!t.height){let{width:e,height:n}=this.target.getBoundingClientRect(),r=Math.min(e,n);t.width=r,t.height=r}return t}_withData(e){if(this._loadingManager.loadingFailed)throw Error(`Failed to load character data. Call setCharacter and try again.`);return this._withDataPromise?this._withDataPromise.then(()=>{if(!this._loadingManager.loadingFailed)return e()}):Promise.resolve().then(e)}_setupListeners(){this.target.addPointerStartListener(e=>{this._quiz&&(e.preventDefault(),this._quiz.startUserStroke(e.getPoint()))}),this.target.addPointerMoveListener(e=>{this._quiz&&(e.preventDefault(),this._quiz.continueUserStroke(e.getPoint()))}),this.target.addPointerEndListener(()=>{var e;(e=this._quiz)==null||e.endUserStroke()})}};Tn._loadingManager=null,Tn._loadingOptions=null;var En=`./hanzi-data/`,Dn={trace:`Mode tebalkan: ikuti bayangan abu-abu, lalu tebalkan setiap goresan dari atas ke bawah.`,test:`Mode uji ingatan: tanpa garis bantuan. Tulis hanzi dari ingatan, goresan demi goresan.`};function On(e,t,n){fetch(`${En}${encodeURIComponent(e)}.json`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(t).catch(n)}function kn(e){let n=ge.some(t=>t.id===e)?e:`semua`,r=n===`semua`?z:z.filter(e=>e.set===n),i=r.find(e=>!w(e.char))??r[0],a=g(),o=Math.round(a/z.length*100),s=[`<a class="chip ${n===`semua`?`is-active`:``}" href="#/tulis" ${n===`semua`?`aria-current="true"`:``}>Semua</a>`,...ge.map(e=>`<a class="chip ${n===e.id?`is-active`:``}" href="#/tulis/${e.id}" ${n===e.id?`aria-current="true"`:``}>${k(e.label)}</a>`)].join(``),c=r.map(e=>{let n=w(e.char),r=e.char===i.char;return`<button type="button" class="char-tile ${r?`is-active`:``} ${n?`is-mastered`:``}" data-char="${e.char}" aria-pressed="${r}" aria-label="${k(e.char)}, ${k(e.pinyin)}, ${k(e.meaning)}${n?`, sudah dikuasai`:``}">
        <span class="char-tile-char" lang="zh-CN">${e.char}</span>
        <span class="char-tile-pinyin">${k(e.pinyin)}</span>
        ${n?`<span class="char-tile-check">${t(`check`,11)}</span>`:``}
      </button>`}).join(``);return{title:`Tulis Hanzi`,activeNav:`ulangi`,html:`
    <section class="page-head writing-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Latihan menulis</p>
        <h1>Tulis Hanzi,<br><span class="text-accent head-tail">goresan demi goresan.</span></h1>
        <p class="page-lead">Pilih karakter, lalu tebalkan bayangannya di layar. Pakai jari di ponsel atau tablet, atau mouse di komputer.</p>
      </div>
      <div class="mastery-card panel">
        <span class="mastery-seal">${t(`brush`,24)}</span>
        <div class="mastery-body">
          <p class="eyebrow">Hanzi dikuasai</p>
          <p class="mastery-value"><span data-mastery-count>${a}</span> <span>/ ${z.length}</span></p>
          <div class="progress-track progress-thin"><span class="progress-fill" data-mastery-bar style="width:${o}%"></span></div>
        </div>
      </div>
    </section>

    <div class="writing-layout">
      <aside class="char-picker panel" aria-label="Pilih karakter">
        <div class="picker-head">
          <h2>Pilih karakter</h2>
          <span class="soft-count">${r.length} hanzi</span>
        </div>
        <div class="filter-chips" role="group" aria-label="Kelompok hanzi">${s}</div>
        <div class="char-grid" role="group" aria-label="Daftar karakter">${c}</div>
        <p class="picker-tip">${t(`bulb`,16)} <span>Tanda centang berarti kamu sudah pernah menyelesaikan karakter itu.</span></p>
      </aside>

      <section class="writer-panel panel" aria-label="Area latihan menulis">
        <div class="writer-head">
          <div class="writer-ident">
            <div class="writer-char" data-writer-char lang="zh-CN">${i.char}</div>
            <div>
              <div class="writer-pinyin" data-writer-pinyin>${k(i.pinyin)}</div>
              <div class="writer-meaning"><span data-writer-meaning>${k(i.meaning)}</span> · <span data-writer-stroke-label>–</span> coretan</div>
            </div>
          </div>
          <button type="button" class="speak-btn speak-btn-label" data-speak="${i.char}" data-writer-speak aria-label="Dengarkan pelafalan ${i.char}" title="Dengarkan pelafalan">${t(`volume`,18)}<span>Dengar</span></button>
        </div>

        <div class="mode-row">
          <div class="mode-switch" role="group" aria-label="Mode latihan">
            <button type="button" class="mode-btn is-active" data-mode="trace" aria-pressed="true">
              ${t(`hand`,19)}
              <span><strong>Tebalkan</strong><small>Ada panduan garis</small></span>
            </button>
            <button type="button" class="mode-btn" data-mode="test" aria-pressed="false">
              ${t(`eye`,19)}
              <span><strong>Uji ingatan</strong><small>Tanpa garis bantuan</small></span>
            </button>
          </div>
        </div>
        <p class="mode-hint" data-mode-hint>${Dn.trace}</p>

        <div class="writer-stage-wrap">
          <div class="writer-stage" data-stage data-mode="trace">
            <div class="mi-grid" aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <rect x="0.4" y="0.4" width="99.2" height="99.2" rx="1.2" />
                <line x1="50" y1="0" x2="50" y2="100" class="dash" />
                <line x1="0" y1="50" x2="100" y2="50" class="dash" />
                <line x1="0" y1="0" x2="100" y2="100" class="dash" />
                <line x1="100" y1="0" x2="0" y2="100" class="dash" />
              </svg>
            </div>
            <div id="hanzi-target" class="hanzi-target" role="application" aria-label="Area menulis hanzi. Gambar goresan dengan jari, mouse, atau stylus."></div>
            <div class="stage-loading" data-loading>
              <span class="spinner" aria-hidden="true"></span>
              <span>Memuat data goresan…</span>
            </div>
          </div>

          <div class="writer-side">
            <div class="stroke-card">
              <div class="stroke-head">
                <span>Goresan selesai</span>
                <strong><span data-stroke-done>0</span> / <span data-stroke-total>–</span></strong>
              </div>
              <div class="progress-track"><span class="progress-fill" data-stroke-bar style="width:0%"></span></div>
              <div class="writer-metrics">
                <div><span class="metric-label">Kesalahan</span><span class="metric-value" data-mistakes>0</span></div>
                <div><span class="metric-label">Sisa goresan</span><span class="metric-value" data-remaining>–</span></div>
              </div>
              <div class="status-box" data-status-tone="info" aria-live="polite">
                <span class="status-dot" aria-hidden="true"></span>
                <p data-status>Menyiapkan latihan…</p>
              </div>
            </div>

            <div class="writer-actions">
              <button type="button" class="btn btn-primary btn-block" data-action="hint">${t(`bulb`,18)} Tampilkan petunjuk</button>
              <button type="button" class="btn btn-outline btn-block" data-action="animate">${t(`play`,18)} Tonton urutan goresan</button>
              <button type="button" class="btn btn-quiet btn-block" data-action="retry">${t(`refresh`,18)} Ulangi karakter</button>
            </div>

            <div class="tip-card">
              <span class="tip-icon">${t(`sparkles`,18)}</span>
              <div>
                <strong>Tips menulis</strong>
                <p>Goresan ditulis dari atas ke bawah dan dari kiri ke kanan. Perlahan saja, tidak perlu tergesa-gesa.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="success-banner" data-success-banner role="status" aria-live="polite" hidden></div>
      </section>
    </div>`,mount(e){let n=e.querySelector(`#hanzi-target`),a=e.querySelector(`[data-stage]`),o=e.querySelector(`[data-loading]`),s=e.querySelector(`[data-success-banner]`),c=[...e.querySelectorAll(`.mode-btn`)],l=[...e.querySelectorAll(`.char-tile`)],u={hint:e.querySelector(`[data-action="hint"]`),animate:e.querySelector(`[data-action="animate"]`),retry:e.querySelector(`[data-action="retry"]`)},d={char:e.querySelector(`[data-writer-char]`),pinyin:e.querySelector(`[data-writer-pinyin]`),meaning:e.querySelector(`[data-writer-meaning]`),strokeLabel:e.querySelector(`[data-writer-stroke-label]`),speak:e.querySelector(`[data-writer-speak]`),done:e.querySelector(`[data-stroke-done]`),total:e.querySelector(`[data-stroke-total]`),bar:e.querySelector(`[data-stroke-bar]`),mistakes:e.querySelector(`[data-mistakes]`),remaining:e.querySelector(`[data-remaining]`),statusBox:e.querySelector(`.status-box`),status:e.querySelector(`[data-status]`),modeHint:e.querySelector(`[data-mode-hint]`),masteryCount:e.querySelector(`[data-mastery-count]`),masteryBar:e.querySelector(`[data-mastery-bar]`)},f=i,p=`trace`,m=null,h=0,_=0,v=0,y=0,b=!1,x=!1,S=!1,C=new Set,w=(e,t)=>{let n=window.setTimeout(()=>{C.delete(n),e()},t);return C.add(n),n},T=()=>{for(let e of C)window.clearTimeout(e);C.clear()},E=(e,t=`info`)=>{d.status.textContent=e,d.statusBox.dataset.statusTone=t},D=()=>{let e=!!m&&_>0&&!x;u.animate.disabled=!e,u.retry.disabled=!e,u.hint.disabled=!e||b;for(let t of c)t.disabled=!e},te=()=>{for(let e of c){let t=e.dataset.mode===p;e.classList.toggle(`is-active`,t),e.setAttribute(`aria-pressed`,String(t))}a.dataset.mode=p,d.modeHint.textContent=Dn[p]},O=()=>{d.total.textContent=_||`–`,d.strokeLabel.textContent=_||`–`,d.done.textContent=`0`,d.bar.style.width=`0%`,d.mistakes.textContent=`0`,d.remaining.textContent=_||`–`},ne=()=>{d.done.textContent=String(v),d.bar.style.width=_?`${v/_*100}%`:`0%`,d.mistakes.textContent=String(y),d.remaining.textContent=String(Math.max(0,_-v))},k=e=>{d.char.textContent=e.char,d.pinyin.textContent=e.pinyin,d.meaning.textContent=e.meaning,d.speak.dataset.speak=e.char,d.speak.setAttribute(`aria-label`,`Dengarkan pelafalan ${e.char}`);for(let t of l){let n=t.dataset.char===e.char;t.classList.toggle(`is-active`,n),t.setAttribute(`aria-pressed`,String(n))}},re=e=>{let n=g(),r=l.find(t=>t.dataset.char===e.char);r&&(r.classList.add(`is-mastered`),r.querySelector(`.char-tile-check`)||r.insertAdjacentHTML(`beforeend`,`<span class="char-tile-check">${t(`check`,11)}</span>`),r.setAttribute(`aria-label`,`${e.char}, ${e.pinyin}, ${e.meaning}, sudah dikuasai`),d.masteryCount.textContent=String(n),d.masteryBar.style.width=`${Math.round(n/z.length*100)}%`)},A=e=>{let t=l.find(t=>t.dataset.char===e.char),n=t?.closest(`.char-grid`);if(t&&n&&n.scrollWidth>n.clientWidth+4){let e=t.offsetLeft-n.clientWidth/2+t.offsetWidth/2;n.scrollTo({left:Math.max(0,e),behavior:`smooth`})}},j=()=>{s.hidden=!0,s.innerHTML=``},ie=()=>{m&&(m.cancelQuiz(),m.hideCharacter({duration:0}),p===`trace`?m.showOutline({duration:0}):m.hideOutline({duration:0}))},M=(e,n)=>{let i=r.findIndex(e=>e.char===f.char),a=r[(i+1)%r.length],o=a.char===f.char,c=e?` +10 XP untukmu!`:``,l=n===0?`Tanpa kesalahan.${c}`:`${n} koreksi, dan kamu tetap berhasil.${c}`;s.hidden=!1,s.innerHTML=`
          <span class="success-icon">${t(`check`,22)}</span>
          <div class="success-copy">
            <strong>${e?`Hebat! ${f.char} baru saja kamu kuasai.`:`Mantap! ${f.char} berhasil ditulis lagi.`}</strong>
            <p>${l}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="next-char">
            ${o?`Ulangi karakter`:`Lanjut ke ${a.char}`} ${t(`arrowRight`,16)}
          </button>`,w(()=>{s.scrollIntoView({block:`nearest`})},240)},ae=e=>{v=e.strokeNum+1,y=e.totalMistakes,ne(),a.classList.remove(`is-shaking`),E(`Tepat! Lanjut ke goresan berikutnya.`,`good`)},oe=e=>{y=e.totalMistakes,ne(),a.classList.remove(`is-shaking`),a.offsetWidth,a.classList.add(`is-shaking`),w(()=>a.classList.remove(`is-shaking`),420),e.mistakesOnStroke>=2?E(`Perhatikan goresan yang berkedip, lalu coba lagi.`,`warn`):E(p===`trace`?`Belum tepat. Ikuti bayangan dan arah goresan, lalu coba lagi.`:`Belum tepat. Ingat arah goresan, lalu coba lagi.`,`warn`)},se=e=>{if(b)return;b=!0,v=_,y=e.totalMistakes,ne(),a.classList.add(`is-complete`);let t=ee(f.char);re(f),E(`Selesai! Karakter berhasil ditulis dengan benar.`,`good`),M(t,e.totalMistakes),D()},N=e=>{if(!m||_===0)return;let t=h;T(),p=e,te(),m.cancelQuiz(),x=!1,b=!1,v=0,y=0,j(),a.classList.remove(`is-complete`,`is-shaking`),O(),D(),m.hideCharacter({duration:0}),e===`trace`?m.showOutline({duration:0}):m.hideOutline({duration:0}),E(e===`trace`?`Tebalkan goresan pertama.`:`Tulis goresan pertama dari ingatan.`,`info`),w(()=>{t!==h||S||!m||x||m.quiz({leniency:e===`trace`?1.35:1.15,showHintAfterMisses:2,markStrokeCorrectAfterMisses:4,highlightOnComplete:!0,onCorrectStroke:e=>{t!==h||S||ae(e)},onMistake:e=>{t!==h||S||oe(e)},onComplete:e=>{t!==h||S||se(e)}})},40)},ce=()=>{if(!m||_===0||x)return;let e=h;T(),m.cancelQuiz(),x=!0,b=!1,v=0,y=0,j(),a.classList.remove(`is-complete`,`is-shaking`),O(),D(),E(`Perhatikan urutan goresan, lalu tirukan.`,`info`),ie(),m.animateCharacter({onComplete:()=>{e!==h||S||(x=!1,N(p))}})},P=e=>{h+=1;let t=h;T(),m&&=(m.cancelQuiz(),null),f=e,_=0,v=0,y=0,b=!1,x=!1,n.innerHTML=``,j(),a.classList.remove(`is-complete`,`is-shaking`),o.hidden=!1,o.innerHTML=`<span class="spinner" aria-hidden="true"></span><span>Memuat data goresan…</span>`,k(e),O(),E(`Memuat data goresan…`,`info`),D(),m=Tn.create(n,e.char,{width:360,height:360,padding:22,showCharacter:!1,showOutline:p===`trace`,strokeColor:`#1f2a2a`,outlineColor:`#d9ccb8`,drawingColor:`#c8442e`,highlightColor:`#e0a13a`,drawingWidth:8,strokeAnimationSpeed:1.1,strokeHighlightSpeed:1.6,delayBetweenStrokes:420,charDataLoader:On,onLoadCharDataSuccess:e=>{t!==h||S||(_=e.strokes.length,o.hidden=!0,O(),D(),N(p))},onLoadCharDataError:()=>{t!==h||S||(_=0,o.hidden=!1,o.innerHTML=`<span>Data goresan gagal dimuat.</span><button type="button" class="link-btn" data-action="retry-load">Coba lagi</button>`,E(`Data goresan gagal dimuat. Periksa koneksi lalu coba lagi.`,`error`),D())}})},F=e=>{e&&!S&&(P(e),A(e))},le=e=>{if(e===`hint`){if(!m||_===0||b||x)return;m.highlightStroke(v),E(`Perhatikan goresan yang berkedip, lalu tebalkan.`,`info`)}else if(e===`animate`)ce();else if(e===`retry`){if(!m||_===0)return;T(),N(p)}else if(e===`next-char`){let e=r.findIndex(e=>e.char===f.char);F(r[(e+1)%r.length])}else e===`retry-load`&&P(f)},I=e=>{let t=e.target.closest(`.mode-btn`);if(t){let e=t.dataset.mode;if(e===p&&!b)return;N(e);return}let n=e.target.closest(`.char-tile`);if(n){let e=r.find(e=>e.char===n.dataset.char);e&&(e.char!==f.char||!m)&&F(e);return}let i=e.target.closest(`[data-action]`);i&&le(i.dataset.action)};return e.addEventListener(`click`,I),te(),P(i),()=>{if(S=!0,h+=1,T(),e.removeEventListener(`click`,I),m){try{m.cancelQuiz()}catch{}m=null}n.innerHTML=``}}}}var An=new Map(R.map((e,t)=>[e.id,t]));function jn(e,t){return!e.due||e.due<=t}function Mn(e,t){return!e||e.correct===0&&e.wrong===0?{tier:3,weight:0,due:`9999-12-31`}:e.wrong>0&&e.correct===0?{tier:0,weight:e.wrong,due:e.due??`0000-00-00`}:jn(e,t)&&e.wrong>0?{tier:1,weight:e.wrong,due:e.due??`0000-00-00`}:jn(e,t)?{tier:2,weight:0,due:e.due??`0000-00-00`}:{tier:4,weight:e.wrong,due:e.due??`9999-12-31`}}function Nn(){let e=f(),t=D(),n=new Set(d().completedLessons);if(n.size===0)return{items:[],today:e};let r=[];for(let i of ve){if(!n.has(i.lessonId))continue;let a=t[i.id]?{...t[i.id]}:null;r.push({word:i,stat:a,rank:Mn(a,e),order:An.get(i.lessonId)??0})}r.sort((e,t)=>e.rank.tier-t.rank.tier||t.rank.weight-e.rank.weight||String(e.rank.due).localeCompare(String(t.rank.due))||e.order-t.order);let i=new Set,a=[];for(let e of r)i.has(e.word.hanzi)||(i.add(e.word.hanzi),a.push(e));return{items:a,today:e}}function Pn(e=10){return Nn().items.slice(0,e).map(e=>e.word)}function Fn(e=10){let{items:t,today:n}=Nn(),r=0,i=0,a=0,o=[];for(let{word:e,stat:s}of t)!s||s.correct===0&&s.wrong===0?i+=1:(s.wrong>0&&(r+=1),s.correct===0&&(i+=1),s.wrong>0&&jn(s,n)&&(a+=1),s.wrong>0&&o.push({word:e,stat:s}));return o.sort((e,t)=>t.stat.wrong-e.stat.wrong||e.stat.correct-t.stat.correct||0),{total:t.length,wrong:r,neverCorrect:i,dueNow:a,planned:Math.min(e,t.length),hardest:o.slice(0,5).map(({word:e,stat:t})=>({hanzi:e.hanzi,pinyin:e.pinyin,meaning:e.meaning,wrong:t.wrong,correct:t.correct}))}}var $=10,In=2,Ln=[`A`,`B`,`C`,`D`],Rn={meaning:{eyebrow:`Arti kata`,prompt:`Apa arti kata ini?`},pinyin:{eyebrow:`Pelafalan`,prompt:`Bagaimana cara membaca kata ini?`},hanzi:{eyebrow:`Bentuk hanzi`,prompt:`Hanzi mana yang sesuai dengan arti ini?`}},zn={kilat:{title:`Kuis Kilat`,eyebrow:`Kuis kilat`,heading:`Uji ingatan,<br><span class="text-accent">tanpa tekanan.</span>`,lead:`Sepuluh soal acak tentang arti, pinyin, dan bentuk hanzi. Tidak ada batas waktu, jadi nikmati prosesnya.`},ulangi:{title:`Ulangi Terarah`,eyebrow:`Ulangi terarah`,heading:`Ulangi kata yang<br><span class="text-accent">paling perlu diingat.</span>`,lead:`Kata yang pernah salah atau belum pernah benar muncul lebih dulu. Kata yang sudah benar dijadwalkan ulang 1, 3, 7, 14, atau 30 hari kemudian.`}};function Bn(e){let t=[...e];for(let e=t.length-1;e>0;--e){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function Vn(e,t){let n=new Set,r=[];for(let i of e){let e=String(i[t]).toLowerCase();n.has(e)||(n.add(e),r.push(i[t]))}return r}function Hn(e){let t=new Set,n=[];for(let r of e)t.has(r.hanzi)||(t.add(r.hanzi),n.push(r));return n}function Un(e){let t=Hn(Bn(ve)),n=e===`ulangi`?Hn(Pn($)):t.slice(0,$),r=Bn(n.map((e,t)=>[`meaning`,`pinyin`,`hanzi`][t%3]));return n.map((e,n)=>{let i=r[n],a=i,o=e[a],s=Bn([o,...Bn(Vn(t,a).filter(e=>String(e).toLowerCase()!==String(o).toLowerCase())).slice(0,3)]).map(e=>({text:e,correct:e===o}));return{word:e,type:i,...Rn[i],options:s}})}function Wn(e,n){return e?`
      <div class="quiz-stats panel">
        <div class="quiz-stat">
          <span class="stat-icon accent-red">${t(`refresh`,20)}</span>
          <div><span class="stat-label">Pernah salah</span><strong>${n.wrong} kata</strong></div>
        </div>
        <div class="quiz-stat">
          <span class="stat-icon accent-jade">${t(`target`,20)}</span>
          <div><span class="stat-label">Belum pernah benar</span><strong>${n.neverCorrect} kata</strong></div>
        </div>
      </div>`:`
    <div class="quiz-stats panel">
      <div class="quiz-stat">
        <span class="stat-icon accent-gold">${t(`trophy`,20)}</span>
        <div><span class="stat-label">Skor terbaik</span><strong data-quiz-best>${d().quizBest} / ${$}</strong></div>
      </div>
      <div class="quiz-stat">
        <span class="stat-icon accent-jade">${t(`refresh`,20)}</span>
        <div><span class="stat-label">Sudah dicoba</span><strong><span data-quiz-attempts>${d().quizAttempts}</span> kali</strong></div>
      </div>
    </div>`}function Gn(e=`kilat`){let n=e===`ulangi`,r=n?zn.ulangi:zn.kilat,i=n?Fn():null,a=`
    <section class="page-head quiz-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> ${r.eyebrow}</p>
        <h1>${r.heading}</h1>
        <p class="page-lead">${r.lead}</p>
      </div>
      ${Wn(n,i)}
    </section>
    <div data-quiz></div>`;return{title:r.title,activeNav:`ulangi`,html:a,mount(e){let r=e.querySelector(`[data-quiz]`),i=[],a=0,o=0,s=!1,c=null,l=()=>{if(n)return;let t=d(),r=e.querySelector(`[data-quiz-best]`),i=e.querySelector(`[data-quiz-attempts]`);r&&(r.textContent=`${t.quizBest} / ${$}`),i&&(i.textContent=String(t.quizAttempts))},u=()=>{r.innerHTML=`
          <section class="empty-state panel">
            <span class="empty-icon">${t(`refresh`,34)}</span>
            <p class="eyebrow">Belum ada kata untuk diulang</p>
            <h1>Selesaikan satu pelajaran dulu.</h1>
            <p>Setelah itu, kosakata dari pelajaran yang selesai muncul di sini dan dijadwalkan ulang secara bertahap.</p>
            <a class="btn btn-primary" href="#/belajar">${t(`map`,18)} Ke jalur belajar</a>
          </section>`},f=()=>{let e=d(),i=`
            <div class="quiz-intro-art" aria-hidden="true">
              <span class="quiz-art-circle"></span>
              <span class="quiz-art-char" lang="zh-CN">问</span>
              <span class="quiz-art-chip chip-a">nǐ hǎo</span>
              <span class="quiz-art-chip chip-b" lang="zh-CN">谢谢</span>
              <span class="quiz-art-spark">✦</span>
            </div>`;if(n){let e=Fn();if(e.total===0){u();return}r.innerHTML=`
            <div class="quiz-intro panel reveal">
              ${i}
              <div class="quiz-intro-copy">
                <p class="eyebrow">Pengulangan berjeda</p>
                <h2>Kata yang perlu diulang</h2>
                <p>Kata yang pernah salah dan belum pernah benar muncul lebih dulu. Setiap jawaban benar menjadwalkan kata itu untuk diulang nanti.</p>
                <ul class="quiz-facts">
                  <li>${t(`check`,15)} ${e.planned} kata dalam sesi ini</li>
                  <li>${t(`refresh`,15)} ${e.wrong} kata pernah salah</li>
                  <li>${t(`target`,15)} ${e.neverCorrect} kata belum pernah benar</li>
                  <li>${t(`star`,15)} +${In} XP untuk setiap jawaban benar</li>
                </ul>
                <button type="button" class="btn btn-primary btn-lg" data-quiz-action="start">Mulai ulangi ${t(`arrowRight`,18)}</button>
              </div>
            </div>`}else r.innerHTML=`
          <div class="quiz-intro panel reveal">
            ${i}
            <div class="quiz-intro-copy">
              <p class="eyebrow">Siap? Santai saja</p>
              <h2>Seberapa kuat ingatanmu?</h2>
              <p>Sepuluh soal acak dari seluruh kosakata. Kamu akan menebak arti, membaca pinyin, dan mengenali bentuk hanzi.</p>
              <ul class="quiz-facts">
                <li>${t(`check`,15)} ${$} soal pilihan ganda</li>
                <li>${t(`star`,15)} +${In} XP untuk setiap jawaban benar</li>
                <li>${t(`trophy`,15)} Skor terbaik saat ini: <strong>${e.quizBest} / ${$}</strong></li>
              </ul>
              <button type="button" class="btn btn-primary btn-lg" data-quiz-action="start">Mulai kuis ${t(`arrowRight`,18)}</button>
            </div>
          </div>`},p=()=>{let e=i[a],{word:n,type:l}=e,u=a===i.length-1,d=s&&c===e.options.findIndex(e=>e.correct),f=l===`hanzi`?`is-hanzi`:l===`pinyin`?`is-pinyin`:``,p=e.options.map((e,n)=>{let r=``,i=``;return s&&(e.correct?(r=`is-correct`,i=t(`check`,18)):n===c?(r=`is-wrong`,i=t(`close`,18)):r=`is-dimmed`),`
              <button type="button" class="quiz-option ${f} ${r}" data-quiz-action="answer" data-index="${n}" ${s?`disabled`:``}>
                <span class="option-key">${Ln[n]}</span>
                <span class="option-text" ${l===`hanzi`?`lang="zh-CN"`:``}>${k(e.text)}</span>
                <span class="option-mark">${i}</span>
              </button>`}).join(``),m=l===`hanzi`?`<div class="quiz-quote">“${k(n.meaning)}”</div>`:`<div class="quiz-hanzi ${n.hanzi.length>2?`is-long`:``}" lang="zh-CN">${k(n.hanzi)}</div>`,h=s?`
            <div class="feedback-card ${d?`is-correct`:`is-wrong`}" role="status">
              <span class="feedback-icon">${t(d?`check`:`close`,20)}</span>
              <div class="feedback-copy">
                <strong>${d?`Tepat sekali!`:`Belum tepat.`}</strong>
                <p><span lang="zh-CN">${k(n.hanzi)}</span> <em>(${k(n.pinyin)})</em> berarti “${k(n.meaning)}”.</p>
                <p class="feedback-example"><span lang="zh-CN">${k(n.example)}</span> — ${k(n.exampleMeaning)}</p>
              </div>
              ${I(n.hanzi)}
              <button type="button" class="btn btn-primary" data-quiz-action="next">
                ${u?`Lihat hasil`:`Soal berikutnya`} ${t(`arrowRight`,16)}
              </button>
            </div>`:``;r.innerHTML=`
          <section class="quiz-card panel" aria-labelledby="quiz-question">
            <div class="quiz-top">
              <span class="quiz-counter">Soal <strong>${a+1}</strong> dari ${i.length}</span>
              <span class="quiz-score">${t(`star`,15)} <span>${o} benar</span></span>
            </div>
            <div class="progress-track progress-thin"><span class="progress-fill" style="width:${a/i.length*100}%"></span></div>

            <div class="quiz-prompt">
              <p class="eyebrow">${e.eyebrow}</p>
              <h2 id="quiz-question">${k(e.prompt)}</h2>
              ${m}
              ${l===`hanzi`?`<p class="quiz-helper">Pilih hanzi yang tepat.</p>`:`<p class="quiz-helper">Pilih satu jawaban yang paling tepat.</p>`}
            </div>

            <div class="quiz-options" role="group" aria-label="Pilihan jawaban">${p}</div>
            ${h}
          </section>`},m=()=>{i=Un(n?`ulangi`:`kilat`),i.length===0?u():(a=0,o=0,s=!1,c=null,p())},h=e=>{if(s)return;let t=i[a];s=!0,c=e;let n=!!t.options[e]?.correct;n&&(o+=1),te(t.word.id,n),p(),r.querySelector(`[data-quiz-action="next"]`)?.focus({preventScroll:!0})},g=()=>{let e=!1;n?O(o):({isNewBest:e}=T(o),l());let a=d(),s=i.length,c=o*In,u=Math.round(o/s*100),f=`Tidak apa-apa, coba lagi!`,p=n?`Kata yang tadi salah akan muncul lagi di sesi berikutnya. Ulangi sebentar lagi, ya.`:`Tidak masalah. Baca ulang kosakata dan pinyin di halaman Materi, lalu coba kuis lagi.`;u===100?(f=`Sempurna!`,p=n?`Semua kata benar. Kata-kata ini akan diulang lagi sesuai jadwal.`:`Semua jawaban benar. Kosakata dan pinyinmu sudah makin kuat.`):u>=80?(f=`Luar biasa!`,p=n?`Hampir sempurna! Kata yang tadi keliru akan segera muncul lagi.`:`Hampir sempurna! Pelajari lagi soal yang tadi keliru, lalu coba lagi.`):u>=60&&(f=`Kerja bagus!`,p=n?`Dasarnya sudah kuat. Kata yang tadi keliru akan segera muncul lagi.`:`Dasarnya sudah kuat. Baca ulang beberapa kosakata, lalu ulangi kuis.`),r.innerHTML=`
          <section class="quiz-result panel reveal" aria-labelledby="result-title">
            <div class="result-ring" style="--value:${u*3.6}deg" role="img" aria-label="Skor ${o} dari ${s}">
              <div class="ring-inner"><strong>${o}</strong><span>/ ${s}</span></div>
            </div>
            <div class="result-copy">
              <p class="eyebrow">${n?`Ulangi terarah selesai`:`Kuis selesai`}</p>
              <h2 id="result-title">${f}</h2>
              <p>${p}</p>
              <div class="result-badges">
                <span class="badge-xp">${t(`star`,15)} +${c} XP</span>
                ${n?``:e?`<span class="badge-new">${t(`trophy`,15)} Rekor baru!</span>`:``}
                ${n?`<span>${a.reviewSessions} sesi ulangi selesai</span>`:`<span>Skor terbaik ${a.quizBest} / ${s}</span>`}
              </div>
              <div class="result-actions">
                <button type="button" class="btn btn-primary" data-quiz-action="restart">${t(`refresh`,18)} ${n?`Ulangi sesi`:`Ulangi kuis`}</button>
                <a class="btn btn-outline" href="${n?`#/ulangi`:`#/materi`}">${n?`Kembali ke Ulangi`:`Kembali ke materi`}</a>
              </div>
            </div>
          </section>`},_=e=>{let t=e.target.closest(`[data-quiz-action]`);if(!t)return;let n=t.dataset.quizAction;if(n===`start`||n===`restart`)m();else if(n===`answer`)h(Number(t.dataset.index));else if(n===`next`){if(!s)return;a===i.length-1?g():(a+=1,s=!1,c=null,p())}};return r.addEventListener(`click`,_),f(),()=>r.removeEventListener(`click`,_)}}}function Kn({href:e,iconName:n,accent:r,title:i,desc:a,meta:o,cta:s}){return`
    <a class="review-card accent-${r}" href="${e}">
      <span class="icon-badge accent-${r}">${t(n,24)}</span>
      <div class="review-card-copy">
        <h2>${k(i)}</h2>
        <p>${k(a)}</p>
        <span class="review-card-meta">${o}</span>
      </div>
      <span class="review-card-cta">${k(s)} ${t(`arrowRight`,16)}</span>
    </a>`}function qn(){let e=d(),n=h(),r=g(),i=R.filter(e=>v(e.id)),a=Fn(),o=a.hardest.length?`<div class="review-hard">
        <p class="eyebrow">Kata tersulit</p>
        <ul class="review-hard-list">
          ${a.hardest.map(e=>`
            <li>
              <span class="review-hard-hanzi" lang="zh-CN">${k(e.hanzi)}</span>
              <span class="review-hard-copy"><strong>${k(e.pinyin)}</strong><small>${k(e.meaning)}</small></span>
              <span class="review-hard-count">${e.wrong}× salah</span>
            </li>`).join(``)}
        </ul>
      </div>`:``,s=a.total===0?`<section class="panel review-plan reveal" aria-labelledby="plan-heading">
          <div class="review-plan-head">
            <span class="icon-badge accent-red">${t(`refresh`,24)}</span>
            <div class="review-plan-copy">
              <p class="eyebrow">Pengulangan berjeda</p>
              <h2 id="plan-heading">Ulangi terarah</h2>
              <p>Kata yang pernah salah atau belum pernah benar muncul lebih dulu. Kata yang sudah benar dijadwalkan ulang 1, 3, 7, 14, atau 30 hari kemudian.</p>
            </div>
          </div>
          <p class="review-empty">${t(`bulb`,16)} Selesaikan satu pelajaran dulu, lalu kosakatanya muncul di sini untuk diulang.</p>
        </section>`:`<section class="panel review-plan reveal" aria-labelledby="plan-heading">
          <div class="review-plan-head">
            <span class="icon-badge accent-red">${t(`refresh`,24)}</span>
            <div class="review-plan-copy">
              <p class="eyebrow">Pengulangan berjeda</p>
              <h2 id="plan-heading">Ulangi terarah</h2>
              <p>Kata yang pernah salah atau belum pernah benar muncul lebih dulu. Kata yang sudah benar dijadwalkan ulang 1, 3, 7, 14, atau 30 hari kemudian.</p>
            </div>
            <a class="btn btn-primary" href="#/ulangi/fokus">Mulai ulangi ${t(`arrowRight`,16)}</a>
          </div>
          <div class="review-plan-stats">
            <div><span>Kata siap diulang</span><strong>${a.planned}</strong></div>
            <div><span>Pernah salah</span><strong>${a.wrong}</strong></div>
            <div><span>Belum pernah benar</span><strong>${a.neverCorrect}</strong></div>
            <div><span>Jatuh tempo hari ini</span><strong>${a.dueNow}</strong></div>
          </div>
          ${o}
        </section>`,c=i.length?`<ul class="repeat-list">
        ${i.map(e=>`
          <li>
            <a class="repeat-item" href="#/materi/${e.id}">
              <span class="repeat-number">${e.number}</span>
              <span class="repeat-copy">
                <strong>${k(e.title)}</strong>
                <small>${e.vocab.length} kosakata · ${e.duration} menit</small>
              </span>
              ${t(`refresh`,16)}
            </a>
          </li>`).join(``)}
      </ul>`:`<p class="review-empty">${t(`bulb`,16)} Selesaikan satu pelajaran dulu, lalu pelajaran itu muncul di sini untuk diulang.</p>`;return{title:`Ulangi`,activeNav:`ulangi`,html:`
    <section class="page-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Ulangi</p>
        <h1>Ulangi yang sudah<br><span class="text-accent">kamu pelajari.</span></h1>
        <p class="page-lead">Ingatan menguat saat diulang. Pilih latihan singkat di bawah ini, tidak perlu waktu lama.</p>
      </div>
      <div class="review-stats panel">
        <div class="review-stat"><span>Runtunan</span><strong>${m()} hari</strong></div>
        <div class="review-stat"><span>Total XP</span><strong>${_()} XP</strong></div>
        <div class="review-stat"><span>Pelajaran selesai</span><strong>${n} / ${R.length}</strong></div>
      </div>
    </section>

    ${s}

    <section class="review-grid" aria-label="Pilihan latihan ulangan">
      ${Kn({href:`#/kuis`,iconName:`quiz`,accent:`gold`,title:`Kuis kilat`,desc:`Sepuluh soal acak tentang arti, pinyin, dan bentuk hanzi.`,meta:`Skor terbaik ${e.quizBest} · ${e.quizAttempts} kali dicoba`,cta:`Mulai kuis`})}
      ${Kn({href:`#/tulis`,iconName:`brush`,accent:`jade`,title:`Latihan menulis`,desc:`Tebalkan goresan hanzi di layar sentuh, lalu uji dari ingatan.`,meta:`${r} dari ${z.length} hanzi dikuasai`,cta:`Buka latihan`})}
      ${Kn({href:`#/cerita`,iconName:`chat`,accent:`red`,title:`Baca cerita`,desc:`Dialog pendek yang memakai kosakata dari pelajaranmu.`,meta:`${B.length} cerita pendek`,cta:`Baca cerita`})}
    </section>

    <section class="panel review-repeat reveal" aria-labelledby="repeat-heading">
      <div class="section-head">
        <div>
          <p class="eyebrow">Ulang pelajaran</p>
          <h2 id="repeat-heading">Buka lagi bab yang sudah selesai</h2>
        </div>
        <a class="text-link" href="#/belajar">Jalur belajar ${t(`arrowRight`,16)}</a>
      </div>
      ${c}
    </section>
  `}}function Jn(){return{title:`Cerita`,activeNav:`cerita`,html:`
      <section class="page-head">
        <div class="page-head-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> Cerita</p>
          <h1>Baca dialog<br><span class="text-accent">dengan kata yang kamu tahu.</span></h1>
          <p class="page-lead">Setiap cerita hanya memakai kosakata dari bab yang sudah kamu pelajari. Tekan ikon suara untuk mendengar tiap baris.</p>
        </div>
      </section>
      <section class="story-grid" aria-label="Daftar cerita">${B.map(e=>`
      <a class="story-card accent-${e.accent} reveal" href="#/cerita/${e.id}">
        <span class="story-char" lang="zh-CN" aria-hidden="true">${e.char}</span>
        <div class="story-card-copy">
          <span class="story-level">${k(e.level)}</span>
          <h2>${k(e.title)}</h2>
          <p>${k(e.subtitle)}</p>
          <span class="story-card-meta">${e.lines.length} baris dialog</span>
        </div>
        <span class="story-card-arrow">${t(`arrowRight`,18)}</span>
      </a>`).join(``)}</section>
    `}}function Yn(e){let n=xe(e);if(!n)return{title:`Cerita tidak ditemukan`,activeNav:`cerita`,html:`
        <section class="empty-state panel">
          <span class="empty-icon">${t(`chat`,34)}</span>
          <p class="eyebrow">Halaman tidak ditemukan</p>
          <h1>Cerita ini tidak tersedia.</h1>
          <p>Kembali ke daftar cerita untuk memilih dialog lain.</p>
          <a class="btn btn-primary" href="#/cerita">${t(`arrowLeft`,18)} Kembali ke cerita</a>
        </section>`};let r=n.lines.map((e,t)=>`
      <li class="story-line ${t%2==0?`is-left`:`is-right`}">
        <span class="story-speaker">${k(e.speaker)}</span>
        <div class="story-bubble">
          <p class="story-hanzi" lang="zh-CN">${k(e.hanzi)}</p>
          <p class="story-pinyin">${k(e.pinyin)}</p>
          <p class="story-meaning">${k(e.meaning)}</p>
        </div>
        ${I(e.hanzi)}
      </li>`).join(``);return{title:n.title,activeNav:`cerita`,html:`
      <div class="story-page">
        <a class="back-link" href="#/cerita">${t(`arrowLeft`,18)} Semua cerita</a>
        <section class="story-hero accent-${n.accent}">
          <div>
            <p class="eyebrow">${k(n.level)} · Dialog</p>
            <h1>${k(n.title)}</h1>
            <p class="story-hero-lead">${k(n.subtitle)}</p>
          </div>
          <span class="story-hero-char" lang="zh-CN" aria-hidden="true">${n.char}</span>
        </section>
        <ol class="story-lines">${r}</ol>
        <div class="story-foot">
          <a class="btn btn-outline" href="#/cerita">${t(`arrowLeft`,16)} Cerita lain</a>
          <a class="btn btn-primary" href="#/ulangi">${t(`quiz`,16)} Uji dengan kuis</a>
        </div>
      </div>
    `}}function Xn(){let e=d(),n=h(),r=g(),i=Math.round(n/R.length*100),a=[{href:`#/belajar`,iconName:`map`,label:`Jalur belajar`,note:`${n} dari ${R.length} pelajaran`},{href:`#/materi`,iconName:`book`,label:`Semua materi`,note:`${R.length} pelajaran`},{href:`#/tulis`,iconName:`brush`,label:`Latihan menulis`,note:`${r} dari ${z.length} hanzi`},{href:`#/kuis`,iconName:`quiz`,label:`Kuis kilat`,note:`Skor terbaik ${e.quizBest}`},{href:`#/cerita`,iconName:`chat`,label:`Cerita`,note:`${B.length} dialog pendek`}];return{title:`Profil`,activeNav:`profil`,html:`
    <section class="profile-head">
      <div class="profile-avatar" aria-hidden="true">汉</div>
      <div class="profile-copy">
        <p class="eyebrow">Profil</p>
        <h1>Pelajar Hanzi</h1>
        <p class="page-lead">Progresmu tersimpan di perangkat ini. Tidak ada akun dan tidak ada data yang dikirim ke server.</p>
      </div>
    </section>

    <section class="profile-stats" aria-label="Ringkasan progres">
      <div class="profile-stat"><span class="stat-icon accent-gold">${t(`star`,20)}</span><strong>${_()}</strong><span>XP</span></div>
      <div class="profile-stat"><span class="stat-icon accent-red">${t(`flame`,20)}</span><strong>${m()}</strong><span>hari runtunan</span></div>
      <div class="profile-stat"><span class="stat-icon accent-jade">${t(`book`,20)}</span><strong>${n}</strong><span>pelajaran selesai</span></div>
      <div class="profile-stat"><span class="stat-icon accent-plum">${t(`brush`,20)}</span><strong>${r}</strong><span>hanzi dikuasai</span></div>
    </section>

    <section class="panel profile-progress">
      <div class="section-head">
        <div>
          <p class="eyebrow">Jalur belajar</p>
          <h2>${i}% selesai</h2>
        </div>
        <a class="text-link" href="#/belajar">Lanjutkan ${t(`arrowRight`,16)}</a>
      </div>
      <div class="progress-track"><span class="progress-fill" style="width:${i}%"></span></div>
    </section>

    <section class="panel profile-menu" aria-label="Menu profil">
      ${a.map(e=>`
        <a class="profile-row" href="${e.href}">
          <span class="profile-row-icon">${t(e.iconName,18)}</span>
          <span class="profile-row-copy"><strong>${e.label}</strong><small>${e.note}</small></span>
          ${t(`arrowRight`,16)}
        </a>`).join(``)}
      <button type="button" class="profile-row is-danger" data-action="reset-progress">
        <span class="profile-row-icon">${t(`refresh`,18)}</span>
        <span class="profile-row-copy"><strong>Atur ulang progres</strong><small>Hapus semua tanda selesai, XP, dan runtunan</small></span>
        ${t(`arrowRight`,16)}
      </button>
    </section>
  `}}var Zn=document.getElementById(`app`),Qn=[{id:`belajar`,label:`Belajar`,href:`#/belajar`,icon:`map`},{id:`ulangi`,label:`Ulangi`,href:`#/ulangi`,icon:`refresh`},{id:`cerita`,label:`Cerita`,href:`#/cerita`,icon:`chat`},{id:`profil`,label:`Profil`,href:`#/profil`,icon:`user`}],$n=`belajar`,er=null,tr=null;function nr(){let e=m(),n=_();return`
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="#/belajar" aria-label="Hanzi Kita, kembali ke jalur belajar">
          <span class="brand-seal" aria-hidden="true">汉</span>
          <span class="brand-text">
            <span class="brand-name">Hanzi Kita</span>
            <span class="brand-sub">Mandarin untuk pemula</span>
          </span>
        </a>
        <div class="header-tools">
          <span class="xp-pill" title="Total pengalaman belajar">${t(`star`,15)}<span>${n} XP</span></span>
          <span class="streak-pill" title="Runtunan hari belajar">${t(`flame`,16)}<span>${e} hari</span></span>
        </div>
      </div>
    </header>`}function rr(){return`<nav class="tab-bar" aria-label="Menu utama">${Qn.map(e=>{let n=e.id===$n;return`<a class="tab-item ${n?`is-active`:``}" href="${e.href}" ${n?`aria-current="page"`:``}>
      <span class="tab-icon">${t(e.icon,22)}</span>
      <span class="tab-label">${e.label}</span>
    </a>`}).join(``)}</nav>`}function ir(){return`
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand-block">
          <a class="footer-brand" href="#/belajar"><span class="brand-seal brand-seal-sm" aria-hidden="true">汉</span><span>Hanzi Kita</span></a>
          <p>Belajar Mandarin sedikit demi sedikit. Progres tersimpan di perangkat ini.</p>
        </div>
        <div class="footer-links">
          <a href="#/belajar">Belajar</a>
          <a href="#/ulangi">Ulangi</a>
          <a href="#/cerita">Cerita</a>
          <a href="#/profil">Profil</a>
          <button type="button" class="link-btn" data-action="reset-progress">Atur ulang progres</button>
        </div>
      </div>
    </footer>`}function ar(){let e=window.location.hash.replace(/^#\/?/,``).trim().split(`?`)[0].split(`/`).filter(Boolean).map(e=>{try{return decodeURIComponent(e)}catch{return e}});return e.length===0||e[0]===`beranda`||e[0]===`belajar`?{name:`path`}:e[0]===`materi`?e[1]?{name:`lesson`,id:e[1]}:{name:`lessons`}:e[0]===`tulis`?{name:`writing`,setId:e[1]??`semua`}:e[0]===`ulangi`?e[1]===`fokus`?{name:`reviewSession`}:{name:`review`}:e[0]===`kuis`?{name:`quiz`}:e[0]===`cerita`?e[1]?{name:`story`,id:e[1]}:{name:`stories`}:e[0]===`profil`?{name:`profile`}:{name:`notFound`}}function or(e){switch(e.name){case`path`:return Ee();case`lessons`:return je();case`lesson`:return Le(e.id);case`writing`:return kn(e.setId);case`review`:return qn();case`reviewSession`:return Gn(`ulangi`);case`quiz`:return Gn();case`stories`:return Jn();case`story`:return Yn(e.id);case`profile`:return Xn();default:return Re()}}function sr(){if(er){try{er()}catch{}er=null}let e=or(ar());$n=e.activeNav,document.title=`${e.title} · Hanzi Kita`,Zn.innerHTML=`
    <div id="site-header-slot">${nr()}</div>
    <main id="konten" class="page" tabindex="-1">${e.html}</main>
    ${ir()}
    ${rr()}
    <div id="dialog-root"></div>
    <div id="toast-region" class="toast-region" aria-live="polite" aria-atomic="true"></div>`,window.scrollTo(0,0);let t=typeof e.mount==`function`?e.mount(Zn):null;er=typeof t==`function`?t:null,Zn.querySelector(`#konten`)?.focus({preventScroll:!0}),tr&&=(L(tr.message,tr.tone),null)}function cr(){let e=document.getElementById(`site-header-slot`);e&&(e.innerHTML=nr())}async function lr(){let e=d();if(!await ue({title:`Atur ulang progres?`,message:e.completedLessons.length>0||e.masteredHanzi.length>0||e.quizAttempts>0?`Semua tanda selesai, tanda latihan bicara, tanda Pit stop, hanzi yang dikuasai, catatan benar/salah kosakata, skor kuis, XP, dan runtunan hari akan dihapus dari perangkat ini.`:`Belum ada progres yang tersimpan. Dialog ini bisa ditutup dengan aman.`,confirmText:`Ya, atur ulang`,cancelText:`Batal`,danger:!0}))return;ne(),tr={message:`Progres sudah diatur ulang. Mulai lagi dari awal, yuk!`,tone:`success`};let t=ar();t.name===`profile`||t.name===`path`?sr():window.location.hash=`#/belajar`}document.addEventListener(`click`,e=>{if(e.target.closest(`[data-skip]`)){e.preventDefault(),Zn.querySelector(`#konten`)?.focus();return}let t=e.target.closest(`[data-speak]`);if(t){if(e.preventDefault(),!le(t.dataset.speak)){L(`Pelafalan tidak tersedia di browser ini.`,`error`);return}t.classList.add(`is-speaking`),window.setTimeout(()=>t.classList.remove(`is-speaking`),1200)}else e.target.closest(`[data-action="reset-progress"]`)&&(e.preventDefault(),lr())}),u(cr),window.addEventListener(`hashchange`,sr),window.location.hash||window.history.replaceState(null,``,`#/belajar`),sr();