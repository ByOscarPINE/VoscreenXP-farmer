// ==UserScript==
// @name         VoscreenXP
// @namespace    https://github.com/ByOscarPINE
// @version      1.0
// @license      GPLv3
// @description  An automated, fast, and silent tool designed to optimize experience point (XP) farming on the Voscreen platform.
// @author       byOscar
// @match        https://www.voscreen.com/life/*/*/*
// @icon         https://www.voscreen.com/favicon.ico
// @grant        none

// @downloadURL https://update.greasyfork.org/scripts/581449/VoscreenXP%20Auto.user.js
// @updateURL https://update.greasyfork.org/scripts/581449/VoscreenXP%20Auto.meta.js
// ==/UserScript==


(function() {
    'use strict';
    let state = false;
    let timer = 0;
    let isNext = false; 
    let intervalId = null;

    window.addEventListener('load', () => {

        const targetNode = document.querySelector('video');
        const observer = new MutationObserver(() => {
        });
        observer.observe(targetNode, {
            attributes: true,
            attributeFilter: ['class', 'src']
        });

        const targetElement = document.querySelector('div.o-player__actions');

        if (targetElement) {
            const observer = new MutationObserver(() =>{
                const timerTarget = document.querySelector('text.c-radial-progress__text');

                if (timerTarget) {
                    timer = parseInt(timerTarget.textContent);
                    const observer2 = new MutationObserver(() => {
                        timer = parseInt(timerTarget.textContent);
                    });

                    observer2.observe(timerTarget, {
                        childList: true,
                        characterData: true,
                        subtree: true
                    });
                }
            });
            observer.observe(targetElement, {
                childList: true,
                subtree: true
            });
        }

    });

    const host = document.createElement('div');
    host.id = 'voscreen-farmer-host';
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
        <style>
            @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500&display=swap');

            :host {
                position: fixed;
                bottom: 10px;
                right: 10px;
                z-index: 99999;
            }

            .menu {
                fill: var(--icon-dinamic);
            }


            .main {
                --bg-dinamic: rgba(255, 255, 255, 0.596);
                --bg-counter-dinamic: #292929;
                --icon-dinamic: #292929;
                --icon-counter-dinamic: rgba(255, 255, 255, 0.596);
                --text-dinamic: #292929;
                --text-counter-dinamic: rgba(255, 255, 255, 0.596);
                --counter-dinamic: rgba(255, 255, 255, 0.596);
                display: grid;
                grid-template-columns: repeat(4, 60px);
                gap: 0;
                width: min-content;
                align-items: center;
                justify-content: center;
                transition: gap 0.4s ease-in-out;
                pointer-events: none;
            }

            .text {
                opacity: 0;
                transition: 0.2s ease-in-out;
                font-family: "Poppins", sans-serif;
                font-weight: 500;
                font-size: 1rem;
                color: var(--text-dinamic);
                margin: 0;
            }

            .main_back {
                position: absolute;
                justify-self: center;
                transition: 0.2s ease-in-out, 0.1s background-color ease-in-out, 0.1s background-image ease-in-out;
            }

            .cardBa {
                display: flex;
                background: transparent;
                align-items: center;
                justify-content: center;
                width: 60px;
                height: 60px;
                backdrop-filter: blur(5px);
                -webkit-backdrop-filter: blur(5px);
                border-radius: 10px;
                pointer-events: auto;
            }

            .card {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 60px;
                height: 60px;
                border-top-left-radius: 10px;
                border: 1px solid transparent;
                will-change: transform;
                transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.2s ease-in-out, background-image 0.2s ease-in-out;
            }

            .card .title {
                opacity: 0;
                transition: 0.2s ease-in-out;
                background: #f5e642;
            }

            .card:nth-child(1) {
                grid-column: span 4;
                width: 100%;
            }

            .card:nth-child(2) {
                grid-column: span 2;
                width: 100%;
                border-radius: 0px;
            }

            .card:nth-child(2) .auto {
                opacity: 0;
                transition: 0.2s ease-in-out;
                fill: var(--icon-dinamic);
            }

            .card:nth-child(3) {
                grid-column: span 2;
                width: 100%;
                border-radius: 0px;
            }

            .card:nth-child(3) .pause {
                opacity: 0;
                fill: var(--icon-dinamic);
                transition: 0.2s ease-in-out;
            }

            .card:nth-child(4) {
                grid-column: span 2;
                width: 100%;
                border-top-right-radius: 10px;
                border-top-left-radius: 0px;
            }

            .card:nth-child(4) .solve {
                opacity: 0;
                transition: 0.2s ease-in-out;
                fill: var(--icon-dinamic);
            }

            .card:nth-child(5) {
                grid-column: span 2;
                width: 100%;
                border-radius: 0px;
            }

            .card:nth-child(5) .greasy {
                opacity: 0;
                transition: 0.2s ease-in-out;
                fill: var(--icon-dinamic);
            }

            .card:nth-child(6) {
                grid-column: span 2;
                width: 100%;
                border-bottom-left-radius: 10px;
                border-top-left-radius: 0px;
            }

            .card:nth-child(6) .github {
                opacity: 0;
                transition: 0.2s ease-in-out;
                fill: var(--icon-dinamic);
            }

            .main:hover {
                gap: 0.4em;
                cursor: pointer;
                pointer-events: auto;
            }

            .main:hover .words { opacity: 1; }
            .main:hover .text { opacity: 1; }
            .main:hover .main_back { opacity: 0; }

            .main:hover .card {
                margin: 0;
                border-radius: 10px;
                box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.3);
                background: var(--bg-dinamic);
            }

            .main:hover .card:nth-child(6) { border: transparent; }
            .main:hover .title { opacity: 1; }
            .main:hover .auto { opacity: 1; transform: rotate(250deg); }
            .main:hover .pause { opacity: 1; }
            .main:hover .solve { opacity: 1; }
            .main:hover .greasy { opacity: 1; }
            .main:hover .github { opacity: 1; }

            .card:hover {
                transition: transform 0.08s ease-out, background-color 0.2s ease-in-out, background-image 0.2s ease-in-out;
            }

            .card:nth-child(1):hover {
                border-bottom: 5px solid #0a0a0a;
                position: relative;
                overflow: hidden;
                display: flex;
                align-items: center;
                background-color: #f5e642;
                background-image: repeating-linear-gradient(45deg, transparent 0px, transparent 8px, rgba(0, 0, 0, 0.12) 8px, rgba(0, 0, 0, 0.12) 10px);
            }

            .card:nth-child(1):hover .text { color: #292929; }

            .card:nth-child(2):hover {
                border-bottom: 5px solid #0a0a0a;
                background-color: rgb(161, 255, 20);
            }

            .card:nth-child(2):hover .text { color: #292929; }
            .card:nth-child(2):hover .auto {
                fill: #292929;
                animation: spin 2s linear infinite;
                transform-origin: center;
            }

            .card:nth-child(3):hover {
                border-bottom: 5px solid #0a0a0a;
                background-color: rgb(234, 42, 42);
            }

            .card:nth-child(3):hover .pause { fill: var(--icon-dinamic); }
            .card:nth-child(4):hover { border-bottom: 5px solid #0a0a0a; background: #f5e642; }
            .card:nth-child(4):hover .text { color: #292929; }
            .card:nth-child(4):hover .solve { fill: #292929; }
            .card:nth-child(5):hover { border-bottom: 5px solid #0a0a0a; background-color: var(--bg-counter-dinamic); }
            .card:nth-child(5):hover .greasy { fill: var(--icon-counter-dinamic); }
            .card:nth-child(5):hover .svgIcon { transform: rotate(250deg); transition-duration: 1.5s; }
            .card:nth-child(6):hover { border-bottom: 5px solid #0a0a0a; background-color: var(--bg-counter-dinamic); }
            .card:nth-child(6):hover .github { fill: var(--icon-counter-dinamic); }
            .card:nth-child(6):hover .text { color: var(--counter-dinamic); }

            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }

            #pause { display: none; }
            .cardBa svg { animation: spin 4s linear infinite; transform-origin: center; }

            .words {
                display: inline-block;
                opacity: 0;
                height: 1.5em;
                overflow: hidden;
                position: relative;
            }

            .word {
                display: flex;
                align-items: center;
                height: 100%;
                padding-left: 6px;
                color: #956afa;
                animation: spin_4991 4s infinite ease-in-out;
            }

            @keyframes spin_4991 {
                10% { transform: translateY(-102%); }
                25% { transform: translateY(-100%); }
                35% { transform: translateY(-202%); }
                50% { transform: translateY(-200%); }
                60% { transform: translateY(-302%); }
                75% { transform: translateY(-300%); }
                85% { transform: translateY(-402%); }
                100% { transform: translateY(-400%); }
            }
        </style>

        <div class="main_main">
            <div class="main">
              <div class="card card-wide title">
                <div style="display: flex; align-items: center;">
                  <p class="text">VoscreenXP farmer</p>
                      <div class="words">
                        <span class="word text">easy</span>
                        <span class="word text">auto</span>
                        <span class="word text">fast</span>
                        <span class="word text">simple</span>
                        <span class="word text">silent</span>
                      </div>
                </div>
              </div>

              <div id="auto" class="card">
                <svg class="auto" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M204-318q-22-38-33-78t-11-82q0-134 93-228t227-94h7l-64-64 56-56 160 160-160 160-56-56 64-64h-7q-100 0-170 70.5T240-478q0 26 6 51t18 49l-60 60ZM481-40 321-200l160-160 56 56-64 64h7q100 0 170-70.5T720-482q0-26-6-51t-18-49l60-60q22 38 33 78t11 82q0 134-93 228t-227 94h-7l64 64-56 56Z"/></svg>
                <p class="text" style="margin-left: 5px;">Auto</p>
              </div>

              <div id="pause" class="card">
                <svg class="pause" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M520-200v-560h240v560H520Zm-320 0v-560h240v560H200Zm400-80h80v-400h-80v400Zm-320 0h80v-400h-80v400Zm0-400v400-400Zm320 0v400-400Z"/></svg>
                <p class="text" style="margin-left: 5px;">Pause</p>
              </div>

              <div id="solve" class="card">
                  <svg class="solve" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="m381-240 424-424-57-56-368 367-169-170-57 57 227 226Zm0 113L42-466l169-170 170 170 366-367 172 168-538 538Z"/></svg>
                  <p class="text" style="margin-left: 5px;">Solve</p>
              </div>

              <a id="greasy" class="card" target="_blank" rel="noopener noreferrer">
                <svg class="greasy" height="30px" width="30px" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.89 2.227a.28.28 0 0 1 .266.076l5.063 5.062c.54.54.509 1.652-.031 2.192l8.771 8.77c1.356 1.355-.36 3.097-1.73 1.728l-8.772-8.77c-.54.54-1.651.571-2.191.031l-5.063-5.06c-.304-.304.304-.911.608-.608l3.714 3.713L7.59 8.297 3.875 4.582c-.304-.304.304-.911.607-.607l3.715 3.714 1.067-1.066L5.549 2.91c-.228-.228.057-.626.342-.683ZM12 0C5.374 0 0 5.375 0 12s5.374 12 12 12c6.625 0 12-5.375 12-12S18.625 0 12 0Z"/>
                </svg>
              </a>

              <a id="github" href="https://github.com/ByOscarPINE" class="card" target="_blank" rel="noopener noreferrer">
                  <svg height="30px" width="30px" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" class="github">
                    <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z"></path>
                  </svg>
              </a>

              <div class="main_back">
                <div class="cardBa">
                    <svg class="menu" xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="m370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t-24 12L590-80H370Zm70-80h79l14-106q31-8 57.5-23.5T639-327l99 41 39-68-86-65q5-14 7-29.5t2-31.5q0-16-2-31.5t-7-29.5l86-65-39-68-99 42q-22-23-48.5-38.5T533-694l-13-106h-79l-14 106q-31 8-57.5 23.5T321-633l-99-41-39 68 86 64q-5 15-7 30t-2 32q0 16 2 31t7 30l-86 65 39 68 99-42q22 23 48.5 38.5T427-266l13 106Zm42-180q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Zm-2-140Z"/></svg>
                </div>
              </div>
            </div>
        </div>
    `;

    function verificarModoColor(elemento) {
        const color = window.getComputedStyle(document.body).backgroundColor;
        const rgb = color.match(/\d+/g);
        const main = shadow.querySelector('.main');

        if (rgb && rgb.length >= 3) {
            const r = parseInt(rgb[0]);
            const g = parseInt(rgb[1]);
            const b = parseInt(rgb[2]);

            const brillo = (r * 299 + g * 587 + b * 114) / 1000;

            if (brillo < 128) {
                main.style.setProperty('--bg-dinamic', '#292929');
                main.style.setProperty('--bg-counter-dinamic', '#ffffff');
                main.style.setProperty('--text-dinamic', '#ffffff');
                main.style.setProperty('--text-counter-dinamic', '#292929');
                main.style.setProperty('--icon-dinamic', '#ffffff');
                main.style.setProperty('--icon-counter-dinamic', '#292929');
                main.style.setProperty('--counter-dinamic', '#292929');
            } else {
                main.style.setProperty('--bg-dinamic', '#ffffff');
                main.style.setProperty('--bg-counter-dinamic', '#292929');
                main.style.setProperty('--text-dinamic', '#292929');
                main.style.setProperty('--text-counter-dinamic', '#ffffff');
                main.style.setProperty('--icon-dinamic', '#292929');
                main.style.setProperty('--icon-counter-dinamic', '#ffffff');
                main.style.setProperty('--counter-dinamic', '#ffffff');

            }
        } else {
            console.log("No se pudo determinar el color de fondo.");
        }
    }

    const observador = new MutationObserver((mutaciones) => {
        mutaciones.forEach((mutacion) => {
            if (mutacion.attributeName === 'style' || mutacion.attributeName === 'class') {
                verificarModoColor(document.body);
            }
        });
    });

    observador.observe(document.body, {
        attributes: true,
        attributeFilter: ['style', 'class']
    });
    verificarModoColor(document.body);

    const solve = function(){
        const next_option = document.querySelector(`button[class="c-player-next o-player__next"]`);
        if(isNext){
            if(next_option){
                document.querySelector(`button[class="c-player-next o-player__next"]`).click();
            }
            isNext = false;
        }
        const video = document.querySelector('video');
        if (video && !isNaN(video.duration) && isFinite(video.duration)) {
            video.currentTime = video.duration;
            setTimeout(() => {
                const subtitle_option = document.querySelectorAll(`button[type="button"][class="c-player-subtitle-question o-player__subtitle-question"]`)[0];
                if(subtitle_option){
                    document.querySelectorAll(`button[type="button"][class="c-player-subtitle-question o-player__subtitle-question"]`)[0].click();
                }
                const answer = document.querySelectorAll('div svg.c-player-answer__icon.c-player-answer__icon--correct')[0]?.closest("div");
                if(answer){
                    document.querySelectorAll('div svg.c-player-answer__icon.c-player-answer__icon--correct')[0]?.closest("div").click();
                }
            },200);
            isNext = true;
        }else{
            setTimeout(() => {
            },500);
        }
    };

    const toggleActivation = function(){
        state = !state;
        if (state) {
            autoBtn.style.display = 'none';
            pauseBtn.style.display = 'flex';
            clearInterval(intervalId);
            intervalId = setInterval(() => {
                solve();
            }, 900);
        } else {
            pauseBtn.style.display = 'none';
            autoBtn.style.display = 'flex';
            clearInterval(intervalId);
            intervalId = null;
        }
    };

    const cards = shadow.querySelectorAll('.card');

    cards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;

            const deltaX = e.clientX - cardCenterX;
            const deltaY = e.clientY - cardCenterY;

            const strength = 0.35;
            const moveX = deltaX * strength;
            const moveY = deltaY * strength;

            card.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translate(0px, 0px)';
        });
    });

    const autoBtn = shadow.getElementById('auto');
    const pauseBtn = shadow.getElementById('pause');
    const solveBtn = shadow.getElementById('solve');

    autoBtn.addEventListener('click', toggleActivation);
    pauseBtn.addEventListener('click', toggleActivation);
    solveBtn.addEventListener('click', solve);

})();