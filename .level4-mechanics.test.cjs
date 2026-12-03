const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('script.js', 'utf8');
const seam = `
  window.__level4Test = {
    loadLevel4() {
      level4Unlocked = true;
      loadLevel(4);
    },
    state() {
      return {
        level: activeLevel,
        gravity: gravityIndex,
        environmentRotation,
        targetEnvironmentRotation,
        heat,
        health,
        resinHits,
        collectedCount,
        elixirs: escapeElixirs.map((elixir) => elixir.collected),
        puzzleComplete: gravityPuzzleComplete,
        checkpoint: { ...checkpoint },
        checkpointLabel,
        gateUnlocked,
        gateOpen: gate.openProgress,
        levelComplete,
        level5Unlocked,
        player: { ...player },
        invulnerability
      };
    },
    objects() {
      return {
        platforms: movingPlatforms,
        switches: gravitySwitches,
        fields: activeLevelData.gravityFields,
        safeZones: activeLevelData.safeZones,
        heatZones: activeLevelData.heatZones,
        droplets,
        elixirs: escapeElixirs,
        drips: fallingDrips,
        hazards: resinHazards,
        walls: activeLevelData.walls,
        gate,
        exitFlask
      };
    },
    setPlayer(x, y) {
      player.x = x * width;
      player.y = y * height;
      player.vx = 0;
      player.vy = 0;
    },
    setGravity(index) {
      gravityIndex = index;
      updateGravityHud();
    },
    switchTo(index) {
      const gravitySwitch = gravitySwitches[index];
      player.x = gravitySwitch.x * width;
      player.y = gravitySwitch.y * height;
      player.vx = 0;
      player.vy = 0;
      interactWithNearbyMechanism();
    },
    setHeat(value) {
      heat = value;
      updateHeatHud();
    },
    press(key) {
      keys.add(key);
    },
    release(key) {
      keys.delete(key);
    },
    collectDroplets,
    collectEscapeElixirs,
    getGravityFieldAtPlayer,
    getHeatZoneAtPlayer,
    getSafeZoneAtPlayer,
    updateEnvironmentRotation,
    updateMovingPlatforms,
    updateFallingDrips,
    updatePuzzleCheckpoints,
    checkResinCollisions,
    checkFallingDripCollisions,
    movePlayerAxis,
    update,
    drawCavern,
    collisionWalls() {
      return collisionWalls;
    },
    setDripAtPlayer(index) {
      const drip = fallingDrips[index];
      drip.state = 'falling';
      drip.screenX = player.x;
      drip.screenY = player.y;
      invulnerability = 0;
    },
    setHazardAtPlayer(index) {
      const hazard = resinHazards[index];
      hazard.screenX = player.x;
      hazard.screenY = player.y;
      invulnerability = 0;
    },
    setInvulnerability(value) {
      invulnerability = value;
    },
    setHealth(value) {
      health = value;
      updateHealthHud();
    },
    setResinHits(value) {
      resinHits = value;
    },
    setHeatAndUpdate(value, delta) {
      heat = value;
      update(delta);
    },
    advanceGate(delta) {
      update(delta);
    },
    completeAtExit() {
      player.x = exitFlask.screenX;
      player.y = exitFlask.screenY;
      checkExitFlask();
    },
    clickLevel5Continue() {
      completionProgressButton.click();
    },
    clickLevel5Back() {
      level5BackButton.click();
    },
    clickReplay() {
      completionRestartButton.click();
    }
  };
`;

const instrumented = source.replace(/\n\}\)\(\);\s*$/, `${seam}\n})();`);
assert.notEqual(instrumented, source, 'test seam should be injected before the game closure ends');

const elements = new Map();
function makeElement(id) {
  const classes = new Set();
  return {
    id,
    textContent: '',
    hidden: false,
    disabled: false,
    attributes: {},
    listeners: {},
    style: {},
    classList: {
      add(name) { classes.add(name); },
      remove(name) { classes.delete(name); },
      contains(name) { return classes.has(name); },
      toggle(name, force) {
        const shouldAdd = force === undefined ? !classes.has(name) : Boolean(force);
        if (shouldAdd) classes.add(name);
        else classes.delete(name);
        return shouldAdd;
      }
    },
    addEventListener(type, callback) {
      this.listeners[type] = callback;
    },
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    querySelectorAll(selector) {
      return selector === '.health-pip' ? [makeElement(), makeElement(), makeElement()] : [];
    },
    getBoundingClientRect() {
      return { width: 800, height: 600 };
    },
    focus() { this.focused = true; },
    blur() {},
    click() {
      if (this.listeners.click) this.listeners.click({ preventDefault() {} });
    }
  };
}
function element(id) {
  if (!elements.has(id)) elements.set(id, makeElement(id));
  return elements.get(id);
}

const canvas = element('game-canvas');
canvas.getContext = () => context;
const gradient = { addColorStop() {} };
const context = new Proxy({}, {
  get(target, key) {
    if (key === 'canvas') return canvas;
    if (key === 'createLinearGradient' || key === 'createRadialGradient') return () => gradient;
    if (key === 'measureText') return () => ({ width: 10 });
    if (key === 'getLineDash') return () => [];
    if (key === 'setTransform') return () => {};
    if (typeof key === 'symbol') return undefined;
    return () => {};
  },
  set(target, key, value) {
    target[key] = value;
    return true;
  }
});

const window = {
  devicePixelRatio: 1,
  addEventListener() {},
  requestAnimationFrame() {}
};
const document = {
  getElementById: element,
  querySelector(selector) { return element(selector); }
};
vm.runInNewContext(instrumented, {
  window,
  document,
  console,
  performance: { now: () => 0 }
});

const game = window.__level4Test;
game.loadLevel4();
let state = game.state();
let objects = game.objects();
assert.equal(state.level, 4);
assert.equal(objects.platforms.length >= 2, true, 'Level 4 should have moving platforms');
assert.equal(objects.switches.length >= 4, true, 'Level 4 should have gravity switches');
assert.equal(objects.fields.length > 0, true, 'Level 4 should have gravity surfaces');
assert.equal(objects.safeZones.length > 0, true, 'Level 4 should have safe zones');
assert.equal(objects.heatZones.length > 0, true, 'Level 4 should have hot terrain');
assert.equal(objects.drips.length > 0, true, 'Level 4 should have timed resin drips');

game.drawCavern(0);

const platform = objects.platforms[0];
game.setGravity(0);
game.setPlayer(platform.screenX / 800 + platform.screenWidth / 1600,
  (platform.screenY - 13) / 600);
const platformStartX = game.state().player.x;
game.updateMovingPlatforms(0.5);
assert.notEqual(game.state().player.x, platformStartX, 'supported player should ride a moving platform');

game.switchTo(1);
state = game.state();
assert.equal(state.gravity, 2, 'gravity switch should set its configured direction');
assert.equal(objects.switches[1].effect > 0, true, 'gravity switch should animate after activation');
game.updateEnvironmentRotation(0.1);
assert.notEqual(game.state().environmentRotation, 0, 'environment should rotate smoothly with gravity');
game.setPlayer(0.2, 0.54);
assert.ok(game.getGravityFieldAtPlayer(), 'special gravity surface should be detected');

game.setGravity(0);
game.setPlayer(objects.droplets[0].x, objects.droplets[0].y);
game.collectDroplets();
assert.equal(game.state().collectedCount, 0, 'wrong gravity should prevent collecting the first seal');
game.switchTo(1);
game.setPlayer(objects.droplets[0].x, objects.droplets[0].y);
game.collectDroplets();
assert.equal(game.state().collectedCount, 1, 'correct gravity should allow the first seal');

game.switchTo(0);
game.setPlayer(objects.droplets[1].x, objects.droplets[1].y);
game.collectDroplets();
assert.equal(game.state().collectedCount, 2, 'the second seal should follow the required sequence');
game.setPlayer(0.53, 0.67);
game.updatePuzzleCheckpoints();
assert.equal(game.state().checkpointLabel, 'CAVERN CHECKPOINT 01');

game.switchTo(2);
game.setPlayer(objects.droplets[2].x, objects.droplets[2].y);
game.collectDroplets();
assert.equal(game.state().collectedCount, 3);
game.setPlayer(0.77, 0.76);
game.updatePuzzleCheckpoints();
assert.equal(game.state().checkpointLabel, 'CAVERN CHECKPOINT 02');

game.switchTo(3);
game.setPlayer(objects.droplets[3].x, objects.droplets[3].y);
game.collectDroplets();
assert.equal(game.state().collectedCount, 4);
assert.equal(game.state().puzzleComplete, true, 'all four seals should release the escape route');

const drip = objects.drips[0];
drip.elapsed = 0;
game.updateFallingDrips(0);
assert.equal(drip.state, 'warning', 'resin should display a warning phase');
drip.elapsed = drip.warningDuration + 0.01;
game.updateFallingDrips(0);
assert.equal(drip.state, 'falling', 'resin should enter its falling phase after warning');
game.setPlayer(0.77, 0.76);
game.setDripAtPlayer(0);
game.checkFallingDripCollisions();
state = game.state();
assert.equal(state.health, 2, 'falling resin should damage the player');
assert.equal(state.player.x / 800, state.checkpoint.x, 'resin collision should recover to the latest checkpoint');

game.setPlayer(0.15, 0.83);
assert.ok(game.getSafeZoneAtPlayer(), 'safe zone should be detected');
game.setDripAtPlayer(0);
game.checkFallingDripCollisions();
assert.equal(game.state().health, 2, 'safe zone should block falling resin damage');
game.setHeat(40);
game.update(0.1);
assert.ok(game.state().heat < 40, 'safe zone should reduce heat');

game.setPlayer(0.4, 0.64);
assert.ok(game.getHeatZoneAtPlayer(), 'hot terrain should be detected');
game.setHeat(10);
game.press('d');
game.update(0.1);
game.release('d');
assert.ok(game.state().heat > 10, 'movement through a hot zone should raise heat');
game.setHealth(2);
game.setHazardAtPlayer(0);
const healthBeforeHazard = game.state().health;
game.checkResinCollisions();
assert.equal(game.state().health, healthBeforeHazard - 1, 'resin hazard collision should damage the player');

game.setPlayer(objects.elixirs[1].x, objects.elixirs[1].y);
game.collectEscapeElixirs();
assert.deepEqual(game.state().elixirs, [false, false], 'escape elixirs must be collected in order');
game.setPlayer(objects.elixirs[0].x, objects.elixirs[0].y);
game.collectEscapeElixirs();
assert.deepEqual(game.state().elixirs, [true, false]);
game.setPlayer(objects.elixirs[1].x, objects.elixirs[1].y);
game.collectEscapeElixirs();
assert.deepEqual(game.state().elixirs, [true, true]);
assert.equal(game.state().gateUnlocked, true, 'both elixirs and all seals should unlock the gate');
assert.ok(game.collisionWalls().includes(objects.gate), 'locked gate should block player movement');
game.setPlayer(0.15, 0.83);
game.advanceGate(0.8);
assert.equal(game.state().gateOpen, 1, 'unlocked gate should animate open');
assert.ok(!game.collisionWalls().includes(objects.gate), 'opened gate should stop blocking movement');

game.setHealth(3);
game.setHeat(0);
game.setResinHits(0);
game.completeAtExit();
state = game.state();
assert.equal(state.levelComplete, true);
assert.equal(state.level5Unlocked, true);
assert.equal(element('completion-status').textContent, 'LEVEL 4 VICTORY · LEVEL 5 UNLOCKED');
assert.equal(element('completion-score').textContent, '9,250', 'score should include the elixir and escape bonuses');
assert.equal(element('score-elixirs').textContent, '+1,000');
assert.equal(element('score-escape-bonus').textContent, '+2,500');
assert.equal(element('completion-escape-elixir-label-1').textContent, 'Escape elixir 01 · Secured');
assert.equal(element('completion-escape-elixir-label-2').textContent, 'Escape elixir 02 · Secured');
assert.equal(element('completion-progress-button').disabled, false);

game.clickLevel5Continue();
assert.equal(element('level5-title-screen').hidden, false, 'Continue should open the Level 5 unlock card');
assert.equal(element('completion-screen').hidden, true);
game.clickLevel5Back();
assert.equal(element('level5-title-screen').hidden, true);
assert.equal(element('completion-screen').hidden, false);
game.clickReplay();
state = game.state();
assert.equal(state.levelComplete, false);
assert.equal(state.level5Unlocked, true, 'replay should preserve the Level 5 unlock');
assert.equal(state.collectedCount, 0);
assert.deepEqual(state.elixirs, [false, false]);
assert.equal(element('level5-title-screen').hidden, true);

console.log('Level 4 mechanics and victory/progression checks passed.');
