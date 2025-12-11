document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(Flip);

    // --- Titre Animé Logic (inchangé) ---
    const titleElement = document.getElementById('animated-title-text');
    const originalText = titleElement.textContent.trim();
    titleElement.textContent = ''; 

    function animateTitle() {
        let htmlContent = '';
        
        for (let i = 0; i < originalText.length; i++) {
            const char = originalText[i];
            const colorClass = (char === '&') ? 'text-green-200' : 'text-white';
            const delay = i * 0.05; 
            const randomOrigin = ['top left', 'top right', 'bottom left', 'bottom right'][Math.floor(Math.random() * 4)];

            htmlContent += `
                <span 
                    class="animated-letter ${colorClass} ${char === ' ' ? 'mx-[2px]' : ''}" 
                    style="
                        animation-delay: ${delay}s;
                        transform-origin: ${randomOrigin};
                        animation-play-state: running; 
                    "
                >${char === ' ' ? ' ' : char}</span>
            `;
        }
        document.getElementById('animated-title-container').innerHTML = htmlContent;
    }
    setTimeout(animateTitle, 100); 
    // --- Fin Titre Animé Logic ---

    // --- Theme Switcher Logic ---
    const themeToggle = document.getElementById('theme-toggle');
    const indicator = document.getElementById('theme-toggle-indicator');
    const docElement = document.documentElement;

    const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.121-3.536a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM10 18a1 1 0 01-1-1v-1a1 1 0 112 0v1a1 1 0 01-1 1zm-4.95-2.464A1 1 0 013.636 14.12l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4.464 5.05A1 1 0 003.05 3.636l-.707.707a1 1 0 101.414 1.414l.707-.707z" clip-rule="evenodd" /></svg>`;
    const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>`;

    function setToggleIcon(isLight) {
        indicator.innerHTML = isLight ? sunIcon : moonIcon;
    }

    function applyTheme(theme, withAnimation) {
        const isLight = theme === 'light';

        if (withAnimation) {
            const state = Flip.getState("body, header, main > section, footer");
            docElement.classList.toggle('light-mode', isLight);
            Flip.from(state, {
                duration: 0.5,
                ease: "power2.inOut",
                absolute: true, // Use absolute positioning for smoother layout shifts
            });
        } else {
            docElement.classList.toggle('light-mode', isLight);
        }

        setToggleIcon(isLight);
        localStorage.setItem('theme', theme);
        // Dispatch a custom event to notify other parts of the app
        document.dispatchEvent(new CustomEvent('themeChanged'));
    }

    themeToggle.addEventListener('click', () => {
        const newTheme = docElement.classList.contains('light-mode') ? 'dark' : 'light';
        applyTheme(newTheme, true);
    });

    // Apply saved theme on load
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme, false);
    // --- FIN Theme Switcher Logic ---

    // --- Particle Animation Logic ---
    const canvas = document.getElementById('particle-canvas');
    const heroSectionForParticles = document.getElementById('particle-canvas');

    if (canvas && heroSectionForParticles) {
        const ctx = canvas.getContext('2d');

        // SVG data as strings from your files
        const svgData = {
            cpap: `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M14.213 9.32087C20.6958 10.2537 25.0398 14.0598 28.6264 17.6013L30.0864 14.924C29.9883 14.738 29.856 14.499 29.6888 14.2222C29.2651 13.5208 28.6235 12.5867 27.7544 11.6558C26.0138 9.79156 23.4232 8 19.8658 8C17.6286 8 15.8807 8.45424 14.213 9.32087ZM31.213 14.9468C32.1286 14.5445 32.1282 14.5437 32.1282 14.5437L32.1266 14.5401L32.1233 14.5328L32.1129 14.5096C32.1041 14.4904 32.0919 14.4639 32.0761 14.4305C32.0445 14.3636 31.9987 14.2691 31.9385 14.151C31.8181 13.9149 31.6395 13.5833 31.4007 13.188C30.9242 12.3993 30.202 11.3467 29.2162 10.291C27.2471 8.18183 24.1641 6 19.8658 6C15.9827 6 13.3213 7.22708 10.5466 9.30526C7.20894 11.805 5 15.6092 5 20.2446C5 24.5893 7.1348 27.4953 9.22851 29.283C10.271 30.1732 11.3099 30.7937 12.0879 31.1923C12.3393 31.321 12.5646 31.4273 12.7557 31.5125V42H14.7557V30.8403C14.7557 30.4129 14.484 30.0327 14.0797 29.8943L14.0706 29.891C14.0606 29.8875 14.0437 29.8813 14.0203 29.8725C13.9734 29.8549 13.9006 29.8267 13.8056 29.7873C13.6152 29.7083 13.3369 29.5849 12.9998 29.4123C12.3237 29.0659 11.4236 28.5274 10.5272 27.762C9.07398 26.5212 7.64802 24.7042 7.16904 22.1263C13.4453 25.6766 19.1524 25.9413 24.9998 24.9048L24.3143 26.3122C23.2831 28.4294 24.8249 30.8954 27.18 30.8954H28.4673V33.3722H22.4844C21.9321 33.3722 21.4844 33.82 21.4844 34.3722V42H23.4844V35.3722H29.4673C30.0196 35.3722 30.4673 34.9245 30.4673 34.3722V30.8954H31.8897C33.6501 30.8954 35.0772 29.4683 35.0772 27.7079V27.1693H36.2745V42H38.2745V26.1693C38.2745 25.617 37.8268 25.1693 37.2745 25.1693H33.0212C32.5604 25.1693 32.1866 24.7955 32.1866 24.3344C32.1866 23.8736 32.5602 23.5 33.0209 23.5H39C39.5523 23.5 40 23.9477 40 24.5V42H42V24.5C42 22.8431 40.6569 21.5 39 21.5H33.8098L32.1856 14.714C32.1717 14.6559 32.1522 14.5984 32.1282 14.5437L31.213 14.9468ZM30.8458 17.7088L31.8173 21.7675C30.8537 22.2202 30.1866 23.1995 30.1866 24.3344C30.1866 25.8998 31.4556 27.1693 33.0212 27.1693H33.0772V27.7079C33.0772 28.3637 32.5456 28.8954 31.8897 28.8954H27.18C26.3026 28.8954 25.7282 27.9767 26.1124 27.1879L29.7546 19.7098L30.8458 17.7088ZM27.6543 19.4545C23.5458 15.3638 18.9448 11.2292 11.4824 11.1084C8.87986 13.1622 7.16835 16.1222 7.01175 19.7045C13.7548 23.931 19.681 24.0136 26.0963 22.6535L27.6543 19.4545Z" fill="currentColor"/></svg>`,
            kidneys: `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.548 30.7532C1.68377 26.171 5.97137 10.7042 13.513 8.14865C16.6416 7.08852 20.0938 10.6056 20.0717 12.7893C20.0621 13.7335 19.5749 14.6541 19.0673 15.6132C18.4009 16.8725 17.6993 18.1982 17.9972 19.7308C18.5221 22.4309 19.11 26.9868 17.5952 29.1494C16.0803 31.312 14.5569 31.6005 12.548 30.7532Z" fill="currentColor"/><path d="M34.3473 8.14865C41.889 10.7042 46.1766 26.171 35.3124 30.7532C33.3034 31.6005 31.78 31.312 30.2652 29.1494C28.7504 26.9868 29.3383 22.4309 29.8631 19.7308C30.161 18.1982 29.4595 16.8725 28.793 15.6132C28.2854 14.6541 27.7982 13.7335 27.7887 12.7893C27.7666 10.6056 31.2188 7.08852 34.3473 8.14865Z" fill="currentColor"/><path d="M28.6181 22.7796C28.6867 23.7773 28.6873 23.7772 28.6879 23.7772L28.6891 23.7771L28.6913 23.7769L28.6952 23.7766L28.7007 23.7762L28.7036 23.7759C28.7019 23.7761 28.6934 23.7771 28.6791 23.7794C28.6504 23.784 28.6001 23.7936 28.5357 23.8118C28.4046 23.849 28.2318 23.917 28.0626 24.0376C27.7729 24.2439 27.3469 24.7021 27.3469 25.8583V40.3244C27.3469 40.3245 27.3469 40.3245 26.3469 40.3245C25.3469 40.3245 25.3469 40.3241 25.3469 40.324V25.8583C25.3469 24.0919 26.0565 23.0108 26.9024 22.4084C27.301 22.1246 27.696 21.971 27.9907 21.8875C28.1393 21.8454 28.2665 21.82 28.3619 21.8047C28.4097 21.797 28.4501 21.7918 28.4816 21.7883C28.4974 21.7865 28.5111 21.7851 28.5224 21.7841L28.5377 21.7828L28.5441 21.7824L28.5469 21.7822L28.5482 21.7821C28.5489 21.782 28.5495 21.782 28.6181 22.7796Z" fill="currentColor"/><path d="M19.2423 22.7796C19.1737 23.7773 19.173 23.7772 19.1724 23.7772L19.1713 23.7771L19.169 23.7769L19.1652 23.7766L19.1596 23.7762C19.1577 23.776 19.1567 23.7759 19.1565 23.7759C19.1582 23.7761 19.167 23.7771 19.1812 23.7794C19.21 23.784 19.2603 23.7936 19.3246 23.8118C19.4557 23.849 19.6285 23.917 19.7978 24.0376C20.0875 24.2439 20.5135 24.7021 20.5135 25.8583V40.3244C20.5135 40.3245 20.5135 40.3245 21.5135 40.3245C22.5135 40.3245 22.5135 40.3241 22.5135 40.324V25.8583C22.5135 24.0919 21.8038 23.0108 20.9579 22.4084C20.5594 22.1246 20.1644 21.971 19.8696 21.8875C19.7211 21.8454 19.5939 21.82 19.4985 21.8047C19.4506 21.797 19.4103 21.7918 19.3787 21.7883C19.3629 21.7865 19.3493 21.7851 19.3379 21.7841L19.3226 21.7828L19.3163 21.7824L19.3135 21.7822L19.3121 21.7821C19.3115 21.782 19.3108 21.782 19.2423 22.7796Z" fill="currentColor"/></svg>`,
            sleepy: `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 5.99976C14.0589 5.99976 6 14.0586 6 23.9998C6 33.9409 14.0589 41.9998 24 41.9998C33.9411 41.9998 42 33.9409 42 23.9998C42 22.2014 41.7363 20.4647 41.2454 18.8261L39.3293 19.401C39.7656 20.8575 40 22.4012 40 23.9998C40 32.8363 32.8366 39.9998 24 39.9998C15.1634 39.9998 8 32.8363 8 23.9998C8 15.1632 15.1634 7.99976 24 7.99976V5.99976Z" fill="currentColor"/><path d="M18.164 15.3174C17.8879 14.8391 18.0518 14.2275 18.5301 13.9514L21.1986 12.4107C21.5266 12.2214 21.9335 12.2336 22.2495 12.4423C22.5656 12.651 22.7367 13.0203 22.6914 13.3964L22.2395 17.1467L23.5095 16.4135C23.9878 16.1373 24.5994 16.3012 24.8756 16.7795C25.1517 17.2578 24.9878 17.8694 24.5095 18.1455L21.5075 19.8788C21.1795 20.0682 20.7726 20.056 20.4565 19.8473C20.1404 19.6386 19.9694 19.2692 20.0147 18.8931L20.4665 15.1428L19.5301 15.6835C19.0518 15.9596 18.4402 15.7957 18.164 15.3174Z" fill="currentColor"/><path d="M26.5244 8.06909C25.9909 8.21203 25.6743 8.76037 25.8172 9.29384C25.9602 9.8273 26.5085 10.1439 27.042 10.0009L28.9738 9.48331L26.9251 14.5875C26.784 14.939 26.8536 15.3401 27.1049 15.6235C27.3562 15.9069 27.7461 16.0239 28.1119 15.9259L32.4586 14.7612C32.9921 14.6183 33.3087 14.0699 33.1657 13.5365C33.0228 13.003 32.4744 12.6864 31.941 12.8294L29.5262 13.4764L31.5749 8.37224C31.716 8.02073 31.6464 7.61967 31.3951 7.33627C31.1438 7.05287 30.7539 6.93578 30.3881 7.03382L26.5244 8.06909Z" fill="currentColor"/><path d="M35.5556 6.99976C35.5556 6.44747 36.0033 5.99976 36.5556 5.99976H41C41.3635 5.99976 41.6984 6.19703 41.8746 6.51499C42.0509 6.83294 42.0407 7.22149 41.848 7.52975L37.8042 13.9998H41C41.5523 13.9998 42 14.4475 42 14.9998C42 15.552 41.5523 15.9998 41 15.9998H36C35.6365 15.9998 35.3016 15.8025 35.1254 15.4845C34.9491 15.1666 34.9593 14.778 35.152 14.4698L39.1958 7.99976H36.5556C36.0033 7.99976 35.5556 7.55204 35.5556 6.99976Z" fill="currentColor"/><path d="M14.4039 28.6484C13.6309 28.4027 12.9643 27.8488 12.8884 27.1054C12.8732 26.9566 12.9255 26.8087 13.0309 26.7025C13.1363 26.5963 13.2837 26.5428 13.4326 26.5568C15.3637 26.7383 17.2142 25.8089 18.5076 23.6974C18.5968 23.5519 18.7541 23.4618 18.9248 23.4587C19.0955 23.4556 19.256 23.5398 19.3505 23.682C19.7526 24.2873 19.7926 25.2389 19.503 26.1068C19.2033 27.0052 18.5269 27.9021 17.371 28.4023C16.2592 28.8833 15.2116 28.9052 14.4039 28.6484Z" fill="currentColor"/><path d="M31.7393 24.0034C32.2859 23.4041 32.5862 22.5912 32.2802 21.9094C32.2189 21.7729 32.0998 21.671 31.9554 21.6317C31.811 21.5924 31.6566 21.6198 31.5346 21.7064C29.953 22.8291 27.8858 22.9495 25.7099 21.7676C25.5598 21.6861 25.3786 21.6868 25.2292 21.7695C25.0798 21.8521 24.9829 22.0053 24.9722 22.1757C24.9266 22.901 25.3677 23.745 26.0525 24.3519C26.7612 24.9801 27.7955 25.4186 29.0466 25.2738C30.25 25.1345 31.1682 24.6297 31.7393 24.0034Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M32.4478 31.8547C30.1969 28.7705 26.8611 27.14 23.7407 27.9761C20.6203 28.8122 18.5467 31.8922 18.1395 35.6886C18.0249 36.7575 19.0627 37.5118 20.1011 37.2336L31.5215 34.1735C32.5599 33.8952 33.0815 32.7231 32.4478 31.8547ZM24.2584 29.908C26.1517 29.4007 28.4733 30.2138 30.3471 32.4176L20.2402 35.1257C20.7611 32.2803 22.3651 30.4153 24.2584 29.908Z" fill="currentColor"/></svg>`,
            medicalsign: `<svg viewBox="0 0 1026 1280" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0,1280) scale(0.1,-0.1)" fill="currentColor"><path d="M5012 12784 c-131 -35 -255 -130 -314 -240 -145 -270 -7 -614 285 -706 84 -27 210 -27 294 0 201 64 343 257 343 467 0 140 -46 251 -145 350 -121 121 -304 172 -463 129z"/><path d="M3310 12755 c-198 -24 -340 -67 -487 -145 -226 -121 -444 -265 -993 -659 -728 -521 -1080 -735 -1570 -954 -216 -96 -260 -120 -260 -140 0 -32 48 -83 106 -113 90 -46 203 -60 364 -45 211 21 306 48 521 149 301 141 833 466 1159 707 123 91 319 284 378 371 51 77 69 95 86 88 11 -4 14 -34 14 -132 1 -196 41 -350 130 -496 53 -88 192 -224 276 -271 147 -82 255 -107 454 -106 131 0 132 0 132 -23 0 -12 -13 -35 -30 -51 -58 -56 -64 -141 -16 -249 110 -249 412 -463 699 -497 146 -17 343 16 467 78 l55 28 -3 150 c-6 361 -15 616 -22 620 -4 3 -43 -4 -86 -15 -243 -62 -448 -20 -577 120 -65 70 -104 147 -115 227 -13 99 -5 117 107 225 178 172 240 282 249 438 3 60 -1 105 -12 150 -33 128 -124 289 -212 373 -155 149 -466 215 -814 172z"/><path d="M6565 12759 c-102 -13 -240 -55 -317 -96 -115 -62 -201 -162 -274 -316 -50 -107 -67 -186 -62 -287 9 -156 71 -266 249 -438 112 -108 120 -126 107 -225 -11 -80 -50 -157 -115 -227 -129 -140 -334 -182 -577 -120 -43 11 -82 18 -86 15 -7 -4 -16 -259 -22 -620 l-3 -150 55 -28 c124 -62 321 -95 467 -78 287 34 589 248 699 497 48 108 42 193 -16 249 -17 16 -30 39 -30 51 0 23 1 23 133 23 198 -1 306 24 453 106 84 47 223 183 276 271 89 146 129 300 130 496 0 170 12 175 100 44 59 -87 255 -280 378 -371 326 -241 858 -566 1159 -707 215 -101 310 -128 521 -149 161 -15 274 -1 364 45 58 30 106 81 106 113 0 20 -44 44 -260 140 -490 219 -842 433 -1570 954 -440 316 -566 402 -752 517 -181 113 -316 185 -394 212 -209 73 -505 105 -719 79z"/><path d="M4807 11733 c-3 -5 -1 -163 4 -353 4 -190 13 -538 19 -775 6 -236 15 -603 20 -815 5 -212 14 -596 20 -855 6 -258 11 -494 13 -523 1 -33 -2 -52 -9 -52 -24 0 -253 75 -358 117 -272 109 -447 236 -557 402 -74 112 -101 205 -107 374 -5 170 -1 179 66 116 26 -25 59 -53 73 -62 100 -61 278 -76 391 -33 171 65 312 188 325 284 4 33 1 44 -27 75 -70 80 -205 121 -400 121 -273 0 -443 -63 -608 -226 -148 -146 -223 -320 -223 -518 1 -228 102 -442 304 -645 143 -143 285 -246 515 -375 l83 -47 -88 -64 c-107 -78 -252 -220 -316 -312 -222 -313 -256 -672 -101 -1040 104 -246 286 -446 608 -666 l87 -59 -80 -56 c-303 -212 -466 -420 -528 -673 -23 -97 -23 -293 1 -408 69 -332 247 -628 516 -860 l90 -78 -53 -56 c-173 -183 -257 -382 -257 -611 0 -320 126 -515 536 -827 l29 -22 -82 -76 c-199 -184 -283 -351 -283 -561 0 -153 45 -291 139 -427 65 -94 108 -136 116 -115 4 9 -5 84 -19 168 -30 174 -32 252 -11 333 23 90 60 152 140 236 71 74 230 199 241 188 5 -5 15 -333 34 -1192 7 -275 15 -558 18 -630 l7 -130 35 0 35 0 7 120 c3 66 11 347 18 625 19 839 29 1202 34 1207 12 12 136 -84 234 -180 56 -55 83 -92 115 -156 l42 -84 0 -121 c0 -85 -7 -158 -24 -244 -13 -67 -20 -129 -17 -139 6 -14 11 -12 36 12 43 42 127 165 156 231 51 116 67 198 62 324 -9 210 -85 355 -277 529 -45 40 -81 76 -81 80 0 5 39 38 88 74 338 255 472 474 473 777 0 226 -85 428 -258 611 l-53 56 99 86 c263 230 432 511 508 848 26 112 23 330 -6 434 -65 242 -220 437 -507 640 l-94 67 86 59 c166 114 336 259 420 359 121 145 222 349 261 530 26 123 24 356 -5 462 -69 255 -241 492 -485 667 l-88 64 109 61 c532 302 794 638 793 1015 -1 337 -258 642 -602 717 -107 23 -344 23 -429 1 -91 -24 -163 -62 -200 -104 -27 -31 -31 -42 -27 -74 13 -96 161 -225 330 -288 79 -29 213 -29 298 -1 76 26 101 42 161 98 25 24 51 41 57 38 20 -13 14 -232 -9 -322 -54 -215 -200 -382 -450 -517 -129 -69 -378 -164 -549 -208 -10 -3 -13 16 -12 96 2 123 51 2157 71 2919 5 193 7 354 4 358 -6 10 -641 11 -647 1z m112 -4800 c6 -313 14 -592 16 -622 5 -46 3 -52 -11 -47 -48 18 -141 91 -229 180 -152 153 -215 289 -215 461 0 154 51 273 174 402 63 67 221 190 247 192 3 1 11 -254 18 -566z m525 513 c141 -94 260 -231 307 -353 30 -80 37 -234 15 -322 -34 -134 -118 -262 -245 -374 -64 -57 -177 -137 -193 -137 -5 0 -6 17 -3 38 2 20 10 299 16 620 7 320 14 582 17 582 3 0 41 -24 86 -54z m-466 -2851 c5 -192 7 -352 6 -354 -5 -7 -129 87 -173 130 -113 114 -181 268 -181 414 0 167 67 289 242 442 l83 72 7 -177 c4 -97 11 -334 16 -527z m495 551 c48 -49 80 -95 109 -153 37 -74 42 -94 46 -170 9 -167 -55 -327 -179 -452 -43 -43 -168 -137 -172 -130 -2 2 3 209 9 459 7 250 13 488 13 528 l1 74 53 -43 c28 -24 83 -75 120 -113z m-455 -2224 c4 -144 5 -262 2 -262 -14 1 -116 144 -143 200 -25 54 -31 78 -31 140 -1 94 26 152 104 230 l55 55 3 -50 c1 -27 6 -168 10 -313z m311 292 c65 -74 86 -127 86 -214 0 -101 -30 -166 -140 -303 -16 -20 -32 -37 -35 -37 -3 0 -2 93 1 207 4 115 7 254 8 311 1 98 2 102 20 93 10 -6 37 -31 60 -57z"/><path d="M2433 11673 c-17 -10 -89 -68 -160 -130 -500 -436 -903 -711 -1292 -882 -134 -60 -157 -82 -130 -129 22 -41 74 -61 192 -73 250 -25 424 29 777 238 329 196 765 525 804 608 17 35 17 36 -22 123 -35 76 -52 126 -82 232 -8 32 -44 37 -87 13z"/><path d="M7740 11664 c-6 -14 -10 -31 -10 -38 0 -21 -36 -120 -75 -206 -36 -79 -36 -80 -19 -115 39 -83 475 -412 804 -608 353 -209 527 -263 777 -238 118 12 170 32 192 73 27 47 4 69 -130 129 -400 176 -791 446 -1353 933 -117 102 -167 121 -186 70z"/><path d="M2660 11213 c-8 -4 -82 -71 -165 -151 -288 -279 -490 -431 -828 -626 l-118 -69 3 -35 c3 -33 7 -37 48 -50 62 -19 259 -21 340 -3 153 33 323 121 522 268 150 111 473 382 489 410 19 36 -1 64 -75 108 -37 21 -91 65 -121 97 -53 57 -64 62 -95 51z"/><path d="M7506 11163 c-31 -33 -85 -77 -122 -98 -74 -44 -94 -72 -75 -108 16 -28 339 -299 489 -410 199 -147 369 -235 522 -268 81 -18 278 -16 340 3 41 13 45 17 48 50 l3 35 -118 69 c-341 197 -541 348 -829 627 -83 81 -162 149 -177 152 -22 6 -33 -1 -81 -52z"/><path d="M3041 10946 c-13 -7 -37 -31 -53 -52 -99 -132 -292 -326 -531 -533 -119 -103 -133 -121 -117 -151 25 -48 128 -69 237 -50 288 50 823 504 823 700 0 16 -3 31 -7 33 -5 3 -53 10 -108 17 -54 6 -126 20 -160 31 -33 10 -60 19 -60 19 0 -1 -11 -7 -24 -14z"/><path d="M7129 10940 c-31 -10 -101 -24 -155 -30 -54 -7 -102 -14 -106 -17 -5 -2 -8 -17 -8 -33 0 -196 535 -650 823 -700 109 -19 212 2 237 50 16 30 2 48 -117 151 -241 208 -437 406 -533 535 -23 32 -72 69 -83 63 -1 -1 -27 -9 -58 -19z"/></g></svg>`,

        };
        const svgKeys = Object.keys(svgData);
        let svgImages = {};

        let width, height;
        let particles = [];
        const mouse = { x: null, y: null, radius: 150, _x: null, _y: null }; // Add smoothed coordinates
        const PARTICLE_COUNT = 70; // Fewer, larger icons for a cleaner look
        const MAX_SPEED = 10.0; 
        const REPULSION_STRENGTH = 6.0; // Softer push from the mouse
        const TANGENTIAL_STRENGTH = 0.8; // Adjusted for smoother interaction

        let particleColor;
        let animationFrameId;
        let textZone = { x: 0, y: 0, width: 0, height: 0 }; // For text avoidance

        // Function to load SVG strings as Image objects
        function loadSvgImages(color, onComplete) {
            let loadedCount = 0;
            const totalImages = svgKeys.length;
            svgImages = {}; // Clear previous images

            svgKeys.forEach(key => {
                const img = new Image();
                // Replace 'currentColor' with the actual theme color and create a data URI
                const coloredSvgString = svgData[key].replace(/currentColor/g, color);
                img.src = 'data:image/svg+xml;base64,' + btoa(coloredSvgString);
                
                img.onload = () => {
                    svgImages[key] = img; // Store the successfully loaded image
                    loadedCount++;
                    if (loadedCount === totalImages) {
                        onComplete(); // All images are loaded
                    }
                };
                img.onerror = () => {
                    console.error(`Failed to load SVG icon: ${key}`);
                    loadedCount++; // Still count it to not block the callback
                    if (loadedCount === totalImages) {
                        onComplete();
                    }
                };
            });
        }

        function updateParticleColorsAndReload() {
            const styles = getComputedStyle(docElement);
            const isLightMode = docElement.classList.contains('light-mode');
            
            particleColor = isLightMode 
                ? styles.getPropertyValue('--color-accent-primary').trim() 
                : styles.getPropertyValue('--color-accent-secondary-vibrant').trim();
            
            // Reload SVGs with the new color, then re-initialize particles
            loadSvgImages(particleColor, () => {
                initParticles();
            });
        }

        function resizeCanvas() {
            const rect = heroSectionForParticles.getBoundingClientRect();
            width = canvas.width = rect.width;
            height = canvas.height = rect.height;

            // Define a central "no-spawn" zone for the text to keep it clear
            const textZoneWidth = Math.min(width * 0.8, 800); // Max width of 800px
            const textZoneHeight = Math.min(height * 0.5, 300); // Max height of 300px
            textZone = {
                x: (width - textZoneWidth) / 2,
                y: (height - textZoneHeight) / 2,
                width: textZoneWidth,
                height: textZoneHeight
            };
        }

        class Particle {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.startX = x;
                this.startY = y;
                this.size = Math.random() * 30 + 35;
                this.baseSize = this.size;

                // Assign a pre-loaded SVG image
                const randomKey = svgKeys[Math.floor(Math.random() * svgKeys.length)];
                this.image = svgImages[randomKey];

                this.velocity = { x: 0, y: 0 };
                this.rotation = Math.random() * Math.PI * 2;

                const baseRotationSpeed = (Math.random() - 0.5) * 0.02;
                this.baseRotationSpeed = baseRotationSpeed;
                this.rotationSpeed = baseRotationSpeed;
                this.tangentialDirection = Math.random() > 0.5 ? 1 : -1; // For varied sliding angles

                // Properties for idle animation
                this.time = Math.random() * Math.PI * 2;
                this.timeIncrement = 0.005 + Math.random() * 0.01;
            }

            draw() {
                if (!this.image || !this.image.complete || this.image.naturalHeight === 0) return; // Don't draw if image isn't ready
                
                this.size += (this.baseSize - this.size) * 0.1; // Shrink back
                
                // Calculate idle animations
                this.time += this.timeIncrement;
                const floatOffsetY = Math.sin(this.time) * 4; // Gentle float up/down by 4px
                const pulseAlpha = 0.4 + Math.sin(this.time * 0.7) * 0.2;

                ctx.save();
                ctx.translate(this.x, this.y + floatOffsetY); // Apply float
                ctx.rotate(this.rotation);
                ctx.globalAlpha = pulseAlpha;

                const aspectRatio = this.image.naturalWidth / this.image.naturalHeight;
                let drawWidth, drawHeight;
                if (aspectRatio > 1) { // Wider than tall
                    drawWidth = this.size;
                    drawHeight = this.size / aspectRatio;
                } else { // Taller than wide or square
                    drawHeight = this.size;
                    drawWidth = this.size * aspectRatio;
                }
                ctx.drawImage(this.image, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
                ctx.restore();
            }

            update() {
                // Return to normal rotation speed
                this.rotationSpeed += (this.baseRotationSpeed - this.rotationSpeed) * 0.1;
                this.rotation += this.rotationSpeed;

                // Use smoothed mouse coordinates for a fluid interaction
                const mouseX = mouse._x;
                const mouseY = mouse._y;

                if (mouseX !== null && mouseY !== null) {
                    const dx = this.x - mouseX;
                    const dy = this.y - mouseY;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < mouse.radius) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const forceMagnitude = (mouse.radius - distance) / mouse.radius * REPULSION_STRENGTH;
                        
                        // Radial force (push away)
                        this.velocity.x += forceDirectionX * forceMagnitude;
                        this.velocity.y += forceDirectionY * forceMagnitude;

                        // Tangential force (slide sideways)
                        const tangentialForceX = -forceDirectionY;
                        const tangentialForceY = forceDirectionX;
                        this.velocity.x += tangentialForceX * TANGENTIAL_STRENGTH * this.tangentialDirection;
                        this.velocity.y += tangentialForceY * TANGENTIAL_STRENGTH * this.tangentialDirection;
                    }
                }

                // Collision with other particles to prevent overlap
                for (let i = 0; i < particles.length; i++) {
                    const other = particles[i];
                    if (this === other) continue; // Don't check against self

                    const dx = other.x - this.x;
                    const dy = other.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    // Use a slightly larger radius for separation to prevent visual overlap
                    const minDistance = (this.size / 2) + (other.size / 2) + 15; // +15 for extra padding

                    if (distance < minDistance) {
                        const angle = Math.atan2(dy, dx);
                        const overlap = minDistance - distance;
                        const pushForce = 0.05; // Gentle push
                        this.velocity.x -= Math.cos(angle) * overlap * pushForce;
                        this.velocity.y -= Math.sin(angle) * overlap * pushForce;
                    }
                }

                // Text zone avoidance: gently push icons out of the central text area
                if (
                    this.x > textZone.x && this.x < textZone.x + textZone.width &&
                    this.y > textZone.y && this.y < textZone.y + textZone.height
                ) {
                    const pushForce = 0.2;
                    // Find nearest edge and push away from it
                    const distX = Math.min(this.x - textZone.x, (textZone.x + textZone.width) - this.x);
                    const distY = Math.min(this.y - textZone.y, (textZone.y + textZone.height) - this.y);

                    if (distX < distY) {
                        this.velocity.x += (this.x < textZone.x + textZone.width / 2 ? -pushForce : pushForce);
                    } else {
                        this.velocity.y += (this.y < textZone.y + textZone.height / 2 ? -pushForce : pushForce);
                    }
                }

                const driftReturnFactor = 0.005;
                this.velocity.x += (this.startX - this.x) * driftReturnFactor;
                this.velocity.y += (this.startY - this.y) * driftReturnFactor;
                this.velocity.x *= 0.94; // A bit more friction to prevent chaos
                this.velocity.y *= 0.94;
                this.velocity.x = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, this.velocity.x));
                this.velocity.y = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, this.velocity.y));
                this.x += this.velocity.x;
                this.y += this.velocity.y;
            }
        }

        function initParticles() {
            particles = [];
            // Guard against running if images aren't loaded yet.
            if (Object.keys(svgImages).length === 0) return;
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                let x, y;
                // Ensure particles don't spawn in the text zone
                do {
                    x = Math.random() * width;
                    y = Math.random() * height;
                } while (
                    x > textZone.x && x < textZone.x + textZone.width &&
                    y > textZone.y && y < textZone.y + textZone.height
                );
                particles.push(new Particle(x, y));
            }
        }

        function animate() {
            animationFrameId = requestAnimationFrame(animate);

            // Smooth the mouse position for more fluid particle interaction
            if (mouse.x !== null) {
                if (mouse._x === null) { // First frame with mouse on canvas
                    mouse._x = mouse.x;
                    mouse._y = mouse.y;
                } else { // Subsequent frames
                    mouse._x += (mouse.x - mouse._x) * 0.05; // Slower easing for a more graceful follow
                    mouse._y += (mouse.y - mouse._y) * 0.05;
                }
            } else {
                mouse._x = null;
                mouse._y = null;
            }

            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
        }

        heroSectionForParticles.addEventListener('mousemove', (e) => {
            const rect = heroSectionForParticles.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });
        heroSectionForParticles.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Listen for theme changes
        document.addEventListener('themeChanged', () => {
            // Use a timeout to ensure CSS variables have updated after the GSAP Flip animation
            setTimeout(fullRestart, 50);
        });

        function fullRestart() {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
            resizeCanvas(); // Set canvas dimensions
            updateParticleColorsAndReload(); // This will load images and then call initParticles
            animate(); // Start animation loop
        }

        window.addEventListener('resize', fullRestart);
        fullRestart(); // Initial start of the animation
    }
    // --- FIN Particle Animation Logic ---


    // --- LOGIQUE: LIEN ACTIF (inchangé) ---
    const sections = document.querySelectorAll('main section, #accueil, footer');
    const navLinksTop = document.querySelectorAll('.nav-link-top');
    const navLinksSidebar = document.querySelectorAll('#nav-links-sidebar .nav-link');
    
    function setActiveLink() {
        let currentSectionId = 'accueil'; 
        const viewportCenter = window.scrollY + (window.innerHeight / 3); 
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            
            // Vérifier si la section EKG est au centre de la vue (elle est mince et rapide, donc on la saute)
            if (section.id === 'heartbeat-separator') {
                 return; // Ignorer le séparateur
            }

            if (viewportCenter >= top && viewportCenter < top + height) {
                currentSectionId = section.id;
            }
        });
        
        [...navLinksTop, ...navLinksSidebar].forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === currentSectionId) {
                link.classList.add('active');
            }
        });
    }
    // --- FIN LOGIQUE LIEN ACTIF ---


    // --- LOGIQUE: Double Navigation & Expansion de la Sidebar (inchangé) ---
    const topNavbar = document.getElementById('top-navbar');
    const sidebar = document.getElementById('floating-navbar');
    const heroSection = document.getElementById('accueil'); 
    const heroHeight = window.innerHeight * 0.9; 
    const body = document.body; 
    
    // Fonction pour gérer l'état d'expansion de la barre latérale
    function handleSidebarExpansion(isExpanded) {
        if (isExpanded) {
            sidebar.classList.add('expanded');
            // Remplacer la classe mini par la classe expanded sur le body
            body.classList.remove('content-shifted-mini');
            body.classList.add('content-shifted-expanded');
        } else {
            sidebar.classList.remove('expanded');
            // Remplacer la classe expanded par la classe mini sur le body (si visible)
            if (sidebar.classList.contains('sidebar-visible')) {
                body.classList.remove('content-shifted-expanded');
                body.classList.add('content-shifted-mini');
            } else {
                // Si la barre est invisible, pas de décalage
                body.classList.remove('content-shifted-expanded', 'content-shifted-mini');
            }
        }
    }

    let sidebarHoverTimeout;
    // Écouteurs pour l'expansion au survol (Desktop seulement)
    if (window.innerWidth >= 640) {
        sidebar.addEventListener('mouseenter', () => {
            // When mouse enters, always clear any pending "hide" timers and expand.
            clearTimeout(sidebarHoverTimeout);
            handleSidebarExpansion(true);
        });
        sidebar.addEventListener('mouseleave', () => {
            // When mouse leaves, wait a moment before contracting.
            // This gives the user time to move back over the menu if they slip off accidentally.
            sidebarHoverTimeout = setTimeout(() => {
                handleSidebarExpansion(false);
            }, 300); // 300ms delay is a good balance.
        });
    } else {
        // S'assurer qu'elle n'est pas étendue sur mobile
        sidebar.classList.remove('expanded');
        body.classList.remove('content-shifted-expanded');
    }


    function updateNavigation() {
        const currentScrollY = window.scrollY;
        
        // Uniquement pour les écrans de taille Desktop/Tablet
        if (window.innerWidth >= 640) {
            
            if (currentScrollY > heroHeight) {
                // SCROLLED DOWN: Afficher la Mini-Sidebar
                
                topNavbar.style.opacity = '0';
                topNavbar.style.pointerEvents = 'none';
                
                // Afficher la Sidebar et appliquer le décalage MINIMUM (5rem)
                sidebar.classList.add('sidebar-visible');
                
                // Appliquer la classe de décalage mini, sauf si elle est déjà étendue
                if (!sidebar.classList.contains('expanded')) {
                    body.classList.remove('content-shifted-expanded');
                    body.classList.add('content-shifted-mini');
                }
                
            } else {
                // AT TOP: Afficher la Top Nav
                
                topNavbar.style.opacity = '1';
                topNavbar.style.pointerEvents = 'auto';

                // Cacher la Sidebar et retirer tout décalage
                sidebar.classList.remove('sidebar-visible');
                body.classList.remove('content-shifted-mini', 'content-shifted-expanded');
            }
        } else {
            // Mobile: Toujours désactiver la sidebar flottante et le décalage
            sidebar.classList.remove('sidebar-visible', 'expanded');
            body.classList.remove('content-shifted-mini', 'content-shifted-expanded');
        }
        
        setActiveLink(); 
    }
    
    // --- FIN LOGIQUE Double Navigation & Expansion ---
 

    // --- Performance-Optimized Scroll & Resize Handling ---
    let isTicking = false;

    function onScroll() {
        if (!isTicking) {
            window.requestAnimationFrame(() => {
                updateNavigation();
                isTicking = false;
            });
            isTicking = true;
        }
    }

    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', () => {
        // Run immediately on resize to prevent layout issues, as it's a less frequent event.
        updateNavigation();
    });
    
    // Initial calls to set the state on page load
    updateNavigation();
    // --- FIN Optimized Handling ---
    // --- LOGIQUE POUR L'ANIMATION DES ICONES DE SECTION ---
    const iconObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const icon = entry.target.querySelector('.section-icon');
                if (icon) {
                    icon.classList.add('is-visible');
                    observer.unobserve(entry.target); // Animate only once
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.section-title-container').forEach(container => {
        iconObserver.observe(container);
    });
    // --- FIN LOGIQUE ANIMATION ICONES ---

    // --- LOGIQUE POUR LE MODAL D'INFORMATION ---
    const infoCards = document.querySelectorAll('.info-card');
    const modal = document.getElementById('info-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalOverlay = modal.querySelector('.backdrop-blur-sm');

    infoCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.dataset.title;
            const description = card.dataset.longDescription;

            modalTitle.textContent = title;
            modalDescription.innerHTML = description;

            document.body.classList.add('modal-open');
            modal.classList.add('visible');
        });
    });

    function closeModal() {
        document.body.classList.remove('modal-open');
        modal.classList.remove('visible');
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    // --- FIN LOGIQUE MODAL ---

    // --- LOGIQUE POUR FILTRAGE PRODUITS ---
    const searchInput = document.getElementById('product-search');
    const categoryButtons = document.querySelectorAll('.category-filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    function filterProducts() {
        const searchTerm = searchInput.value.toLowerCase();
        const activeCategory = document.querySelector('.category-filter-btn.active').dataset.category;

        productCards.forEach(card => {
            const cardCategory = card.dataset.category;
            const cardText = card.textContent.toLowerCase();

            const categoryMatch = activeCategory === 'all' || cardCategory === activeCategory;
            const searchMatch = cardText.includes(searchTerm);

            if (categoryMatch && searchMatch) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    searchInput.addEventListener('input', filterProducts);

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterProducts();
        });
    });
    // --- FIN LOGIQUE FILTRAGE ---

    // --- LOGIQUE POUR ANIMATION EKG OPTIMISÉE ---
    const ekgSeparators = document.querySelectorAll('.ekg-wrapper');
    const ekgObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            entry.target.classList.toggle('is-animating', entry.isIntersecting);
        });
    }, { rootMargin: '200px 0px 200px 0px' });

    ekgSeparators.forEach(separator => ekgObserver.observe(separator));
    // --- FIN LOGIQUE EKG OPTIMISÉE ---

    // =======================================================
    // LOGIQUE POUR LE SLIDER DE PRODUITS (INTÉGRÉ ET CORRIGÉ)
    // =======================================================
    const productSlider = {
        grid: document.getElementById('product-grid'),
        prevButton: document.getElementById('product-slider-prev'),
        nextButton: document.getElementById('product-slider-next'),
        allCards: Array.from(document.querySelectorAll('.product-card')),
        currentIndex: 0,

        getVisibleItemsCount: function() {
            if (window.innerWidth >= 1280) return 4;
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        },

        update: function() {
            if (!this.grid) return;

            // On ne travaille qu'avec les cartes actuellement visibles (filtrées)
            const visibleCards = this.allCards.filter(card => card.style.display !== 'none');
            const totalVisible = visibleCards.length;
            const itemsPerPage = this.getVisibleItemsCount();

            // S'il n'y a pas de cartes visibles, on ne fait rien
            if (totalVisible === 0) {
                this.grid.style.transform = 'translateX(0px)';
                this.prevButton.classList.add('disabled');
                this.nextButton.classList.add('disabled');
                return;
            }

            // Recalculer la largeur de l'item et l'espacement
            const itemWidth = visibleCards[0].offsetWidth;
            const gap = parseInt(window.getComputedStyle(this.grid).gap);
            const stepWidth = itemWidth + gap;

            // S'assurer que l'index courant n'est pas hors limites après un filtre
            if (this.currentIndex > totalVisible - itemsPerPage) {
                this.currentIndex = Math.max(0, totalVisible - itemsPerPage);
            }

            const offset = -this.currentIndex * stepWidth;
            this.grid.style.transform = `translateX(${offset}px)`;

            // Mettre à jour l'état des boutons
            this.prevButton.classList.toggle('disabled', this.currentIndex === 0);
            this.nextButton.classList.toggle('disabled', this.currentIndex >= totalVisible - itemsPerPage || totalVisible <= itemsPerPage);
        },

        init: function() {
            if (!this.grid || !this.prevButton || !this.nextButton) return;

            this.nextButton.addEventListener('click', () => {
                const visibleCards = this.allCards.filter(card => card.style.display !== 'none');
                if (this.currentIndex < visibleCards.length - this.getVisibleItemsCount()) {
                    this.currentIndex++;
                    this.update();
                }
            });

            this.prevButton.addEventListener('click', () => {
                if (this.currentIndex > 0) {
                    this.currentIndex--;
                    this.update();
                }
            });

            window.addEventListener('resize', () => {
                this.currentIndex = 0; // Réinitialiser à la redimension
                this.update();
            });

            // S'assurer que le slider se met à jour après le filtrage
            const originalFilterProducts = filterProducts;
            filterProducts = () => {
                originalFilterProducts();
                this.currentIndex = 0; // Réinitialiser le slider à chaque filtre
                this.update();
            };
        }
    };

    productSlider.init();

    const footerCategoryLinks = document.querySelectorAll('.footer-category-link');

    footerCategoryLinks.forEach(link => {
        link.addEventListener('click', () => {
            // The href="#produits" handles the smooth scroll.
            // This JS just finds the corresponding filter button and "clicks" it.
            const category = link.dataset.category;
            const targetButton = document.querySelector(`.category-filter-btn[data-category="${category}"]`);
            if (targetButton) {
                targetButton.click();
            }
        });
    });

    // Appel initial pour mettre en place le slider et les filtres
    filterProducts();
});