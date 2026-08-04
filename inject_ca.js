const fs = require('fs');
const path = require('path');

const ca = '0x2fad38ff3e8451c8cc4698325be81785dae8f7d5';
const injection = `
<script>
setInterval(() => {
    let caBox = document.getElementById('floating-ca-box');
    if (!caBox) {
        caBox = document.createElement('div');
        caBox.id = 'floating-ca-box';
        caBox.style.position = 'fixed';
        caBox.style.bottom = '20px';
        caBox.style.right = '20px';
        caBox.style.padding = '15px 20px';
        caBox.style.background = 'linear-gradient(135deg, rgba(15, 92, 52, 0.9), rgba(8, 12, 9, 0.95))';
        caBox.style.color = '#46f58f';
        caBox.style.border = '1px solid rgba(70, 245, 143, 0.3)';
        caBox.style.borderRadius = '12px';
        caBox.style.boxShadow = '0 8px 32px rgba(15, 92, 52, 0.4)';
        caBox.style.fontFamily = 'monospace';
        caBox.style.fontSize = '14px';
        caBox.style.fontWeight = 'bold';
        caBox.style.zIndex = '999999';
        caBox.style.backdropFilter = 'blur(8px)';
        caBox.style.cursor = 'pointer';
        caBox.style.display = 'flex';
        caBox.style.alignItems = 'center';
        caBox.style.gap = '10px';
        caBox.style.transition = 'all 0.3s ease';
        
        caBox.innerHTML = \`<span style="color: #fff; font-size: 12px; opacity: 0.8;">CA:</span> <span>\${'0x2fad38ff3e8451c8cc4698325be81785dae8f7d5'}</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>\`;
        
        caBox.onmouseover = () => {
            caBox.style.transform = 'translateY(-2px)';
            caBox.style.boxShadow = '0 12px 40px rgba(15, 92, 52, 0.6)';
            caBox.style.border = '1px solid rgba(70, 245, 143, 0.6)';
        };
        
        caBox.onmouseout = () => {
            caBox.style.transform = 'translateY(0)';
            caBox.style.boxShadow = '0 8px 32px rgba(15, 92, 52, 0.4)';
            caBox.style.border = '1px solid rgba(70, 245, 143, 0.3)';
        };
        
        caBox.onclick = () => {
            navigator.clipboard.writeText('0x2fad38ff3e8451c8cc4698325be81785dae8f7d5');
            const originalText = caBox.innerHTML;
            caBox.innerHTML = '<span style="color: #fff;">Copied!</span>';
            setTimeout(() => { caBox.innerHTML = originalText; }, 1500);
        };
        
        document.body.appendChild(caBox);
    }
}, 1000);
</script>
</body>
`;

function processFiles(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fp = path.join(dir, file);
        if (fs.statSync(fp).isDirectory()) {
            if (file !== '.git' && file !== 'node_modules' && file !== '.next') {
                processFiles(fp);
            }
        } else if (fp.endsWith('.html')) {
            let content = fs.readFileSync(fp, 'utf8');
            if (!content.includes('floating-ca-box') && content.includes('</body>')) {
                content = content.replace('</body>', injection);
                fs.writeFileSync(fp, content);
                console.log('Injected CA into', fp);
            }
        }
    }
}
processFiles('.');
console.log('Done.');
