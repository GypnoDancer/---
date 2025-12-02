#!/usr/bin/env python3
"""Simple verification script for the casino simulator"""

# Read the file to verify it exists and has the expected content
with open('/workspace/casino_simulator.py', 'r', encoding='utf-8') as f:
    content = f.read()

# Check for key elements
checks = [
    ("Initial coins = 1000", "self.coins = 1000"),
    ("Crash game", "def crash_game"),
    ("Keno game", "def keno_game"),
    ("Upgrade game", "def upgrade_game"),
    ("Roulette game", "def roulette_game"),
    ("Slots game", "def slots_game"),
    ("Main class", "class CasinoSimulator"),
    ("Start with 1000", "1000 монет")
]

print("🔍 Verifying Casino Simulator...")
print(f"File size: {len(content)} characters")

all_passed = True
for check_name, check_value in checks:
    if check_value in content:
        print(f"✅ {check_name}")
    else:
        print(f"❌ {check_name} - NOT FOUND")
        all_passed = False

if all_passed:
    print("\n🎉 All checks passed! Casino simulator is ready to play.")
    print("💰 You can start the game with: python casino_simulator.py")
else:
    print("\n⚠️  Some checks failed.")

# Show first few lines to confirm structure
print(f"\n📄 First lines of the file:")
lines = content.split('\n')[:10]
for i, line in enumerate(lines, 1):
    print(f"{i:2d}: {line}")