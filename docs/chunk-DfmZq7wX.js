import{nn as h}from"./main.js";var l=500;var R=(a,s,c,t)=>{if(!a.persisted||!s)return;let f=Date.now(),r=()=>{let o=c();if(s.value!==o){s.type===`password`?t(s.value):s.value=o;return}Date.now()-f<l&&h(r)};h(r)};export{R as t};
//# debugId=ad8410af-32f5-5ef0-8255-12294f4c4688
//# sourceMappingURL=chunk-DfmZq7wX.js.map