const fs = require('fs');
const file = 'index.html';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/(<a[^>]*data-nav-solution=[^>]*>[\s\S]*?<\/svg>)\s*([^<]+)<\/a>/gi, (match, p1, p2) => {
    return `${p1} <span class="mega-text">${p2.trim()}</span></a>`;
});

fs.writeFileSync(file, content);
console.log('Update complete');
