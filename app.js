// Product Data
const products = [
    {
        id: 1,
        name: "Special Offers",
        description: "Save big with limited time offers, available now for your device",
        tags: [],
        image: null,
        logoText: "Special Offers",
        bgColor: "linear-gradient(135deg, #1a365d 0%, #2c5282 100%)",
        textColor: "#ffffff",
        special: true
    },
    {
        id: 2,
        name: "Microsoft",
        description: "Microsoft products are a comprehensive suite of software and services designed to enhance productivity, creativity, and communication. They...",
        tags: ["Productivity"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/512px-Microsoft_logo.svg.png",
        bgColor: "#ffffff",
        logoText: "Microsoft 365"
    },
    {
        id: 3,
        name: "Norton",
        description: "Cybersecurity solutions that protect against malware, online threats, and identity theft.",
        tags: ["Privacy", "Security", "Gamer"],
        moreTags: 3,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Norton_Internet_Security_logo.svg/1200px-Norton_Internet_Security_logo.svg.png",
        bgColor: "#ffcc00",
        hasCheckmark: true
    },
    {
        id: 4,
        name: "Dropbox",
        description: "Dropbox brings everything—traditional files, cloud content, and web shortcuts—together in one place.",
        tags: ["Storage"],
        image: null,
        logoText: "Lenovo | Dropbox\nCloud Storage",
        bgColor: "#ffffff",
        textColor: "#1a1a1a"
    },
    {
        id: 5,
        name: "McAfee",
        description: "Lenovo recommends McAfee - Comprehensive protection for your identity, privacy, devices and life online.",
        tags: ["Security", "Privacy", "Antivirus"],
        moreTags: 1,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/McAfee_logo_%282017%29.svg/1200px-McAfee_logo_%282017%29.svg.png",
        bgColor: "#c41230"
    },
    {
        id: 6,
        name: "Liner",
        description: "AI search engine for academic research - explore concepts, find academic papers, get citations.",
        tags: ["Productivity", "Research"],
        image: null,
        logoText: "🔍 AI for Research\n✏️ Liner",
        bgColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        textColor: "#ffffff"
    },
    {
        id: 7,
        name: "CyberLink",
        description: "Award-Winning Video Editing, Photo Editing & Multimedia Software.",
        tags: ["Video Editing", "Photo Editing", "DVD"],
        image: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c6/CyberLink_logo.svg/1200px-CyberLink_logo.svg.png",
        bgColor: "#1a1a1a"
    },
    {
        id: 8,
        name: "iolo",
        description: "iolo, a Lenovo recommended partner, creates award-winning software that repairs, optimizes, and protects computers—maximizing speed...",
        tags: [],
        image: null,
        logoText: "iolo",
        bgColor: "#ffffff",
        textColor: "#333",
        customLogo: true
    },
    {
        id: 9,
        name: "Foxit",
        description: "Powerful desktop PDF solutions to create and edit PDF documents and integrated with Foxit eSign.",
        tags: ["Productivity"],
        image: null,
        logoText: "foxit",
        bgColor: "#ffffff",
        textColor: "#e94e1b",
        italic: true
    },
    {
        id: 10,
        name: "Absolute Security",
        description: "Absolute keeps you connected and in control of your data and device.",
        tags: ["Anti-Th...", "Securi...", "Location Tracki..."],
        image: "https://companieslogo.com/img/orig/ABST-9eb71c37.png",
        bgColor: "#1a1a1a"
    },
    {
        id: 11,
        name: "Stardock",
        description: "Customize and enhance your Windows experience with powerful desktop tools.",
        tags: ["Customization", "Desktop"],
        image: null,
        logoText: "✨ Stardock",
        bgColor: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        textColor: "#ffffff"
    },
    {
        id: 12,
        name: "fuboTV",
        description: "Live TV streaming service with sports, news, and entertainment channels.",
        tags: ["Streaming", "Sports", "Entertainment"],
        image: null,
        logoText: "fubo TV",
        bgColor: "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
        textColor: "#ffffff"
    },
    {
        id: 13,
        name: "Google Workspace",
        description: "Business apps for collaboration - Gmail, Docs, Drive, Calendar, Meet and more.",
        tags: ["Productivity", "Collaboration"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png",
        bgColor: "#ffffff"
    },
    {
        id: 14,
        name: "Opera",
        description: "Fast, secure browser with built-in ad blocker, VPN, and AI assistant.",
        tags: ["Browser", "Privacy"],
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Opera_2015_icon.svg/1200px-Opera_2015_icon.svg.png",
        bgColor: "#ffffff"
    }
];

// Render products
function renderProducts() {
    const grid = document.getElementById('productGrid');
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = `product-card${product.special ? ' special-offers' : ''}`;
        
        // Build image section
        let imageContent = '';
        if (product.image) {
            imageContent = `<img src="${product.image}" alt="${product.name}">`;
        } else if (product.logoText) {
            const lines = product.logoText.split('\n');
            imageContent = lines.map(line => `<div>${line}</div>`).join('');
        }
        
        // Build tags
        let tagsHTML = '';
        if (product.tags && product.tags.length > 0) {
            tagsHTML = product.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
            if (product.moreTags) {
                tagsHTML += `<span class="tag more">+${product.moreTags}</span>`;
            }
        }
        
        // Build background style
        let bgStyle = '';
        if (product.bgColor) {
            if (product.bgColor.includes('gradient')) {
                bgStyle = `background: ${product.bgColor};`;
            } else {
                bgStyle = `background-color: ${product.bgColor};`;
            }
        }
        
        let textStyle = '';
        if (product.textColor) {
            textStyle = `color: ${product.textColor};`;
        }
        
        card.innerHTML = `
            <div class="product-image" style="${bgStyle} ${textStyle}">
                ${product.image ? 
                    `<img src="${product.image}" alt="${product.name}">` : 
                    `<div class="logo-text" style="${product.italic ? 'font-style: italic;' : ''}">${product.logoText || product.name}</div>`
                }
            </div>
            <div class="product-info">
                ${tagsHTML ? `<div class="product-tags">${tagsHTML}</div>` : ''}
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
            </div>
        `;
        
        card.addEventListener('click', () => {
            // Navigate to product detail (placeholder)
            console.log('Clicked:', product.name);
        });
        
        grid.appendChild(card);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
