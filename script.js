// Kazik Browser - Main Script
class KazikBrowser {
    constructor() {
        this.coins = 1000;
        this.currentGame = null;
        this.gameInstances = {};
        this.init();
    }

    init() {
        this.updateCoinsDisplay();
        this.setupEventListeners();
        this.setupGames();
        this.startBrowsingReward();
    }

    setupEventListeners() {
        // URL navigation
        const goBtn = document.getElementById('go-btn');
        const urlInput = document.getElementById('url-input');
        const browserFrame = document.getElementById('browser-frame');
        
        goBtn.addEventListener('click', () => {
            this.navigateToUrl(urlInput.value);
        });
        
        urlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.navigateToUrl(urlInput.value);
            }
        });
        
        // Use event delegation for game buttons since they might be added dynamically
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('game-btn')) {
                this.openGame(e.target.dataset.game);
            }
        });
    }

    navigateToUrl(url) {
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }
        
        const browserFrame = document.getElementById('browser-frame');
        browserFrame.src = url;
        
        // Add coins for browsing
        this.addCoins(1);
        this.showCoinAnimation();
    }

    startBrowsingReward() {
        // Add coins periodically for browsing
        setInterval(() => {
            if (document.visibilityState === 'visible') {
                this.addCoins(1);
                this.showCoinAnimation();
            }
        }, 30000); // Add 1 coin every 30 seconds
    }

    addCoins(amount) {
        this.coins += amount;
        this.updateCoinsDisplay();
    }

    spendCoins(amount) {
        if (this.coins >= amount) {
            this.coins -= amount;
            this.updateCoinsDisplay();
            return true;
        }
        return false;
    }

    updateCoinsDisplay() {
        document.getElementById('coins-count').textContent = this.coins;
    }

    showCoinAnimation() {
        const coinIcon = document.querySelector('.coin-icon');
        if (!coinIcon) return;
        
        const coinAnim = document.createElement('div');
        coinAnim.className = 'coin-animation';
        coinAnim.textContent = '🪙';
        
        // Get position relative to viewport
        const rect = coinIcon.getBoundingClientRect();
        coinAnim.style.left = (rect.left + window.scrollX) + 'px';
        coinAnim.style.top = (rect.top + window.scrollY) + 'px';
        coinAnim.style.position = 'fixed'; // Use fixed positioning
        document.body.appendChild(coinAnim);
        
        setTimeout(() => {
            if (coinAnim.parentNode) {
                document.body.removeChild(coinAnim);
            }
        }, 1000);
    }

    openGame(gameName) {
        // Hide current game
        if (this.currentGame) {
            const currentGameEl = document.getElementById(`${this.currentGame}-game`);
            if (currentGameEl) {
                currentGameEl.classList.remove('active');
            }
        }
        
        // Show new game
        const gameContent = document.getElementById('game-content');
        gameContent.innerHTML = this.getGameHTML(gameName);
        
        // Initialize game if not already done
        if (!this.gameInstances[gameName]) {
            this.gameInstances[gameName] = this.createGameInstance(gameName);
        }
        
        this.currentGame = gameName;
        this.gameInstances[gameName].init();
    }

    getGameHTML(gameName) {
        switch(gameName) {
            case 'upgrade':
                return this.upgradeGameHTML();
            case 'rocket':
                return this.rocketGameHTML();
            case 'slots':
                return this.slotsGameHTML();
            case 'lottery':
                return this.lotteryGameHTML();
            case 'keno':
                return this.kenoGameHTML();
            case 'mines':
                return this.minesGameHTML();
            case 'dice':
                return this.diceGameHTML();
            case 'crash':
                return this.crashGameHTML();
            default:
                return '<div class="welcome-message"><h3>Game not implemented yet!</h3></div>';
        }
    }

    createGameInstance(gameName) {
        switch(gameName) {
            case 'upgrade':
                return new UpgradeGame();
            case 'rocket':
                return new RocketGame();
            case 'slots':
                return new SlotsGame();
            case 'lottery':
                return new LotteryGame();
            case 'keno':
                return new KenoGame();
            case 'mines':
                return new MinesGame();
            case 'dice':
                return new DiceGame();
            case 'crash':
                return new CrashGame();
            default:
                return null;
        }
    }

    // Game HTML templates
    upgradeGameHTML() {
        return `
            <div class="game-content active" id="upgrade-game">
                <h3 class="game-title">Upgrade Game</h3>
                <div class="bet-controls">
                    <input type="number" class="bet-input" id="upgrade-bet" value="10" min="1">
                    <button class="bet-btn" id="upgrade-spin">SPIN</button>
                </div>
                <div class="upgrade-container">
                    <div class="upgrade-progress">
                        <div class="upgrade-bar" id="upgrade-bar"></div>
                    </div>
                    <div class="current-multiplier" id="upgrade-multiplier">x1.00</div>
                </div>
                <div class="game-display">
                    <div class="result-message" id="upgrade-result"></div>
                </div>
            </div>
        `;
    }

    rocketGameHTML() {
        return `
            <div class="game-content active" id="rocket-game">
                <h3 class="game-title">Rocket Game</h3>
                <div class="bet-controls">
                    <input type="number" class="bet-input" id="rocket-bet" value="10" min="1">
                    <button class="bet-btn" id="rocket-launch">LAUNCH</button>
                </div>
                <div class="rocket-container">
                    <div class="rocket" id="rocket">🚀</div>
                </div>
                <div class="game-display">
                    <div class="result-message" id="rocket-result"></div>
                </div>
            </div>
        `;
    }

    slotsGameHTML() {
        return `
            <div class="game-content active" id="slots-game">
                <h3 class="game-title">Slot Machine</h3>
                <div class="bet-controls">
                    <input type="number" class="bet-input" id="slots-bet" value="10" min="1">
                    <button class="bet-btn" id="slots-spin">SPIN</button>
                </div>
                <div class="slots-container">
                    <div class="slot" id="slot1">🍒</div>
                    <div class="slot" id="slot2">🍋</div>
                    <div class="slot" id="slot3">🍇</div>
                </div>
                <div class="game-display">
                    <div class="result-message" id="slots-result"></div>
                </div>
            </div>
        `;
    }

    lotteryGameHTML() {
        return `
            <div class="game-content active" id="lottery-game">
                <h3 class="game-title">Lottery</h3>
                <div class="bet-controls">
                    <input type="number" class="bet-input" id="lottery-bet" value="10" min="1">
                    <button class="bet-btn" id="lottery-draw">DRAW</button>
                </div>
                <div class="lottery-numbers">
                    <div class="lottery-number">1</div>
                    <div class="lottery-number">2</div>
                    <div class="lottery-number">3</div>
                    <div class="lottery-number">4</div>
                    <div class="lottery-number">5</div>
                </div>
                <div class="game-display">
                    <div class="result-message" id="lottery-result"></div>
                </div>
            </div>
        `;
    }

    kenoGameHTML() {
        return `
            <div class="game-content active" id="keno-game">
                <h3 class="game-title">Keno</h3>
                <div class="bet-controls">
                    <input type="number" class="bet-input" id="keno-bet" value="10" min="1">
                    <button class="bet-btn" id="keno-play">PLAY</button>
                </div>
                <div class="keno-grid" id="keno-grid">
                    ${Array.from({length: 80}, (_, i) => `<button class="keno-number" data-number="${i+1}">${i+1}</button>`).join('')}
                </div>
                <div class="game-display">
                    <div class="result-message" id="keno-result"></div>
                </div>
            </div>
        `;
    }

    minesGameHTML() {
        return `
            <div class="game-content active" id="mines-game">
                <h3 class="game-title">Mines</h3>
                <div class="bet-controls">
                    <input type="number" class="bet-input" id="mines-bet" value="10" min="1">
                    <button class="bet-btn" id="mines-start">START</button>
                </div>
                <div class="mines-grid" id="mines-grid">
                    ${Array.from({length: 25}, (_, i) => `<button class="mine-cell" data-index="${i}">💎</button>`).join('')}
                </div>
                <div class="game-display">
                    <div class="result-message" id="mines-result"></div>
                </div>
            </div>
        `;
    }

    diceGameHTML() {
        return `
            <div class="game-content active" id="dice-game">
                <h3 class="game-title">Dice Game</h3>
                <div class="bet-controls">
                    <input type="number" class="bet-input" id="dice-bet" value="10" min="1">
                    <select id="dice-target">
                        <option value="7">Over 7</option>
                        <option value="6">Under 7</option>
                        <option value="equal">Equal to 7</option>
                    </select>
                </div>
                <div class="dice-container">
                    <div class="dice" id="dice1">🎲</div>
                    <div class="dice" id="dice2">🎲</div>
                </div>
                <div class="game-display">
                    <button class="bet-btn" id="dice-roll">ROLL</button>
                    <div class="result-message" id="dice-result"></div>
                </div>
            </div>
        `;
    }

    crashGameHTML() {
        return `
            <div class="game-content active" id="crash-game">
                <h3 class="game-title">Crash Game</h3>
                <div class="bet-controls">
                    <input type="number" class="bet-input" id="crash-bet" value="10" min="1">
                    <button class="bet-btn" id="crash-start">START</button>
                    <button class="bet-btn" id="crash-cashout" disabled>CASHOUT</button>
                </div>
                <div class="crash-chart" id="crash-chart">
                    <div class="crash-line" id="crash-line"></div>
                </div>
                <div class="game-display">
                    <div class="result-message" id="crash-result"></div>
                    <div id="crash-multiplier">x1.00</div>
                </div>
            </div>
        `;
    }
}

// Game classes
class UpgradeGame {
    init() {
        this.betInput = document.getElementById('upgrade-bet');
        this.spinBtn = document.getElementById('upgrade-spin');
        this.resultDisplay = document.getElementById('upgrade-result');
        this.bar = document.getElementById('upgrade-bar');
        this.multiplierDisplay = document.getElementById('upgrade-multiplier');
        
        this.spinBtn.addEventListener('click', () => this.spin());
    }
    
    spin() {
        const bet = parseInt(this.betInput.value);
        if (isNaN(bet) || bet <= 0) {
            this.showResult('Invalid bet amount!', 'lose');
            return;
        }
        
        if (!kazikBrowser.spendCoins(bet)) {
            this.showResult('Not enough coins!', 'lose');
            return;
        }
        
        // Simulate upgrade animation
        this.bar.style.width = '0%';
        this.multiplierDisplay.textContent = 'x1.00';
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += 2;
            this.bar.style.width = `${progress}%`;
            
            // Random multiplier calculation
            const multiplier = 1 + (progress / 100) * 2;
            this.multiplierDisplay.textContent = `x${multiplier.toFixed(2)}`;
            
            if (progress >= 100) {
                clearInterval(interval);
                // 70% chance to crash before reaching 2x
                if (Math.random() < 0.7) {
                    this.showResult(`Crashed at x${multiplier.toFixed(2)}! Lost ${bet} coins.`, 'lose');
                } else {
                    const winAmount = Math.floor(bet * multiplier);
                    kazikBrowser.addCoins(winAmount);
                    this.showResult(`Won ${winAmount} coins at x${multiplier.toFixed(2)}!`, 'win');
                }
            }
        }, 50);
    }
    
    showResult(message, type) {
        this.resultDisplay.textContent = message;
        this.resultDisplay.className = `result-message ${type}`;
    }
}

class RocketGame {
    init() {
        this.betInput = document.getElementById('rocket-bet');
        this.launchBtn = document.getElementById('rocket-launch');
        this.resultDisplay = document.getElementById('rocket-result');
        this.rocket = document.getElementById('rocket');
        
        this.launchBtn.addEventListener('click', () => this.launch());
    }
    
    launch() {
        const bet = parseInt(this.betInput.value);
        if (isNaN(bet) || bet <= 0) {
            this.showResult('Invalid bet amount!', 'lose');
            return;
        }
        
        if (!kazikBrowser.spendCoins(bet)) {
            this.showResult('Not enough coins!', 'lose');
            return;
        }
        
        // Animate rocket
        this.rocket.classList.add('flying');
        
        // Calculate result after animation
        setTimeout(() => {
            this.rocket.classList.remove('flying');
            
            // 60% chance to lose
            if (Math.random() < 0.6) {
                this.showResult(`Rocket exploded! Lost ${bet} coins.`, 'lose');
            } else {
                const winAmount = Math.floor(bet * (1.5 + Math.random() * 2.5));
                kazikBrowser.addCoins(winAmount);
                this.showResult(`Mission successful! Won ${winAmount} coins.`, 'win');
            }
        }, 2000);
    }
    
    showResult(message, type) {
        this.resultDisplay.textContent = message;
        this.resultDisplay.className = `result-message ${type}`;
    }
}

class SlotsGame {
    init() {
        this.betInput = document.getElementById('slots-bet');
        this.spinBtn = document.getElementById('slots-spin');
        this.resultDisplay = document.getElementById('slots-result');
        this.slot1 = document.getElementById('slot1');
        this.slot2 = document.getElementById('slot2');
        this.slot3 = document.getElementById('slot3');
        
        this.spinBtn.addEventListener('click', () => this.spin());
    }
    
    spin() {
        const bet = parseInt(this.betInput.value);
        if (isNaN(bet) || bet <= 0) {
            this.showResult('Invalid bet amount!', 'lose');
            return;
        }
        
        if (!kazikBrowser.spendCoins(bet)) {
            this.showResult('Not enough coins!', 'lose');
            return;
        }
        
        // Slot symbols
        const symbols = ['🍒', '🍋', '🍇', '🍉', '🍎', '🍓', '🍊', '🔔', '⭐', '7️⃣'];
        
        // Animate slots
        this.animateSlot(this.slot1, symbols);
        this.animateSlot(this.slot2, symbols);
        this.animateSlot(this.slot3, symbols);
        
        setTimeout(() => {
            const sym1 = this.getRandomSymbol(symbols);
            const sym2 = this.getRandomSymbol(symbols);
            const sym3 = this.getRandomSymbol(symbols);
            
            this.slot1.textContent = sym1;
            this.slot2.textContent = sym2;
            this.slot3.textContent = sym3;
            
            if (sym1 === sym2 && sym2 === sym3) {
                // Jackpot!
                const winAmount = bet * 10;
                kazikBrowser.addCoins(winAmount);
                this.showResult(`JACKPOT! Won ${winAmount} coins!`, 'win');
            } else if (sym1 === sym2 || sym2 === sym3 || sym1 === sym3) {
                // Two matching
                const winAmount = bet * 2;
                kazikBrowser.addCoins(winAmount);
                this.showResult(`Two matching! Won ${winAmount} coins!`, 'win');
            } else {
                // Lose
                this.showResult(`No match! Lost ${bet} coins.`, 'lose');
            }
        }, 2000);
    }
    
    animateSlot(slotElement, symbols) {
        let count = 0;
        const interval = setInterval(() => {
            slotElement.textContent = this.getRandomSymbol(symbols);
            count++;
            if (count > 10) {
                clearInterval(interval);
            }
        }, 100);
    }
    
    getRandomSymbol(symbols) {
        return symbols[Math.floor(Math.random() * symbols.length)];
    }
    
    showResult(message, type) {
        this.resultDisplay.textContent = message;
        this.resultDisplay.className = `result-message ${type}`;
    }
}

class LotteryGame {
    init() {
        this.betInput = document.getElementById('lottery-bet');
        this.drawBtn = document.getElementById('lottery-draw');
        this.resultDisplay = document.getElementById('lottery-result');
        
        this.drawBtn.addEventListener('click', () => this.draw());
    }
    
    draw() {
        const bet = parseInt(this.betInput.value);
        if (isNaN(bet) || bet <= 0) {
            this.showResult('Invalid bet amount!', 'lose');
            return;
        }
        
        if (!kazikBrowser.spendCoins(bet)) {
            this.showResult('Not enough coins!', 'lose');
            return;
        }
        
        // Generate 5 random numbers
        const winningNumbers = [];
        while (winningNumbers.length < 5) {
            const num = Math.floor(Math.random() * 50) + 1;
            if (!winningNumbers.includes(num)) {
                winningNumbers.push(num);
            }
        }
        
        // Player gets 5 random numbers too
        const playerNumbers = [];
        while (playerNumbers.length < 5) {
            const num = Math.floor(Math.random() * 50) + 1;
            if (!playerNumbers.includes(num)) {
                playerNumbers.push(num);
            }
        }
        
        // Count matches
        const matches = playerNumbers.filter(num => winningNumbers.includes(num)).length;
        
        // Update display
        const numberElements = document.querySelectorAll('.lottery-number');
        numberElements.forEach((el, i) => {
            el.textContent = winningNumbers[i];
            if (playerNumbers.includes(winningNumbers[i])) {
                el.style.background = '#2ecc71';
            } else {
                el.style.background = '#4361ee';
            }
        });
        
        if (matches === 5) {
            const winAmount = bet * 1000;
            kazikBrowser.addCoins(winAmount);
            this.showResult(`JACKPOT! All 5 numbers matched! Won ${winAmount} coins!`, 'win');
        } else if (matches === 4) {
            const winAmount = bet * 50;
            kazikBrowser.addCoins(winAmount);
            this.showResult(`Excellent! 4 numbers matched! Won ${winAmount} coins!`, 'win');
        } else if (matches === 3) {
            const winAmount = bet * 10;
            kazikBrowser.addCoins(winAmount);
            this.showResult(`Good! 3 numbers matched! Won ${winAmount} coins!`, 'win');
        } else if (matches === 2) {
            const winAmount = bet * 2;
            kazikBrowser.addCoins(winAmount);
            this.showResult(`Not bad! 2 numbers matched! Won ${winAmount} coins!`, 'win');
        } else {
            this.showResult(`No luck! Only ${matches} number(s) matched. Lost ${bet} coins.`, 'lose');
        }
    }
    
    showResult(message, type) {
        this.resultDisplay.textContent = message;
        this.resultDisplay.className = `result-message ${type}`;
    }
}

class KenoGame {
    init() {
        this.betInput = document.getElementById('keno-bet');
        this.playBtn = document.getElementById('keno-play');
        this.resultDisplay = document.getElementById('keno-result');
        this.selectedNumbers = [];
        
        // Add event listeners to numbers
        const numberElements = document.querySelectorAll('.keno-number');
        numberElements.forEach(el => {
            el.addEventListener('click', () => this.selectNumber(el));
        });
        
        this.playBtn.addEventListener('click', () => this.play());
    }
    
    selectNumber(element) {
        const number = parseInt(element.dataset.number);
        
        if (element.classList.contains('selected')) {
            element.classList.remove('selected');
            this.selectedNumbers = this.selectedNumbers.filter(n => n !== number);
        } else if (this.selectedNumbers.length < 10) {
            element.classList.add('selected');
            this.selectedNumbers.push(number);
        }
    }
    
    play() {
        if (this.selectedNumbers.length === 0) {
            this.showResult('Please select at least 1 number!', 'lose');
            return;
        }
        
        const bet = parseInt(this.betInput.value);
        if (isNaN(bet) || bet <= 0) {
            this.showResult('Invalid bet amount!', 'lose');
            return;
        }
        
        if (!kazikBrowser.spendCoins(bet)) {
            this.showResult('Not enough coins!', 'lose');
            return;
        }
        
        // Draw 20 random numbers
        const drawnNumbers = [];
        while (drawnNumbers.length < 20) {
            const num = Math.floor(Math.random() * 80) + 1;
            if (!drawnNumbers.includes(num)) {
                drawnNumbers.push(num);
            }
        }
        
        // Highlight drawn numbers
        const numberElements = document.querySelectorAll('.keno-number');
        numberElements.forEach(el => {
            const num = parseInt(el.dataset.number);
            if (drawnNumbers.includes(num)) {
                el.classList.add('drawn');
            } else {
                el.classList.remove('drawn');
            }
        });
        
        // Count matches
        const matches = this.selectedNumbers.filter(num => drawnNumbers.includes(num)).length;
        
        // Calculate payout based on matches
        let payout = 0;
        if (this.selectedNumbers.length === 1) {
            payout = matches === 1 ? bet * 3 : 0;
        } else if (this.selectedNumbers.length === 2) {
            if (matches === 2) payout = bet * 12;
            else if (matches === 1) payout = bet * 1;
            else payout = 0;
        } else if (this.selectedNumbers.length === 3) {
            if (matches === 3) payout = bet * 43;
            else if (matches === 2) payout = bet * 2;
            else payout = 0;
        } else if (this.selectedNumbers.length === 4) {
            if (matches === 4) payout = bet * 90;
            else if (matches === 3) payout = bet * 4;
            else if (matches === 2) payout = bet * 1;
            else payout = 0;
        } else {
            // For more numbers, simplified payout
            if (matches >= Math.floor(this.selectedNumbers.length / 2)) {
                payout = bet * (matches * 2);
            }
        }
        
        if (payout > 0) {
            kazikBrowser.addCoins(payout);
            this.showResult(`You matched ${matches} out of ${this.selectedNumbers.length}! Won ${payout} coins!`, 'win');
        } else {
            this.showResult(`No matches! Lost ${bet} coins.`, 'lose');
        }
    }
    
    showResult(message, type) {
        this.resultDisplay.textContent = message;
        this.resultDisplay.className = `result-message ${type}`;
    }
}

class MinesGame {
    init() {
        this.betInput = document.getElementById('mines-bet');
        this.startBtn = document.getElementById('mines-start');
        this.resultDisplay = document.getElementById('mines-result');
        this.mineCells = document.querySelectorAll('.mine-cell');
        this.minesCount = 5;
        this.safeCells = 0;
        this.gameActive = false;
        
        this.startBtn.addEventListener('click', () => this.startGame());
    }
    
    startGame() {
        const bet = parseInt(this.betInput.value);
        if (isNaN(bet) || bet <= 0) {
            this.showResult('Invalid bet amount!', 'lose');
            return;
        }
        
        if (!kazikBrowser.spendCoins(bet)) {
            this.showResult('Not enough coins!', 'lose');
            return;
        }
        
        // Reset board
        this.mineCells.forEach(cell => {
            cell.textContent = '💎';
            cell.classList.remove('mine', 'safe', 'revealed');
            cell.disabled = false;
            cell.style.cursor = 'pointer';
        });
        
        // Place mines randomly
        this.mines = [];
        while (this.mines.length < this.minesCount) {
            const index = Math.floor(Math.random() * 25);
            if (!this.mines.includes(index)) {
                this.mines.push(index);
            }
        }
        
        this.gameActive = true;
        this.safeCells = 0;
        this.totalSafeCells = 25 - this.minesCount;
        this.betAmount = bet;
        this.currentMultiplier = 1;
        
        // Add event listeners to cells
        this.mineCells.forEach((cell, index) => {
            cell.onclick = () => this.revealCell(index);
        });
        
        this.showResult('Game started! Click on cells to reveal them.', 'win');
    }
    
    revealCell(index) {
        if (!this.gameActive) return;
        
        const cell = this.mineCells[index];
        if (cell.classList.contains('revealed')) return;
        
        cell.classList.add('revealed');
        
        if (this.mines.includes(index)) {
            // Hit a mine
            cell.textContent = '💣';
            cell.classList.add('mine');
            this.gameActive = false;
            this.showResult(`Hit a mine! Lost ${this.betAmount} coins.`, 'lose');
        } else {
            // Safe cell
            cell.textContent = '✅';
            cell.classList.add('safe');
            this.safeCells++;
            
            // Update multiplier
            this.currentMultiplier = 1 + (this.safeCells / this.totalSafeCells) * 2;
            
            // Check win
            if (this.safeCells === this.totalSafeCells) {
                this.gameActive = false;
                const winAmount = Math.floor(this.betAmount * this.currentMultiplier);
                kazikBrowser.addCoins(winAmount);
                this.showResult(`You won! All safe cells revealed. Won ${winAmount} coins!`, 'win');
            } else {
                this.showResult(`Safe cell! Multiplier: x${this.currentMultiplier.toFixed(2)}`, 'win');
            }
        }
    }
    
    showResult(message, type) {
        this.resultDisplay.textContent = message;
        this.resultDisplay.className = `result-message ${type}`;
    }
}

class DiceGame {
    init() {
        this.betInput = document.getElementById('dice-bet');
        this.rollBtn = document.getElementById('dice-roll');
        this.targetSelect = document.getElementById('dice-target');
        this.resultDisplay = document.getElementById('dice-result');
        this.dice1 = document.getElementById('dice1');
        this.dice2 = document.getElementById('dice2');
        
        this.rollBtn.addEventListener('click', () => this.roll());
    }
    
    roll() {
        const bet = parseInt(this.betInput.value);
        if (isNaN(bet) || bet <= 0) {
            this.showResult('Invalid bet amount!', 'lose');
            return;
        }
        
        if (!kazikBrowser.spendCoins(bet)) {
            this.showResult('Not enough coins!', 'lose');
            return;
        }
        
        // Roll dice
        const die1 = Math.floor(Math.random() * 6) + 1;
        const die2 = Math.floor(Math.random() * 6) + 1;
        const total = die1 + die2;
        
        // Animate dice
        this.animateDice(this.dice1, die1);
        this.animateDice(this.dice2, die2);
        
        setTimeout(() => {
            this.dice1.textContent = this.getDiceEmoji(die1);
            this.dice2.textContent = this.getDiceEmoji(die2);
            
            const target = this.targetSelect.value;
            let win = false;
            let multiplier = 0;
            
            if (target === '7') {
                // Over 7
                if (total > 7) {
                    win = true;
                    multiplier = 1.8;
                }
            } else if (target === '6') {
                // Under 7
                if (total < 7) {
                    win = true;
                    multiplier = 1.8;
                }
            } else if (target === 'equal') {
                // Equal to 7
                if (total === 7) {
                    win = true;
                    multiplier = 5; // Higher payout for exact 7
                }
            }
            
            if (win) {
                const winAmount = Math.floor(bet * multiplier);
                kazikBrowser.addCoins(winAmount);
                this.showResult(`Rolled ${total}! Won ${winAmount} coins!`, 'win');
            } else {
                this.showResult(`Rolled ${total}! Lost ${bet} coins.`, 'lose');
            }
        }, 1000);
    }
    
    animateDice(diceElement, targetValue) {
        let count = 0;
        const interval = setInterval(() => {
            const randomValue = Math.floor(Math.random() * 6) + 1;
            diceElement.textContent = this.getDiceEmoji(randomValue);
            count++;
            if (count > 10) {
                clearInterval(interval);
            }
        }, 100);
    }
    
    getDiceEmoji(value) {
        switch(value) {
            case 1: return '⚀';
            case 2: return '⚁';
            case 3: return '⚂';
            case 4: return '⚃';
            case 5: return '⚄';
            case 6: return '⚅';
            default: return '🎲';
        }
    }
    
    showResult(message, type) {
        this.resultDisplay.textContent = message;
        this.resultDisplay.className = `result-message ${type}`;
    }
}

class CrashGame {
    init() {
        this.betInput = document.getElementById('crash-bet');
        this.startBtn = document.getElementById('crash-start');
        this.cashoutBtn = document.getElementById('crash-cashout');
        this.resultDisplay = document.getElementById('crash-result');
        this.multiplierDisplay = document.getElementById('crash-multiplier');
        this.chart = document.getElementById('crash-chart');
        this.line = document.getElementById('crash-line');
        
        this.startBtn.addEventListener('click', () => this.start());
        this.cashoutBtn.addEventListener('click', () => this.cashout());
    }
    
    start() {
        const bet = parseInt(this.betInput.value);
        if (isNaN(bet) || bet <= 0) {
            this.showResult('Invalid bet amount!', 'lose');
            return;
        }
        
        if (!kazikBrowser.spendCoins(bet)) {
            this.showResult('Not enough coins!', 'lose');
            return;
        }
        
        this.betAmount = bet;
        this.currentMultiplier = 1.0;
        this.gameActive = true;
        this.multiplierDisplay.textContent = 'x1.00';
        this.startBtn.disabled = true;
        this.cashoutBtn.disabled = false;
        
        // Reset chart
        this.line.style.width = '0%';
        
        // Start increasing multiplier
        this.gameInterval = setInterval(() => {
            if (this.gameActive) {
                this.currentMultiplier += 0.05;
                this.multiplierDisplay.textContent = `x${this.currentMultiplier.toFixed(2)}`;
                
                // 5% chance to crash every second
                if (Math.random() < 0.05) {
                    this.crash();
                }
            }
        }, 100);
    }
    
    cashout() {
        if (!this.gameActive) return;
        
        this.gameActive = false;
        clearInterval(this.gameInterval);
        
        const winAmount = Math.floor(this.betAmount * this.currentMultiplier);
        kazikBrowser.addCoins(winAmount);
        
        this.showResult(`Cashed out at x${this.currentMultiplier.toFixed(2)}! Won ${winAmount} coins!`, 'win');
        
        this.startBtn.disabled = false;
        this.cashoutBtn.disabled = true;
    }
    
    crash() {
        this.gameActive = false;
        clearInterval(this.gameInterval);
        
        this.showResult(`Crashed at x${this.currentMultiplier.toFixed(2)}! Lost ${this.betAmount} coins.`, 'lose');
        
        this.startBtn.disabled = false;
        this.cashoutBtn.disabled = true;
    }
    
    showResult(message, type) {
        this.resultDisplay.textContent = message;
        this.resultDisplay.className = `result-message ${type}`;
    }
}

// Initialize the browser
const kazikBrowser = new KazikBrowser();

// Add pulse animation to coins display when it updates
function addPulseAnimation(element) {
    element.classList.add('pulse');
    setTimeout(() => {
        element.classList.remove('pulse');
    }, 500);
}

// Use MutationObserver instead of deprecated DOMSubtreeModified
const coinsElement = document.getElementById('coins-count');
if (coinsElement) {
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList' || mutation.type === 'characterData') {
                addPulseAnimation(coinsElement);
            }
        });
    });
    
    observer.observe(coinsElement, {
        childList: true,
        characterData: true,
        subtree: true
    });
}