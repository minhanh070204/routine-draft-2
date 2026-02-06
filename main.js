document.addEventListener('DOMContentLoaded', () => {

    // --- STATE MANAGEMENT ---
    let currentState = {
        points: 1264,
        rank: 'Bạc',
        nextRankPoints: 36, // Points needed for next rank
        missions: {
            game: false,
            tryon: false,
            buy: false
        }
    };

    // --- DOM ELEMENTS ---
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view-section');
    const welcomeScreen = document.getElementById('welcome-screen');
    const exploreBtn = document.getElementById('btn-explore');
    const toast = document.getElementById('toast');
    const pointDisplay = document.querySelectorAll('.user-points-display'); // Class for multiple point displays

    // --- INITIALIZATION ---
    function init() {
        updatePointDisplays();
        setupNavigation();
        setupWelcomeScreen();
        setupProductTabs();
        setupMissions();
    }

    // --- 1. NAVIGATION & ROUTING ---
    function setupWelcomeScreen() {
        if (exploreBtn) {
            exploreBtn.addEventListener('click', () => {
                welcomeScreen.style.opacity = '0';
                setTimeout(() => {
                    welcomeScreen.classList.add('hidden');
                    switchTab('home');
                }, 500);
            });
        }
    }

    function setupNavigation() {
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = item.getAttribute('href').replace('#', '');
                switchTab(targetId);
            });
        });
    }

    window.switchTab = (tabId) => {
        // Handle specific logic
        if (tabId === 'collections') {
            tabId = 'products';
            setTimeout(() => switchProductCategory('collection'), 100);
        }

        // Hide all views
        views.forEach(view => {
            view.classList.add('hidden');
        });

        // Don't hide Reward Center if it's active unless explicitly told
        if (tabId !== 'reward-center') {
            document.querySelectorAll('.fullscreen-view:not(#view-reward-center)').forEach(v => v.classList.remove('active'));
        }


        // Show target view
        const targetView = document.getElementById(`view-${tabId}`);
        if (targetView) targetView.classList.remove('hidden');

        // Update Bottom Nav Active State
        navItems.forEach(nav => {
            nav.classList.remove('active');
            if (nav.getAttribute('href') === `#${tabId}`) {
                nav.classList.add('active');
            }
        });

        window.scrollTo(0, 0);
    };

    window.openFullscreen = (id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add('active');
    };

    window.closeFullscreen = (id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('active');
    };

    // --- 2. PRODUCT TABS ---
    window.switchProductCategory = (category) => {
        // Update Tabs
        document.querySelectorAll('.cat-tab').forEach(t => {
            t.classList.remove('active');
            if (t.dataset.cat === category) t.classList.add('active');
        });

        // Hide all product lists
        document.querySelectorAll('.product-list-container').forEach(c => c.classList.add('hidden'));

        // Show selected
        const selectedContainer = document.getElementById(`prod-${category}`);
        if (selectedContainer) selectedContainer.classList.remove('hidden');
    };

    function setupProductTabs() {
        // Default to Men logic or whatever is first
    }

    // --- 3. LOYALTY & MISSIONS ---
    function updatePointDisplays() {
        pointDisplay.forEach(el => {
            el.innerText = currentState.points.toLocaleString('vi-VN');
        });

        // Update Progress Bar if exists
        const progressFill = document.querySelector('.loyalty-progress-fill');
        if (progressFill) {
            // Simplified logic: assume 2000 is max for current tier visually
            const p = Math.min((currentState.points / 2000) * 100, 100);
            progressFill.style.width = `${p}%`;
        }
    }

    window.completeMission = (type) => {
        if (currentState.missions[type]) return; // Already done

        currentState.missions[type] = true;

        let points = 0;
        if (type === 'game') points = 20;
        if (type === 'tryon') points = 30;
        if (type === 'buy') points = 100;

        addPoints(points);

        // Visual Update for Activities Tab
        if (type === 'game') {
            const container = document.getElementById('primary-mission-container');
            const history = document.getElementById('secondary-tasks-list');
            if (container) container.classList.add('hidden');
            if (history) history.classList.remove('hidden');
        }
    };

    function addPoints(pts) {
        currentState.points += pts;
        updatePointDisplays();
        showToast(`Congrats! +${pts} Points`);
    }

    function showToast(msg) {
        if (!toast) return;
        toast.querySelector('span:last-child').innerText = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }

    function setupMissions() {
        // Check current state and mark checkboxes
    }

    // --- 4. GAMES ---
    window.finishGame = (gameType) => {
        // 1. Mark Game Mission Done
        completeMission('game');

        // 2. Add Points for the game itself
        let pts = 0;
        if (gameType === 'tryon') {
            pts = 30;
            completeMission('tryon');
        } else if (gameType === 'mix') {
            pts = 20;
        } else if (gameType === 'wheel') {
            pts = Math.floor(Math.random() * 50) + 10;
        }

        // Points already added by completeMission for tryon if applicable, 
        // but let's handle game rewards separately if needed.
        // For simplicity: Minigame reward popup -> Reward Center

        const popup = document.getElementById('reward-popup');
        const pointsText = popup.querySelector('.reward-points-text');
        pointsText.innerText = `+${pts} điểm`;
        if (popup) popup.classList.add('active');

        addPoints(pts);
    };

    window.hideReward = () => {
        const popup = document.getElementById('reward-popup');
        if (popup) popup.classList.remove('active');

        // After closing the generic reward popup, show the progressive Reward Center
        openFullscreen('view-reward-center');
    };

    // --- 5. STORE LOCATOR MOCK ---
    window.searchStore = () => {
        const input = document.getElementById('store-search-input').value;
        const results = document.getElementById('store-results');

        if (input.length > 0) {
            // Simulated loading then result
            results.innerHTML = '<p class="text-center text-xs text-gray">Đang tìm...</p>';
            setTimeout(() => {
                results.innerHTML = `
                    <div class="card p-4 border mb-2" onclick="openFullscreen('view-store-booking')">
                        <h4 class="font-bold text-sm">Routine Aeon Mall</h4>
                        <p class="text-xs text-gray">Tầng 2, Aeon Mall Hà Đông</p>
                        <p class="text-xs text-green-600 mt-1">Cách bạn 2.5km</p>
                    </div>
                `;
            }, 800);
        }
    };

    window.confirmBooking = () => {
        alert('Đặt lịch thành công! Chúng tôi chờ đón bạn.');
        closeFullscreen('view-store-booking');
        closeFullscreen('view-store-finder');
    }


    // Run Init
    init();

});
