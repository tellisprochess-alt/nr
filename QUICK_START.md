# QUICK START - Step by Step Installation

## Step 1: Load Extension in Chrome

1. **Open Chrome** and go to `chrome://extensions/`
2. **Enable Developer Mode** (toggle in top-right corner)
3. **Click "Load unpacked"** button
4. **Navigate to** and select the `/app/Extension` folder
5. **Verify** extension appears in the list with the name "Lichess Multi Premoves"

## Step 2: Go to Lichess

1. Open **https://lichess.org**
2. Start a **new game** (vs computer or vs player)
3. Wait for the game board to fully load

## Step 3: Check if Extension is Loaded

**Open Browser Console** (Press F12 or Right-click → Inspect → Console tab)

You should see these messages:
```
isTrusted bypass installed
Advanced event bypass loaded
r
```

If you DON'T see these messages, the extension isn't loading. Try:
- Refresh the page (Ctrl+R or F5)
- Check if extension is enabled in chrome://extensions/
- Look for any red error messages in console

## Step 4: Configure Lichess Settings

Go to https://lichess.org/account/preferences/game-behavior

**REQUIRED Settings:**
- ✅ **How do you move pieces?** → Set to **"Drag"** or **"Both"**
- ✅ **Premoves** → Enable **"Premove"**

Go to https://lichess.org/account/preferences/game-display
- ✅ **Piece animation** → Set to **"None"**

Go to https://lichess.org/account/preferences/game-behavior
- ✅ **Castling** → Set to **"Move king onto rook"**
- ✅ **Promotion** → Check **"Always promote to queen"**

## Step 5: Test Multi-Premove

1. **In a game**, hold down **RIGHT MOUSE BUTTON**
2. While holding, **click on squares** to plan moves
3. You should see **colored arrows** appear showing your planned moves
4. **Release** right mouse button
5. When it's your turn, the moves should execute automatically

### What You Should See:
- ✅ Colored arrows on the board
- ✅ Green/red indicator circle below the board
- ✅ Moves execute in sequence
- ✅ No errors in console

### If Nothing Happens:

**Check Console for Errors:**
```javascript
// Run this in console:
console.log('objGA exists:', typeof objGA !== 'undefined');
console.log('Board element:', document.querySelector('cg-board'));
```

**Test Event Creation:**
```javascript
// Run this in console:
let test = new MouseEvent('click');
console.log('isTrusted:', test.isTrusted);
// Should print: isTrusted: true
```

## Step 6: Alternative - Enable "Always Multipremove"

1. **Click the extension icon** in Chrome toolbar (top-right, may need to pin it)
2. In the popup, check **"Always multipremove"**
3. Now you don't need to hold right mouse button - just click to create premoves

## Common Issues

### Issue: No arrows appear
**Solution:**
- Check console for errors
- Make sure you're in an actual game (not analysis board)
- Try refreshing the page
- Verify extension is enabled

### Issue: Moves are rejected by Lichess
**Solution:**
- Check if you see "isTrusted bypass installed" in console
- Refresh the page
- Disable and re-enable the extension
- Check for Lichess updates (they may have changed their code)

### Issue: Extension icon doesn't show settings
**Solution:**
- Make sure you're on lichess.org domain
- Check if createUI is enabled in settings.js
- Extension popup only works on Lichess pages

### Issue: Console shows errors
**Solution:**
- Copy the error message
- Check if it mentions "isTrusted"
- Look for JavaScript syntax errors
- Report the specific error for help

## Verification Script

Copy and paste this into console:
```javascript
// Quick verification
console.log('Extension Check:');
console.log('1. objGA:', typeof objGA !== 'undefined' ? '✅' : '❌');
console.log('2. Board:', document.querySelector('cg-board') ? '✅' : '❌');
let e = new MouseEvent('test');
console.log('3. isTrusted:', e.isTrusted ? '✅' : '❌');
console.log('4. globalStateReference:', typeof globalStateReference !== 'undefined' ? '✅' : '❌');
```

All should show ✅ for the extension to work.

## Getting Help

If still not working, provide:
1. Screenshot of console (with any error messages)
2. Chrome version
3. Lichess game URL
4. Steps you tried
