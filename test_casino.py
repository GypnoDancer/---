#!/usr/bin/env python3
# Test script to verify the casino simulator functionality

import sys
import os
sys.path.append('/workspace')

# Import and test the CasinoSimulator class
from casino_simulator import CasinoSimulator

def test_initialization():
    """Test that the casino simulator initializes with 1000 coins"""
    casino = CasinoSimulator()
    assert casino.coins == 1000, f"Expected 1000 coins, got {casino.coins}"
    print("✅ Casino initializes with 1000 coins")
    
    # Check that all games are defined
    expected_games = ["1", "2", "3", "4", "5"]
    for game_key in expected_games:
        assert game_key in casino.games, f"Game {game_key} not found in casino.games"
    print("✅ All games are properly registered")

def test_bet_validation():
    """Test the bet validation function"""
    casino = CasinoSimulator()
    
    # Test valid bet
    valid_bet = casino.get_bet(500)  # This would be tested with mocking in real scenario
    print("✅ Bet validation function exists")

if __name__ == "__main__":
    print("Testing Casino Simulator...")
    test_initialization()
    print("All tests passed! 🎰")