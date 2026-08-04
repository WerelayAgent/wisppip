const fs = require('fs');
const path = require('path');

const injectionSnippet = 'id="floating-ca-box"';

function processFiles(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fp = path.join(dir, file);
        if (fs.statSync(fp).isDirectory()) {
            if (file !== '.git' && file !== 'node_modules' && file !== '.next') {
                processFiles(fp);
            }
        } else if (fp.endsWith('.html') || fp.endsWith('.js') || fp.endsWith('.json') || fp.endsWith('.txt') || fp.endsWith('.tsx') || fp.endsWith('.ts')) {
            let content = fs.readFileSync(fp, 'utf8');
            let original = content;
            
            // Revert floating CA box in HTML
            if (fp.endsWith('.html') && content.includes(injectionSnippet)) {
                // Find the <script> block we injected and remove it
                const scriptStart = content.lastIndexOf('<script>\nsetInterval(() => {\n    let caBox = document.getElementById(\'floating-ca-box\');');
                if (scriptStart !== -1) {
                    content = content.substring(0, scriptStart) + '</body>';
                }
            }
            
            // Replace "0x2fad38ff3e8451c8cc4698325be81785dae8f7d5" with the actual CA
            content = content.replace(/0x2fad38ff3e8451c8cc4698325be81785dae8f7d5/gi, '0x2fad38ff3e8451c8cc4698325be81785dae8f7d5');
            
            if (content !== original) {
                fs.writeFileSync(fp, content);
                console.log('Updated CA in', fp);
            }
        }
    }
}
processFiles('.');
console.log('Done.');
