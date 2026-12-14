import{rn as h}from"./main.js";var l=500;var R=(a,s,c,t)=>{if(!a.persisted||!s)return;let f=Date.now(),r=()=>{let o=c();if(s.value!==o){s.type===`password`?t(s.value):s.value=o;return}Date.now()-f<l&&h(r)};h(r)};export{R as t};
//# debugId=99d57643-f508-57db-9f36-4cb9a1b1f096
//# sourceMappingURL=chunk-Cryivmub.js.map