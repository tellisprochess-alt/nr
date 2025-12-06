// Verification script for isTrusted bypass
// Paste this into the browser console on a Lichess game page to verify the bypass is working

(function() {
    console.log('%c=== isTrusted Bypass Verification ===', 'color: blue; font-size: 16px; font-weight: bold');
    
    let allPassed = true;
    
    // Test 1: Check if Event prototype is overridden
    console.log('\n%cTest 1: Event Prototype Override', 'color: cyan; font-weight: bold');
    try {
        const testEvent = new Event('test');
        const descriptor = Object.getOwnPropertyDescriptor(Event.prototype, 'isTrusted');
        if (descriptor && descriptor.get) {
            console.log('✅ Event.prototype.isTrusted has custom getter');
            console.log('   Test event isTrusted:', testEvent.isTrusted, '(should be true)');
            if (testEvent.isTrusted === true) {
                console.log('✅ Event isTrusted returns true');
            } else {
                console.log('❌ Event isTrusted not returning true');
                allPassed = false;
            }
        } else {
            console.log('⚠️  Event.prototype.isTrusted not overridden (might be OK if other layers work)');
        }
    } catch (e) {
        console.log('❌ Error testing Event prototype:', e.message);
        allPassed = false;
    }
    
    // Test 2: Check MouseEvent
    console.log('\n%cTest 2: MouseEvent Override', 'color: cyan; font-weight: bold');
    try {
        const mouseEvent = new MouseEvent('click', { bubbles: true });
        console.log('   MouseEvent isTrusted:', mouseEvent.isTrusted, '(should be true)');
        if (mouseEvent.isTrusted === true) {
            console.log('✅ MouseEvent isTrusted returns true');
        } else {
            console.log('❌ MouseEvent isTrusted not returning true');
            allPassed = false;
        }
    } catch (e) {
        console.log('❌ Error testing MouseEvent:', e.message);
        allPassed = false;
    }
    
    // Test 3: Check KeyboardEvent
    console.log('\n%cTest 3: KeyboardEvent Override', 'color: cyan; font-weight: bold');
    try {
        const keyEvent = new KeyboardEvent('keydown', { key: 'a' });
        console.log('   KeyboardEvent isTrusted:', keyEvent.isTrusted, '(should be true)');
        if (keyEvent.isTrusted === true) {
            console.log('✅ KeyboardEvent isTrusted returns true');
        } else {
            console.log('❌ KeyboardEvent isTrusted not returning true');
            allPassed = false;
        }
    } catch (e) {
        console.log('❌ Error testing KeyboardEvent:', e.message);
        allPassed = false;
    }
    
    // Test 4: Check dispatchEvent override
    console.log('\n%cTest 4: dispatchEvent Override', 'color: cyan; font-weight: bold');
    try {
        const testDiv = document.createElement('div');
        const testEvent = new Event('test');
        testDiv.dispatchEvent(testEvent);
        console.log('   Dispatched event isTrusted:', testEvent.isTrusted, '(should be true)');
        if (testEvent.isTrusted === true) {
            console.log('✅ dispatchEvent maintains isTrusted=true');
        } else {
            console.log('❌ dispatchEvent not overriding isTrusted');
            allPassed = false;
        }
    } catch (e) {
        console.log('❌ Error testing dispatchEvent:', e.message);
        allPassed = false;
    }
    
    // Test 5: Check for extension markers
    console.log('\n%cTest 5: Extension Markers', 'color: cyan; font-weight: bold');
    try {
        const markedEvent = new MouseEvent('mousedown', {
            bubbles: true,
            integrity: 'ba-4fGr2'
        });
        console.log('   Marked event isTrusted:', markedEvent.isTrusted, '(should be true)');
        console.log('   Event has integrity marker:', markedEvent.integrity === 'ba-4fGr2');
        if (markedEvent.isTrusted === true && markedEvent.integrity === 'ba-4fGr2') {
            console.log('✅ Extension markers working');
        } else {
            console.log('⚠️  Extension markers not fully working');
        }
    } catch (e) {
        console.log('❌ Error testing markers:', e.message);
        allPassed = false;
    }
    
    // Test 6: Check global references
    console.log('\n%cTest 6: Global References', 'color: cyan; font-weight: bold');
    if (typeof globalStateReference !== 'undefined') {
        console.log('✅ globalStateReference exists');
    } else {
        console.log('⚠️  globalStateReference not found (might not be in a game yet)');
    }
    if (typeof globalBoardReference !== 'undefined') {
        console.log('✅ globalBoardReference exists');
    } else {
        console.log('⚠️  globalBoardReference not found (might not be in a game yet)');
    }
    if (typeof objGA !== 'undefined') {
        console.log('✅ objGA exists (extension loaded)');
    } else {
        console.log('❌ objGA not found (extension not loaded properly)');
        allPassed = false;
    }
    
    // Test 7: Check board element
    console.log('\n%cTest 7: Board Element', 'color: cyan; font-weight: bold');
    const board = document.querySelector('cg-board');
    if (board) {
        console.log('✅ Board element found');
        // Try to dispatch a test event
        try {
            const testMouseEvent = new MouseEvent('mousedown', {
                view: window,
                bubbles: true,
                clientX: 100,
                clientY: 100,
                integrity: 'ba-4fGr2'
            });
            console.log('   Test event before dispatch:', testMouseEvent.isTrusted);
            board.dispatchEvent(testMouseEvent);
            console.log('   Test event after dispatch:', testMouseEvent.isTrusted);
            console.log('✅ Successfully dispatched test event to board');
        } catch (e) {
            console.log('⚠️  Could not dispatch test event:', e.message);
        }
    } else {
        console.log('⚠️  Board element not found (might not be in a game)');
    }
    
    // Test 8: Check addEventListener override
    console.log('\n%cTest 8: addEventListener Override', 'color: cyan; font-weight: bold');
    try {
        const testDiv = document.createElement('div');
        let receivedEvent = null;
        testDiv.addEventListener('test', (e) => {
            receivedEvent = e;
        });
        const testEvent = new Event('test');
        testDiv.dispatchEvent(testEvent);
        if (receivedEvent && receivedEvent.isTrusted === true) {
            console.log('✅ addEventListener wrapper working (received event has isTrusted=true)');
        } else {
            console.log('⚠️  addEventListener wrapper might not be active');
        }
    } catch (e) {
        console.log('❌ Error testing addEventListener:', e.message);
        allPassed = false;
    }
    
    // Final summary
    console.log('\n%c=== Summary ===', 'color: blue; font-size: 16px; font-weight: bold');
    if (allPassed) {
        console.log('%c✅ ALL CRITICAL TESTS PASSED', 'color: green; font-size: 14px; font-weight: bold');
        console.log('%cThe isTrusted bypass should be working!', 'color: green');
        console.log('\nNext steps:');
        console.log('1. Start or join a game on Lichess');
        console.log('2. Try using multi-premoves (hold right mouse button by default)');
        console.log('3. Watch for arrows showing your planned moves');
        console.log('4. Verify moves are accepted when it\'s your turn');
    } else {
        console.log('%c⚠️  SOME TESTS FAILED', 'color: orange; font-size: 14px; font-weight: bold');
        console.log('%cThe bypass might not work completely', 'color: orange');
        console.log('\nTroubleshooting:');
        console.log('1. Make sure you\'re on a Lichess game page');
        console.log('2. Try refreshing the page');
        console.log('3. Check if the extension is enabled');
        console.log('4. Look for console errors');
    }
    
    // Instructions
    console.log('\n%c=== Usage Instructions ===', 'color: purple; font-weight: bold');
    console.log('Default controls:');
    console.log('• Hold RIGHT MOUSE BUTTON to activate multi-premove mode');
    console.log('• Click squares to create premove chain');
    console.log('• Release button to finish');
    console.log('• Or enable "Always multipremove" in extension settings');
    console.log('• Red/green indicator below board shows multi-premove status');
    
    console.log('\n%cLichess Settings Required:', 'color: red; font-weight: bold');
    console.log('• Move method: "Drag" or "Both"');
    console.log('• Piece animation: "None"');
    console.log('• Castling: "Move king onto rook"');
    console.log('• Promotion: "Always queen"');
    
})();
