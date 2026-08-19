# Refactoring Plan - Town Defense Game

## Analysis Summary

### Current Architecture Issues

1. **Game.js has too many responsibilities**
   - Game loop management ✓ (appropriate)
   - Game state management ✓ (appropriate)
   - Entity spawning and updates ✓ (appropriate)
   - Click handling and upgrade logic ✗ (should be separate)
   - Distance calculations mixed with logic ✗ (should be utilities)

2. **Code Duplication**
   - Shadow drawing: 6 separate entity shadow blocks with identical code structure
   - Distance calculation: `Math.sqrt((x - a) ** 2 + (y - b) ** 2)` appears 3+ times in game.js
   - Circle drawing with outline+stroke pattern repeated across entities
   - Array mutation pattern (splice with dead check) repeated 4 times in game loop

3. **Renderer.js Concerns**
   - Very large single file (250+ lines)
   - Drawing logic duplicated across entity types
   - Shadow drawing is repetitive and could be generalized
   - Upgrade prompt boxes have duplicated styling/positioning code
   - No separation between canvas primitives and game-specific drawing

4. **Entity System Issues**
   - No common drawing abstraction (each entity has its own draw method)
   - Shadow information (radius, offset) hardcoded in renderer
   - Tower/Enemy have some similar structure but no shared base beyond Entity

5. **Module Organization**
   - No utility module for common patterns (distance, arrays, etc.)
   - Constants file is large but organizing well
   - Missing helper classes for common structures (Point, Circle, etc.)

6. **Click Handling Complexity**
   - Distance calculations scattered throughout handleClick
   - Hit detection radius values hardcoded (25, 35, etc.)
   - Upgrade logic mixed with click handling

### Positive Aspects ✓
- Good use of ES6 modules
- Clear separation of concerns overall
- Entity classes are well-structured
- Configuration-driven values in constants.js
- Systems are appropriately separated (Input, Collision, Difficulty, etc.)

---

## Refactoring Priorities

### Phase 1: Utilities & Common Patterns (Low Risk)
**Goal:** Extract duplication into utilities before larger changes

1. **Create `js/utils/geometry.js`**
   - `distance(x1, y1, x2, y2)` function
   - `circleIntersect(x1, y1, r1, x2, y2, r2)` function
   - `isPointInCircle(px, py, cx, cy, r)` function

2. **Create `js/utils/array.js`**
   - `removeDeadEntities(array)` - reusable entity cleanup
   - `updateEntities(array, game, deltaTime, ...args)` - generic update pattern

3. **Create `js/utils/canvas.js`**
   - `drawCircle(ctx, x, y, r, fillColor, strokeColor, lineWidth)` - reusable circle drawing
   - `drawShadow(ctx, x, y, radiusX, radiusY, opacity)` - reusable shadow
   - `drawPromptBox(ctx, x, y, text, fontSize, colors)` - prompt box utility

**Impact:** High reuse, low risk, easier maintenance

---

### Phase 2: Renderer Refactoring (Medium Risk)
**Goal:** Break down renderer into smaller, focused modules

1. **Split renderer into smaller classes**
   - `CanvasRenderer.js` - low-level canvas drawing utilities
   - `GameRenderer.js` - game-specific rendering logic
   - `HUDRenderer.js` - HUD-specific rendering

2. **Create a `DrawingContext` abstraction**
   - Wraps canvas context with higher-level drawing methods
   - Uses utilities from `js/utils/canvas.js`
   - Makes shadow/outline/styling consistent

3. **Consolidate shadow drawing**
   - Replace 6 individual shadow blocks with a loop-based approach
   - Use entity's `x`, `y`, `radius` properties consistently

**Impact:** Much smaller files, easier to test, clearer responsibilities

---

### Phase 3: Game Logic Extraction (Medium Risk)
**Goal:** Extract upgrade and click handling from Game class

1. **Create `js/systems/upgradeSystem.js`**
   - `buildTower(game, spot)` - returns success/failure
   - `upgradeTower(game, spot)` - returns success/failure
   - `repairCore(game)` - returns success/failure
   - `upgradeDamage(game)` - returns success/failure
   - `upgradeFireRate(game)` - returns success/failure

2. **Create `js/systems/clickHandler.js`**
   - Detects clicks on interactive objects
   - Returns action type and target
   - Game.js delegates to this system

3. **Create `js/systems/entityManager.js`**
   - `spawnGoldPickup(game, x, y, amount)` - centralized spawning
   - `removeDeadEntities(array)` - array cleanup helper
   - `updateEntityArray(array, game, deltaTime, ...args)` - generic update

**Impact:** Game.js becomes much simpler, logic is testable/reusable

---

### Phase 4: Entity Improvements (Low Risk)
**Goal:** Consolidate drawing and make entities more composable

1. **Add drawing metadata to entities**
   - `shadowRadius`, `shadowOffsetX`, `shadowOffsetY` properties
   - Renderer uses these instead of hardcoding values
   - `outlineColor`, `outlineWidth` for consistent styling

2. **Optional: Create a `Drawable` interface/mixin**
   - Common drawing behavior without duplicate code
   - Not necessary if we keep draw() in each entity

**Impact:** Entities describe themselves better, renderer is simpler

---

## Refactoring Sequence

```
Step 1: Create utilities (js/utils/*)
  ├─ geometry.js (distance, collision)
  ├─ array.js (entity lifecycle)
  └─ canvas.js (drawing primitives)
  
Step 2: Update game.js to use utilities
  ├─ Replace distance calculations
  ├─ Use removeDeadEntities helper
  └─ No logic changes, just refactored calls
  
Step 3: Create systems
  ├─ upgradeSystem.js
  ├─ clickHandler.js
  └─ entityManager.js
  
Step 4: Simplify game.js using new systems
  ├─ Remove upgrade methods
  ├─ Remove click handling
  ├─ Use entityManager for spawning
  └─ Game.js becomes smaller and clearer
  
Step 5: Refactor renderer
  ├─ Extract drawing utilities
  ├─ Consolidate shadow drawing
  ├─ Use canvas utilities for consistent drawing
  └─ Update entity draw calls if needed
```

---

## Testing Strategy

After each step:
1. ✅ **Smoke test:** Game still runs without errors
2. ✅ **Functional test:** All gameplay mechanics work
3. ✅ **Visual test:** Rendering looks identical to before
4. ✅ **No regression:** No new bugs introduced

---

## Files to Create

```
js/
├─ utils/
│  ├─ geometry.js      (NEW)
│  ├─ array.js         (NEW)
│  └─ canvas.js        (NEW)
├─ systems/
│  ├─ upgradeSystem.js (NEW)
│  ├─ clickHandler.js  (NEW)
│  └─ entityManager.js (NEW)
└─ (existing files updated)
```

## Files to Modify

- `js/game.js` - Remove upgrade & click logic, use utilities
- `js/systems/renderer.js` - Use canvas utilities, consolidate drawing
- `js/entities/*.js` - Optional: add drawing metadata

## Files to Keep As-Is

- All constants, configs
- All entity classes (mostly)
- Core game loop logic
- Input, Collision, Difficulty, Spawner systems

---

## Risk Assessment

| Step | Risk | Mitigation |
|------|------|-----------|
| Utilities | 🟢 Low | New code, no changes to existing logic |
| Game.js updates | 🟡 Medium | Only changing how logic executes, verify each step |
| New systems | 🟡 Medium | Extract existing logic carefully, test after each extraction |
| Renderer | 🟡 Medium | Visual testing required, compare before/after |
| Entity updates | 🟢 Low | Optional metadata, backwards compatible |

---

## Success Criteria

✅ Code is more modular and reusable
✅ No duplication of similar patterns
✅ Game works identically to before refactoring
✅ Each file has a single, clear responsibility
✅ Easier to add new features (particle effects, new enemy types, etc.)
✅ Easier to test individual systems
✅ Game.js reduced from 230 lines to <150 lines
✅ Renderer.js organized into logical sections
✅ New developers can understand codebase faster
