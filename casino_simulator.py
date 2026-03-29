import random
import time

class CasinoSimulator:
    def __init__(self):
        self.coins = 1000
        self.games = {
            "1": self.crash_game,
            "2": self.keno_game,
            "3": self.upgrade_game,
            "4": self.roulette_game,
            "5": self.slots_game
        }
    
    def display_menu(self):
        print("\n" + "="*50)
        print("🎰 ДОБРО ПОЖАЛОВАТЬ В КАЗИНО 🎰")
        print(f"💰 Ваши монеты: {self.coins}")
        print("="*50)
        print("Выберите игру:")
        print("1. 📈 Crash")
        print("2. 🎯 Keno")
        print("3. 🚀 Upgrade")
        print("4. ⚪ Roulette")
        print("5. 🎰 Slots")
        print("0. 🚪 Выйти")
        print("-"*50)
    
    def get_bet(self, max_coins):
        while True:
            try:
                bet = int(input(f"Введите ставку (1-{max_coins}, 0 для отмены): "))
                if bet == 0:
                    return 0
                if 1 <= bet <= max_coins:
                    return bet
                else:
                    print(f"Ставка должна быть от 1 до {max_coins}")
            except ValueError:
                print("Введите число")
    
    def crash_game(self):
        print("\n--- 📈 ИГРА CRASH ---")
        print("Игра заканчивается, когда множитель падает до 0.1x")
        print("Выигрыш: ваша ставка * множитель на момент нажатия 'Забрать'")
        
        bet = self.get_bet(self.coins)
        if bet == 0:
            return
        
        self.coins -= bet
        print(f"\nВаша ставка: {bet} монет")
        
        # Генерируем крэш-множитель (от 1.0 до 10.0)
        crash_multiplier = round(random.uniform(1.0, 10.0), 2)
        current_multiplier = 0.1
        
        print("Игра началась! Множитель растет...")
        
        while current_multiplier < crash_multiplier:
            current_multiplier = round(current_multiplier + random.uniform(0.1, 0.5), 2)
            print(f"Множитель: {current_multiplier:.2f}x", end="\r")
            time.sleep(0.5)
            
            # Спрашиваем, хочет ли игрок забрать деньги
            choice = input(f"\nТекущий множитель: {current_multiplier:.2f}x | 'z' чтобы забрать или Enter чтобы продолжить: ")
            if choice.lower() == 'z':
                winnings = int(bet * current_multiplier)
                self.coins += winnings
                print(f"🎉 Вы выиграли {winnings} монет! (ставка: {bet} * множитель: {current_multiplier:.2f})")
                return
        
        print(f"\n💥 CRASH! Множитель упал до {crash_multiplier:.2f}x")
        print(f"Вы проиграли {bet} монет")
    
    def keno_game(self):
        print("\n--- 🎯 ИГРА KENO ---")
        print("Выберите 3 числа от 1 до 10. Если совпадут 2+, вы выигрываете!")
        
        bet = self.get_bet(self.coins)
        if bet == 0:
            return
        
        self.coins -= bet
        print(f"\nВаша ставка: {bet} монет")
        
        # Выбор игрока
        player_numbers = []
        for i in range(3):
            while True:
                try:
                    num = int(input(f"Выберите {i+1}-е число (1-10): "))
                    if 1 <= num <= 10 and num not in player_numbers:
                        player_numbers.append(num)
                        break
                    else:
                        print("Число должно быть от 1 до 10 и не повторяться")
                except ValueError:
                    print("Введите число")
        
        print(f"Ваши числа: {player_numbers}")
        
        # Рандомные числа казино
        casino_numbers = random.sample(range(1, 11), 3)
        print(f"Казино числа: {casino_numbers}")
        
        # Подсчет совпадений
        matches = len(set(player_numbers) & set(casino_numbers))
        
        if matches >= 2:
            multiplier = {2: 2, 3: 5}[matches]
            winnings = bet * multiplier
            self.coins += winnings
            print(f"🎉 Вы угадали {matches} числа! Выигрыш: {winnings} монет (ставка * {multiplier})")
        else:
            print(f"😢 Вы угадали {matches} чисел. Вы проиграли {bet} монет")
    
    def upgrade_game(self):
        print("\n--- 🚀 ИГРА UPGRADE ---")
        print("Угадайте, какое число будет следующим: выше или ниже текущего")
        print("Начальное число: 50, диапазон: 1-100")
        
        bet = self.get_bet(self.coins)
        if bet == 0:
            return
        
        self.coins -= bet
        print(f"\nВаша ставка: {bet} монет")
        
        current_number = 50
        wins = 0
        
        while True:
            print(f"\nТекущее число: {current_number}")
            print("Угадайте: следующее число будет 'в' (выше) или 'н' (ниже)?")
            choice = input("Введите 'в' или 'н' (или 'q' для выхода): ").lower()
            
            if choice == 'q':
                break
            
            if choice not in ['в', 'н']:
                print("Введите 'в' или 'н'")
                continue
            
            next_number = random.randint(1, 100)
            print(f"Следующее число: {next_number}")
            
            # Проверяем, правильно ли угадал игрок
            if (choice == 'в' and next_number > current_number) or (choice == 'н' and next_number < current_number):
                wins += 1
                print("🎉 Правильно!")
                
                # Даем выигрыш за каждую победу
                win_amount = bet * (wins * 0.5)  # Увеличивающийся коэффициент
                print(f"Вы выиграли {int(win_amount)} монет в этом раунде!")
                
                # Спрашиваем, хочет ли продолжить
                continue_game = input("Продолжить игру? (y/n): ").lower()
                if continue_game != 'y':
                    total_winnings = int(bet * (1 + wins * 0.5))
                    self.coins += total_winnings
                    print(f"🎉 Игра окончена! Вы выиграли {total_winnings} монет!")
                    return
            else:
                print("💥 Неправильно! Вы проиграли ставку.")
                print(f"Вы выиграли {wins} раунд(а/ов)")
                return
            
            current_number = next_number
    
    def roulette_game(self):
        print("\n--- ⚪ Roulette ---")
        print("Ставьте на: число (1-36), цвет (красный/черный), чет/нечет")
        
        bet = self.get_bet(self.coins)
        if bet == 0:
            return
        
        self.coins -= bet
        print(f"\nВаша ставка: {bet} монет")
        
        print("Выберите тип ставки:")
        print("1. Число (1-36) - коэффициент 35:1")
        print("2. Цвет (красный/черный) - коэффициент 2:1")
        print("3. Чет/Нечет - коэффициент 2:1")
        
        while True:
            try:
                bet_type = int(input("Введите 1, 2 или 3: "))
                if bet_type in [1, 2, 3]:
                    break
                else:
                    print("Введите 1, 2 или 3")
            except ValueError:
                print("Введите число")
        
        if bet_type == 1:
            while True:
                try:
                    chosen_number = int(input("Выберите число (1-36): "))
                    if 1 <= chosen_number <= 36:
                        break
                    else:
                        print("Число должно быть от 1 до 36")
                except ValueError:
                    print("Введите число")
            
            result = random.randint(1, 36)
            print(f"Выпало число: {result}")
            
            if chosen_number == result:
                winnings = bet * 35
                self.coins += winnings
                print(f"🎉 Джекпот! Вы выиграли {winnings} монет!")
            else:
                print(f"😢 Вы проиграли {bet} монет")
        
        elif bet_type == 2:
            colors = {
                1: "красный", 2: "черный", 3: "красный", 4: "черный", 5: "красный", 6: "черный",
                7: "красный", 8: "черный", 9: "красный", 10: "черный", 11: "черный", 12: "красный",
                13: "черный", 14: "красный", 15: "черный", 16: "красный", 17: "черный", 18: "красный",
                19: "красный", 20: "черный", 21: "красный", 22: "черный", 23: "красный", 24: "черный",
                25: "красный", 26: "черный", 27: "красный", 28: "черный", 29: "черный", 30: "красный",
                31: "черный", 32: "красный", 33: "черный", 34: "красный", 35: "черный", 36: "красный"
            }
            
            while True:
                chosen_color = input("Выберите цвет (красный/черный): ").lower()
                if chosen_color in ["красный", "черный"]:
                    break
                else:
                    print("Введите 'красный' или 'черный'")
            
            result = random.randint(1, 36)
            result_color = colors[result]
            print(f"Выпало число {result} ({result_color})")
            
            if chosen_color == result_color:
                winnings = bet * 2
                self.coins += winnings
                print(f"🎉 Вы выиграли {winnings} монет!")
            else:
                print(f"😢 Вы проиграли {bet} монет")
        
        elif bet_type == 3:
            while True:
                chosen_type = input("Выберите (чет/нечет): ").lower()
                if chosen_type in ["чет", "нечет"]:
                    break
                else:
                    print("Введите 'чет' или 'нечет'")
            
            result = random.randint(1, 36)
            result_type = "чет" if result % 2 == 0 else "нечет"
            print(f"Выпало число {result} ({result_type})")
            
            if chosen_type == result_type:
                winnings = bet * 2
                self.coins += winnings
                print(f"🎉 Вы выиграли {winnings} монет!")
            else:
                print(f"😢 Вы проиграли {bet} монет")
    
    def slots_game(self):
        print("\n--- 🎰 ИГРА SLOTS ---")
        print("Совпадите 3 символа в ряд, чтобы выиграть!")
        
        bet = self.get_bet(self.coins)
        if bet == 0:
            return
        
        self.coins -= bet
        print(f"\nВаша ставка: {bet} монет")
        
        symbols = ["🍒", "🍋", "🍊", "🍇", "🔔", "⭐", "💎", "7️⃣"]
        
        while True:
            # Крутим барабаны
            slot1 = random.choice(symbols)
            slot2 = random.choice(symbols)
            slot3 = random.choice(symbols)
            
            print("\nКрутим барабаны...")
            time.sleep(0.5)
            print(f"🎰 {slot1} | {slot2} | {slot3} 🎰")
            
            # Проверяем выигрыш
            if slot1 == slot2 == slot3:
                if slot1 == "7️⃣":
                    # Джекпот!
                    winnings = bet * 10
                    self.coins += winnings
                    print(f"🎉 ДЖЕКПОТ! 7️⃣7️⃣7️⃣! Вы выиграли {winnings} монет!")
                elif slot1 == "💎":
                    # Большой выигрыш
                    winnings = bet * 5
                    self.coins += winnings
                    print(f"💎 БРИЛЛИАНТНЫЙ ВЫИГРЫШ! 💎💎💎! Вы выиграли {winnings} монет!")
                else:
                    # Обычный выигрыш
                    winnings = bet * 3
                    self.coins += winnings
                    print(f"🎉 Три символа! Вы выиграли {winnings} монет!")
                break
            else:
                # Проверяем частичные совпадения
                if slot1 == slot2 or slot2 == slot3 or slot1 == slot3:
                    winnings = bet * 1.5
                    self.coins += int(winnings)
                    print(f"😊 Два символа совпали! Вы выиграли {int(winnings)} монет!")
                else:
                    print(f"😢 Совпадений нет. Вы проиграли {bet} монет")
                break
            
            # Спрашиваем, хочет ли игрок продолжить
            continue_game = input("Крутить еще? (y/n): ").lower()
            if continue_game != 'y':
                break
            elif self.coins < bet:
                print("Недостаточно монет для следующей ставки")
                break
            else:
                self.coins -= bet
                print(f"Ваша ставка: {bet} монет")
    
    def run(self):
        print("🎰 Добро пожаловать в симулятор казино! 🎰")
        print("У вас 1000 монет для старта")
        
        while self.coins > 0:
            self.display_menu()
            
            choice = input("Выберите игру: ")
            
            if choice == "0":
                print(f"\n💰 Вы уходите с {self.coins} монетами. Приходите еще!")
                break
            elif choice in self.games:
                self.games[choice]()
                
                if self.coins <= 0:
                    print("\n😢 У вас закончились монеты! Игра окончена.")
                    break
            else:
                print("Неверный выбор, попробуйте снова")
        
        if self.coins > 0:
            print(f"\n🎉 Спасибо за игру! У вас осталось {self.coins} монет")

if __name__ == "__main__":
    casino = CasinoSimulator()
    casino.run()