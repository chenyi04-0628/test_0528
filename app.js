document.getElementById('work-slider').addEventListener('input', (e) => {
    document.querySelector('#calculator-result span').innerText = e.target.value;
});

document.getElementById('start-btn').addEventListener('click', () => {
    const consoleOutput = document.querySelector('.console-output');
    consoleOutput.innerHTML = '<p style="color: var(--neon-purple); font-style: italic;">🧠 Orchestrator: 啟動團隊作業...</p>';
    
    setTimeout(() => {
        consoleOutput.innerHTML += '<p>✅ 執行完成：成果已生成 (JSON)</p>';
    }, 1500);
});
