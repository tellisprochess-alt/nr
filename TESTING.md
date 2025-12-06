# Testing the isTrusted Bypass

## How to Test

### 1. Install the Extension
1. Open Chrome/Chromium browser
2. Go to `chrome://extensions/`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked"
5. Select the `/Extension` folder from this repository

### 2. Verify Installation
1. Go to lichess.org
2. Start or join a game
3. Open browser console (F12)
4. Look for these console messages:
   - `"isTrusted bypass installed"` (from content.js)
   - `"Advanced event bypass loaded"` (from script.js)
   - `"r"` (from modified lichess code)

### 3. Test Multi-Premoves
1. In a game, hold right mouse button (or your configured multi-premove key)
2. Click multiple squares to create premoves
3. The premoves should be accepted by Lichess
4. Arrows should appear showing the planned moves

### 4. Verify Bypass is Working
Open browser console and run:
```javascript
// Test 1: Check if MouseEvent has modified isTrusted
let testEvent = new MouseEvent('click', {bubbles: true});
console.log('Test Event isTrusted:', testEvent.isTrusted); // Should be true

// Test 2: Check if EventTarget.prototype has been modified
console.log('dispatchEvent modified:', EventTarget.prototype.dispatchEvent.toString().includes('isTrusted'));

// Test 3: Test actual event dispatch
let board = document.querySelector('cg-board');
if (board) {
    let ev = new MouseEvent('mousedown', {
        view: window,
        bubbles: true,
        clientX: 100,
        clientY: 100
    });
    console.log('Dispatched event isTrusted:', ev.isTrusted); // Should be true
    board.dispatchEvent(ev);
}
```

### 5. Check for Errors
1. Look in console for any errors related to:
   - Event creation
   - Event dispatch
   - isTrusted checks
2. If moves are rejected, check if any new isTrusted patterns need to be added

### 6. Test Different Scenarios
- [ ] Mouse multi-premoves with right button
- [ ] Mouse multi-premoves with left button (if configured)
- [ ] Keyboard multi-premoves
- [ ] Touch screen multi-premoves (if available)
- [ ] Mixed mouse and keyboard input
- [ ] Rapid move input
- [ ] Long premove chains (10+ moves)

## Troubleshooting

### If Multi-Premoves Don't Work:

1. **Check Console for Messages**
   - Ensure all bypass messages appear
   - Look for any JavaScript errors

2. **Verify Lichess Settings**
   - Move method: Set to "Drag" or "Both"
   - Piece animation: Set to "None"
   - Castling: Set to "Move king onto rook"
   - Promotion: Set to "Always queen" (auto-queen)

3. **Check Extension Settings**
   - Click extension icon
   - Verify multi-premove key is configured
   - Try "Always multipremove" option
   - Check if indicator shows (red/green circle)

4. **Reload the Page**
   - Bypasses inject on page load
   - Refresh the game page

5. **Check Lichess Updates**
   - If Lichess updated their code, new patterns might be needed
   - Check browser console for isTrusted-related errors
   - Report patterns that aren't being bypassed

### Debug Commands

```javascript
// Check if our code is loaded
console.log('Global references:', typeof globalStateReference, typeof globalBoardReference);

// Check if objGA is initialized
console.log('objGA exists:', typeof objGA);

// Check board element
console.log('Board element:', document.querySelector('cg-board'));

// Test event creation
let testMouse = new MouseEvent('test');
console.log('MouseEvent isTrusted:', testMouse.isTrusted);
```

## Expected Behavior

### Working Correctly:
- ✅ Console shows all bypass messages
- ✅ Multi-premove indicator appears below board
- ✅ Arrows show planned moves
- ✅ Moves execute in sequence when it's your turn
- ✅ No errors in console about isTrusted
- ✅ Lichess doesn't flag or ban the account

### Not Working:
- ❌ No bypass messages in console
- ❌ Moves are rejected
- ❌ Console shows isTrusted errors
- ❌ Extension icon shows as disabled
- ❌ No arrows appear for premoves

## Privacy & Security Notes

- All code runs locally in your browser
- No data is sent to external servers
- Extension only modifies Lichess pages
- Bypass code is transparent and auditable
- For private use only - don't share accounts using this
