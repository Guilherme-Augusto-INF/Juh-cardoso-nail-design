(function(){
"use strict";
var reduzido=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* CTA de agendamento: um ponto único em js/config.js */
if(window.JUH_CONFIG&&window.JUH_CONFIG.canalAgendamento){
  document.querySelectorAll("[data-agendar]").forEach(function(a){
    a.href=window.JUH_CONFIG.canalAgendamento;
  });
}

/* menu mobile */
var btn=document.querySelector(".menu-btn");
var nav=document.querySelector(".nav");
if(btn&&nav){
  function fecharMenu(){nav.classList.remove("aberto");btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-label","Abrir menu")}
  btn.addEventListener("click",function(){
    var aberto=nav.classList.toggle("aberto");
    btn.setAttribute("aria-expanded",String(aberto));
    btn.setAttribute("aria-label",aberto?"Fechar menu":"Abrir menu");
  });
  nav.querySelectorAll("a").forEach(function(a){a.addEventListener("click",fecharMenu)});
  document.addEventListener("click",function(e){
    if(nav.classList.contains("aberto")&&!nav.contains(e.target)&&!btn.contains(e.target))fecharMenu();
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&nav.classList.contains("aberto")){fecharMenu();btn.focus()}
  });
}

/* navbar que recolhe ao descer e volta ao subir */
var topo=document.querySelector(".topo");
if(topo&&!reduzido){
  var ultimoY=window.scrollY,tick=false;
  window.addEventListener("scroll",function(){
    if(tick)return;tick=true;
    requestAnimationFrame(function(){
      tick=false;
      var y=window.scrollY;
      var menuAberto=nav&&nav.classList.contains("aberto");
      if(y>140&&y>ultimoY+4&&!menuAberto)topo.classList.add("recolhido");
      else if(y<ultimoY-4||y<=140)topo.classList.remove("recolhido");
      ultimoY=y;
    });
  },{passive:true});
}

/* FAQ acordeão */
document.querySelectorAll(".faq-item").forEach(function(item){
  var botao=item.querySelector("button");
  if(!botao)return;
  botao.addEventListener("click",function(){
    var aberto=item.classList.toggle("aberto");
    botao.setAttribute("aria-expanded",String(aberto));
  });
});

/* consentimento: nenhum rastreador existe no site; a escolha fica guardada
   no aparelho e vale como trava para qualquer medição futura */
var CHAVE="juh-consentimento";
var caixa=document.querySelector(".consentimento");
if(caixa){
  var config=caixa.querySelector(".consentimento-config");
  var toggleMedicao=caixa.querySelector("[data-consent-medicao]");
  function ler(){
    try{return JSON.parse(localStorage.getItem(CHAVE)||"null")}catch(e){return null}
  }
  function salvar(medicao){
    try{localStorage.setItem(CHAVE,JSON.stringify({necessario:true,medicao:!!medicao,data:new Date().toISOString()}))}catch(e){}
    caixa.hidden=true;
  }
  function abrir(){
    var atual=ler();
    if(toggleMedicao)toggleMedicao.checked=!!(atual&&atual.medicao);
    caixa.hidden=false;
    var primeiro=caixa.querySelector("[data-consent-aceitar]");
    if(primeiro)primeiro.focus();
  }
  if(!ler())caixa.hidden=false;
  var bAceitar=caixa.querySelector("[data-consent-aceitar]");
  var bNecessarios=caixa.querySelector("[data-consent-necessarios]");
  var bConfig=caixa.querySelector("[data-consent-config]");
  var bSalvar=caixa.querySelector("[data-consent-salvar]");
  if(bAceitar)bAceitar.addEventListener("click",function(){salvar(true)});
  if(bNecessarios)bNecessarios.addEventListener("click",function(){salvar(false)});
  if(bConfig)bConfig.addEventListener("click",function(){
    var aberto=config.hidden;
    config.hidden=!aberto;
    bConfig.setAttribute("aria-expanded",String(aberto));
  });
  if(bSalvar)bSalvar.addEventListener("click",function(){salvar(toggleMedicao&&toggleMedicao.checked)});
  document.querySelectorAll("[data-consent-abrir]").forEach(function(b){
    b.addEventListener("click",abrir);
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&!caixa.hidden&&ler())caixa.hidden=true;
  });
}
})();
