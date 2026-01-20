// ===========================
// PRODUCTS DATA - Real 4D-BONDE Components
// ===========================

const products = [
    {
        id: 1,
        name: "4D-BONDE Socket (Complete Starter Kit)",
        nameVi: "Bộ Socket 4D-BONDE (Bộ Khởp Khởi Đầu)",
        price: 75,
        image: "assets/product-basic.png",
        badge: "Starter Kit",
        badgeVi: "Bộ Khởi Đầu",
        description: "Custom-fitted socket connecting to your residual limb. Includes one tool of your choice. Designed using 3D printing and laser cutting technology.",
        descriptionVi: "Socket được thiết kế riêng cho mỏm cụt tay. Bao gồm 1 công cụ tùy chọn. Sử dụng công nghệ in 3D và cắt laser.",
        features: [
            "Custom-sized for perfect fit",
            "Includes 1 interchangeable tool",
            "Lightweight & compact design",
            "1/6 the price of electronic prosthetics",
            "Made in Vietnam"
        ],
        featuresVi: [
            "Kích thước tùy chỉnh vừa vặn",
            "Bao gồm 1 công cụ thay đổi",
            "Thiết kế nhẹ và gọn",
            "Giá chỉ bằng 1/6 tay giả điện tử",
            "Sản xuất tại Việt Nam"
        ]
    },
    {
        id: 2,
        name: "Daily Living Tool Set",
        nameVi: "Bộ Công Cụ Sinh Hoạt Hàng Ngày",
        price: 35,
        image: "assets/product-advanced.png",
        badge: "Most Popular",
        badgeVi: "Phổ Biến Nhất",
        description: "Essential tools for daily activities. Includes small handle tool for eating utensils, toothbrush, razor, and comb.",
        descriptionVi: "Công cụ thiết yếu cho sinh hoạt hàng ngày. Bao gồm tool cán nhỏ cho muỗng nĩa, bàn chải, dao cạo râu, lược.",
        features: [
            "For spoons, forks, knives",
            "Toothbrush & razor compatible",
            "Easy snap-on attachment",
            "Durable plastic construction",
            "Perfect for self-care tasks"
        ],
        featuresVi: [
            "Cho muỗng, nĩa, dao",
            "Tương thích bàn chải & dao cạo",
            "Dễ dàng lắp ghép",
            "Chất liệu nhựa bền chắc",
            "Hoàn hảo cho chăm sóc bản thân"
        ]
    },
    {
        id: 3,
        name: "Cooking & Kitchen Tool Set",
        nameVi: "Bộ Công Cụ Nấu Ăn",
        price: 45,
        image: "assets/product-basic.png",
        badge: "Independence",
        badgeVi: "Độc Lập",
        description: "Large handle tool for cooking tasks. Hold knives, pans, spatulas, and cooking utensils with confidence.",
        descriptionVi: "Tool cán lớn phục vụ nấu ăn. Cầm dao, chảo, vá và các dụng cụ nấu ăn một cách tự tin.",
        features: [
            "For knives, pans, spatulas",
            "Heat-resistant materials",
            "Secure grip for safety",
            "Enables independent cooking",
            "Compatible with 4D-BONDE socket"
        ],
        featuresVi: [
            "Cho dao, chảo, vá",
            "Chất liệu chịu nhiệt",
            "Cầm nắm chắc chắn an toàn",
            "Nấu ăn độc lập",
            "Tương thích với socket 4D-BONDE"
        ]
    },
    {
        id: 4,
        name: "Cylindrical Grip Tool",
        nameVi: "Công Cụ Cầm Nắm Hình Trụ",
        price: 55,
        image: "assets/product-advanced.png",
        badge: "Hydration",
        badgeVi: "Uống Nước",
        description: "Specialized tool for holding bottles, glasses, and cylindrical objects. Stay hydrated and independent.",
        descriptionVi: "Công cụ chuyên dụng để cầm bình, ly và các vật hình trụ. Giữ sức khỏe và độc lập.",
        features: [
            "For water bottles & glasses",
            "Adjustable grip size",
            "Non-slip surface",
            "Perfect for drinks & bottles",
            "Lightweight design"
        ],
        featuresVi: [
            "Cho bình nước & ly",
            "Kích thước cầm nắm điều chỉnh",
            "Bề mặt chống trượt",
            "Hoàn hảo cho đồ uống",
            "Thiết kế nhẹ"
        ]
    }
];

// ===========================
// TRANSLATIONS
// ===========================

const translations = {
    en: {
        // Navigation
        navHome: "Home",
        navMission: "Our Mission",
        navProducts: "Products",
        navInnovation: "Innovation",
        navStories: "Stories",
        navSupport: "Support",

        // Hero
        heroTitle1: "For Disabilities",
        heroTitle2: "For Diversity",
        heroSubtitle: "Multi-functional prosthetic joint system designed with \"Human-Centered Engineering\" – affordable, lightweight, and effective for people with upper limb disabilities",
        btnExplore: "Explore Products",
        btnSupport: "Support Our Mission",
        statLabel1: "People in Vietnam with Upper Limb Disabilities",
        statLabel2: "Community Members",
        statLabel3: "Prosthetics Delivered",

        // Mission
        missionTitle: "Our Mission",
        missionSubtitle: "Breaking barriers through accessible prosthetic technology",
        mission1Title: "Accessibility",
        mission1Desc: "Making advanced prosthetic technology affordable and accessible to everyone who needs it, regardless of economic status.",
        mission2Title: "Innovation",
        mission2Desc: "Pioneering 4D prosthetic technology with customizable fitting, intelligent sensors, and natural movement.",
        mission3Title: "Compassion",
        mission3Desc: "Driven by compassion to restore independence and dignity to individuals facing physical challenges.",

        // Products
        productsTitle: "4D-BONDE System",
        productsSubtitle: "Custom socket + interchangeable tools for every daily need",
        btnAddToCart: "Add to Cart",
        btnLearnMore: "Learn More",

        // Innovation
        innovationTitle: "4D Technology",
        innovationSubtitle: "The future of prosthetic innovation",
        feature1Title: "Custom Fitting",
        feature1Desc: "3D scanning and 4D modeling ensure perfect fit and comfort for each individual user.",
        feature2Title: "Intelligent Sensors",
        feature2Desc: "Advanced sensors detect muscle signals for intuitive, natural movement control.",
        feature3Title: "Lightweight Design",
        feature3Desc: "Carbon fiber construction provides strength without sacrificing comfort or mobility.",
        feature4Title: "Adaptive Learning",
        feature4Desc: "AI-powered system learns user patterns to optimize performance over time.",

        // Testimonials
        testimonialsTitle: "Stories of Hope",
        testimonialsSubtitle: "Real people, real transformations",

        // Donation
        donateTitle: "Support Our Mission",
        donateSubtitle: "Your contribution changes lives",
        donateInfoTitle: "Make a Difference",
        donateInfoText: "Every donation helps us provide life-changing prosthetic technology to individuals who couldn't otherwise afford it.",
        impact1: "Provides one daily living tool set",
        impact2: "Covers complete socket + tool starter kit",
        impact3: "Funds full 4D-BONDE system for one person",
        impact4: "Community members in Vietnam",
        impact5: "Mainstream media coverage",
        impact6: "2nd Place - Accessibility Design | 1st Place - Assistive Tech 2024",
        labelCustomAmount: "Custom Amount",
        placeholderAmount: "Enter custom amount",
        labelName: "Name",
        placeholderName: "Your name",
        labelEmail: "Email",
        placeholderEmail: "your.email@example.com",
        btnDonate: "Donate Now",

        // Footer
        footerText: "Empowering lives through innovative prosthetic technology and compassionate care.",
        footerQuickLinks: "Quick Links",
        footerContact: "Contact",
        footerCopyright: "© 2025 4D-BONDE. All rights reserved. | VSIC 2025 Competition Entry",

        // Cart
        cartTitle: "Shopping Cart",
        cartEmpty: "Your cart is empty",
        cartTotal: "Total:",
        btnCheckout: "Proceed to Checkout",
        btnRemove: "Remove",

        // Notifications
        notifAddedToCart: "added to cart!",
        notifThankDonation: "Thank you for your",
        notifDonation: "donation! Together we're changing lives. ❤️",
        notifThankOrder: "Thank you for your order! Total:",
        notifContact: "We'll contact you soon to finalize delivery.",
        notifEmptyCart: "Your cart is empty!"
    },
    vi: {
        // Navigation
        navHome: "Trang Chủ",
        navMission: "Sứ Mệnh",
        navProducts: "Sản Phẩm",
        navInnovation: "Công Nghệ",
        navStories: "Câu Chuyện",
        navSupport: "Hỗ Trợ",

        // Hero
        heroTitle1: "Vì Người Khuyết Tật",
        heroTitle2: "Vì Sự Đa Dạng",
        heroSubtitle: "Hệ thống khớp giả đa năng được thiết kế theo triết lý \"Kỹ Thuật Vị Nhân Sinh\" – giá cả phải chăng, trọng lượng nhẹ và hiệu quả cho người khuyết tật chi trên",
        btnExplore: "Khám Phá Sản Phẩm",
        btnSupport: "Hỗ Trợ Chúng Tôi",
        statLabel1: "Người Khuyết Tật Chi Trên Tại Việt Nam",
        statLabel2: "Thành Viên Cộng Đồng",
        statLabel3: "Tay Giả Đã Giao",

        // Mission
        missionTitle: "Sứ Mệnh Của Chúng Tôi",
        missionSubtitle: "Phá vỡ rào cản thông qua công nghệ tay giả dễ tiếp cận",
        mission1Title: "Dễ Tiếp Cận",
        mission1Desc: "Làm cho công nghệ tay giả tiên tiến trở nên phải chăng và dễ tiếp cận với mọi người cần đến, bất kể tình trạng kinh tế.",
        mission2Title: "Đổi Mới",
        mission2Desc: "Tiên phong công nghệ tay giả 4D với khả năng tùy chỉnh, cảm biến thông minh và chuyển động tự nhiên.",
        mission3Title: "Trắc Ẩn",
        mission3Desc: "Thúc đẩy bởi lòng trắc ẩn để phục hồi sự độc lập và phẩm giá cho những người đối mặt với thử thách vật lý.",

        // Products
        productsTitle: "Hệ Thống 4D-BONDE",
        productsSubtitle: "Socket tùy chỉnh + công cụ thay đổi cho mọi nhu cầu hàng ngày",
        btnAddToCart: "Thêm Vào Giỏ",
        btnLearnMore: "Tìm Hiểu Thêm",

        // Innovation
        innovationTitle: "Công Nghệ 4D",
        innovationSubtitle: "Tương lai của đổi mới tay giả",
        feature1Title: "Lắp Đặt Tùy Chỉnh",
        feature1Desc: "Quét 3D và mô hình hóa 4D đảm bảo độ vừa vặn và thoải mái hoàn hảo cho từng người dùng.",
        feature2Title: "Cảm Biến Thông Minh",
        feature2Desc: "Cảm biến tiên tiến phát hiện tín hiệu cơ để kiểm soát chuyển động trực quan, tự nhiên.",
        feature3Title: "Thiết Kế Nhẹ",
        feature3Desc: "Cấu trúc sợi carbon cung cấp sức mạnh mà không hy sinh sự thoải mái hoặc khả năng vận động.",
        feature4Title: "Học Thích Ứng",
        feature4Desc: "Hệ thống được hỗ trợ AI học các mẫu người dùng để tối ưu hóa hiệu suất theo thời gian.",

        // Testimonials
        testimonialsTitle: "Câu Chuyện Hy Vọng",
        testimonialsSubtitle: "Con người thật, sự thay đổi thật",

        // Donation
        donateTitle: "Hỗ Trợ Sứ Mệnh Của Chúng Tôi",
        donateSubtitle: "Đóng góp của bạn thay đổi cuộc sống",
        donateInfoTitle: "Tạo Sự Khác Biệt",
        donateInfoText: "Mỗi khoản đóng góp giúp chúng tôi cung cấp công nghệ tay giả thay đổi cuộc đời cho những người không đủ khả năng chi trả.",
        impact1: "Cung cấp một bộ công cụ sinh hoạt hàng ngày",
        impact2: "Bao gồm socket đầy đủ + bộ công cụ khởi đầu",
        impact3: "Tài trợ toàn bộ hệ thống 4D-BONDE cho một người",
        impact4: "Thành viên cộng đồng tại Việt Nam",
        impact5: "Truyền thông báo chí chính thống",
        impact6: "Á Quân - Thiết Kế Tiếp Cận | Quán Quân - Công Nghệ Hỗ Trợ 2024",
        labelCustomAmount: "Số Tiền Tùy Chỉnh",
        placeholderAmount: "Nhập số tiền tùy chỉnh",
        labelName: "Tên",
        placeholderName: "Tên của bạn",
        labelEmail: "Email",
        placeholderEmail: "email.cua.ban@example.com",
        btnDonate: "Ủng Hộ Ngay",

        // Footer
        footerText: "Trao quyền cho cuộc sống thông qua công nghệ tay giả sáng tạo và chăm sóc đầy trắc ẩn.",
        footerQuickLinks: "Liên Kết Nhanh",
        footerContact: "Liên Hệ",
        footerCopyright: "© 2025 4D-BONDE. Bảo lưu mọi quyền. | Cuộc thi VSIC 2025",

        // Cart
        cartTitle: "Giỏ Hàng",
        cartEmpty: "Giỏ hàng của bạn trống",
        cartTotal: "Tổng cộng:",
        btnCheckout: "Thanh Toán",
        btnRemove: "Xóa",

        // Notifications
        notifAddedToCart: "đã thêm vào giỏ hàng!",
        notifThankDonation: "Cảm ơn bạn đã ủng hộ",
        notifDonation: "Cùng nhau chúng ta thay đổi cuộc sống. ❤️",
        notifThankOrder: "Cảm ơn đơn hàng của bạn! Tổng:",
        notifContact: "Chúng tôi sẽ liên hệ sớm để hoàn tất giao hàng.",
        notifEmptyCart: "Giỏ hàng của bạn trống!"
    }
};

// Current language
let currentLang = localStorage.getItem('4d-bonde-lang') || 'en';

// ===========================
// LANGUAGE SWITCHING
// ===========================

function t(key) {
    return translations[currentLang][key] || key;
}

function switchLanguage() {
    currentLang = currentLang === 'en' ? 'vi' : 'en';
    localStorage.setItem('4d-bonde-lang', currentLang);
    document.getElementById('langText').textContent = currentLang.toUpperCase();
    updatePageLanguage();
}

function updatePageLanguage() {
    // Update navigation
    document.querySelectorAll('.nav-link').forEach((link, index) => {
        const keys = ['navHome', 'navMission', 'navProducts', 'navInnovation', 'navStories', 'navSupport'];
        link.textContent = t(keys[index]);
    });

    // Update hero
    const titleLines = document.querySelectorAll('.title-line');
    titleLines[0].textContent = t('heroTitle1');
    titleLines[1].textContent = t('heroTitle2');
    document.querySelector('.hero-subtitle').textContent = t('heroSubtitle');
    document.querySelectorAll('.hero-cta .btn')[0].textContent = t('btnExplore');
    document.querySelectorAll('.hero-cta .btn')[1].textContent = t('btnSupport');

    const statLabels = document.querySelectorAll('.stat-label');
    statLabels[0].textContent = t('statLabel1');
    statLabels[1].textContent = t('statLabel2');
    statLabels[2].textContent = t('statLabel3');

    // Update mission section
    document.querySelector('#mission .section-title').textContent = t('missionTitle');
    document.querySelector('#mission .section-subtitle').textContent = t('missionSubtitle');

    const missionTitles = document.querySelectorAll('.mission-title');
    const missionDescs = document.querySelectorAll('.mission-description');
    missionTitles[0].textContent = t('mission1Title');
    missionDescs[0].textContent = t('mission1Desc');
    missionTitles[1].textContent = t('mission2Title');
    missionDescs[1].textContent = t('mission2Desc');
    missionTitles[2].textContent = t('mission3Title');
    missionDescs[2].textContent = t('mission3Desc');

    // Update products section
    document.querySelector('#products .section-title').textContent = t('productsTitle');
    document.querySelector('#products .section-subtitle').textContent = t('productsSubtitle');
    renderProducts();

    // Update innovation section
    document.querySelector('#innovation .section-title').textContent = t('innovationTitle');
    document.querySelector('#innovation .section-subtitle').textContent = t('innovationSubtitle');

    const featureTitles = document.querySelectorAll('.feature-title');
    const featureDescs = document.querySelectorAll('.feature-description');
    featureTitles[0].textContent = t('feature1Title');
    featureDescs[0].textContent = t('feature1Desc');
    featureTitles[1].textContent = t('feature2Title');
    featureDescs[1].textContent = t('feature2Desc');
    featureTitles[2].textContent = t('feature3Title');
    featureDescs[2].textContent = t('feature3Desc');
    featureTitles[3].textContent = t('feature4Title');
    featureDescs[3].textContent = t('feature4Desc');

    // Update testimonials
    document.querySelector('#testimonials .section-title').textContent = t('testimonialsTitle');
    document.querySelector('#testimonials .section-subtitle').textContent = t('testimonialsSubtitle');

    // Update donation section
    document.querySelector('#donate .section-title').textContent = t('donateTitle');
    document.querySelector('#donate .section-subtitle').textContent = t('donateSubtitle');
    document.querySelector('.donate-info-title').textContent = t('donateInfoTitle');
    document.querySelector('.donate-info-text').textContent = t('donateInfoText');

    const impactDescs = document.querySelectorAll('.impact-description');
    impactDescs[0].textContent = t('impact1');
    impactDescs[1].textContent = t('impact2');
    impactDescs[2].textContent = t('impact3');
    impactDescs[3].textContent = t('impact4');
    impactDescs[4].textContent = t('impact5');
    impactDescs[5].textContent = t('impact6');

    document.querySelector('label[for="customAmount"]').textContent = t('labelCustomAmount');
    document.getElementById('customAmount').placeholder = t('placeholderAmount');
    document.querySelector('label[for="donorName"]').textContent = t('labelName');
    document.getElementById('donorName').placeholder = t('placeholderName');
    document.querySelector('label[for="donorEmail"]').textContent = t('labelEmail');
    document.getElementById('donorEmail').placeholder = t('placeholderEmail');
    document.querySelector('#donationForm .btn-primary').textContent = t('btnDonate');

    // Update footer
    document.querySelector('.footer-text').textContent = t('footerText');
    document.querySelectorAll('.footer-heading')[0].textContent = t('footerQuickLinks');
    document.querySelectorAll('.footer-heading')[1].textContent = t('footerContact');
    document.querySelector('.footer-bottom p').innerHTML = t('footerCopyright');

    // Update cart
    document.querySelector('.cart-title').textContent = t('cartTitle');
    document.querySelector('.total-label').textContent = t('cartTotal');
    document.getElementById('checkoutBtn').textContent = t('btnCheckout');
    updateCartUI();
}

// Initialize language button
document.getElementById('langBtn').addEventListener('click', switchLanguage);
document.getElementById('langText').textContent = currentLang.toUpperCase();


// ===========================
// CART STATE MANAGEMENT
// ===========================

let cart = JSON.parse(localStorage.getItem('4d-bonde-cart')) || [];

function saveCart() {
    localStorage.setItem('4d-bonde-cart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toLocaleString()}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="cart-item-quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toLocaleString()}`;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();

    // Show cart sidebar
    document.getElementById('cartSidebar').classList.add('active');

    // Success feedback
    showNotification(`${product.name} added to cart!`);
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #06D6A0 0%, #00B4D8 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.16);
        z-index: 4000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ===========================
// PRODUCTS RENDERING
// ===========================

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = products.map(product => {
        const name = currentLang === 'vi' ? (product.nameVi || product.name) : product.name;
        const badge = currentLang === 'vi' ? (product.badgeVi || product.badge) : product.badge;
        const description = currentLang === 'vi' ? (product.descriptionVi || product.description) : product.description;
        const features = currentLang === 'vi' ? (product.featuresVi || product.features) : product.features;

        return `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${name}" class="product-image">
                <span class="product-badge">${badge}</span>
            </div>
            <div class="product-content">
                <h3 class="product-title">${name}</h3>
                <p class="product-description">${description}</p>
                <div class="product-features">
                    ${features.slice(0, 3).map(feature => `
                        <div class="product-feature">${feature}</div>
                    `).join('')}
                </div>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toLocaleString()}</span>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                        ${t('btnAddToCart')}
                    </button>
                </div>
            </div>
        </div>
    `}).join('');
}

// ===========================
// PRODUCT MODAL
// ===========================

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start;">
            <div>
                <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 12px;">
            </div>
            <div>
                <div style="background: linear-gradient(135deg, #FB8500 0%, #FFB347 100%); color: white; display: inline-block; padding: 0.5rem 1rem; border-radius: 8px; font-size: 0.875rem; font-weight: 600; margin-bottom: 1rem;">
                    ${product.badge}
                </div>
                <h2 style="font-family: 'Outfit', sans-serif; font-size: 2rem; font-weight: 700; color: #0A2463; margin-bottom: 1rem;">
                    ${product.name}
                </h2>
                <p style="font-size: 1.125rem; line-height: 1.8; color: #495057; margin-bottom: 1.5rem;">
                    ${product.description}
                </p>
                <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.25rem; font-weight: 600; color: #0A2463; margin-bottom: 1rem;">
                    Features:
                </h3>
                <div style="display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 2rem;">
                    ${product.features.map(feature => `
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                            <div style="width: 24px; height: 24px; background: #06D6A0; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.875rem; font-weight: 700;">✓</div>
                            <span style="color: #495057;">${feature}</span>
                        </div>
                    `).join('')}
                </div>
                <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 1.5rem; border-top: 2px solid #E9ECEF;">
                    <span style="font-family: 'Outfit', sans-serif; font-size: 2.5rem; font-weight: 700; color: #0A2463;">
                        $${product.price.toLocaleString()}
                    </span>
                    <button onclick="addToCart(${product.id}); closeProductModal();" style="padding: 1rem 2rem; background: linear-gradient(135deg, #FB8500 0%, #FFB347 100%); color: white; border: none; border-radius: 12px; font-weight: 600; font-size: 1rem; cursor: pointer; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12); transition: 0.3s ease;">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

// ===========================
// NAVIGATION
// ===========================

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Cart sidebar toggle
document.getElementById('cartBtn').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.add('active');
});

document.getElementById('cartClose').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.remove('active');
});

// Close modal
document.getElementById('modalClose').addEventListener('click', closeProductModal);

document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target.id === 'productModal') {
        closeProductModal();
    }
});

// ===========================
// TESTIMONIALS SLIDER
// ===========================

let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.toggle('active', i === index);
    });
}

document.getElementById('nextTestimonial').addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
});

document.getElementById('prevTestimonial').addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
});

// Auto-advance testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// ===========================
// STATS COUNTER ANIMATION
// ===========================

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Intersection Observer for stat counters
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.textContent === '0') {
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(stat => {
    statObserver.observe(stat);
});

// ===========================
// DONATION FORM
// ===========================

const donationBtns = document.querySelectorAll('.donation-btn');
const customAmountInput = document.getElementById('customAmount');

donationBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        donationBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        customAmountInput.value = '';
    });
});

customAmountInput.addEventListener('input', () => {
    donationBtns.forEach(b => b.classList.remove('active'));
});

document.getElementById('donationForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const activeBtn = document.querySelector('.donation-btn.active');
    const amount = customAmountInput.value || (activeBtn ? activeBtn.getAttribute('data-amount') : '0');
    const name = document.getElementById('donorName').value;
    const email = document.getElementById('donorEmail').value;

    if (amount > 0 && name && email) {
        showNotification(`Thank you for your $${amount} donation! Together we're changing lives. ❤️`);
        e.target.reset();
        donationBtns.forEach(b => b.classList.remove('active'));
    }
});

// ===========================
// CHECKOUT
// ===========================

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsList = cart.map(item => `${item.name} (x${item.quantity})`).join(', ');

    showNotification(`Thank you for your order! Total: $${total.toLocaleString()}. We'll contact you soon to finalize delivery.`);

    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();
    document.getElementById('cartSidebar').classList.remove('active');
});

// ===========================
// SCROLL ANIMATIONS
// ===========================

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Apply scroll animations to sections
document.querySelectorAll('.mission-card, .product-card, .innovation-feature').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    scrollObserver.observe(element);
});

// ===========================
// MOBILE MENU
// ===========================

document.getElementById('menuToggle').addEventListener('click', function () {
    const navMenu = document.getElementById('navMenu');
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

// ===========================
// INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    updatePageLanguage();
});

// Add necessary CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
