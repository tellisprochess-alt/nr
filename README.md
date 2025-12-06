# Multi Premoves For Mouse and Keyboard
Creating unlimited multiple premoves compatible with all Lichess styles of playing (keyboard, mouse, touchscreen)

## ⚠️ IMPORTANT - PRIVATE USE ONLY
**This extension now includes comprehensive bypasses for Lichess's event detection system.**
- This version is for **private use only** and should NOT be published
- Multi-premove extensions violate [Lichess TOS](https://lichess.org/page/fair-play)
- Use at your own risk

## 🔧 Latest Updates - isTrusted Bypass Implementation
This version includes multiple layers of bypasses to make the extension work with current Lichess detection:

### Bypass Features:
1. **Event Prototype Override** - All events appear as trusted at the browser level
2. **Lichess Code Modification** - Patches Lichess's round.js to bypass isTrusted checks
3. **Event Listener Interception** - Wraps all event listeners to force isTrusted=true
4. **DispatchEvent Override** - Forces all dispatched events to appear trusted
5. **Multiple Pattern Matching** - Handles various isTrusted check patterns in Lichess code

See [README_BYPASS.md](README_BYPASS.md) for technical details.

### 🧪 Verify Bypass is Working:
After installing the extension, open a Lichess game and run the verification script:
1. Open browser console (F12)
2. Copy and paste the contents of `/Extension/verify_bypass.js`
3. Press Enter
4. Review the test results

See [TESTING.md](TESTING.md) for detailed testing procedures.

# Important:
- This extension also includes keyboard.
- This extension is experiemental, but should have higher capacities than the previous KB extension. If you see a bug, open a new issue and describe it in detail. 
- You can watch the installation process in this video: https://youtu.be/NPs62vX1Dk0
- To install, download the extension (the extension is in the "Extension" folder) and load as an unpacked extension in any Chromium browser (enable developer mode). This is the link to download this repository: <https://github.com/Sentero-esp12/Multi-Premoves-Optimized/archive/master.zip>. Then watch this video on how to install developer mode extensions: <https://www.youtube.com/watch?v=hIRX1dpfqHc>. If you still have troubles, google "install unpacked extension chrome" and read a few articles.
- To access the settings, click the extension's icon (pin it if necessary)
- The option 'How do you move pieces' (<https://lichess.org/account/preferences/game-behavior>) should be set to either 'drag' or 'both'. Using 'drag' should be more reliable. If you use kb only and have any problems with moves, try switching to 'drag' as well.
- For now it only supports autoqueen (and possibly autoqueen on premoves as well). If you promote to something else it might break. <https://lichess.org/account/preferences/game-behavior>
- Castling should be set to 'Move king onto rook'. <https://lichess.org/account/preferences/game-behavior>
- 'Piece animation' should be set to 'None' <https://lichess.org/account/preferences/game-display>
- Right mouse button is currently the default button to activate multi premoves. When it's pressed you can input multiple premoves. You can also enable the option "Always multipremove". Or you can click the red circle below the board (it will change to green when multipremove input is activated). You can change the key in the settings.
- Currently after resizing the window or changing the board size, the page should be reloaded. 
- If you use kb extension, disable the other kb extension and activate 'Use keyboard' in the settings. There you can set the keys, and now a key for a second queen is available (last promoted queen becomes the second queen for the extension. When there are more than two queen, the extension should move the last promoted queen when the key for a second queen is pressed or a random queen out of the rest available for a move). 
- Other options: auto berserk back, rematch, berserk, resign, back to the tournament buttons, second queen key for keyboard. 
