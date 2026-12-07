(function () {
    const existing_style=document.getElementById("reading-mode")
    let readingmode=""

    if(!existing_style){
        readingmode="not active"
    }
    else{
        readingmode="active"
    }

    if(readingmode==="active"){
        existing_style.remove()
        alert("Reading mode is not active")
         const existingPanel = document.getElementById("reading-mode-panel");

if (existingPanel) {
    existingPanel.remove();
}
        document.body.style.removeProperty("--reading-mode-font-size");
    }
    else{
        const panel=document.createElement("div")
        panel.id = "reading-mode-panel";
         document.body.appendChild(panel)
        panel.innerHTML=`
    <div class="rm-header">
        <div class="rm-logo">Aa</div>

        <div class="rm-title">
            <h3>Reading Mode</h3>
            <span>Focused reading experience</span>
        </div>

        <div class="rm-status">
            <span class="rm-status-dot"></span>
            ON
        </div>
    </div>

    <div class="rm-divider"></div>

    <div class="rm-controls">
        <div class="rm-label">
            <span>Text size</span>
            <span class="rm-size-value" id="rm-size-value">16px</span>
        </div>

        <div class="rm-buttons">
            <button id="decrease-text" aria-label="Decrease text size">
                A−
            </button>

            <button id="increase-text" aria-label="Increase text size">
                A+
            </button>
        </div>
    </div>

    <div class="rm-footer">
        <span>Reading Mode is active</span>
    </div>
`;
        const decrease_button = panel.querySelector("#decrease-text")
        const increase_button = panel.querySelector("#increase-text")
        const size_display = panel.querySelector("#rm-size-value")
        let fontsize=16
        
        increase_button.addEventListener("click",function(){
            if(fontsize<30){
            fontsize+=1
            document.body.style.setProperty("--reading-mode-font-size", fontsize + "px")
            size_display.textContent = fontsize + "px";}

        })
        decrease_button.addEventListener("click",function(){
            if(fontsize>10){
                fontsize-=1
            document.body.style.setProperty("--reading-mode-font-size", fontsize + "px")
            size_display.textContent = fontsize + "px";
            }

        })

        const style=document.createElement("style")
        style.id="reading-mode"
        style.textContent = `

        body {
    --reading-mode-font-size: 16px;
}

p, li {
    font-size: var(--reading-mode-font-size) !important;
}
    body,section,main,article{
        background-color: #F5F0E6 !important;
        color: #38352F !important;
        font-family: Arial, sans-serif;
    }
    
    p, li {
        line-height: 1.7;
    }

    h1, h2, h3 {
        color: #38352F;
    }

    a {
        color: #526B85;
    }
        #reading-mode-panel {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 999999;
    width: 260px;
    padding: 18px;
    background: #38352F;
    color: #F5F0E6;
    border-radius: 14px;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.2);
    font-family: Arial, sans-serif;
    display: flex;
    flex-direction: column;
    gap: 14px;}

    .rm-header {
    display: flex;
    align-items: center;
    gap: 10px;
}

.rm-logo {
    font-size: 22px;
    font-weight: bold;
    background: #F5F0E6;
    color: #38352F;
    padding: 8px;
    border-radius: 9px;
}

.rm-title h3 {
    margin: 0;
    color: #F5F0E6;
    font-size: 15px;
}

.rm-title span,
.rm-footer {
    font-size: 11px;
    color: #C9C3B8;
}

.rm-status {
    margin-left: auto;
    font-size: 10px;
    color: #B9D5A8;
}

.rm-status-dot {
    display: inline-block;
    width: 7px;
    height: 7px;
    background: #B9D5A8;
    border-radius: 50%;
}

.rm-divider {
    height: 1px;
    background: #625D54;
}

.rm-label {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    margin-bottom: 9px;
}

.rm-buttons {
    display: flex;
    gap: 8px;
}

.rm-buttons button {
    flex: 1;
    padding: 9px;
    border: 1px solid #777166;
    border-radius: 8px;
    background: #514C44;
    color: #F5F0E6;
    font-size: 16px;
    cursor: pointer;
}

.rm-buttons button:hover {
    background: #716A5F;
}

.rm-footer {
    text-align: center;
}

`     
        document.head.appendChild(style)
        alert("Reading mode is active")
    }
})();



