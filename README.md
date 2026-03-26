# Recharge Card Manager

A web application for managing mobile recharge cards with persistent storage using browser localStorage.

## Features

- **Add Recharge Cards** - Select network (MTN, AIRTEL, GLO, 9MOBILE) and amount
- **Auto-Generate Codes** - Generate random 11-digit recharge codes
- **Track Status** - Mark cards as used/unused with dates
- **Delete Cards** - Remove recharge cards from the list
- **Data Persistence** - All data saved to localStorage

## Network Code Format

- **MTN**: `*555*[code]#`
- **AIRTEL**: `*777*[code]#`
- **GLO**: `*123*[code]#`
- **9MOBILE**: `*909*[code]#`

## Technologies

- HTML5 & CSS3
- Vanilla JavaScript
- Bootstrap 5
- localStorage API

## Getting Started

1. Open `index.html` in a web browser
2. Fill in network, amount, and recharge code
3. Click "Save" to add the card
4. Use "Recharge" section to mark cards as used

## Usage

- **Generate Button**: Creates a random 11-digit recharge code
- **Save Button**: Saves card details to storage and displays in table
- **Delete Button**: Removes card from list
- **Recharge Button**: Marks a card as used (searches by PIN or recharge code)
