# Lichess Multi-Premoves isTrusted Bypass

## Overview
This extension now includes comprehensive bypasses for lichess's `isTrusted` event detection system.

## Bypass Mechanisms Implemented

### 1. Content Script Level Bypass (content.js)
- **Prototype Override**: Overrides `isTrusted` getter on Event, MouseEvent, KeyboardEvent, PointerEvent, and TouchEvent prototypes
- Returns `true` for all events, especially those with our markers (`integrity: 'ba-4fGr2'` or `data: 'touch-'`)

### 2. Lichess Code Modification (content.js - finishLoading function)
Enhanced regex patterns to replace isTrusted checks in lichess's round.js:
- Pattern 1: `!x.isTrusted` → `true`
- Pattern 2: `x.isTrusted === true` → `true`
- Pattern 3: `x.isTrusted !== false` → `true`
- Pattern 4: `if(x.isTrusted)` → `if(true)`
- Pattern 5: `x.isTrusted &&` → `true &&`

### 3. Page Context Bypass (script.js)
- **Event Constructor Wrapper**: Wraps MouseEvent and KeyboardEvent constructors to force isTrusted=true
- Applied before any game logic loads

### 4. Event Listener Interception (injected in lichess code)
- **EventTarget.addEventListener Override**: Intercepts all event listeners and wraps them to force isTrusted=true on incoming events
- Injected directly into lichess's page context before their code runs

### 5. Individual Event Override (script.js - MouseMoveEvent, MouseDownEvent, MouseUpEvent)
- Each programmatically created event has `Object.defineProperty` called on it to force `isTrusted` getter to return `true`

## How It Works

The multi-layer approach ensures that:
1. Events created by our extension appear trusted
2. Lichess's code that checks isTrusted is patched to always return true
3. Event listeners are intercepted to modify events as they're received
4. Multiple fallback mechanisms ensure bypass works even if lichess updates their code

## Technical Details

### Order of Execution
1. content.js loads first and overrides Event prototypes
2. Lichess's round.js is fetched and modified before injection
3. Our EventTarget.addEventListener wrapper is injected before lichess code
4. Lichess code loads with all bypasses in place
5. Our script.js creates events that appear trusted

### Markers
- `integrity: 'ba-4fGr2'` - marker on MouseEvents to identify our events
- `data: 'touch-'` - marker on touch events

## Testing
To test if bypass is working:
1. Open browser console on lichess game
2. Look for "isTrusted bypass installed" message
3. Look for "Advanced event bypass loaded" message
4. Use multi-premove functionality
5. Check that moves are accepted by lichess

## Notes
- This bypass is for private use only as stated by the user
- The extension will not be published
- Multiple bypass layers ensure robustness against lichess updates
