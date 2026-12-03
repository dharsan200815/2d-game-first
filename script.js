(() => {
  const canvas = document.getElementById('game-canvas');
  const startScreen = document.getElementById('start-screen');
  const beginButton = document.getElementById('begin-button');
  const positionValue = document.getElementById('position-value');
  const depthValue = document.getElementById('depth-value');
  const levelLocation = document.getElementById('level-location');
  const collectibleValue = document.getElementById('collectible-value');
  const collectibleLabel = document.getElementById('collectible-label');
  const collectibleCountLabel = document.getElementById('collectible-count');
  const vaporCount = document.getElementById('vapor-count');
  const vaporValue = document.getElementById('vapor-value');
  const pureElixirCount = document.getElementById('pure-elixir-count');
  const pureElixirLabel = document.getElementById('pure-elixir-label');
  const pureElixirValue = document.getElementById('pure-elixir-value');
  const stationProgress = document.getElementById('station-progress');
  const stationProgressValue = document.getElementById('station-progress-value');
  const stationMarkers = [
    document.getElementById('station-marker-1'),
    document.getElementById('station-marker-2'),
    document.getElementById('station-marker-3')
  ];
  const healthValue = document.getElementById('health-value');
  const healthPips = Array.from(healthValue.querySelectorAll('.health-pip'));
  const heatMeter = document.getElementById('heat-meter');
  const heatValue = document.getElementById('heat-value');
  const heatTrack = document.getElementById('heat-track');
  const heatFill = document.getElementById('heat-fill');
  const heatZoneLabel = document.getElementById('heat-zone-label');
  const coolantStatus = document.getElementById('coolant-status');
  const pressureMeter = document.getElementById('pressure-meter');
  const pressureValue = document.getElementById('pressure-value');
  const pressureTrack = document.getElementById('pressure-track');
  const pressureFill = document.getElementById('pressure-fill');
  const pressureStatus = document.getElementById('pressure-status');
  const gravityValue = document.getElementById('gravity-value');
  const gravityStatus = document.getElementById('gravity-status');
  const gravityTimer = document.getElementById('gravity-timer');
  const gravitySurfaceLabel = document.getElementById('gravity-surface-label');
  const gravityControlNote = document.getElementById('gravity-control-note');
  const barrierStatus = document.getElementById('barrier-status');
  const dripStatus = document.getElementById('drip-status');
  const safeZoneStatus = document.getElementById('safe-zone-status');
  const gateStatus = document.getElementById('gate-status');
  const gateStatusLabel = document.getElementById('gate-status-label');
  const objectiveValue = document.getElementById('objective-value');
  const objectiveHeading = document.getElementById('objective-heading');
  const objectiveGuidance = document.getElementById('objective-guidance');
  const gameOverScreen = document.getElementById('game-over-screen');
  const restartButton = document.getElementById('restart-button');
  const gameOverRestartLabel = document.getElementById('game-over-restart-label');
  const completionScreen = document.getElementById('completion-screen');
  const completionRestartButton = document.getElementById('completion-restart-button');
  const completionRestartLabel = document.getElementById('completion-restart-label');
  const completionLevelName = document.getElementById('completion-level-name');
  const completionKicker = document.getElementById('completion-kicker-text');
  const completionCopy = document.getElementById('completion-copy');
  const completionStatus = document.getElementById('completion-status');
  const completionActions = document.querySelector('.completion-actions');
  const completionFourthDrop = document.getElementById('completion-fourth-drop');
  const completionCoolantRow = document.getElementById('completion-coolant-row');
  const completionCoolantLabel = document.getElementById('completion-coolant-label');
  const completionEscapeElixirRows = [
    document.getElementById('completion-escape-elixir-1'),
    document.getElementById('completion-escape-elixir-2')
  ];
  const completionEscapeElixirLabels = [
    document.getElementById('completion-escape-elixir-label-1'),
    document.getElementById('completion-escape-elixir-label-2')
  ];
  const completionItemLabels = [
    document.getElementById('completion-item-1'),
    document.getElementById('completion-item-2'),
    document.getElementById('completion-item-3'),
    document.getElementById('completion-item-4')
  ];
  const completionVitals = document.getElementById('completion-vitals');
  const completionHits = document.getElementById('completion-hits');
  const completionHeat = document.getElementById('completion-heat');
  const completionScore = document.getElementById('completion-score');
  const scoreDrops = document.getElementById('score-drops');
  const scoreVitals = document.getElementById('score-vitals');
  const scoreHazards = document.getElementById('score-hazards');
  const scoreHazardsLabel = document.getElementById('score-hazards-label');
  const completionHitsLabel = document.getElementById('completion-hits-label');
  const scoreHeat = document.getElementById('score-heat');
  const scoreElixirRow = document.getElementById('score-elixir-row');
  const scoreElixirs = document.getElementById('score-elixirs');
  const scoreEscapeBonusRow = document.getElementById('score-escape-bonus-row');
  const scoreEscapeBonus = document.getElementById('score-escape-bonus');
  const completionProgressButton = document.getElementById('completion-progress-button');
  const completionProgressLabel = document.getElementById('completion-progress-label');
  const level2Message = document.getElementById('level2-message');
  const level2TitleScreen = document.getElementById('level2-title-screen');
  const level2StartButton = document.getElementById('level2-start-button');
  const level2BackButton = document.getElementById('level2-back-button');
  const level3TitleScreen = document.getElementById('level3-title-screen');
  const level3StartButton = document.getElementById('level3-start-button');
  const level3BackButton = document.getElementById('level3-back-button');
  const level4TitleScreen = document.getElementById('level4-title-screen');
  const level4StartButton = document.getElementById('level4-start-button');
  const level4BackButton = document.getElementById('level4-back-button');
  const level5TitleScreen = document.getElementById('level5-title-screen');
  const level5StartButton = document.getElementById('level5-start-button');
  const level5BackButton = document.getElementById('level5-back-button');
  const completionForbiddenElixirRow = document.getElementById('completion-forbidden-elixir-row');
  const completionForbiddenElixirLabel = document.getElementById('completion-forbidden-elixir-label');
  const hintAtmosphere = document.getElementById('hint-atmosphere');
  const hintInteractKey = document.getElementById('hint-interact-key');
  const hintInteractCopy = document.getElementById('hint-interact-copy');
  const context = canvas.getContext('2d');

  if (!context) {
    throw new Error('Amber Alembic requires a browser with Canvas 2D support.');
  }

  function getCondenserSequence() {
    return activeLevelData.condenserSequence ||
      (activeLevelData.condensers || []).map((condenser, index) => index);
  }

  function getCondenserSequenceOrder(stationIndex) {
    return getCondenserSequence().indexOf(stationIndex) + 1;
  }

  function getCollectedEscapeElixirCount() {
    return escapeElixirs.filter((elixir) => elixir.collected).length;
  }

  function getVaporStreamAtPlayer() {
    if (activeLevel !== 3) return null;
    const playerLeft = player.x - playerHalfWidth;
    const playerRight = player.x + playerHalfWidth;
    const playerTop = player.y - playerHalfHeight;
    const playerBottom = player.y + playerHalfHeight;
    const streams = activeLevelData.vaporStreams || [];
    for (let index = 0; index < streams.length; index += 1) {
      const stream = streams[index];
      const left = stream.x * width;
      const right = left + stream.width * width;
      const top = stream.y * height;
      const bottom = top + stream.height * height;
      if (playerRight > left && playerLeft < right && playerBottom > top && playerTop < bottom) {
        return { stream, index };
      }
    }
    return null;
  }

  function updateGravityHud() {
    const activeSurface = activeLevel === 4 || activeLevel === 5 ? getGravityFieldAtPlayer() : null;
    const effectiveGravityIndex = activeSurface && activeSurface.gravityIndex !== undefined
      ? activeSurface.gravityIndex
      : gravityIndex;
    gravityValue.textContent = gravityDirections[effectiveGravityIndex].label;
    const timedGravity = activeLevel === 2;
    gravityStatus.classList.toggle('is-timed', timedGravity);
    gravityStatus.classList.toggle('is-surface', Boolean(activeSurface));
    gravityTimer.hidden = !timedGravity;
    gravitySurfaceLabel.hidden = !activeSurface;
    gravityControlNote.hidden = activeLevel !== 3 && activeLevel !== 4 && activeLevel !== 5;
    if (activeLevel === 4 || activeLevel === 5) {
      gravityControlNote.textContent = nearbyGravitySwitch
        ? `PRESS E · ${gravityDirections[nearbyGravitySwitch.gravitySwitch.gravityIndex].label}`
        : activeSurface ? 'LOCAL GRAVITY · INPUT READY' : 'FIND SWITCH · PRESS E';
    }
    const timerText = timedGravity
      ? `NEXT SHIFT IN ${Math.max(1, Math.ceil(gravityShiftInterval - gravityCycleElapsed))}S`
      : '';
    if (timerText !== displayedGravityTimer) {
      gravityTimer.textContent = timerText;
      displayedGravityTimer = timerText;
    }
  }

  function spawnVaporStreamContactParticles(stream, entering) {
    const flowAngle = Math.atan2(stream.directionY, stream.directionX) + (entering ? Math.PI : 0);
    for (let index = 0; index < 8; index += 1) {
      const angle = flowAngle + (index / 7 - .5) * Math.PI;
      const speed = 22 + (index % 4) * 9;
      pickupParticles.push({
        x: player.x,
        y: player.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + (index % 3),
        life: .48,
        maxLife: .48,
        warmth: false,
        coolant: false,
        vapor: true,
        angle
      });
    }
  }

  function updateGateHud(message) {
    gateStatus.classList.toggle('is-open', gateUnlocked);
    gateStatus.classList.toggle('is-blocked', !gateUnlocked && Boolean(message));
    gateStatusLabel.textContent = message || (gateUnlocked
      ? activeLevel === 4 ? 'ESCAPE ROUTE CLEAR · EXIT READY'
        : activeLevel === 5 ? 'ALEMBIC PURIFIED · EXIT READY' : 'GATE OPEN · EXIT READY'
      : gateProgressLabel());
  }

  function gateProgressLabel() {
    if (activeLevel === 4) {
      return `GATE SEALED · D${collectedCount}/${droplets.length} E${getCollectedEscapeElixirCount()}/${escapeElixirs.length}`;
    }
    if (activeLevel === 5) {
      return `GATE SEALED · C${collectedCount}/${droplets.length} M${activatedCondenserIndices.size}/${activeLevelData.condensers.length} E${pureElixirCollected ? 1 : 0}/1`;
    }
    if (activeLevel !== 3) return `GATE SEALED · ${collectedCount}/${droplets.length} DROPS`;
    return `GATE SEALED · D${collectedCount}/${droplets.length} V${vaporCollectedCount}/${vaporCollectibles.length} C${activatedCondenserIndices.size}/${activeLevelData.condensers.length} E${pureElixirCollected ? 1 : 0}/1`;
  }

  function updateObjectiveHud() {
    objectiveHeading.textContent = `LEVEL ${activeLevel} OBJECTIVE`;
    const hazardName = activeLevel === 3 ? 'VAPOR' : activeLevel === 4 ? 'CINDER' : activeLevel === 5 ? 'ALCHEMY' : 'RESIN';
    const hazardGuidance = resinHits === 0
      ? `AVOID ${hazardName} · REST TO COOL`
      : `${hazardName} HITS · ${resinHits} · REST TO COOL`;
    if (levelComplete) {
      objectiveValue.textContent = `LEVEL ${activeLevel} COMPLETE`;
      objectiveGuidance.textContent = activeLevel === 5 ? 'FORBIDDEN ELIXIR RECOVERED' : 'AMBER FLASK RECOVERED';
    } else if (activeLevel === 4 && gravityPuzzleComplete) {
      const elixirCount = getCollectedEscapeElixirCount();
      if (elixirCount < escapeElixirs.length) {
        const nextElixirIndex = escapeElixirs.findIndex((elixir) => !elixir.collected);
        objectiveValue.textContent = `ESCAPE ELIXIRS · ${elixirCount}/${escapeElixirs.length}`;
        objectiveGuidance.textContent = `CROSS HOT RESIN LANE · RECOVER ELIXIR ${String(nextElixirIndex + 1).padStart(2, '0')}`;
      } else {
        objectiveValue.textContent = 'ESCAPE ROUTE CLEAR';
        objectiveGuidance.textContent = 'GATE OPEN · REACH THE EXIT FLASK';
      }
    } else if (activeLevel === 4) {
      const nextDrop = droplets.find((droplet) => !droplet.collected);
      const nextIndex = droplets.indexOf(nextDrop);
      objectiveValue.textContent = `GRAVITY ROUTE · ${collectedCount}/${droplets.length}`;
      objectiveGuidance.textContent = nextDrop
        ? `SET ${gravityDirections[nextDrop.gravityIndex].label} · REACH DROP ${String(nextIndex + 1).padStart(2, '0')}`
        : 'ALL SEALS ALIGNED';
    } else if (activeLevel === 5 && collectedCount < droplets.length) {
      const nextDrop = droplets.find((droplet) => !droplet.collected);
      const nextIndex = droplets.indexOf(nextDrop);
      objectiveValue.textContent = `CATALYSTS · ${collectedCount}/${droplets.length}`;
      objectiveGuidance.textContent = nextDrop
        ? `SET ${gravityDirections[nextDrop.gravityIndex].label} · RECOVER CATALYST ${String(nextIndex + 1).padStart(2, '0')}`
        : 'ALL CATALYSTS CHARGED';
    } else if (activeLevel === 5 && activatedCondenserIndices.size < activeLevelData.condensers.length) {
      const nextStation = getCondenserSequence()[condenserSequenceProgress];
      const targetMachine = nearbyCondenser
        ? activeLevelData.condensers[nearbyCondenser.index]
        : activeLevelData.condensers[nextStation];
      objectiveValue.textContent = `CHARGE ALEMBIC MACHINES · ${condenserSequenceProgress}/${activeLevelData.condensers.length}`;
      objectiveGuidance.textContent = condenserFeedbackTimer > 0
        ? condenserFeedback
        : nearbyCondenser && !activatedCondenserIndices.has(nearbyCondenser.index)
          ? collectedCount < droplets.length
            ? 'RECOVER ALL FOUR CATALYSTS FIRST'
            : gravityIndex !== targetMachine.gravityIndex
              ? `SET ${gravityDirections[targetMachine.gravityIndex].label} · ${targetMachine.name}`
              : nearbyCondenser.index === nextStation
                ? `PRESS E · ${targetMachine.name}`
                : `WRONG ORDER · NEXT ${activeLevelData.condensers[nextStation].name}`
          : `ACTIVATE ${activeLevelData.condensers[nextStation].name} NEXT`;
    } else if (activeLevel === 5 && pureElixirSpawned && !pureElixirCollected) {
      objectiveValue.textContent = 'RECOVER THE FORBIDDEN ELIXIR';
      objectiveGuidance.textContent = 'THE THREE MACHINES ARE ALIGNED · TOUCH THE ELIXIR';
    } else if (gateUnlocked) {
      objectiveValue.textContent = 'GATE OPEN · REACH EXIT FLASK';
      objectiveGuidance.textContent = hazardGuidance;
    } else if (activeLevel === 3 && vaporCollectedCount < vaporCollectibles.length) {
      objectiveValue.textContent = `COLLECT VAPOR MOTES · ${vaporCollectedCount}/${vaporCollectibles.length}`;
      objectiveGuidance.textContent = condenserFeedbackTimer > 0
        ? condenserFeedback
        : vaporFeedbackTimer > 0
          ? vaporFeedback
        : 'CHARGE NUMBERED CONDENSERS IN ORDER AFTER COLLECTING VAPOR';
    } else if (activeLevel === 3 && activatedCondenserIndices.size < activeLevelData.condensers.length) {
      objectiveValue.textContent = `ACTIVATE CONDENSERS · ${activatedCondenserIndices.size}/${activeLevelData.condensers.length}`;
      objectiveGuidance.textContent = condenserFeedbackTimer > 0
        ? condenserFeedback
        : vaporFeedbackTimer > 0
          ? vaporFeedback
        : nearbyCondenser && !activatedCondenserIndices.has(nearbyCondenser.index)
          ? `PRESS E · SEQUENCE ${String(getCondenserSequenceOrder(nearbyCondenser.index)).padStart(2, '0')}`
          : nearbyCondenser
            ? `SEQUENCE PROGRESS · ${condenserSequenceProgress}/${activeLevelData.condensers.length}`
            : nearbyControlValve
              ? `CONTROL VALVE ${String(nearbyControlValve.index + 1).padStart(2, '0')} · PRESS E TO VENT`
              : `ACTIVATE CONDENSERS IN ORDER · ${condenserSequenceProgress}/${activeLevelData.condensers.length}`;
    } else if (activeLevel === 3 && pureElixirSpawned && !pureElixirCollected) {
      objectiveValue.textContent = 'COLLECT THE PURE ELIXIR';
      objectiveGuidance.textContent = collectedCount === droplets.length
        ? 'PURE ELIXIR RELEASED · TOUCH IT TO OPEN THE EXIT'
        : 'PURE ELIXIR RELEASED · COLLECT IT AND REMAINING DROPS';
    } else {
      const collectibleName = activeLevel === 1 || activeLevel === 4 ? 'AMBER' : activeLevel === 2 ? 'RESIN' : 'CONDENSATE';
      objectiveValue.textContent = `COLLECT ${collectibleName} DROPS · ${collectedCount}/${droplets.length}`;
      objectiveGuidance.textContent = hazardGuidance;
    }
    if (activeLevel === 3 && !levelComplete && condenserFeedbackTimer > 0) {
      objectiveGuidance.textContent = condenserFeedback;
    }
    if (activeLevel === 3 && !levelComplete && pressureFeedbackTimer > 0) {
      objectiveGuidance.textContent = pressureFeedback;
    }
    if (activeLevel === 3 && !levelComplete && gravityFeedbackTimer > 0) {
      objectiveGuidance.textContent = gravityFeedback;
    }
    if (activeLevel === 4 && !levelComplete && gravityFeedbackTimer > 0) {
      objectiveGuidance.textContent = gravityFeedback;
    }
    if (activeLevel === 4 && !levelComplete && checkpointFeedbackTimer > 0) {
      objectiveGuidance.textContent = checkpointFeedback;
    }
    if (activeLevel === 5 && !levelComplete && condenserFeedbackTimer > 0) {
      objectiveGuidance.textContent = condenserFeedback;
    }
    if (activeLevel === 5 && !levelComplete && gravityFeedbackTimer > 0) {
      objectiveGuidance.textContent = gravityFeedback;
    }
    if (activeLevel === 5 && !levelComplete && checkpointFeedbackTimer > 0) {
      objectiveGuidance.textContent = checkpointFeedback;
    }
    if (activeLevel === 3 && !levelComplete && pureElixirSpawned && !pureElixirCollected && !gateUnlocked) {
      objectiveGuidance.textContent = collectedCount === droplets.length
        ? 'PURE ELIXIR RELEASED · TOUCH IT TO OPEN THE EXIT'
        : 'PURE ELIXIR RELEASED · COLLECT IT AND REMAINING DROPS';
    }
  }

  function updateLevelHud() {
    levelLocation.textContent = activeLevelData.location;
    const collectibleName = activeLevel === 1 || activeLevel === 4 ? 'AMBER'
      : activeLevel === 2 ? 'RESIN' : activeLevel === 5 ? 'CATALYST' : 'CONDENSATE';
    collectibleLabel.textContent = `${collectibleName} DROPS`;
    collectibleCountLabel.setAttribute('aria-label', `${collectibleName.charAt(0)}${collectibleName.slice(1).toLowerCase()} droplets collected`);
    updateVaporHud();
    updatePureElixirHud();
    hintAtmosphere.textContent = activeLevel === 1
      ? 'A QUIET PLACE, FAR BELOW'
      : activeLevel === 2 ? 'CYAN ROUTES AVOID HEAT POOLS'
        : activeLevel === 3 ? 'GRAVITY SHIFTS EVERY 5 MOVES · FOLLOW FIELD ARROWS'
          : activeLevel === 4 ? 'SHIFT GRAVITY · RIDE PLATFORMS · RECOVER DROPS IN ORDER'
            : 'CHARGE THE MACHINES · RECOVER THE FORBIDDEN ELIXIR';
    hintInteractKey.hidden = activeLevel !== 3 && activeLevel !== 4 && activeLevel !== 5;
    hintInteractCopy.hidden = activeLevel !== 3 && activeLevel !== 4 && activeLevel !== 5;
    hintInteractCopy.textContent = activeLevel === 4 ? 'NEAR SWITCH' : activeLevel === 5 ? 'NEAR MACHINE' : 'TO INTERACT';
    completionItemLabels.forEach((label, index) => {
      const itemName = activeLevel === 1 || activeLevel === 4 ? 'Amber'
        : activeLevel === 2 ? 'Resin' : activeLevel === 5 ? 'Catalyst' : 'Condensate';
      label.textContent = `${itemName} drop ${String(index + 1).padStart(2, '0')}`;
    });
    completionFourthDrop.hidden = droplets.length < 4;
    completionCoolantRow.hidden = activeLevel !== 2 || coolantDrops.length === 0;
    completionCoolantLabel.textContent = `Coolant ${coolantCollectedCount}/${coolantDrops.length}`;
    updateCondenserHud();
    updatePressureHud();
    updateSafeZoneHud(null);
  }

  function updateVaporHud() {
    vaporCount.hidden = activeLevel !== 3;
    vaporValue.textContent = `${vaporCollectedCount} / ${vaporCollectibles.length}`;
    vaporCount.setAttribute('aria-label', `Vapor motes collected: ${vaporCollectedCount} of ${vaporCollectibles.length}`);
  }

  function updatePureElixirHud() {
    const escapeElixirCount = getCollectedEscapeElixirCount();
    const isEscapeRoute = activeLevel === 4;
    const isForbiddenElixir = activeLevel === 5;
    const visible = (activeLevel === 3 && pureElixirSpawned) || isEscapeRoute ||
      (isForbiddenElixir && pureElixirSpawned);
    const isCollected = isEscapeRoute
      ? escapeElixirs.length > 0 && escapeElixirCount === escapeElixirs.length
      : pureElixirCollected;
    pureElixirCount.hidden = !visible;
    pureElixirLabel.textContent = isEscapeRoute ? 'ESCAPE ELIXIRS' : isForbiddenElixir ? 'FORBIDDEN ELIXIR' : 'PURE ELIXIR';
    pureElixirCount.classList.toggle('is-ready', visible && !isCollected);
    pureElixirCount.classList.toggle('is-collected', visible && isCollected);
    pureElixirValue.textContent = isEscapeRoute
      ? `${escapeElixirCount} / ${escapeElixirs.length}`
      : pureElixirCollected ? 'SECURED' : 'READY';
    pureElixirCount.setAttribute(
      'aria-label',
      isEscapeRoute
        ? `Escape elixirs collected: ${escapeElixirCount} of ${escapeElixirs.length}`
        : pureElixirCollected
          ? isForbiddenElixir ? 'Forbidden elixir collected' : 'Pure elixir collected'
          : visible
            ? isForbiddenElixir ? 'Forbidden elixir available to collect' : 'Pure elixir available to collect'
            : isForbiddenElixir ? 'Forbidden elixir not yet available' : 'Pure elixir not yet available'
    );
  }

  function updateCondenserHud() {
    stationProgress.hidden = activeLevel !== 3 && activeLevel !== 5;
    const total = activeLevelData.condensers ? activeLevelData.condensers.length : 0;
    const machineName = activeLevel === 5 ? 'alchemy machine' : 'condenser';
    stationProgress.classList.toggle('is-error', condenserSequenceErrorTimer > 0);
    stationProgressValue.textContent = `${condenserSequenceProgress} / ${total}`;
    stationProgress.setAttribute('aria-valuemax', String(total));
    stationProgress.setAttribute('aria-valuenow', String(condenserSequenceProgress));
    const sequence = getCondenserSequence();
    const nextStation = sequence[condenserSequenceProgress];
    stationProgress.setAttribute(
      'aria-label',
      `${condenserSequenceProgress} of ${total} ${machineName} sequence steps complete${nextStation === undefined ? '' : `; next is ${machineName} ${getCondenserSequenceOrder(nextStation)}`}`
    );
    stationMarkers.forEach((marker, stepIndex) => {
      const stationIndex = sequence[stepIndex];
      marker.classList.toggle('is-active', activatedCondenserIndices.has(stationIndex));
      marker.classList.toggle('is-next', stepIndex === condenserSequenceProgress && stepIndex < total);
      marker.classList.toggle('is-error', Boolean(condenserErrorEffects[stationIndex]));
    });
  }

  function updateCompletionActions() {
    const levelOneComplete = activeLevel === 1;
    const levelTwoComplete = activeLevel === 2;
    const levelThreeComplete = activeLevel === 3;
    const levelFourComplete = activeLevel === 4;
    const levelFiveComplete = activeLevel === 5;
    const progressionUnlocked = levelOneComplete ? level2Unlocked
      : levelTwoComplete ? level3Unlocked
        : levelThreeComplete ? level4Unlocked
          : levelFourComplete ? level5Unlocked : false;
    completionProgressButton.disabled = levelFiveComplete || (levelFourComplete && !level5Unlocked);
    completionProgressButton.classList.toggle('is-unlocked', progressionUnlocked || levelFourComplete);
    completionProgressButton.setAttribute('aria-pressed', String(progressionUnlocked || levelFourComplete));
    completionActions.classList.toggle('is-single', levelFiveComplete || (levelFourComplete && !level5Unlocked));
    completionProgressLabel.textContent = levelOneComplete
      ? (level2Unlocked ? 'ENTER RESIN LABYRINTH' : 'UNLOCK LEVEL 2')
      : levelTwoComplete ? 'CONTINUE TO LEVEL 3'
        : levelThreeComplete ? 'CONTINUE TO LEVEL 4'
          : levelFourComplete ? 'CONTINUE TO LEVEL 5' : levelFiveComplete ? 'FIELD JOURNAL COMPLETE' : 'CONTINUE';
    completionRestartLabel.textContent = levelOneComplete
      ? 'REPLAY LEVEL 1'
      : levelTwoComplete ? 'REPLAY RESIN LABYRINTH'
        : levelThreeComplete ? 'REPLAY VAPOR CONDENSATION'
          : levelFourComplete ? 'REPLAY THE SHIFTING CAVERN' : 'REPLAY THE FORBIDDEN ALEMBIC';
    gameOverRestartLabel.textContent = `RESTART LEVEL ${activeLevel}`;
    level2Message.textContent = levelOneComplete
      ? (level2Unlocked
        ? 'RESIN LABYRINTH IS UNLOCKED · READY TO ENTER'
        : 'Unlock the next expedition or replay Level 1.')
      : levelTwoComplete
        ? 'LEVEL 2 CLEARED · LEVEL 3 UNLOCKED'
        : levelThreeComplete
          ? 'VAPOR CONDENSATION CLEARED · LEVEL 4 UNLOCKED.'
          : levelFourComplete
            ? 'LEVEL 5 UNLOCKED · CONTINUE TO THE NEXT JOURNAL ENTRY.'
            : levelFiveComplete
              ? 'THE FORBIDDEN ALEMBIC IS SEALED · REPLAY THIS EXPEDITION.'
              : 'THE RESIN LABYRINTH IS CLEARED · REPLAY IT OR RETURN TO LEVEL 1.';
  }

  function showLevel2Title() {
    if (!levelComplete || activeLevel !== 1) return;
    level2Unlocked = true;
    updateCompletionActions();
    completionScreen.hidden = true;
    level2TitleScreen.hidden = false;
    level2StartButton.focus();
  }

  function activateCompletionProgress() {
    if (!levelComplete) return;
    if (activeLevel === 1) {
      showLevel2Title();
      return;
    }
    if (activeLevel === 2) showLevel3Title();
    if (activeLevel === 3) showLevel4Title();
    if (activeLevel === 4) showLevel5Title();
  }

  function showLevel3Title() {
    if (!levelComplete || activeLevel !== 2 || !level3Unlocked) return;
    completionScreen.hidden = true;
    level3TitleScreen.hidden = false;
    level3StartButton.focus();
  }

  function showLevel4Title() {
    if (!levelComplete || activeLevel !== 3 || !level4Unlocked) return;
    completionScreen.hidden = true;
    level4TitleScreen.hidden = false;
    level4StartButton.focus();
  }

  function showLevel5Title() {
    if (!levelComplete || activeLevel !== 4 || !level5Unlocked) return;
    completionScreen.hidden = true;
    level5TitleScreen.hidden = false;
    level5StartButton.focus();
  }

  function returnToLevel2Results() {
    level3TitleScreen.hidden = true;
    completionScreen.hidden = false;
    completionProgressButton.focus();
  }

  function returnToLevel3Results() {
    level4TitleScreen.hidden = true;
    completionScreen.hidden = false;
    completionProgressButton.focus();
  }

  function returnToLevel4Results() {
    level5TitleScreen.hidden = true;
    completionScreen.hidden = false;
    completionProgressButton.focus();
  }

  function replayCompletedLevel() {
    if (activeLevel === 1) {
      restartLevel();
      return;
    }
    loadLevel(activeLevel);
  }

  function beginLevel2() {
    if (!level2Unlocked) return;
    loadLevel(2);
  }

  function beginLevel3() {
    if (!level3Unlocked) return;
    loadLevel(3);
  }

  function beginLevel4() {
    if (!level4Unlocked) return;
    loadLevel(4);
  }

  function beginLevel5() {
    if (!level5Unlocked) return;
    loadLevel(5);
  }

  function returnToLevel1Results() {
    level2TitleScreen.hidden = true;
    completionScreen.hidden = false;
    completionProgressButton.focus();
  }

  function refreshCollisionWalls() {
    const levelWalls = activeLevel === 3 ? walls.concat(condenserColliders)
      : activeLevel === 4 ? walls.concat(movingPlatformColliders)
        : activeLevel === 5 ? walls.concat(condenserColliders, movingPlatformColliders) : walls;
    const baseWalls = gateUnlocked ? levelWalls : levelWalls.concat(gate);
    collisionWalls = baseWalls.concat(
      activeLevel === 2 || activeLevel === 5
        ? barriers.filter((barrier) => barrier.state === 'closed').map((barrier) => barrier.collider)
        : []
    );
  }

  function showLockedGateFeedback() {
    if (gateUnlocked) return;
    if (gateFeedbackTimer > 0) return;
    gate.lockedFlash = .55;
    gateFeedbackTimer = 1.8;
    updateGateHud(gateProgressLabel().replace('GATE SEALED · ', 'LOCKED · '));
  }

  function showBarrierFeedback(barrierIndex) {
    const barrier = barriers[barrierIndex];
    if (!barrier) return;
    barrier.feedbackTimer = .45;
    updateBarrierHud();
  }

  function unlockGate() {
    if (collectedCount < droplets.length ||
      (activeLevel === 3 && (vaporCollectedCount < vaporCollectibles.length ||
        activatedCondenserIndices.size < activeLevelData.condensers.length ||
        !pureElixirCollected)) ||
      (activeLevel === 4 && (!gravityPuzzleComplete ||
        getCollectedEscapeElixirCount() < escapeElixirs.length)) ||
      (activeLevel === 5 && (activatedCondenserIndices.size < activeLevelData.condensers.length ||
        !pureElixirCollected))) return;
    if (gateUnlocked) return;
    gateUnlocked = true;
    gate.openProgress = 0;
    gate.lockedFlash = 0;
    gateFeedbackTimer = 0;
    refreshCollisionWalls();
    updateGateHud(activeLevel === 4 ? 'ESCAPE ROUTE CLEAR · EXIT READY'
      : activeLevel === 5 ? 'ALEMBIC PURIFIED · EXIT READY' : 'GATE OPEN · EXIT READY');
    updateObjectiveHud();
  }

  function checkGateRequirements() {
    if (collectedCount === droplets.length &&
      (activeLevel !== 3 || (vaporCollectedCount === vaporCollectibles.length &&
        activatedCondenserIndices.size === activeLevelData.condensers.length &&
        pureElixirCollected)) &&
      (activeLevel !== 4 || (gravityPuzzleComplete &&
        getCollectedEscapeElixirCount() === escapeElixirs.length)) &&
      (activeLevel !== 5 || (activatedCondenserIndices.size === activeLevelData.condensers.length &&
        pureElixirCollected))) {
      unlockGate();
    } else {
      updateGateHud();
      updateObjectiveHud();
    }
  }

  function updateHeatHud() {
    const roundedHeat = Math.round(heat);
    if (roundedHeat === displayedHeat) return;
    displayedHeat = roundedHeat;
    heatValue.textContent = `${roundedHeat}%`;
    heatFill.style.width = `${roundedHeat}%`;
    heatTrack.setAttribute('aria-valuenow', String(roundedHeat));
    heatMeter.classList.toggle('is-hot', roundedHeat >= 75);
  }

  function updateHeatZoneHud(heatZone) {
    const safeZone = Boolean(heatZone && heatZone.safeZone);
    const insideHeatZone = Boolean(heatZone && !heatZone.condenser && !safeZone);
    const nearCondenser = Boolean(heatZone && heatZone.condenser);
    heatMeter.classList.toggle('is-environmental', insideHeatZone);
    heatMeter.classList.toggle('is-condensing', nearCondenser);
    heatMeter.classList.toggle('is-safe', safeZone);
    heatZoneLabel.hidden = !insideHeatZone && !nearCondenser && !safeZone;
    heatZoneLabel.textContent = safeZone
      ? 'SAFE ZONE · COOLING'
      : nearCondenser ? 'CONDENSER COOLING' : 'HEAT ZONE';
  }

  function updateSafeZoneHud(zone) {
    const message = (activeLevel === 4 || activeLevel === 5) && zone ? 'SAFE ZONE · HAZARDS BLOCKED' : '';
    safeZoneStatus.hidden = !message;
    if (safeZoneStatus.textContent !== message) safeZoneStatus.textContent = message;
  }

  function updateCoolantHud() {
    const remaining = Math.max(0, coolantDrops.length - coolantCollectedCount);
    coolantStatus.hidden = activeLevel !== 2 || coolantDrops.length === 0;
    coolantStatus.textContent = coolantFeedbackTimer > 0
      ? `${coolantFeedbackCooledAmount > 0 ? `COOLED -${coolantFeedbackCooledAmount}%` : 'COOLANT USED'} · ${remaining} LEFT`
      : remaining > 0 ? `COOLANT ${remaining} LEFT` : 'COOLANT DEPLETED';
    heatMeter.classList.toggle('is-cooled', coolantFeedbackTimer > 0 && coolantFeedbackCooledAmount > 0);
  }

  function updatePressureHud() {
    pressureMeter.hidden = activeLevel !== 3;
    const roundedPressure = Math.round(pressure);
    pressureValue.textContent = `${roundedPressure}%`;
    pressureFill.style.width = `${roundedPressure}%`;
    pressureTrack.setAttribute('aria-valuenow', String(roundedPressure));
    pressureMeter.classList.toggle('is-warning', pressure >= 50 && pressure < 80);
    pressureMeter.classList.toggle('is-critical', pressure >= 80);
    pressureStatus.textContent = pressureFeedbackTimer > 0
      ? pressureFeedback
      : pressure >= 80
        ? 'HIGH PRESSURE · VENT AT A VALVE'
        : pressure >= 50
          ? 'PRESSURE RISING · VENT AT A VALVE'
          : 'PRESSURE STABLE';
  }

  function updateBarrierHud() {
    const warningIndex = barriers.findIndex((barrier) => barrier.state === 'warning');
    const closedIndex = barriers.findIndex((barrier) => barrier.state === 'closed');
    const activeIndex = warningIndex >= 0 ? warningIndex : closedIndex;
    const activeBarrier = activeIndex >= 0 ? barriers[activeIndex] : null;
    barrierStatus.hidden = (activeLevel !== 2 && activeLevel !== 5) || !activeBarrier;
    const message = !activeBarrier ? '' : activeBarrier.state === 'warning'
      ? activeBarrier.waitingForClear
        ? `BARRIER ${String(activeIndex + 1).padStart(2, '0')} WAITING · MOVE CLEAR`
        : `BARRIER ${String(activeIndex + 1).padStart(2, '0')} CLOSING IN ${Math.max(1, Math.ceil(activeBarrier.warningRemaining))}S`
      : `BARRIER ${String(activeIndex + 1).padStart(2, '0')} CLOSED`;
    if (barrierStatus.textContent !== message) barrierStatus.textContent = message;
    barrierStatus.classList.toggle('is-warning', Boolean(activeBarrier && activeBarrier.state === 'warning'));
    barrierStatus.classList.toggle('is-closed', Boolean(activeBarrier && activeBarrier.state === 'closed'));
    barrierStatus.classList.toggle('is-impact', barriers.some((barrier) => barrier.feedbackTimer > 0));
  }

  function updateDripHud() {
    const activeIndex = fallingDrips.findIndex((drip) => drip.state === 'warning' || drip.state === 'falling');
    const activeDrip = activeIndex >= 0 ? fallingDrips[activeIndex] : null;
    dripStatus.hidden = (activeLevel !== 2 && activeLevel !== 4 && activeLevel !== 5) || !activeDrip;
    const message = !activeDrip ? '' : activeDrip.state === 'warning'
      ? `${activeLevel === 5 ? 'ALCHEMY' : 'RESIN'} DRIP ${String(activeIndex + 1).padStart(2, '0')} · FALL IN ${Math.max(1, Math.ceil(activeDrip.warningRemaining))}S`
      : `${activeLevel === 5 ? 'ALCHEMY' : 'RESIN'} DRIP ${String(activeIndex + 1).padStart(2, '0')} · FALLING`;
    if (dripStatus.textContent !== message) dripStatus.textContent = message;
    dripStatus.classList.toggle('is-warning', Boolean(activeDrip && activeDrip.state === 'warning'));
    dripStatus.classList.toggle('is-falling', Boolean(activeDrip && activeDrip.state === 'falling'));
  }

  function triggerGameOver() {
    gameOver = true;
    keys.clear();
    heat = maxHeat;
    updateHeatHud();
    gameOverScreen.hidden = false;
  }

  function completeLevel() {
    if (levelComplete || gameOver) return;
    levelComplete = true;
    keys.clear();
    if (activeLevel === 2) level3Unlocked = true;
    if (activeLevel === 3) level4Unlocked = true;
    if (activeLevel === 4) level5Unlocked = true;
    const dropletScore = collectedCount * 1000;
    const vitalityScore = health * 250;
    const resinScore = Math.max(0, 500 - resinHits * 100);
    const heatScore = Math.round((maxHeat - heat) * 5);
    const elixirScore = activeLevel === 4 ? getCollectedEscapeElixirCount() * 500 : 0;
    const escapeBonus = activeLevel === 4 ? 2500 : 0;
    const finalScore = dropletScore + vitalityScore + resinScore + heatScore + elixirScore + escapeBonus;
    completionScore.textContent = finalScore.toLocaleString('en-US');
    scoreDrops.textContent = `+${dropletScore.toLocaleString('en-US')}`;
    scoreVitals.textContent = `+${vitalityScore.toLocaleString('en-US')}`;
    scoreHazards.textContent = `+${resinScore.toLocaleString('en-US')}`;
    scoreHeat.textContent = `+${heatScore.toLocaleString('en-US')}`;
    scoreElixirRow.hidden = activeLevel !== 4;
    scoreElixirs.textContent = `+${elixirScore.toLocaleString('en-US')}`;
    scoreEscapeBonusRow.hidden = activeLevel !== 4;
    scoreEscapeBonus.textContent = `+${escapeBonus.toLocaleString('en-US')}`;
    completionLevelName.textContent = `Level ${activeLevel}`;
    completionKicker.textContent = activeLevel === 1
      ? 'THE HOLLOW RELEASES ITS LIGHT'
      : activeLevel === 2 ? 'THE RESIN MAZE IS CONQUERED'
        : activeLevel === 3 ? 'THE VAPOR CHAMBER IS AT PEACE'
          : activeLevel === 4 ? 'THE SHIFTING CAVERN CONQUERED' : 'THE FORBIDDEN ALEMBIC SEALED';
    completionCopy.textContent = activeLevel === 1
      ? 'Every amber droplet is secured. You found the exit flask and kept the brew from boiling over.'
      : activeLevel === 2
        ? 'Every resin droplet is secured. You crossed the labyrinth, opened the amber gate, and reached the exit flask.'
        : activeLevel === 3
          ? 'Every vapor mote and condensate drop is secured, the pure elixir is recovered, all three condenser stations are online in sequence, and the amber gate is open.'
          : activeLevel === 4
            ? 'All four gravity seals were aligned, both escape elixirs recovered, and the final resin lane crossed. You opened the gate and reached the exit flask.'
            : 'Four gravity-bound catalysts recovered, three forbidden machines charged in order, and the Forbidden Elixir secured. You purified the chamber and reached the exit flask.';
    completionStatus.textContent = activeLevel === 4
      ? 'LEVEL 4 VICTORY · LEVEL 5 UNLOCKED'
      : activeLevel === 5 ? 'THE FORBIDDEN ALEMBIC · CHAMBER PURIFIED'
        : `LEVEL ${activeLevel} STATUS · COMPLETE`;
    scoreHazardsLabel.textContent = activeLevel === 3
      ? 'VAPOR AVOIDANCE'
      : activeLevel === 4 ? 'HAZARD AVOIDANCE'
        : activeLevel === 5 ? 'ALCHEMY HAZARD AVOIDANCE' : 'RESIN AVOIDANCE';
    completionHitsLabel.textContent = activeLevel === 3
      ? 'VAPOR HITS'
      : activeLevel === 4 ? 'HAZARD HITS'
        : activeLevel === 5 ? 'ALCHEMY HITS' : 'RESIN HITS';
    completionFourthDrop.hidden = droplets.length < 4;
    completionEscapeElixirRows.forEach((row, index) => {
      row.hidden = activeLevel !== 4;
      completionEscapeElixirLabels[index].textContent =
        `Escape elixir ${String(index + 1).padStart(2, '0')} · ${escapeElixirs[index] && escapeElixirs[index].collected ? 'Secured' : 'Missing'}`;
    });
    completionForbiddenElixirRow.hidden = activeLevel !== 5;
    completionForbiddenElixirLabel.textContent =
      `Forbidden Elixir · ${pureElixirCollected ? 'Secured' : 'Missing'}`;
    completionCoolantRow.hidden = activeLevel !== 2 || coolantDrops.length === 0;
    completionCoolantLabel.textContent = `Coolant ${coolantCollectedCount}/${coolantDrops.length}`;
    completionVitals.textContent = `${health} / ${maxHealth}`;
    completionHits.textContent = String(resinHits);
    completionHeat.textContent = `${Math.round(heat)}%`;
    completionScreen.classList.add('is-victory');
    completionScreen.hidden = false;
    updateCompletionActions();
    updateObjectiveHud();
    (activeLevel === 1 && !level2Unlocked || activeLevel === 4
      ? completionProgressButton
      : completionRestartButton).focus();
  }

  function restartLevel() {
    keys.clear();
    checkpoint.x = activeLevelData.start.x;
    checkpoint.y = activeLevelData.start.y;
    checkpointLabel = 'CAVERN ENTRY';
    for (const puzzleCheckpoint of puzzleCheckpoints) puzzleCheckpoint.activated = false;
    gravityPuzzleComplete = false;
    checkpointFeedback = '';
    checkpointFeedbackTimer = 0;
    player.x = checkpoint.x * width;
    player.y = checkpoint.y * height;
    player.vx = 0;
    player.vy = 0;
    for (const hazard of resinHazards) {
      hazard.x = hazard.initialX;
      if (hazard.initialDirection !== undefined) hazard.patrolDirection = hazard.initialDirection;
      hazard.screenX = hazard.x * width;
    }
    health = maxHealth;
    heat = 0;
    displayedHeat = -1;
    gravityIndex = 0;
    movementActions = 0;
    gravityCycleElapsed = 0;
    gravityShiftFlash = 0;
    environmentRotation = 0;
    targetEnvironmentRotation = 0;
    displayedGravityTimer = '';
    collectedCount = 0;
    for (const elixir of escapeElixirs) elixir.collected = false;
    vaporCollectedCount = 0;
    pureElixirSpawned = false;
    pureElixirCollected = false;
    pureElixirSpawnEffect = 0;
    activatedCondenserIndices.clear();
    condenserSequenceProgress = 0;
    condenserActivationEffects.length = activeLevelData.condensers ? activeLevelData.condensers.length : 0;
    condenserActivationEffects.fill(0);
    condenserErrorEffects.length = activeLevelData.condensers ? activeLevelData.condensers.length : 0;
    condenserErrorEffects.fill(0);
    condenserSequenceErrorTimer = 0;
    controlValveEffects.length = activeLevelData.controlValves ? activeLevelData.controlValves.length : 0;
    controlValveEffects.fill(0);
    condenserFeedback = '';
    condenserFeedbackTimer = 0;
    pressure = 0;
    pressureFeedback = '';
    pressureFeedbackTimer = 0;
    gravityFeedback = '';
    gravityFeedbackTimer = 0;
    vaporFeedback = '';
    vaporFeedbackTimer = 0;
    nearbyCondenser = null;
    nearbyControlValve = null;
    nearbyGravitySwitch = null;
    resinHits = 0;
    for (const droplet of droplets) droplet.collected = false;
    for (const mote of vaporCollectibles) mote.collected = false;
    for (const drop of coolantDrops) drop.collected = false;
    coolantCollectedCount = 0;
    coolantFeedbackCooledAmount = 0;
    coolantFeedbackTimer = 0;
    for (const barrier of barriers) {
      barrier.elapsed = 0;
      barrier.state = 'open';
      barrier.angle = Math.PI / 2;
      barrier.warningRemaining = 0;
      barrier.waitingForClear = false;
      barrier.feedbackTimer = 0;
    }
    for (const drip of fallingDrips) {
      drip.elapsed = 0;
      drip.state = 'idle';
      drip.warningRemaining = 0;
      drip.screenY = drip.startY * height;
    }
    gateUnlocked = false;
    gate.openProgress = 0;
    gate.lockedFlash = 0;
    gateFeedbackTimer = 0;
    refreshCollisionWalls();
    pickupParticles.length = 0;
    activeVaporStreamIndex = -1;
    invulnerability = 1.5;
    damageFlash = 0;
    screenShake = 0;
    gameOver = false;
    levelComplete = false;
    started = true;
    updateHealthHud();
    updateHeatHud();
    updatePressureHud();
    updateHeatZoneHud(null);
    updateSafeZoneHud(null);
    updateCoolantHud();
    updateGravityHud();
    updatePureElixirHud();
    updateBarrierHud();
    updateDripHud();
    updateGateHud();
    updateObjectiveHud();
    updateVaporHud();
    updateCondenserHud();
    collectibleValue.textContent = `0 / ${droplets.length}`;
    gameOverScreen.hidden = true;
    completionScreen.classList.remove('is-victory');
    completionScreen.hidden = true;
    level2TitleScreen.hidden = true;
    level3TitleScreen.hidden = true;
    level4TitleScreen.hidden = true;
    level5TitleScreen.hidden = true;
    for (const platform of movingPlatforms) platform.elapsed = 0;
    for (const gravitySwitch of gravitySwitches) gravitySwitch.effect = 0;
    syncMovingPlatforms();
    refreshCollisionWalls();
    updateCompletionActions();
  }

  function loadLevel(levelNumber) {
    const levelData = levelDefinitions[levelNumber];
    if (!levelData) throw new RangeError(`Unknown Amber Alembic level: ${levelNumber}`);
    if (levelNumber === 2 && !level2Unlocked) {
      level2Message.textContent = 'Complete Level 1 to unlock the Resin Labyrinth.';
      return;
    }
    if (levelNumber === 3 && !level3Unlocked) {
      level2Message.textContent = 'Complete the Resin Labyrinth to unlock Vapor Condensation.';
      return;
    }
    if (levelNumber === 4 && !level4Unlocked) {
      level2Message.textContent = 'Complete Vapor Condensation to unlock The Shifting Cavern.';
      return;
    }
    if (levelNumber === 5 && !level5Unlocked) {
      level2Message.textContent = 'Complete The Shifting Cavern to unlock The Forbidden Alembic.';
      return;
    }

    activeLevel = levelNumber;
    activeLevelData = levelData;
    checkpoint.x = levelData.start.x;
    checkpoint.y = levelData.start.y;
    droplets.splice(0, droplets.length, ...levelData.droplets.map((droplet) => ({ ...droplet, collected: false })));
    escapeElixirs = (levelData.escapeElixirs || []).map((elixir) => ({
      ...elixir,
      collected: false
    }));
    vaporCollectibles = (levelData.vaporCollectibles || []).map((mote) => ({ ...mote, collected: false }));
    coolantDrops = (levelData.coolantDrops || []).map((drop) => ({ ...drop, collected: false }));
    coolantCollectedCount = 0;
    barriers = (levelData.barriers || []).map((barrier) => ({
      ...barrier,
      elapsed: 0,
      state: 'open',
      angle: Math.PI / 2,
      warningRemaining: 0,
      waitingForClear: false,
      feedbackTimer: 0,
      collider: { x: 0, y: 0, width: 0, height: 0 }
    }));
    fallingDrips = (levelData.fallingDrips || []).map((drip) => ({
      ...drip,
      elapsed: 0,
      state: 'idle',
      warningRemaining: 0,
      screenX: 0,
      screenY: 0,
      radiusX: 0,
      radiusY: 0
    }));
    movingPlatforms = (levelData.movingPlatforms || []).map((platform) => ({
      ...platform,
      baseX: platform.x,
      baseY: platform.y,
      elapsed: 0,
      screenX: 0,
      screenY: 0,
      screenWidth: 0,
      screenHeight: 0,
      deltaX: 0,
      deltaY: 0,
      collider: { x: 0, y: 0, width: 0, height: 0 }
    }));
    movingPlatformColliders = movingPlatforms.map((platform) => platform.collider);
    gravitySwitches = (levelData.gravitySwitches || []).map((gravitySwitch) => ({
      ...gravitySwitch,
      effect: 0
    }));
    puzzleCheckpoints = (levelData.puzzleCheckpoints || []).map((puzzleCheckpoint) => ({
      ...puzzleCheckpoint,
      activated: false
    }));
    resinHazards.splice(0, resinHazards.length, ...levelData.hazards.map((hazard) => ({
      ...hazard,
      initialX: hazard.x,
      initialDirection: hazard.patrolDirection
    })));
    pathRoutes = levelData.routes;
    player.x = 0;
    player.y = 0;
    player.vx = 0;
    player.vy = 0;
    gateUnlocked = false;
    gate.openProgress = 0;
    gate.lockedFlash = 0;
    resize();
    updateLevelHud();
    restartLevel();
    startScreen.classList.add('is-hidden');
    level2TitleScreen.hidden = true;
    level3TitleScreen.hidden = true;
    level4TitleScreen.hidden = true;
    level5TitleScreen.hidden = true;
  }

  function drawResinHazards(time) {
    for (const hazard of resinHazards) {
      const labyrinth = activeLevel === 2 || activeLevel === 4 || activeLevel === 5;
      const forbidden = activeLevel === 5;
      const pulse = .94 + .06 * Math.sin(time * 2.5 + hazard.phase);
      const x = hazard.screenX;
      const y = hazard.screenY;
      const radiusX = width * .055 * pulse;
      const radiusY = height * .032 * pulse;
      if (activeLevel === 3) {
        const ventGlow = context.createRadialGradient(x, y, 1, x, y, radiusX * 1.8);
        ventGlow.addColorStop(0, 'rgba(153, 248, 255, .36)');
        ventGlow.addColorStop(.52, 'rgba(65, 192, 216, .2)');
        ventGlow.addColorStop(1, 'rgba(48, 150, 177, 0)');
        context.fillStyle = ventGlow;
        context.fillRect(x - radiusX * 2, y - radiusY * 2, radiusX * 4, radiusY * 4);
        context.save();
        context.fillStyle = 'rgba(42, 137, 157, .68)';
        context.fillRect(x - 7, y + radiusY * .38, 14, 4);
        context.strokeStyle = 'rgba(177, 247, 255, .78)';
        context.lineWidth = 1.5;
        for (let plume = 0; plume < 3; plume += 1) {
          const progress = (time * .45 + plume / 3 + hazard.phase) % 1;
          const plumeX = x + Math.sin(time * 2.1 + plume + hazard.phase) * radiusX * .24;
          const plumeY = y + radiusY * .32 - progress * radiusY * 1.5;
          context.globalAlpha = (1 - progress) * (.35 + pulse * .32);
          context.beginPath();
          context.ellipse(plumeX, plumeY, 2 + progress * 4, 4 + progress * 5, 0, 0, Math.PI * 2);
          context.stroke();
        }
        context.restore();
        continue;
      }
      if (labyrinth && hazard.patrolMin !== undefined) {
        context.save();
        context.strokeStyle = 'rgba(255, 174, 133, .2)';
        context.fillStyle = 'rgba(255, 196, 151, .48)';
        context.lineWidth = 1;
        context.setLineDash([2, 5]);
        context.beginPath();
        context.moveTo(hazard.patrolMin * width, y);
        context.lineTo(hazard.patrolMax * width, y);
        context.stroke();
        context.setLineDash([]);
        for (const endpoint of [hazard.patrolMin, hazard.patrolMax]) {
          context.beginPath();
          context.arc(endpoint * width, y, 2, 0, Math.PI * 2);
          context.fill();
        }
        context.restore();
      }
      const glow = context.createRadialGradient(x, y, 1, x, y, radiusX * 1.8);
      glow.addColorStop(0, forbidden ? 'rgba(190, 113, 255, .46)' : labyrinth ? 'rgba(255, 103, 58, .42)' : 'rgba(255, 129, 36, .34)');
      glow.addColorStop(.55, forbidden ? 'rgba(104, 51, 184, .24)' : labyrinth ? 'rgba(184, 45, 37, .2)' : 'rgba(215, 83, 24, .16)');
      glow.addColorStop(1, forbidden ? 'rgba(74, 45, 145, 0)' : 'rgba(193, 72, 22, 0)');
      context.fillStyle = glow;
      context.fillRect(x - radiusX * 2, y - radiusY * 2, radiusX * 4, radiusY * 4);

      context.beginPath();
      const points = 24;
      for (let i = 0; i <= points; i += 1) {
        const angle = (i / points) * Math.PI * 2;
        const ripple = 1 + .07 * Math.sin(angle * 3 + time * 2 + hazard.phase);
        const px = x + Math.cos(angle) * radiusX * ripple;
        const py = y + Math.sin(angle) * radiusY * ripple;
        if (i === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
      const resin = context.createLinearGradient(x, y - radiusY, x, y + radiusY);
      resin.addColorStop(0, forbidden ? 'rgba(241, 208, 255, .94)' : labyrinth ? 'rgba(255, 153, 94, .9)' : 'rgba(255, 174, 66, .86)');
      resin.addColorStop(.38, forbidden ? 'rgba(159, 87, 220, .96)' : labyrinth ? 'rgba(209, 66, 45, .92)' : 'rgba(226, 105, 30, .88)');
      resin.addColorStop(1, forbidden ? 'rgba(50, 26, 91, .98)' : labyrinth ? 'rgba(92, 28, 35, .97)' : 'rgba(117, 43, 22, .94)');
      context.fillStyle = resin;
      context.fill();
      context.strokeStyle = forbidden ? 'rgba(225, 195, 255, .9)' : labyrinth ? 'rgba(255, 157, 111, .86)' : 'rgba(255, 194, 91, .75)';
      context.lineWidth = 1.2;
      context.stroke();

      context.save();
      context.globalAlpha = .4 + .25 * Math.sin(time * 4 + hazard.phase);
      context.strokeStyle = 'rgba(255, 215, 134, .72)';
      context.lineWidth = 1;
      context.beginPath();
      context.ellipse(x - radiusX * .12, y - radiusY * .12, radiusX * .48, radiusY * .38, -.12, .15, Math.PI * .83);
      context.stroke();
      context.restore();
    }
  }

  function drawFallingDrips(time) {
    if (activeLevel !== 2 && activeLevel !== 4 && activeLevel !== 5) return;
    for (const drip of fallingDrips) {
      const top = drip.startY * height;
      const bottom = drip.endY * height;
      const x = drip.screenX;
      if (drip.state === 'warning') {
        const pulse = .5 + .5 * Math.sin(time * 10);
        context.save();
        context.globalAlpha = .35 + pulse * .55;
        context.strokeStyle = activeLevel === 5 ? '#d5a5ff' : '#ffae70';
        context.lineWidth = 2;
        context.setLineDash([3, 6]);
        context.beginPath();
        context.moveTo(x, top);
        context.lineTo(x, bottom);
        context.stroke();
        context.setLineDash([]);
        context.strokeStyle = activeLevel === 5 ? '#eed9ff' : '#ffd18a';
        context.lineWidth = 1.5;
        context.beginPath();
        context.ellipse(x, bottom, 11 + pulse * 4, 4 + pulse * 2, 0, 0, Math.PI * 2);
        context.stroke();
        context.fillStyle = '#ffe0a2';
        context.font = 'bold 11px monospace';
        context.textAlign = 'center';
        context.fillText('!', x, top - 7);
        context.restore();
        continue;
      }

      context.save();
      context.globalAlpha = drip.state === 'falling' ? .9 : .48;
      context.shadowColor = activeLevel === 5 ? 'rgba(178, 113, 255, .82)' : 'rgba(255, 112, 62, .75)';
      context.shadowBlur = drip.state === 'falling' ? 12 : 5;
      if (drip.state === 'falling') {
        const tailTop = Math.max(top, drip.screenY - 26);
        const trail = context.createLinearGradient(x, tailTop, x, drip.screenY);
        trail.addColorStop(0, activeLevel === 5 ? 'rgba(170, 111, 255, 0)' : 'rgba(255, 116, 68, 0)');
        trail.addColorStop(1, activeLevel === 5 ? 'rgba(198, 155, 255, .76)' : 'rgba(255, 138, 82, .72)');
        context.fillStyle = trail;
        context.fillRect(x - 2, tailTop, 4, Math.max(1, drip.screenY - tailTop));
      }
      const resin = context.createRadialGradient(x - 3, drip.screenY - 4, 1, x, drip.screenY, drip.radiusY);
      resin.addColorStop(0, activeLevel === 5 ? '#fff1ff' : '#ffe4ad');
      resin.addColorStop(.42, activeLevel === 5 ? '#be83f5' : '#f0804e');
      resin.addColorStop(1, activeLevel === 5 ? '#44206f' : '#922f2b');
      context.fillStyle = resin;
      context.beginPath();
      if (drip.state === 'falling') {
        context.ellipse(x, drip.screenY, drip.radiusX, drip.radiusY, Math.sin(time * 14) * .08, 0, Math.PI * 2);
      } else {
        context.ellipse(x, top, drip.radiusX * .7, drip.radiusY * .6, 0, 0, Math.PI * 2);
      }
      context.fill();
      context.restore();
    }
  }

  const keys = new Set();
  const movementKeys = ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'];
  const playerHalfWidth = 8;
  const playerHalfHeight = 13;
  const gravityDirections = [
    { x: 0, y: 1, label: '↓ DOWN' },
    { x: -1, y: 0, label: '← LEFT' },
    { x: 0, y: -1, label: '↑ UP' },
    { x: 1, y: 0, label: '→ RIGHT' }
  ];
  const player = { x: 0, y: 0, vx: 0, vy: 0 };
  const motes = [];
  const levelDefinitions = {
    1: {
      name: 'Amber Cavern',
      location: 'THE HOLLOW',
      palette: {
        top: '#211514',
        middle: '#39251d',
        bottom: '#1a1110',
        glow: 'rgba(177, 91, 42, .39)',
        glowMid: 'rgba(118, 61, 37, .22)'
      },
      start: { x: .5, y: .61 },
      gate: { x: .90, y: .32, width: .08, height: .20 },
      exit: { x: .955, y: .43 },
      walls: [
        [.12, .42, .30, .04],
        [.38, .26, .035, .20],
        [.63, .26, .22, .04],
        [.77, .30, .035, .18],
        [.44, .50, .03, .04],
        [.59, .50, .09, .04],
        [.42, .50, .035, .23],
        [.60, .70, .16, .04],
        [.90, .52, .035, .26],
        [.58, .82, .22, .03],
        [.66, .32, .025, .17]
      ],
      droplets: [
        { x: .29, y: .52, phase: .4 },
        { x: .72, y: .43, phase: 2.2 },
        { x: .52, y: .31, phase: 4.1 }
      ],
      hazards: [
        { x: .18, y: .64, phase: .7 },
        { x: .60, y: .39, phase: 2.5 },
        { x: .73, y: .61, phase: 4.3 }
      ],
      routes: [
        [[.5, .63], [.5, .78], [.08, .78], [.08, .52], [.29, .52]],
        [[.5, .63], [.5, .78], [.85, .78], [.85, .53], [.72, .53], [.72, .43]],
        [[.72, .43], [.72, .53], [.85, .53], [.85, .78], [.525, .78], [.525, .31], [.52, .31]]
      ]
    },
    2: {
      name: 'Resin Labyrinth',
      location: 'RESIN LABYRINTH',
      palette: {
        top: '#1b1217',
        middle: '#38201f',
        bottom: '#130e13',
        glow: 'rgba(185, 73, 52, .38)',
        glowMid: 'rgba(119, 43, 42, .23)'
      },
      start: { x: .5, y: .72 },
      gate: { x: .90, y: .28, width: .08, height: .20 },
      exit: { x: .955, y: .37 },
      walls: [
        [.12, .34, .28, .035],
        [.12, .34, .035, .25],
        [.24, .34, .035, .17],
        [.24, .50, .25, .035],
        [.46, .34, .035, .16],
        [.49, .34, .23, .035],
        [.68, .34, .035, .24],
        [.36, .65, .32, .035],
        [.36, .54, .035, .11],
        [.72, .59, .16, .035],
        [.82, .36, .035, .23],
        [.56, .70, .035, .12],
        [.16, .76, .23, .035],
        [.16, .63, .035, .13],
        [.46, .80, .18, .035],
        [.90, .48, .035, .28],
        [.51, .49, .09, .03],
        [.72, .78, .11, .03]
      ],
      droplets: [
        { x: .29, y: .70, phase: .2 },
        { x: .34, y: .27, phase: 1.6 },
        { x: .58, y: .55, phase: 3.1 },
        { x: .76, y: .70, phase: 4.8 }
      ],
      coolantDrops: [
        { x: .40, y: .72, phase: .8 },
        { x: .70, y: .66, phase: 2.7 }
      ],
      barriers: [
        { x: .43, y: .80, length: .06, thickness: .012, openDuration: 4.5, warningDuration: 1.25, closedDuration: 2.25, phaseOffset: 0 },
        { x: .70, y: .635, length: .04, thickness: .012, openDuration: 4.5, warningDuration: 1.25, closedDuration: 2.25, phaseOffset: 3 }
      ],
      fallingDrips: [
        { x: .30, startY: .56, endY: .735, cycleDuration: 9.6, warningDuration: 1.5, fallDuration: .75, phaseOffset: 7.2 },
        { x: .43, startY: .56, endY: .63, cycleDuration: 9.6, warningDuration: 1.5, fallDuration: .75, phaseOffset: 4.8 },
        { x: .79, startY: .65, endY: .75, cycleDuration: 9.6, warningDuration: 1.5, fallDuration: .75, phaseOffset: 2.4 }
      ],
      gravityFields: [
        { x: .205, y: .56, width: .145, height: .17, strength: 300 },
        { x: .735, y: .65, width: .075, height: .10, strength: 300 }
      ],
      heatZones: [
        { x: .205, y: .56, width: .145, height: .08, heatRate: 18, phase: .4 },
        { x: .82, y: .65, width: .06, height: .10, heatRate: 18, phase: 2.1 }
      ],
      heatSafeRoutes: [
        [[.5, .72], [.4, .72], [.29, .72], [.29, .70]],
        [[.58, .55], [.65, .55], [.65, .61], [.70, .61], [.70, .66], [.76, .66], [.76, .70]]
      ],
      hazards: [
        { x: .47, y: .59, phase: .6, patrolMin: .43, patrolMax: .52, patrolSpeed: .055, patrolDirection: 1 },
        { x: .35, y: .44, phase: 1.7, patrolMin: .31, patrolMax: .425, patrolSpeed: .055, patrolDirection: -1 },
        { x: .58, y: .44, phase: 2.9, patrolMin: .525, patrolMax: .65, patrolSpeed: .055, patrolDirection: 1 },
        { x: .76, y: .52, phase: 4.1, patrolMin: .75, patrolMax: .785, patrolSpeed: .04, patrolDirection: -1 },
        { x: .66, y: .73, phase: 5.2, patrolMin: .63, patrolMax: .685, patrolSpeed: .045, patrolDirection: 1 }
      ],
      routes: [
        [[.5, .72], [.5, .73], [.29, .73], [.29, .70]],
        [[.5, .72], [.43, .72], [.43, .28], [.34, .27]],
        [[.5, .72], [.43, .72], [.43, .87], [.70, .87], [.70, .62], [.58, .62], [.58, .55]],
        [[.58, .55], [.65, .55], [.65, .61], [.70, .61], [.70, .66], [.76, .66], [.76, .70]]
      ]
    },
    3: {
      name: 'Vapor Condensation',
      location: 'VAPOR CHAMBER',
      palette: {
        top: '#102129',
        middle: '#1d3b43',
        bottom: '#0d181d',
        glow: 'rgba(80, 196, 218, .38)',
        glowMid: 'rgba(54, 137, 159, .24)'
      },
      start: { x: .18, y: .73 },
      gate: { x: .90, y: .28, width: .08, height: .20 },
      exit: { x: .955, y: .38 },
      walls: [
        [.12, .35, .25, .035],
        [.12, .35, .035, .25],
        [.27, .35, .035, .16],
        [.30, .49, .25, .035],
        [.53, .34, .035, .15],
        [.66, .34, .18, .035],
        [.75, .37, .035, .19],
        [.39, .65, .035, .17],
        [.42, .65, .19, .035],
        [.63, .65, .035, .17],
        [.66, .53, .18, .035],
        [.84, .53, .035, .19],
        [.12, .82, .23, .035],
        [.12, .64, .035, .18],
        [.90, .48, .035, .27],
        [.45, .84, .16, .03],
        [.47, .54, .08, .025]
      ],
      droplets: [
        { x: .22, y: .56, phase: .3 },
        { x: .42, y: .29, phase: 1.7 },
        { x: .65, y: .44, phase: 3.2 },
        { x: .79, y: .69, phase: 4.9 }
      ],
      vaporCollectibles: [
        { x: .19, y: .65, phase: .8, gravityIndex: 1 },
        { x: .48, y: .24, phase: 2.3, gravityIndex: 2 },
        { x: .56, y: .60, phase: 4.1, gravityIndex: 3 },
        { x: .77, y: .64, phase: 5.4, gravityIndex: 0 }
      ],
      condensers: [
        { x: .26, y: .77, width: .062, height: .105, coolingRadius: .17, coolingBonus: 14, phase: .5, gravityIndex: 1 },
        { x: .69, y: .77, width: .062, height: .105, coolingRadius: .17, coolingBonus: 14, phase: 2.4, gravityIndex: 3 },
        { x: .49, y: .79, width: .062, height: .105, coolingRadius: .17, coolingBonus: 14, phase: 4.1, gravityIndex: 2 }
      ],
      condenserSequence: [0, 2, 1],
      pureElixir: { x: .58, y: .76, phase: 1.8 },
      controlValves: [
        { x: .37, y: .76, phase: .8 },
        { x: .78, y: .76, phase: 3.2 }
      ],
      gravityFields: [
        { x: .145, y: .59, width: .12, height: .12, strength: 1450, gravityIndex: 1 },
        { x: .43, y: .21, width: .11, height: .13, strength: 1450, gravityIndex: 2 },
        { x: .52, y: .56, width: .10, height: .09, strength: 1450, gravityIndex: 3 },
        { x: .74, y: .59, width: .09, height: .10, strength: 1450, gravityIndex: 0 },
        { x: .21, y: .71, width: .10, height: .10, strength: 1600, gravityIndex: 1 },
        { x: .65, y: .71, width: .09, height: .11, strength: 1600, gravityIndex: 3 },
        { x: .45, y: .70, width: .09, height: .13, strength: 1600, gravityIndex: 2 }
      ],
      vaporStreams: [
        { x: .30, y: .555, width: .15, height: .085, directionX: 1, directionY: 0, strength: 240, particleCount: 14, speed: .48, phase: .2 },
        { x: .49, y: .355, width: .09, height: .18, directionX: 0, directionY: -1, strength: 230, particleCount: 12, speed: .42, phase: 1.4 },
        { x: .67, y: .55, width: .115, height: .095, directionX: 1, directionY: 0, strength: 220, particleCount: 14, speed: .5, phase: 2.7 }
      ],
      hazards: [
        { x: .46, y: .61, phase: .8 },
        { x: .36, y: .28, phase: 2.2 },
        { x: .71, y: .47, phase: 3.7 },
        { x: .82, y: .44, phase: 5.1 }
      ],
      routes: [
        [[.18, .73], [.18, .57], [.22, .56]],
        [[.18, .73], [.18, .60], [.30, .60], [.58, .60], [.58, .29], [.42, .29]],
        [[.42, .29], [.64, .29], [.64, .44]],
        [[.64, .44], [.64, .60], [.79, .60], [.77, .64]],
        [[.79, .69], [.79, .80], [.88, .80], [.95, .80], [.95, .48], [.955, .38]]
      ]
    },
    4: {
      name: 'The Shifting Cavern',
      location: 'SHIFTING CAVERN',
      palette: {
        top: '#261710',
        middle: '#51301b',
        bottom: '#1b100d',
        glow: 'rgba(227, 128, 48, .36)',
        glowMid: 'rgba(150, 73, 31, .22)'
      },
      start: { x: .15, y: .73 },
      gate: { x: .90, y: .28, width: .08, height: .20 },
      exit: { x: .955, y: .38 },
      walls: [
        [.12, .60, .17, .035],
        [.26, .41, .035, .19],
        [.34, .40, .17, .035],
        [.49, .28, .035, .16],
        [.55, .47, .20, .035],
        [.73, .47, .035, .20],
        [.31, .72, .18, .035],
        [.45, .72, .035, .13],
        [.82, .68, .08, .035],
        [.90, .48, .035, .22]
      ],
      movingPlatforms: [
        { x: .22, y: .52, width: .13, height: .025, axis: 'x', range: .09, speed: .62, phase: .2 },
        { x: .59, y: .62, width: .12, height: .025, axis: 'y', range: .12, speed: .54, phase: 1.7 },
        { x: .80, y: .35, width: .11, height: .025, axis: 'x', range: .055, speed: .72, phase: 2.8 }
      ],
      gravityFields: [
        { x: .15, y: .52, width: .12, height: .07, strength: 420, gravityIndex: 2 },
        { x: .38, y: .32, width: .10, height: .07, strength: 420, gravityIndex: 1 },
        { x: .59, y: .50, width: .12, height: .09, strength: 460, gravityIndex: 3 },
        { x: .77, y: .50, width: .11, height: .08, strength: 420, gravityIndex: 0 }
      ],
      gravitySwitches: [
        { x: .22, y: .68, gravityIndex: 1, phase: .4 },
        { x: .56, y: .23, gravityIndex: 2, phase: 1.8 },
        { x: .68, y: .70, gravityIndex: 3, phase: 3.2 },
        { x: .78, y: .78, gravityIndex: 0, phase: 4.7 }
      ],
      puzzleCheckpoints: [
        { x: .53, y: .67, requiredDrops: 2, phase: .8 },
        { x: .77, y: .76, requiredDrops: 3, phase: 2.9 }
      ],
      droplets: [
        { x: .20, y: .51, phase: .3, gravityIndex: 2 },
        { x: .40, y: .31, phase: 1.7, gravityIndex: 1 },
        { x: .66, y: .41, phase: 3.2, gravityIndex: 3 },
        { x: .83, y: .72, phase: 4.9, gravityIndex: 0 }
      ],
      escapeElixirs: [
        { x: .86, y: .62, phase: .9 },
        { x: .86, y: .40, phase: 2.8 }
      ],
      heatZones: [
        { x: .34, y: .61, width: .13, height: .08, heatRate: 16, phase: .7 },
        { x: .57, y: .31, width: .12, height: .10, heatRate: 20, phase: 2.4 },
        { x: .77, y: .60, width: .12, height: .08, heatRate: 18, phase: 4.1 }
      ],
      safeZones: [
        { x: .10, y: .79, width: .13, height: .09, coolingRate: 22, phase: .3 },
        { x: .51, y: .80, width: .14, height: .07, coolingRate: 22, phase: 2.4 },
        { x: .83, y: .80, width: .12, height: .08, coolingRate: 22, phase: 4.2 }
      ],
      fallingDrips: [
        { x: .36, startY: .29, endY: .64, cycleDuration: 8, warningDuration: 1.3, fallDuration: .8, phaseOffset: 0 },
        { x: .60, startY: .27, endY: .69, cycleDuration: 8, warningDuration: 1.3, fallDuration: .8, phaseOffset: 2.7 },
        { x: .84, startY: .34, endY: .73, cycleDuration: 8, warningDuration: 1.3, fallDuration: .8, phaseOffset: 5.4 }
      ],
      hazards: [
        { x: .40, y: .63, phase: .6, patrolMin: .34, patrolMax: .48, patrolSpeed: .065, patrolDirection: 1 },
        { x: .65, y: .55, phase: 2.1, patrolMin: .59, patrolMax: .71, patrolSpeed: .07, patrolDirection: -1 },
        { x: .79, y: .75, phase: 4.3, patrolMin: .76, patrolMax: .85, patrolSpeed: .055, patrolDirection: 1 }
      ],
      routes: [
        [[.15, .73], [.15, .64], [.22, .64], [.22, .52], [.20, .51]],
        [[.20, .51], [.40, .51], [.40, .40], [.40, .31]],
        [[.40, .31], [.52, .31], [.59, .31], [.66, .41]],
        [[.66, .41], [.79, .41], [.80, .35]],
        [[.66, .41], [.66, .62], [.83, .72], [.87, .72], [.86, .62], [.87, .42], [.86, .40], [.955, .38]]
      ]
    },
    5: {
      name: 'The Forbidden Alembic',
      location: 'FORBIDDEN ALEMBIC',
      palette: {
        top: '#171527',
        middle: '#302345',
        bottom: '#100e1a',
        glow: 'rgba(144, 99, 222, .37)',
        glowMid: 'rgba(73, 125, 179, .22)'
      },
      start: { x: .14, y: .73 },
      gate: { x: .90, y: .28, width: .08, height: .20 },
      exit: { x: .955, y: .38 },
      walls: [
        [.12, .59, .17, .035],
        [.27, .39, .035, .20],
        [.31, .39, .16, .035],
        [.45, .27, .035, .16],
        [.51, .46, .18, .035],
        [.67, .46, .035, .19],
        [.29, .72, .17, .035],
        [.43, .72, .035, .13],
        [.74, .67, .12, .035],
        [.86, .48, .035, .20]
      ],
      movingPlatforms: [
        { x: .22, y: .50, width: .12, height: .025, axis: 'x', range: .075, speed: .68, phase: .7 },
        { x: .57, y: .64, width: .12, height: .025, axis: 'y', range: .11, speed: .58, phase: 2.1 },
        { x: .78, y: .35, width: .105, height: .025, axis: 'x', range: .05, speed: .76, phase: 3.4 }
      ],
      gravityFields: [
        { x: .15, y: .49, width: .13, height: .09, strength: 460, gravityIndex: 2 },
        { x: .34, y: .30, width: .11, height: .09, strength: 480, gravityIndex: 1 },
        { x: .57, y: .48, width: .13, height: .10, strength: 500, gravityIndex: 3 },
        { x: .76, y: .49, width: .11, height: .10, strength: 460, gravityIndex: 0 },
        { x: .49, y: .72, width: .12, height: .08, strength: 460, gravityIndex: 2 }
      ],
      gravitySwitches: [
        { x: .20, y: .69, gravityIndex: 2, phase: .5 },
        { x: .43, y: .23, gravityIndex: 1, phase: 1.8 },
        { x: .69, y: .69, gravityIndex: 3, phase: 3.1 },
        { x: .82, y: .78, gravityIndex: 0, phase: 4.5 }
      ],
      puzzleCheckpoints: [
        { x: .51, y: .68, requiredDrops: 2, phase: .9 },
        { x: .76, y: .76, requiredDrops: 3, phase: 2.8 }
      ],
      droplets: [
        { x: .20, y: .49, phase: .3, gravityIndex: 2 },
        { x: .39, y: .30, phase: 1.7, gravityIndex: 1 },
        { x: .64, y: .42, phase: 3.2, gravityIndex: 3 },
        { x: .82, y: .71, phase: 4.9, gravityIndex: 0 }
      ],
      condensers: [
        { x: .32, y: .57, width: .072, height: .12, coolingRadius: .11, coolingBonus: 4, phase: .6, gravityIndex: 1, name: 'PRISMATIC RETORT' },
        { x: .57, y: .43, width: .078, height: .13, coolingRadius: .11, coolingBonus: 4, phase: 2.4, gravityIndex: 2, name: 'VOID COIL' },
        { x: .78, y: .58, width: .074, height: .12, coolingRadius: .11, coolingBonus: 4, phase: 4.2, gravityIndex: 3, name: 'SOUL CRUCIBLE' }
      ],
      condenserSequence: [0, 1, 2],
      pureElixir: { x: .84, y: .37, phase: 2.1 },
      barriers: [
        { x: .48, y: .77, length: .16, thickness: .014, openDuration: 4.2, warningDuration: 1.2, closedDuration: 2.3, phaseOffset: 1.4 },
        { x: .71, y: .49, length: .11, thickness: .014, openDuration: 4.2, warningDuration: 1.2, closedDuration: 2.3, phaseOffset: 4.1 }
      ],
      fallingDrips: [
        { x: .31, startY: .28, endY: .69, cycleDuration: 7.8, warningDuration: 1.2, fallDuration: .8, phaseOffset: 0 },
        { x: .58, startY: .26, endY: .66, cycleDuration: 7.8, warningDuration: 1.2, fallDuration: .8, phaseOffset: 2.6 },
        { x: .84, startY: .32, endY: .72, cycleDuration: 7.8, warningDuration: 1.2, fallDuration: .8, phaseOffset: 5.2 }
      ],
      heatZones: [
        { x: .31, y: .60, width: .13, height: .09, heatRate: 19, phase: .6 },
        { x: .55, y: .29, width: .13, height: .10, heatRate: 22, phase: 2.3 },
        { x: .76, y: .60, width: .13, height: .08, heatRate: 18, phase: 4.1 }
      ],
      safeZones: [
        { x: .10, y: .79, width: .14, height: .09, coolingRate: 24, phase: .4 },
        { x: .49, y: .80, width: .14, height: .07, coolingRate: 24, phase: 2.5 },
        { x: .82, y: .80, width: .13, height: .08, coolingRate: 24, phase: 4.4 }
      ],
      hazards: [
        { x: .36, y: .63, phase: .6, patrolMin: .31, patrolMax: .45, patrolSpeed: .068, patrolDirection: 1 },
        { x: .55, y: .56, phase: 2.1, patrolMin: .50, patrolMax: .63, patrolSpeed: .072, patrolDirection: -1 },
        { x: .76, y: .64, phase: 3.8, patrolMin: .71, patrolMax: .83, patrolSpeed: .06, patrolDirection: 1 },
        { x: .84, y: .43, phase: 5.2, patrolMin: .81, patrolMax: .87, patrolSpeed: .05, patrolDirection: -1 }
      ],
      sigils: [
        { x: .49, y: .52, radius: .18, phase: .2 },
        { x: .78, y: .30, radius: .09, phase: 2.6 }
      ],
      routes: [
        [[.14, .73], [.14, .64], [.20, .64], [.20, .49]],
        [[.20, .49], [.39, .49], [.39, .30]],
        [[.39, .30], [.49, .30], [.57, .30], [.64, .42]],
        [[.64, .42], [.78, .42], [.78, .35]],
        [[.64, .42], [.64, .63], [.82, .71], [.86, .71], [.86, .58], [.84, .43], [.84, .37], [.955, .38]]
      ]
    }
  };
  let activeLevel = 1;
  let activeLevelData = levelDefinitions[activeLevel];
  const droplets = activeLevelData.droplets.map((droplet) => ({ ...droplet, collected: false }));
  let vaporCollectibles = (activeLevelData.vaporCollectibles || []).map((mote) => ({ ...mote, collected: false }));
  let coolantDrops = (activeLevelData.coolantDrops || []).map((drop) => ({ ...drop, collected: false }));
  let barriers = (activeLevelData.barriers || []).map((barrier) => ({
    ...barrier,
    elapsed: 0,
    state: 'open',
    angle: Math.PI / 2,
    warningRemaining: 0,
    waitingForClear: false,
    feedbackTimer: 0,
    collider: { x: 0, y: 0, width: 0, height: 0 }
  }));
  let fallingDrips = (activeLevelData.fallingDrips || []).map((drip) => ({
    ...drip,
    elapsed: 0,
    state: 'idle',
    warningRemaining: 0,
    screenX: 0,
    screenY: 0,
    radiusX: 0,
    radiusY: 0
  }));
  let movingPlatforms = [];
  let movingPlatformColliders = [];
  let gravitySwitches = [];
  const resinHazards = activeLevelData.hazards.map((hazard) => ({
    ...hazard,
    initialX: hazard.x,
    initialDirection: hazard.patrolDirection
  }));
  const checkpoint = { ...activeLevelData.start };
  const gate = { x: 0, y: 0, width: 0, height: 0, openProgress: 0, lockedFlash: 0 };
  const exitFlask = { ...activeLevelData.exit, screenX: 0, screenY: 0, radius: 14, phase: 1.7 };
  let pathRoutes = activeLevelData.routes;
  const pickupParticles = [];
  let activeVaporStreamIndex = -1;
  let vaporCollectedCount = 0;
  const activatedCondenserIndices = new Set();
  const condenserActivationEffects = [];
  const condenserErrorEffects = [];
  let puzzleCheckpoints = [];
  let escapeElixirs = [];
  let condenserSequenceProgress = 0;
  let condenserSequenceErrorTimer = 0;
  let pureElixirSpawned = false;
  let pureElixirCollected = false;
  let pureElixirSpawnEffect = 0;
  const controlValveEffects = [];
  let condenserFeedback = '';
  let condenserFeedbackTimer = 0;
  let pressure = 0;
  let pressureFeedback = '';
  let pressureFeedbackTimer = 0;
  let vaporFeedback = '';
  let vaporFeedbackTimer = 0;
  let gravityFeedback = '';
  let gravityFeedbackTimer = 0;
  let checkpointFeedback = '';
  let checkpointFeedbackTimer = 0;
  let checkpointLabel = 'CAVERN ENTRY';
  let gravityPuzzleComplete = false;
  let nearbyCondenser = null;
  let nearbyControlValve = null;
  let nearbyGravitySwitch = null;
  const condenserPressureIncrease = 50;
  const controlValvePressureRelease = 35;
  const maxHealth = 3;
  const maxHeat = 100;
  const coolantCoolingAmount = 25;
  const heatGainPerSecond = 8;
  const heatCoolPerSecond = 15;
  const gravityShiftInterval = 3.2;
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let started = false;
  let lastTime = 0;
  let elapsed = 0;
  let collectedCount = 0;
  let coolantCollectedCount = 0;
  let coolantFeedbackCooledAmount = 0;
  let coolantFeedbackTimer = 0;
  let health = maxHealth;
  let heat = 0;
  let displayedHeat = -1;
  let gravityIndex = 0;
  let gravityCycleElapsed = 0;
  let gravityShiftFlash = 0;
  let environmentRotation = 0;
  let targetEnvironmentRotation = 0;
  let displayedGravityTimer = '';
  let movementActions = 0;
  let invulnerability = 0;
  let damageFlash = 0;
  let screenShake = 0;
  let gameOver = false;
  let levelComplete = false;
  let level2Unlocked = false;
  let level3Unlocked = false;
  let level4Unlocked = false;
  let level5Unlocked = false;
  let resinHits = 0;
  let gateUnlocked = false;
  let gateFeedbackTimer = 0;
  let audioContext = null;
  let walls = [];
  let collisionWalls = [];
  let condenserColliders = [];
  let stones = [];
  let stalactites = [];
  let stalagmites = [];
  const vaporParticles = [];

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const random = (seed) => {
    let value = seed;
    return () => {
      value = (value * 1664525 + 1013904223) >>> 0;
      return value / 4294967296;
    };
  };

  function updateEnvironmentRotation(delta) {
    if (activeLevel !== 4 && activeLevel !== 5) {
      environmentRotation = 0;
      targetEnvironmentRotation = 0;
      return;
    }
    const gravityField = getGravityFieldAtPlayer();
    const effectiveGravityIndex = gravityField && gravityField.gravityIndex !== undefined
      ? gravityField.gravityIndex
      : gravityIndex;
    targetEnvironmentRotation = [0, -.075, .15, .075][effectiveGravityIndex];
    const difference = Math.atan2(
      Math.sin(targetEnvironmentRotation - environmentRotation),
      Math.cos(targetEnvironmentRotation - environmentRotation)
    );
    environmentRotation += difference * (1 - Math.exp(-5.4 * delta));
    if (Math.abs(difference) < .001) environmentRotation = targetEnvironmentRotation;
  }

  function syncMovingPlatforms() {
    for (const platform of movingPlatforms) {
      const previousX = platform.screenX;
      const previousY = platform.screenY;
      const offset = Math.sin(platform.elapsed * platform.speed + platform.phase) * platform.range;
      platform.x = platform.baseX + (platform.axis === 'x' ? offset : 0);
      platform.y = platform.baseY + (platform.axis === 'y' ? offset : 0);
      platform.screenX = platform.x * width;
      platform.screenY = platform.y * height;
      platform.screenWidth = platform.width * width;
      platform.screenHeight = platform.height * height;
      platform.deltaX = previousX ? platform.screenX - previousX : 0;
      platform.deltaY = previousY ? platform.screenY - previousY : 0;
      platform.collider.x = platform.screenX;
      platform.collider.y = platform.screenY;
      platform.collider.width = platform.screenWidth;
      platform.collider.height = platform.screenHeight;
    }
  }

  function isPlayerSupportedBy(platform) {
    const collider = platform.collider;
    const horizontalOverlap = player.x + playerHalfWidth > collider.x &&
      player.x - playerHalfWidth < collider.x + collider.width;
    const verticalOverlap = player.y + playerHalfHeight > collider.y &&
      player.y - playerHalfHeight < collider.y + collider.height;
    if (gravityIndex === 0) {
      return horizontalOverlap && Math.abs(player.y + playerHalfHeight - collider.y) <= 5;
    }
    if (gravityIndex === 1) {
      return verticalOverlap && Math.abs(player.x - playerHalfWidth - collider.x - collider.width) <= 5;
    }
    if (gravityIndex === 2) {
      return horizontalOverlap && Math.abs(player.y - playerHalfHeight - collider.y - collider.height) <= 5;
    }
    return verticalOverlap && Math.abs(player.x + playerHalfWidth - collider.x) <= 5;
  }

  function updateMovingPlatforms(delta) {
    if ((activeLevel !== 4 && activeLevel !== 5) || movingPlatforms.length === 0) return;
    const supportedPlatforms = movingPlatforms.filter(isPlayerSupportedBy);
    for (const platform of movingPlatforms) platform.elapsed += delta;
    syncMovingPlatforms();
    for (const platform of supportedPlatforms) {
      player.x += platform.deltaX;
      player.y += platform.deltaY;
    }
    if (supportedPlatforms.length) {
      player.x = clamp(player.x, playerHalfWidth + 1, width - playerHalfWidth - 1);
      player.y = clamp(player.y, height * .25 + playerHalfHeight, height - playerHalfHeight - 33);
    }
    refreshCollisionWalls();
    resolvePlayerOverlaps();
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    walls = activeLevelData.walls.map(([x, y, wallWidth, wallHeight], index) => ({
      x: x * width,
      y: y * height,
      width: wallWidth * width,
      height: wallHeight * height,
      seed: index * 17 + 3
    }));
    condenserColliders = (activeLevelData.condensers || []).map((condenser, index) => ({
      x: (condenser.x - condenser.width / 2) * width,
      y: (condenser.y - condenser.height) * height,
      width: condenser.width * width,
      height: condenser.height * height,
      condenserIndex: index
    }));
    gate.x = width * activeLevelData.gate.x;
    gate.y = height * activeLevelData.gate.y;
    gate.width = width * activeLevelData.gate.width;
    gate.height = height * activeLevelData.gate.height;
    for (const barrier of barriers) {
      const centerX = barrier.x * width;
      const centerY = barrier.y * height;
      const barrierWidth = barrier.length * width;
      const barrierHeight = barrier.thickness * height;
      barrier.screenX = centerX;
      barrier.screenY = centerY;
      barrier.collider.x = centerX - barrierWidth / 2;
      barrier.collider.y = centerY - barrierHeight / 2;
      barrier.collider.width = barrierWidth;
      barrier.collider.height = barrierHeight;
      barrier.collider.barrierIndex = barriers.indexOf(barrier);
    }
    for (const drip of fallingDrips) {
      drip.screenX = drip.x * width;
      drip.screenY = drip.startY * height;
      drip.radiusX = Math.max(8, width * .012);
      drip.radiusY = Math.max(10, height * .018);
    }
    syncMovingPlatforms();
    exitFlask.x = activeLevelData.exit.x;
    exitFlask.y = activeLevelData.exit.y;
    exitFlask.screenX = exitFlask.x * width;
    exitFlask.screenY = exitFlask.y * height;
    exitFlask.radius = Math.max(9, Math.min(14, width * .035));
    refreshCollisionWalls();
    for (const droplet of droplets) {
      droplet.screenX = droplet.x * width;
      droplet.screenY = droplet.y * height;
    }
    for (const mote of vaporCollectibles) {
      mote.screenX = mote.x * width;
      mote.screenY = mote.y * height;
    }
    for (const drop of coolantDrops) {
      drop.screenX = drop.x * width;
      drop.screenY = drop.y * height;
    }
    for (const hazard of resinHazards) {
      hazard.screenX = hazard.x * width;
      hazard.screenY = hazard.y * height;
      hazard.radiusX = Math.max(10, width * .03);
      hazard.radiusY = Math.max(8, height * .022);
    }

    if (player.x === 0 && player.y === 0) {
      player.x = width * checkpoint.x;
      player.y = height * checkpoint.y;
    } else {
      player.x = clamp(player.x, playerHalfWidth + 1, width - playerHalfWidth - 1);
      player.y = clamp(player.y, height * 0.25 + playerHalfHeight, height - playerHalfHeight - 33);
    }
    resolvePlayerOverlaps();

    const rng = random(742);
    stones = Array.from({ length: Math.ceil(width / 15) }, () => ({
      x: rng() * width,
      y: rng() * height,
      radius: 1 + rng() * 3,
      alpha: .025 + rng() * .07,
      tone: rng() > .5 ? 210 : 23
    }));
    stalactites = Array.from({ length: Math.ceil(width / 105) + 1 }, (_, index) => ({
      x: index * 105 + rng() * 50 - 20,
      width: 17 + rng() * 34,
      depth: height * (.08 + rng() * .12),
      seed: rng()
    }));
    stalagmites = Array.from({ length: Math.ceil(width / 125) + 1 }, (_, index) => ({
      x: index * 125 + rng() * 58 - 25,
      width: 23 + rng() * 38,
      depth: height * (.08 + rng() * .13),
      seed: rng()
    }));
    motes.length = 0;
    for (let i = 0; i < 48; i += 1) {
      motes.push({
        x: rng() * width,
        y: rng() * height,
        size: .7 + rng() * 1.7,
        drift: .12 + rng() * .42,
        phase: rng() * Math.PI * 2,
        warmth: rng() > .35
      });
    }
    vaporParticles.length = 0;
    for (let condenserIndex = 0; condenserIndex < (activeLevelData.condensers || []).length; condenserIndex += 1) {
      for (let particleIndex = 0; particleIndex < 12; particleIndex += 1) {
        vaporParticles.push({
          condenserIndex,
          phase: rng() * 12,
          speed: 14 + rng() * 15,
          spread: .014 + rng() * .02,
          size: 2 + rng() * 4
        });
      }
    }
  }

  function updateHealthHud() {
    healthPips.forEach((pip, index) => pip.classList.toggle('is-lost', index >= health));
    healthValue.setAttribute('aria-label', `${health} of ${maxHealth} vitality`);
  }

  function damagePlayer(hazard, checkpointRecovery = false) {
    if (invulnerability > 0) return;

    resinHits += 1;
    updateObjectiveHud();
    health -= 1;
    updateHealthHud();
    damageFlash = .42;
    screenShake = .24;
    invulnerability = 1.35;

    let directionX = player.x - hazard.screenX;
    let directionY = player.y - hazard.screenY;
    const distance = Math.hypot(directionX, directionY) || 1;
    directionX /= distance;
    directionY /= distance;
    player.vx = directionX * 145;
    player.vy = directionY * 145;

    if (health === 0 || checkpointRecovery) {
      player.x = checkpoint.x * width;
      player.y = checkpoint.y * height;
      player.vx = 0;
      player.vy = 0;
      resolvePlayerOverlaps();
      if (health === 0) {
        health = maxHealth;
        updateHealthHud();
      }
      invulnerability = 2;
      damageFlash = .62;
      screenShake = .38;
      spawnPickupBurst(player.x, player.y);
      if (activeLevel === 4 || activeLevel === 5) {
        const hitName = activeLevel === 5 ? 'ALCHEMY' : 'RESIN';
        checkpointFeedback = `${checkpointRecovery ? `${hitName} HIT` : 'HAZARD HIT'} · RECOVERED AT ${checkpointLabel}`;
        checkpointFeedbackTimer = 3;
        gravityFeedbackTimer = 0;
        updateObjectiveHud();
      }
    } else {
      resolvePlayerOverlaps();
    }
  }

  function checkResinCollisions() {
    if (invulnerability > 0 || getSafeZoneAtPlayer()) return;
    const playerLeft = player.x - 12;
    const playerRight = player.x + 12;
    const playerTop = player.y - 18;
    const playerBottom = player.y + 18;

    for (const hazard of resinHazards) {
      const closestX = clamp(hazard.screenX, playerLeft, playerRight);
      const closestY = clamp(hazard.screenY, playerTop, playerBottom);
      const distanceX = (closestX - hazard.screenX) / hazard.radiusX;
      const distanceY = (closestY - hazard.screenY) / hazard.radiusY;
      if (distanceX * distanceX + distanceY * distanceY <= 1) {
        damagePlayer(hazard);
        return;
      }
    }
  }

  function checkFallingDripCollisions() {
    if ((activeLevel !== 2 && activeLevel !== 4 && activeLevel !== 5) || invulnerability > 0 || getSafeZoneAtPlayer()) return;
    const playerLeft = player.x - 12;
    const playerRight = player.x + 12;
    const playerTop = player.y - 19;
    const playerBottom = player.y + 18;

    for (const drip of fallingDrips) {
      if (drip.state !== 'falling') continue;
      const closestX = clamp(drip.screenX, playerLeft, playerRight);
      const closestY = clamp(drip.screenY, playerTop, playerBottom);
      const distanceX = (closestX - drip.screenX) / drip.radiusX;
      const distanceY = (closestY - drip.screenY) / drip.radiusY;
      if (distanceX * distanceX + distanceY * distanceY <= 1) {
        damagePlayer(drip, true);
        return;
      }
    }
  }

  function updateResinHazards(delta) {
    if (activeLevel !== 2 && activeLevel !== 4 && activeLevel !== 5) return;
    for (const hazard of resinHazards) {
      if (hazard.patrolMin === undefined) continue;
      const nextX = hazard.x + hazard.patrolDirection * hazard.patrolSpeed * delta;
      if (nextX <= hazard.patrolMin) {
        hazard.x = hazard.patrolMin;
        hazard.patrolDirection = 1;
      } else if (nextX >= hazard.patrolMax) {
        hazard.x = hazard.patrolMax;
        hazard.patrolDirection = -1;
      } else {
        hazard.x = nextX;
      }
      hazard.screenX = hazard.x * width;
    }
  }

  function updateFallingDrips(delta) {
    if (activeLevel !== 2 && activeLevel !== 4 && activeLevel !== 5) return;
    for (const drip of fallingDrips) {
      drip.elapsed += delta;
      const phase = (drip.elapsed + drip.phaseOffset) % drip.cycleDuration;
      if (phase < drip.warningDuration) {
        drip.state = 'warning';
        drip.warningRemaining = drip.warningDuration - phase;
        drip.screenY = drip.startY * height;
      } else if (phase < drip.warningDuration + drip.fallDuration) {
        drip.state = 'falling';
        drip.warningRemaining = 0;
        const progress = (phase - drip.warningDuration) / drip.fallDuration;
        drip.screenY = (drip.startY + (drip.endY - drip.startY) * progress) * height;
      } else {
        drip.state = 'idle';
        drip.warningRemaining = 0;
        drip.screenY = drip.startY * height;
      }
    }
    updateDripHud();
  }

  function updateBarriers(delta) {
    if ((activeLevel !== 2 && activeLevel !== 5) || barriers.length === 0) return;
    let collisionChanged = false;
    for (const barrier of barriers) {
      barrier.elapsed += delta;
      barrier.feedbackTimer = Math.max(0, barrier.feedbackTimer - delta);
      const cycleDuration = barrier.openDuration + barrier.warningDuration + barrier.closedDuration;
      const cycleTime = (barrier.elapsed + barrier.phaseOffset) % cycleDuration;
      let nextState;
      let nextAngle;
      barrier.waitingForClear = false;

      if (cycleTime < barrier.openDuration) {
        nextState = 'open';
        nextAngle = Math.PI / 2 * clamp(cycleTime / .5, 0, 1);
        barrier.warningRemaining = 0;
      } else if (cycleTime < barrier.openDuration + barrier.warningDuration) {
        nextState = 'warning';
        const warningElapsed = cycleTime - barrier.openDuration;
        barrier.warningRemaining = barrier.warningDuration - warningElapsed;
        nextAngle = Math.PI / 2 * (1 - warningElapsed / barrier.warningDuration);
        if (overlapsWall(player.x, player.y, barrier.collider)) {
          nextAngle = Math.PI / 2;
          barrier.waitingForClear = true;
        }
      } else if (overlapsWall(player.x, player.y, barrier.collider)) {
        nextState = 'warning';
        nextAngle = Math.PI / 2;
        barrier.warningRemaining = 0;
        barrier.waitingForClear = true;
      } else {
        nextState = 'closed';
        nextAngle = 0;
        barrier.warningRemaining = 0;
      }

      if ((barrier.state === 'closed') !== (nextState === 'closed')) collisionChanged = true;
      barrier.state = nextState;
      barrier.angle = nextAngle;
    }

    if (collisionChanged) refreshCollisionWalls();
    updateBarrierHud();
  }

  function drawCavern(time) {
    context.save();
    if (screenShake > 0) {
      const shake = screenShake * 8;
      context.translate(Math.sin(time * 73) * shake, Math.cos(time * 61) * shake);
    }
    context.save();
    if (activeLevel === 4 || activeLevel === 5) {
      context.translate(width / 2, height / 2);
      context.rotate(environmentRotation);
      context.translate(-width / 2, -height / 2);
    }
    const palette = activeLevelData.palette;
    const background = context.createLinearGradient(0, 0, 0, height);
    background.addColorStop(0, palette.top);
    background.addColorStop(.42, palette.middle);
    background.addColorStop(1, palette.bottom);
    context.fillStyle = background;
    if (activeLevel === 4 || activeLevel === 5) {
      const backgroundExtent = Math.hypot(width, height) * 2 + 32;
      context.fillRect(
        width / 2 - backgroundExtent / 2,
        height / 2 - backgroundExtent / 2,
        backgroundExtent,
        backgroundExtent
      );
    } else {
      context.fillRect(-10, -10, width + 20, height + 20);
    }

    const distantGlow = context.createRadialGradient(width * .51, height * .54, 8, width * .51, height * .54, width * .69);
    distantGlow.addColorStop(0, palette.glow);
    distantGlow.addColorStop(.35, palette.glowMid);
    distantGlow.addColorStop(1, 'rgba(25, 15, 14, 0)');
    context.fillStyle = distantGlow;
    context.fillRect(0, 0, width, height);

    drawWallBands();
    drawStoneGrain();
    drawFormations(stalactites, true);
    drawFormations(stalagmites, false);
    drawPathIndicators(time);
    drawForbiddenSigils(time);
    drawHeatSafeRoutes(time);
    drawGravityFields(time);
    drawVaporStreams(time);
    drawHeatZones(time);
    drawSafeZones(time);
    drawStoneWalls();
    drawMovingPlatforms(time);
    drawGravitySwitches(time);
    drawPuzzleCheckpoints(time);
    drawControlValves(time);
    drawCondenserMachines(time);
    drawVaporParticles(time);
    drawBarriers(time);
    drawExitFlask(time);
    drawAmberGate(time);
    drawResinHazards(time);
    drawFallingDrips(time);
    drawDroplets(time);
    drawVaporCollectibles(time);
    drawPureElixir(time);
    drawEscapeElixirs(time);
    drawCoolantDrops(time);
    drawMotes(time);
    drawPickupParticles();
    drawHeatEffects(time);
    drawPlayer(time);
    drawGravityShiftCue();
    context.restore();
    if (damageFlash > 0) {
      context.fillStyle = `rgba(255, 81, 57, ${Math.min(.3, damageFlash * .58)})`;
      context.fillRect(-10, -10, width + 20, height + 20);
    }
    context.restore();
  }

  function drawVaporStreams(time) {
    if (activeLevel !== 3) return;
    for (const [streamIndex, stream] of activeLevelData.vaporStreams.entries()) {
      const x = stream.x * width;
      const y = stream.y * height;
      const streamWidth = stream.width * width;
      const streamHeight = stream.height * height;
      const pulse = .5 + .5 * Math.sin(time * 2.1 + stream.phase);
      const horizontal = stream.directionX !== 0;
      const direction = horizontal ? Math.sign(stream.directionX) : Math.sign(stream.directionY);

      context.save();
      context.fillStyle = `rgba(103, 226, 239, ${.025 + pulse * .025})`;
      context.fillRect(x, y, streamWidth, streamHeight);
      context.strokeStyle = `rgba(144, 239, 247, ${.16 + pulse * .12})`;
      context.lineWidth = 1;
      context.setLineDash([5, 8]);
      context.lineDashOffset = -time * 13 * direction;
      context.strokeRect(x + .5, y + .5, streamWidth - 1, streamHeight - 1);
      context.setLineDash([]);

      for (let particleIndex = 0; particleIndex < stream.particleCount; particleIndex += 1) {
        const progress = (time * stream.speed + particleIndex / stream.particleCount + stream.phase) % 1;
        const lane = (particleIndex * .61803398875 + stream.phase) % 1;
        const particleX = horizontal
          ? x + (direction > 0 ? progress : 1 - progress) * streamWidth
          : x + lane * streamWidth;
        const particleY = horizontal
          ? y + lane * streamHeight
          : y + (direction > 0 ? progress : 1 - progress) * streamHeight;
        context.globalAlpha = .2 + Math.sin(progress * Math.PI) * .55;
        context.fillStyle = particleIndex % 3 === 0 ? '#e2fdff' : '#9feef5';
        context.shadowColor = 'rgba(107, 227, 240, .85)';
        context.shadowBlur = 7;
        context.beginPath();
        context.ellipse(particleX, particleY, horizontal ? 4.5 : 1.7, horizontal ? 1.7 : 4.5, 0, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    }
  }

  function getGravityFieldAtPlayer() {
    if (activeLevel !== 2 && activeLevel !== 3 && activeLevel !== 4 && activeLevel !== 5) return null;
    return (activeLevelData.gravityFields || []).find((field) => {
      const left = field.x * width;
      const top = field.y * height;
      return player.x >= left &&
        player.x <= left + field.width * width &&
        player.y >= top &&
        player.y <= top + field.height * height;
    }) || null;
  }

  function getHeatZoneAtPlayer() {
    if (activeLevel !== 2 && activeLevel !== 4 && activeLevel !== 5) return null;
    return (activeLevelData.heatZones || []).find((zone) => {
      const left = zone.x * width;
      const top = zone.y * height;
      return player.x >= left &&
        player.x <= left + zone.width * width &&
        player.y >= top &&
        player.y <= top + zone.height * height;
    }) || null;
  }

  function getSafeZoneAtPlayer() {
    if (activeLevel !== 4 && activeLevel !== 5) return null;
    return (activeLevelData.safeZones || []).find((zone) => {
      const left = zone.x * width;
      const top = zone.y * height;
      return player.x >= left &&
        player.x <= left + zone.width * width &&
        player.y >= top &&
        player.y <= top + zone.height * height;
    }) || null;
  }

  function getCondenserAtPlayer() {
    if (activeLevel !== 3 && activeLevel !== 5) return null;
    return activeLevelData.condensers.find((condenser, index) => {
      const distance = Math.hypot(
        player.x - condenser.x * width,
        player.y - condenser.y * height
      );
      return activatedCondenserIndices.has(index) &&
        distance <= condenser.coolingRadius * Math.min(width, height);
    }) || null;
  }

  function getNearbyCondenser() {
    if (activeLevel !== 3 && activeLevel !== 5) return null;
    const interactionRadius = Math.min(width, height) * .105;
    let nearest = null;
    activeLevelData.condensers.forEach((condenser, index) => {
      const distance = Math.hypot(
        player.x - condenser.x * width,
        player.y - condenser.y * height
      );
      if (distance <= interactionRadius && (!nearest || distance < nearest.distance)) {
        nearest = { condenser, index, distance };
      }
    });
    return nearest;
  }

  function updatePuzzleCheckpoints() {
    if (activeLevel !== 4 && activeLevel !== 5) return;
    const index = puzzleCheckpoints.findIndex((puzzleCheckpoint) => !puzzleCheckpoint.activated);
    if (index < 0) return;
    const puzzleCheckpoint = puzzleCheckpoints[index];
    if (collectedCount < puzzleCheckpoint.requiredDrops) return;
    const distance = Math.hypot(
      player.x - puzzleCheckpoint.x * width,
      player.y - puzzleCheckpoint.y * height
    );
    if (distance > Math.min(width, height) * .045) return;
    puzzleCheckpoint.activated = true;
    checkpoint.x = puzzleCheckpoint.x;
    checkpoint.y = puzzleCheckpoint.y;
    checkpointLabel = `${activeLevel === 5 ? 'ALEMBIC' : 'CAVERN'} CHECKPOINT ${String(index + 1).padStart(2, '0')}`;
    checkpointFeedback = `${checkpointLabel} SAVED`;
    checkpointFeedbackTimer = 3;
    gravityFeedbackTimer = 0;
    updateObjectiveHud();
  }

  function getNearbyControlValve() {
    if (activeLevel !== 3) return null;
    const interactionRadius = Math.min(width, height) * .105;
    let nearest = null;
    (activeLevelData.controlValves || []).forEach((valve, index) => {
      const distance = Math.hypot(
        player.x - valve.x * width,
        player.y - valve.y * height
      );
      if (distance <= interactionRadius && (!nearest || distance < nearest.distance)) {
        nearest = { valve, index, distance };
      }
    });
    return nearest;
  }

  function getNearbyGravitySwitch() {
    if (activeLevel !== 4 && activeLevel !== 5) return null;
    const interactionRadius = Math.min(width, height) * .09;
    let nearest = null;
    gravitySwitches.forEach((gravitySwitch, index) => {
      const distance = Math.hypot(
        player.x - gravitySwitch.x * width,
        player.y - gravitySwitch.y * height
      );
      if (distance <= interactionRadius && (!nearest || distance < nearest.distance)) {
        nearest = { gravitySwitch, index, distance };
      }
    });
    return nearest;
  }

  function getNearbyMechanism() {
    const candidates = [];
    if (nearbyCondenser && !activatedCondenserIndices.has(nearbyCondenser.index)) {
      candidates.push({ ...nearbyCondenser, type: 'condenser' });
    }
    if (nearbyControlValve) candidates.push({ ...nearbyControlValve, type: 'valve' });
    if (candidates.length) return candidates.reduce((nearest, device) => device.distance < nearest.distance ? device : nearest);
    if (nearbyCondenser) return { ...nearbyCondenser, type: 'condenser' };
    return null;
  }

  function showGravityRequirementFeedback(targetName, requiredIndex) {
    const message = `${targetName} NEEDS ${gravityDirections[requiredIndex].label} GRAVITY`;
    if (gravityFeedback === message && gravityFeedbackTimer > 2) return;
    gravityFeedback = message;
    gravityFeedbackTimer = 2.4;
    updateObjectiveHud();
  }

  function interactWithNearbyMechanism() {
    if (activeLevel === 4 || activeLevel === 5) {
      nearbyGravitySwitch = getNearbyGravitySwitch();
      nearbyCondenser = activeLevel === 5 ? getNearbyCondenser() : null;
      const machineIsCloser = activeLevel === 5 && nearbyCondenser &&
        (!nearbyGravitySwitch || nearbyCondenser.distance < nearbyGravitySwitch.distance);
      if (!nearbyGravitySwitch && activeLevel === 4) {
        gravityFeedback = 'MOVE CLOSE TO A GRAVITY SWITCH';
        gravityFeedbackTimer = 2.4;
        updateObjectiveHud();
        return;
      }
      if (nearbyGravitySwitch && !machineIsCloser) {
        const { gravitySwitch, index } = nearbyGravitySwitch;
        gravitySwitch.effect = .9;
        if (gravityIndex === gravitySwitch.gravityIndex) {
          gravityFeedback = `SWITCH ${String(index + 1).padStart(2, '0')} · GRAVITY ALREADY ${gravityDirections[gravityIndex].label}`;
        } else {
          gravityIndex = gravitySwitch.gravityIndex;
          gravityShiftFlash = .42;
          gravityFeedback = `GRAVITY SHIFTED · ${gravityDirections[gravityIndex].label}`;
        }
        resolvePlayerOverlaps();
        updateGravityHud();
        gravityFeedbackTimer = 2.4;
        updateObjectiveHud();
        playCollectSoundPlaceholder();
        return;
      }
    }
    if (activeLevel === 5) {
      nearbyCondenser = getNearbyCondenser();
      if (!nearbyCondenser) {
        condenserFeedback = 'MOVE CLOSE TO AN ALEMBIC MACHINE';
        condenserFeedbackTimer = 2.4;
        updateObjectiveHud();
        return;
      }

      const { condenser, index } = nearbyCondenser;
      if (activatedCondenserIndices.has(index)) {
        condenserFeedback = `${condenser.name} · ALREADY CHARGED`;
        condenserFeedbackTimer = 2;
        updateObjectiveHud();
        return;
      }
      if (collectedCount < droplets.length) {
        condenserFeedback = 'RECOVER ALL FOUR CATALYSTS FIRST';
        condenserFeedbackTimer = 2.4;
        updateObjectiveHud();
        return;
      }
      if (condenser.gravityIndex !== undefined && gravityIndex !== condenser.gravityIndex) {
        showGravityRequirementFeedback(condenser.name, condenser.gravityIndex);
        return;
      }

      const expectedStationIndex = getCondenserSequence()[condenserSequenceProgress];
      if (index !== expectedStationIndex) {
        activatedCondenserIndices.clear();
        condenserSequenceProgress = 0;
        condenserActivationEffects.fill(0);
        condenserErrorEffects.fill(0);
        condenserErrorEffects[index] = 1.4;
        condenserSequenceErrorTimer = 2.2;
        condenserFeedback = 'WRONG MACHINE · ALEMBIC SEQUENCE RESET';
        condenserFeedbackTimer = 3;
        gravityFeedbackTimer = 0;
        updateCondenserHud();
        updateGateHud();
        updateObjectiveHud();
        return;
      }

      activatedCondenserIndices.add(index);
      condenserActivationEffects[index] = 1;
      condenserSequenceProgress += 1;
      if (condenserSequenceProgress === activeLevelData.condensers.length) {
        pureElixirSpawned = true;
        pureElixirSpawnEffect = 1.2;
        updatePureElixirHud();
      }
      condenserFeedback = `${condenser.name} · SEQUENCE ${String(condenserSequenceProgress).padStart(2, '0')} ONLINE`;
      condenserFeedbackTimer = 3;
      spawnPickupBurst(condenser.x * width, condenser.y * height - condenser.height * height * .5, false, true);
      updateCondenserHud();
      updateObjectiveHud();
      playCollectSoundPlaceholder();
      checkGateRequirements();
      return;
    }
    if (activeLevel !== 3) return;
    nearbyCondenser = getNearbyCondenser();
    nearbyControlValve = getNearbyControlValve();
    const mechanism = getNearbyMechanism();
    if (!mechanism) {
      condenserFeedback = 'MOVE CLOSE TO A CONDENSER OR CONTROL VALVE';
      condenserFeedbackTimer = 2.4;
      updateObjectiveHud();
      return;
    }
    if (mechanism.type === 'valve') {
      const { valve, index } = mechanism;
      if (pressure <= 0) {
        pressureFeedback = `VALVE ${String(index + 1).padStart(2, '0')} · PRESSURE STABLE`;
        pressureFeedbackTimer = 2.4;
        updatePressureHud();
        updateObjectiveHud();
        return;
      }
      const previousPressure = pressure;
      pressure = clamp(pressure - controlValvePressureRelease, 0, 100);
      const relieved = Math.round(previousPressure - pressure);
      pressureFeedback = `VALVE ${String(index + 1).padStart(2, '0')} · RELIEVED ${relieved}%`;
      pressureFeedbackTimer = 3;
      controlValveEffects[index] = 1;
      spawnPickupBurst(valve.x * width, valve.y * height, false, true);
      updatePressureHud();
      updateObjectiveHud();
      playCollectSoundPlaceholder();
      return;
    }
    const { condenser, index } = mechanism;
    if (activatedCondenserIndices.has(index)) {
      condenserFeedback = `SEQUENCE ${String(getCondenserSequenceOrder(index)).padStart(2, '0')} ALREADY COMPLETE`;
      condenserFeedbackTimer = 2;
      updateObjectiveHud();
      return;
    }
    if (vaporCollectedCount < vaporCollectibles.length) {
      condenserFeedback = 'COLLECT ALL VAPOR MOTES FIRST';
      condenserFeedbackTimer = 2.4;
      updateObjectiveHud();
      return;
    }
    if (condenser.gravityIndex !== undefined && gravityIndex !== condenser.gravityIndex) {
      showGravityRequirementFeedback(`SEQUENCE ${String(getCondenserSequenceOrder(index)).padStart(2, '0')}`, condenser.gravityIndex);
      return;
    }
    const expectedStationIndex = getCondenserSequence()[condenserSequenceProgress];
    if (index !== expectedStationIndex) {
      activatedCondenserIndices.clear();
      condenserSequenceProgress = 0;
      condenserActivationEffects.fill(0);
      condenserErrorEffects.fill(0);
      condenserErrorEffects[index] = 1.4;
      condenserSequenceErrorTimer = 2.2;
      condenserFeedback = `WRONG ORDER · SEQUENCE RESET · START AT 01`;
      condenserFeedbackTimer = 3;
      gravityFeedbackTimer = 0;
      pressure = 0;
      pressureFeedback = '';
      pressureFeedbackTimer = 0;
      updateCondenserHud();
      updateGateHud();
      updatePressureHud();
      updateObjectiveHud();
      return;
    }
    activatedCondenserIndices.add(index);
    condenserActivationEffects[index] = 1;
    condenserSequenceProgress += 1;
    if (condenserSequenceProgress === activeLevelData.condensers.length) {
      pureElixirSpawned = true;
      pureElixirSpawnEffect = 1.2;
      updatePureElixirHud();
    }
    const sequenceOrder = getCondenserSequenceOrder(index);
    condenserFeedback = `SEQUENCE ${String(sequenceOrder).padStart(2, '0')} COMPLETE · STATION ONLINE`;
    condenserFeedbackTimer = 3;
    const previousPressure = pressure;
    pressure = clamp(pressure + condenserPressureIncrease, 0, 100);
    const increase = Math.round(pressure - previousPressure);
    pressureFeedback = `SEQUENCE ${String(sequenceOrder).padStart(2, '0')} · PRESSURE +${increase}%`;
    pressureFeedbackTimer = 3;
    spawnPickupBurst(condenser.x * width, condenser.y * height - condenser.height * height * .5, false, true);
    updateCondenserHud();
    updatePressureHud();
    updateObjectiveHud();
    playCollectSoundPlaceholder();
    checkGateRequirements();
  }

  function drawHeatSafeRoutes(time) {
    if (activeLevel !== 2) return;
    context.save();
    context.strokeStyle = 'rgba(126, 229, 204, .62)';
    context.lineWidth = 1.4;
    context.setLineDash([2, 8]);
    context.lineDashOffset = -time * 6;
    for (const route of activeLevelData.heatSafeRoutes) {
      context.beginPath();
      context.moveTo(route[0][0] * width, route[0][1] * height);
      for (let pointIndex = 1; pointIndex < route.length; pointIndex += 1) {
        context.lineTo(route[pointIndex][0] * width, route[pointIndex][1] * height);
      }
      context.stroke();
    }
    context.restore();
  }

  function drawForbiddenSigils(time) {
    if (activeLevel !== 5) return;
    for (const [index, sigil] of (activeLevelData.sigils || []).entries()) {
      const x = sigil.x * width;
      const y = sigil.y * height;
      const radius = sigil.radius * Math.min(width, height);
      const pulse = .5 + .5 * Math.sin(time * 1.8 + sigil.phase);
      const glow = context.createRadialGradient(x, y, 1, x, y, radius * 1.8);
      glow.addColorStop(0, `rgba(149, 123, 255, ${.11 + pulse * .08})`);
      glow.addColorStop(1, 'rgba(107, 92, 207, 0)');
      context.fillStyle = glow;
      context.fillRect(x - radius * 1.8, y - radius * 1.8, radius * 3.6, radius * 3.6);

      context.save();
      context.translate(x, y);
      context.rotate(time * (index ? -.12 : .08));
      context.strokeStyle = `rgba(194, 179, 255, ${.24 + pulse * .2})`;
      context.lineWidth = 1;
      context.setLineDash([2, 7]);
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.stroke();
      context.setLineDash([]);
      for (let mark = 0; mark < 8; mark += 1) {
        const angle = mark * Math.PI / 4;
        const inner = radius * (mark % 2 === 0 ? .8 : .88);
        context.beginPath();
        context.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        context.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
        context.stroke();
      }
      context.strokeStyle = `rgba(249, 203, 135, ${.32 + pulse * .2})`;
      context.beginPath();
      context.arc(0, 0, radius * .56, time * .3, time * .3 + Math.PI * 1.55);
      context.stroke();
      context.fillStyle = '#e9d8ff';
      context.shadowColor = 'rgba(185, 157, 255, .9)';
      context.shadowBlur = 8;
      for (let node = 0; node < 3; node += 1) {
        const angle = time * .25 + node * Math.PI * 2 / 3;
        context.beginPath();
        context.arc(Math.cos(angle) * radius * .56, Math.sin(angle) * radius * .56, 2, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    }
  }

  function drawHeatZones(time) {
    if (activeLevel !== 2 && activeLevel !== 4 && activeLevel !== 5) return;
    for (const zone of activeLevelData.heatZones || []) {
      const x = zone.x * width;
      const y = zone.y * height;
      const zoneWidth = zone.width * width;
      const zoneHeight = zone.height * height;
      const pulse = .5 + .5 * Math.sin(time * 2.8 + zone.phase);
      const glowRadius = Math.max(zoneWidth, zoneHeight) * 1.15;
      const glow = context.createRadialGradient(
        x + zoneWidth / 2, y + zoneHeight / 2, 1,
        x + zoneWidth / 2, y + zoneHeight / 2, glowRadius
      );
      glow.addColorStop(0, `rgba(255, 105, 43, ${.2 + pulse * .12})`);
      glow.addColorStop(.55, 'rgba(226, 62, 40, .1)');
      glow.addColorStop(1, 'rgba(226, 62, 40, 0)');
      context.save();
      context.fillStyle = glow;
      context.fillRect(x - glowRadius, y - glowRadius, zoneWidth + glowRadius * 2, zoneHeight + glowRadius * 2);
      context.fillStyle = `rgba(255, 92, 40, ${.07 + pulse * .04})`;
      context.fillRect(x, y, zoneWidth, zoneHeight);
      context.strokeStyle = `rgba(255, 158, 95, ${.38 + pulse * .32})`;
      context.lineWidth = 1.2;
      context.setLineDash([3, 6]);
      context.lineDashOffset = -time * 8;
      context.strokeRect(x, y, zoneWidth, zoneHeight);
      context.setLineDash([]);
      context.globalAlpha = .35 + pulse * .35;
      context.strokeStyle = 'rgba(255, 194, 127, .75)';
      for (let wispIndex = 0; wispIndex < 3; wispIndex += 1) {
        const xOffset = zoneWidth * (.2 + wispIndex * .3);
        const rise = (time * 24 + wispIndex * 19 + zone.phase * 17) % zoneHeight;
        const wispY = y + zoneHeight - rise;
        context.beginPath();
        context.moveTo(x + xOffset, wispY + 5);
        context.quadraticCurveTo(x + xOffset + Math.sin(time * 3 + wispIndex) * 3, wispY, x + xOffset, wispY - 5);
        context.stroke();
      }
      context.restore();
    }
  }

  function drawSafeZones(time) {
    if (activeLevel !== 4 && activeLevel !== 5) return;
    for (const zone of activeLevelData.safeZones || []) {
      const x = zone.x * width;
      const y = zone.y * height;
      const zoneWidth = zone.width * width;
      const zoneHeight = zone.height * height;
      const centerX = x + zoneWidth / 2;
      const centerY = y + zoneHeight / 2;
      const pulse = .5 + .5 * Math.sin(time * 2.4 + zone.phase);
      const isActive = player.x >= x && player.x <= x + zoneWidth &&
        player.y >= y && player.y <= y + zoneHeight;
      const glowRadius = Math.max(zoneWidth, zoneHeight) * 1.5;
      const glow = context.createRadialGradient(centerX, centerY, 1, centerX, centerY, glowRadius);
      glow.addColorStop(0, `rgba(104, 238, 173, ${isActive ? .24 + pulse * .12 : .15 + pulse * .07})`);
      glow.addColorStop(.55, 'rgba(58, 181, 133, .1)');
      glow.addColorStop(1, 'rgba(40, 143, 111, 0)');
      context.save();
      context.fillStyle = glow;
      context.fillRect(x - glowRadius, y - glowRadius, zoneWidth + glowRadius * 2, zoneHeight + glowRadius * 2);
      context.fillStyle = `rgba(83, 218, 153, ${isActive ? .12 + pulse * .07 : .06 + pulse * .035})`;
      context.fillRect(x, y, zoneWidth, zoneHeight);
      context.strokeStyle = `rgba(146, 255, 197, ${isActive ? .72 + pulse * .2 : .38 + pulse * .2})`;
      context.lineWidth = isActive ? 1.6 : 1;
      context.setLineDash([3, 5]);
      context.lineDashOffset = time * 8;
      context.strokeRect(x + .5, y + .5, zoneWidth - 1, zoneHeight - 1);
      context.setLineDash([]);
      context.fillStyle = isActive ? '#d9ffe5' : 'rgba(182, 255, 210, .78)';
      context.shadowColor = 'rgba(103, 255, 181, .8)';
      context.shadowBlur = isActive ? 9 : 5;
      context.font = '7px "DM Mono", monospace';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText('SAFE', centerX, centerY);
      context.restore();
    }
  }

  function drawGravityFields(time) {
    if (activeLevel !== 2 && activeLevel !== 3 && activeLevel !== 4 && activeLevel !== 5) return;
    for (const field of activeLevelData.gravityFields || []) {
      const x = field.x * width;
      const y = field.y * height;
      const fieldWidth = field.width * width;
      const fieldHeight = field.height * height;
      const isActive = player.x >= x && player.x <= x + fieldWidth &&
        player.y >= y && player.y <= y + fieldHeight;
      const localSurface = (activeLevel === 4 || activeLevel === 5) && field.gravityIndex !== undefined;
      const directionAligned = localSurface || field.gravityIndex === undefined || field.gravityIndex === gravityIndex;
      const forbiddenSurface = activeLevel === 5;
      const shimmer = .5 + .5 * Math.sin(time * 2.4 + x * .01);
      context.save();
      context.fillStyle = localSurface
        ? isActive
          ? forbiddenSurface
            ? `rgba(170, 127, 245, ${.16 + shimmer * .08})`
            : `rgba(238, 157, 69, ${.15 + shimmer * .08})`
          : forbiddenSurface
            ? `rgba(122, 91, 192, ${.07 + shimmer * .025})`
            : `rgba(205, 124, 54, ${.06 + shimmer * .025})`
        : isActive && directionAligned
          ? `rgba(97, 181, 220, ${.1 + shimmer * .04})`
          : isActive
            ? 'rgba(204, 150, 104, .07)'
            : 'rgba(97, 181, 220, .045)';
      context.fillRect(x, y, fieldWidth, fieldHeight);
      context.strokeStyle = localSurface
        ? forbiddenSurface
          ? `rgba(216, 192, 255, ${isActive ? .76 + shimmer * .18 : .4 + shimmer * .16})`
          : `rgba(255, 190, 104, ${isActive ? .72 + shimmer * .2 : .38 + shimmer * .16})`
        : isActive && directionAligned
          ? `rgba(157, 221, 246, ${.4 + shimmer * .3})`
          : field.gravityIndex !== undefined && !directionAligned
            ? 'rgba(224, 172, 124, .34)'
            : 'rgba(134, 194, 221, .28)';
      context.lineWidth = isActive ? 1.4 : 1;
      context.setLineDash(localSurface ? [2, 4] : [4, 6]);
      context.lineDashOffset = -time * (localSurface ? 10 : 7);
      context.strokeRect(x, y, fieldWidth, fieldHeight);
      if (field.gravityIndex !== undefined) {
        context.setLineDash([]);
        context.fillStyle = localSurface
          ? forbiddenSurface
            ? isActive ? '#fff0ff' : '#d6bbff'
            : isActive ? '#fff0c7' : '#f0bd7d'
          : directionAligned ? 'rgba(187, 244, 255, .86)' : 'rgba(226, 187, 146, .72)';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        if (localSurface) {
          context.font = 'bold 15px sans-serif';
          context.shadowColor = forbiddenSurface ? 'rgba(181, 139, 255, .86)' : 'rgba(255, 170, 72, .8)';
          context.shadowBlur = isActive ? 9 : 5;
          context.fillText(['↓', '←', '↑', '→'][field.gravityIndex], x + fieldWidth / 2, y + fieldHeight / 2 - 3);
          context.shadowBlur = 0;
          context.fillStyle = forbiddenSurface
            ? isActive ? '#fff0ff' : '#cbb2f1'
            : isActive ? '#fff0c7' : '#e5b57c';
          context.font = '6px "DM Mono", monospace';
          context.fillText('GRAVITY', x + fieldWidth / 2, y + fieldHeight - 5);
        } else {
          context.font = '7px "DM Mono", monospace';
          context.fillText(gravityDirections[field.gravityIndex].label, x + fieldWidth / 2, y + fieldHeight / 2);
        }
      }
      context.restore();
    }
  }

  function drawGravitySwitches(time) {
    if (activeLevel !== 4 && activeLevel !== 5) return;
    for (const [index, gravitySwitch] of gravitySwitches.entries()) {
      const x = gravitySwitch.x * width;
      const y = gravitySwitch.y * height;
      const radius = Math.max(9, Math.min(width, height) * .016);
      const effect = gravitySwitch.effect;
      const nearby = nearbyGravitySwitch && nearbyGravitySwitch.index === index;
      const pulse = .5 + .5 * Math.sin(time * 2.6 + gravitySwitch.phase);
      const forbidden = activeLevel === 5;
      const glow = context.createRadialGradient(x, y, 1, x, y, radius * 3);
      glow.addColorStop(0, forbidden
        ? `rgba(181, 139, 255, ${nearby ? .38 + pulse * .16 : .2 + pulse * .1})`
        : `rgba(255, 190, 104, ${nearby ? .34 + pulse * .16 : .18 + pulse * .1})`);
      glow.addColorStop(1, forbidden ? 'rgba(133, 87, 211, 0)' : 'rgba(255, 151, 66, 0)');
      context.fillStyle = glow;
      context.fillRect(x - radius * 3, y - radius * 3, radius * 6, radius * 6);

      context.save();
      context.translate(x, y);
      context.rotate(time * .35 + effect * Math.PI * 2);
      context.shadowColor = forbidden ? 'rgba(177, 139, 255, .86)' : 'rgba(255, 174, 85, .72)';
      context.shadowBlur = 5 + pulse * 5 + effect * 7;
      context.fillStyle = forbidden ? '#342747' : '#49301e';
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = nearby || effect > 0
        ? forbidden ? '#f0dcff' : '#ffe1a3'
        : forbidden ? '#b79bda' : '#dfa65f';
      context.lineWidth = 1.6;
      context.beginPath();
      context.arc(0, 0, radius * .78, 0, Math.PI * 2);
      context.stroke();
      context.setLineDash([2, 3]);
      context.lineDashOffset = -time * 7;
      context.strokeStyle = forbidden ? 'rgba(204, 177, 255, .78)' : 'rgba(255, 210, 145, .72)';
      context.lineWidth = 1;
      context.beginPath();
      context.arc(0, 0, radius * 1.18, 0, Math.PI * 2);
      context.stroke();
      context.setLineDash([]);
      context.rotate(-(time * .35 + effect * Math.PI * 2));
      context.fillStyle = forbidden ? '#f5eaff' : '#fff0c7';
      context.font = 'bold 12px sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(['↓', '←', '↑', '→'][gravitySwitch.gravityIndex], 0, 0);
      if (effect > 0) {
        context.globalAlpha = effect;
        context.strokeStyle = forbidden ? '#f5eaff' : '#fff0c7';
        context.lineWidth = 2;
        context.beginPath();
        context.arc(0, 0, radius * (1.4 + (1 - effect) * 1.4), 0, Math.PI * 2);
        context.stroke();
      }
      context.restore();

      const label = nearby
        ? `E · ${gravityDirections[gravitySwitch.gravityIndex].label}`
        : `SWITCH ${String(index + 1).padStart(2, '0')}`;
      context.save();
      context.font = '7px "DM Mono", monospace';
      const labelWidth = context.measureText(label).width + 10;
      context.fillStyle = forbidden ? 'rgba(24, 17, 38, .92)' : 'rgba(25, 16, 11, .88)';
      context.fillRect(x - labelWidth / 2, y - radius - 16, labelWidth, 12);
      context.strokeStyle = forbidden
        ? nearby ? 'rgba(229, 208, 255, .82)' : 'rgba(181, 149, 225, .5)'
        : nearby ? 'rgba(255, 218, 157, .76)' : 'rgba(216, 159, 93, .4)';
      context.lineWidth = 1;
      context.strokeRect(x - labelWidth / 2 + .5, y - radius - 15.5, labelWidth - 1, 11);
      context.fillStyle = forbidden
        ? nearby ? '#f5eaff' : '#d2bde9'
        : nearby ? '#fff0c7' : '#e5b57c';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(label, x, y - radius - 10);
      context.restore();
    }
  }

  function drawPuzzleCheckpoints(time) {
    if (activeLevel !== 4 && activeLevel !== 5) return;
    const nextCheckpointIndex = puzzleCheckpoints.findIndex((puzzleCheckpoint) => !puzzleCheckpoint.activated);
    for (const [index, puzzleCheckpoint] of puzzleCheckpoints.entries()) {
      if (!puzzleCheckpoint.activated &&
        (index !== nextCheckpointIndex || collectedCount < puzzleCheckpoint.requiredDrops)) continue;
      const x = puzzleCheckpoint.x * width;
      const y = puzzleCheckpoint.y * height;
      const radius = Math.max(9, Math.min(width, height) * .017);
      const pulse = .5 + .5 * Math.sin(time * 2.4 + puzzleCheckpoint.phase);
        const color = activeLevel === 5
          ? puzzleCheckpoint.activated ? '250, 223, 157' : '207, 173, 255'
          : puzzleCheckpoint.activated ? '160, 255, 213' : '190, 240, 255';
      const glow = context.createRadialGradient(x, y, 1, x, y, radius * 2.8);
      glow.addColorStop(0, `rgba(${color}, ${.2 + pulse * .16})`);
      glow.addColorStop(1, `rgba(${color}, 0)`);
      context.fillStyle = glow;
      context.fillRect(x - radius * 3, y - radius * 3, radius * 6, radius * 6);

      context.save();
      context.translate(x, y);
      context.rotate(Math.PI / 4);
      context.fillStyle = activeLevel === 5
        ? puzzleCheckpoint.activated ? 'rgba(91, 67, 117, .9)' : 'rgba(54, 42, 78, .82)'
        : puzzleCheckpoint.activated ? 'rgba(32, 92, 75, .9)' : 'rgba(33, 70, 81, .78)';
      context.fillRect(-radius * .72, -radius * .72, radius * 1.44, radius * 1.44);
      context.strokeStyle = `rgba(${color}, ${.52 + pulse * .35})`;
      context.lineWidth = 1.5;
      context.strokeRect(-radius * .72, -radius * .72, radius * 1.44, radius * 1.44);
      context.restore();

      context.save();
      context.fillStyle = puzzleCheckpoint.activated
        ? activeLevel === 5 ? '#fff1be' : '#d9fff0'
        : activeLevel === 5 ? '#eee1ff' : '#c9f5ff';
      context.font = 'bold 8px "DM Mono", monospace';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(puzzleCheckpoint.activated ? '✓' : `C${index + 1}`, x, y);
      const label = puzzleCheckpoint.activated
        ? activeLevel === 5 ? 'ALEMBIC CHECKPOINT' : 'CHECKPOINT SAVED'
        : 'TOUCH TO SAVE';
      context.font = '6px "DM Mono", monospace';
      const labelWidth = context.measureText(label).width + 8;
      context.fillStyle = 'rgba(8, 24, 29, .86)';
      context.fillRect(x - labelWidth / 2, y - radius - 15, labelWidth, 10);
      context.fillStyle = puzzleCheckpoint.activated
        ? activeLevel === 5 ? '#fff0bd' : '#caffeb'
        : activeLevel === 5 ? '#e5d2ff' : '#c4eff8';
      context.fillText(label, x, y - radius - 10);
      context.restore();
    }
  }

  function drawGravityShiftCue() {
    if (gravityShiftFlash <= 0) return;
    const progress = clamp(1 - gravityShiftFlash / .42, 0, 1);
    context.save();
    context.globalAlpha = clamp(gravityShiftFlash / .42, 0, 1);
    context.strokeStyle = 'rgba(181, 231, 255, .9)';
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(player.x, player.y, 15 + progress * 28, 0, Math.PI * 2);
    context.stroke();
    context.restore();
  }

  function drawHeatEffects(time) {
    if (heat < 12) return;
    const intensity = heat / maxHeat;
    const warmth = context.createRadialGradient(
      player.x, player.y, 6,
      player.x, player.y, Math.max(width, height) * (.25 + intensity * .32)
    );
    warmth.addColorStop(0, `rgba(255, 98, 36, ${.015 + intensity * .07})`);
    warmth.addColorStop(1, 'rgba(255, 82, 35, 0)');
    context.fillStyle = warmth;
    context.fillRect(0, 0, width, height);

    if (heat > 55) {
      context.save();
      context.globalAlpha = (heat - 55) / 450;
      context.strokeStyle = '#ffbd72';
      context.lineWidth = 1;
      for (let i = 0; i < 5; i += 1) {
        const x = width * (.12 + i * .19) + Math.sin(time * 2.4 + i) * 7;
        const drift = (time * 30 + i * 57) % height;
        context.beginPath();
        context.moveTo(x, drift - 18);
        context.quadraticCurveTo(x + Math.sin(time * 3 + i) * 8, drift, x, drift + 18);
        context.stroke();
      }
      context.restore();
    }
  }

  function drawWallBands() {
    const topShade = context.createLinearGradient(0, 0, 0, height * .35);
    topShade.addColorStop(0, 'rgba(13, 10, 11, .83)');
    topShade.addColorStop(1, 'rgba(22, 14, 13, 0)');
    context.fillStyle = topShade;
    context.fillRect(0, 0, width, height * .35);

    context.beginPath();
    context.moveTo(0, height * .79);
    context.lineTo(0, height * .18);
    context.lineTo(width * .12, height * .23);
    context.lineTo(width * .2, height * .17);
    context.lineTo(width * .31, height * .25);
    context.lineTo(width * .42, height * .19);
    context.lineTo(width * .53, height * .24);
    context.lineTo(width * .68, height * .17);
    context.lineTo(width * .8, height * .24);
    context.lineTo(width * .91, height * .17);
    context.lineTo(width, height * .22);
    context.lineTo(width, height * .82);
    context.lineTo(width * .82, height * .77);
    context.lineTo(width * .7, height * .84);
    context.lineTo(width * .54, height * .79);
    context.lineTo(width * .39, height * .85);
    context.lineTo(width * .23, height * .78);
    context.lineTo(width * .1, height * .83);
    context.closePath();
    const wall = context.createLinearGradient(0, height * .16, 0, height * .86);
    wall.addColorStop(0, 'rgba(65, 45, 37, .53)');
    wall.addColorStop(.55, 'rgba(77, 48, 34, .27)');
    wall.addColorStop(1, 'rgba(32, 21, 19, .45)');
    context.fillStyle = wall;
    context.fill();
    context.strokeStyle = 'rgba(195, 137, 88, .08)';
    context.lineWidth = 2;
    context.stroke();

    context.beginPath();
    context.moveTo(0, height * .83);
    context.quadraticCurveTo(width * .16, height * .76, width * .3, height * .84);
    context.quadraticCurveTo(width * .47, height * .93, width * .62, height * .82);
    context.quadraticCurveTo(width * .82, height * .73, width, height * .84);
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.closePath();
    const floor = context.createLinearGradient(0, height * .8, 0, height);
    floor.addColorStop(0, '#38251d');
    floor.addColorStop(.22, '#241816');
    floor.addColorStop(1, '#100c0d');
    context.fillStyle = floor;
    context.fill();
    context.strokeStyle = 'rgba(222, 150, 88, .16)';
    context.lineWidth = 1;
    context.stroke();

    context.strokeStyle = 'rgba(222, 164, 109, .08)';
    context.lineWidth = 1;
    for (let i = 0; i < 6; i += 1) {
      const y = height * (.31 + i * .075);
      context.beginPath();
      context.moveTo(width * .08, y);
      context.bezierCurveTo(width * .23, y - 18, width * .31, y + 13, width * .44, y - 2);
      context.bezierCurveTo(width * .57, y - 15, width * .73, y + 16, width * .91, y - 4);
      context.stroke();
    }
  }

  function drawStoneGrain() {
    for (const stone of stones) {
      context.fillStyle = stone.tone === 23
        ? `rgba(214, 143, 82, ${stone.alpha})`
        : `rgba(215, 194, 169, ${stone.alpha})`;
      context.beginPath();
      context.arc(stone.x, stone.y, stone.radius, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawFormations(formations, fromTop) {
    for (const formation of formations) {
      const x = formation.x;
      const y = fromTop ? 0 : height;
      const tip = fromTop ? formation.depth : height - formation.depth;
      const base = fromTop ? formation.depth * .24 : height - formation.depth * .24;
      context.beginPath();
      context.moveTo(x - formation.width, y);
      context.lineTo(x + formation.width, y);
      context.lineTo(x + formation.width * .7, base);
      context.lineTo(x + formation.width * .22, tip + (formation.seed - .5) * 9);
      context.lineTo(x - formation.width * .2, tip);
      context.lineTo(x - formation.width * .67, base);
      context.closePath();
      const gradient = context.createLinearGradient(x - formation.width, 0, x + formation.width, 0);
      gradient.addColorStop(0, '#171111');
      gradient.addColorStop(.38, fromTop ? '#42302a' : '#31221d');
      gradient.addColorStop(.72, '#241815');
      gradient.addColorStop(1, '#120e0f');
      context.fillStyle = gradient;
      context.fill();
      context.strokeStyle = 'rgba(196, 139, 94, .12)';
      context.lineWidth = 1;
      context.stroke();
    }
  }

  function drawStoneWalls() {
    for (const wall of walls) {
      context.save();
      context.shadowColor = 'rgba(8, 6, 7, .76)';
      context.shadowBlur = 12;
      context.shadowOffsetX = 3;
      context.shadowOffsetY = 7;
      context.fillStyle = 'rgba(12, 8, 8, .75)';
      context.fillRect(wall.x, wall.y, wall.width, wall.height);
      context.shadowColor = 'transparent';
      context.shadowBlur = 0;
      context.shadowOffsetX = 0;
      context.shadowOffsetY = 0;

      const stone = context.createLinearGradient(wall.x, wall.y, wall.x, wall.y + wall.height);
      stone.addColorStop(0, '#775340');
      stone.addColorStop(.18, '#594033');
      stone.addColorStop(.72, '#41302a');
      stone.addColorStop(1, '#281e1c');
      context.fillStyle = stone;
      context.fillRect(wall.x, wall.y, wall.width, wall.height);

      context.strokeStyle = 'rgba(232, 183, 132, .32)';
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(wall.x + .5, wall.y + .5);
      context.lineTo(wall.x + wall.width - .5, wall.y + .5);
      context.stroke();
      context.strokeStyle = 'rgba(13, 9, 9, .7)';
      context.beginPath();
      context.moveTo(wall.x, wall.y + wall.height - .5);
      context.lineTo(wall.x + wall.width, wall.y + wall.height - .5);
      context.stroke();

      const tileSize = 48;
      const offset = wall.seed % 29;
      for (let seamX = tileSize + offset; seamX < wall.width; seamX += tileSize) {
        context.strokeStyle = 'rgba(17, 12, 12, .48)';
        context.beginPath();
        context.moveTo(wall.x + seamX, wall.y + 2);
        context.lineTo(wall.x + seamX, wall.y + wall.height - 2);
        context.stroke();
        context.strokeStyle = 'rgba(231, 184, 137, .12)';
        context.beginPath();
        context.moveTo(wall.x + seamX + 2, wall.y + 3);
        context.lineTo(wall.x + seamX + 2, wall.y + wall.height - 3);
        context.stroke();
      }

      const textureCount = Math.max(2, Math.floor(wall.width / 18));
      for (let i = 0; i < textureCount; i += 1) {
        const tx = wall.x + ((wall.seed * 13 + i * 37) % Math.max(1, wall.width));
        const ty = wall.y + wall.height * (.25 + ((i * 19 + wall.seed) % 50) / 100);
        const facetWidth = 3 + (i % 5) * 2;
        context.fillStyle = i % 2 ? 'rgba(224, 172, 124, .11)' : 'rgba(12, 9, 9, .2)';
        context.beginPath();
        context.moveTo(tx, ty);
        context.lineTo(tx + facetWidth, ty + 1);
        context.lineTo(tx + facetWidth * .6, ty + 2.5);
        context.closePath();
        context.fill();
      }
      context.strokeStyle = 'rgba(10, 7, 8, .7)';
      context.strokeRect(wall.x + .5, wall.y + .5, Math.max(0, wall.width - 1), Math.max(0, wall.height - 1));
      context.restore();
    }
  }

  function drawMovingPlatforms(time) {
    if (activeLevel !== 4 && activeLevel !== 5) return;
    for (const platform of movingPlatforms) {
      const { screenX: x, screenY: y, screenWidth: platformWidth, screenHeight: platformHeight } = platform;
      const forbidden = activeLevel === 5;
      const shimmer = .5 + .5 * Math.sin(time * 2 + platform.phase);
      context.save();
      context.shadowColor = forbidden ? 'rgba(165, 127, 255, .58)' : 'rgba(255, 151, 66, .48)';
      context.shadowBlur = 9 + shimmer * 5;
      context.fillStyle = forbidden ? '#352747' : '#53301c';
      context.fillRect(x, y, platformWidth, platformHeight);
      context.shadowBlur = 0;
      const stone = context.createLinearGradient(x, y, x, y + platformHeight);
      stone.addColorStop(0, forbidden ? '#c8a9ff' : '#d08a45');
      stone.addColorStop(.28, forbidden ? '#71558d' : '#79502f');
      stone.addColorStop(1, forbidden ? '#30243e' : '#38251b');
      context.fillStyle = stone;
      context.fillRect(x, y, platformWidth, platformHeight);
      context.fillStyle = forbidden
        ? `rgba(227, 207, 255, ${.58 + shimmer * .2})`
        : `rgba(255, 207, 135, ${.55 + shimmer * .2})`;
      context.fillRect(x, y, platformWidth, Math.max(2, platformHeight * .18));
      context.strokeStyle = forbidden ? 'rgba(217, 191, 255, .62)' : 'rgba(255, 203, 133, .48)';
      context.lineWidth = 1;
      context.strokeRect(x + .5, y + .5, Math.max(0, platformWidth - 1), Math.max(0, platformHeight - 1));
      for (const boltX of [x + 5, x + platformWidth - 5]) {
        context.fillStyle = forbidden ? '#e4ceff' : '#f2bb72';
        context.beginPath();
        context.arc(boltX, y + platformHeight / 2, 1.4, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    }
  }

  function drawControlValves(time) {
    if (activeLevel !== 3) return;
    for (const [index, valve] of (activeLevelData.controlValves || []).entries()) {
      const x = valve.x * width;
      const y = valve.y * height;
      const radius = Math.max(8, Math.min(width, height) * .014);
      const effect = controlValveEffects[index] || 0;
      const nearby = nearbyControlValve && nearbyControlValve.index === index;
      const pulse = .5 + .5 * Math.sin(time * 2.2 + valve.phase);
      const glow = context.createRadialGradient(x, y, 1, x, y, radius * 3);
      glow.addColorStop(0, `rgba(124, 234, 224, ${nearby ? .34 + pulse * .16 : .18 + pulse * .08})`);
      glow.addColorStop(1, 'rgba(80, 190, 188, 0)');
      context.fillStyle = glow;
      context.fillRect(x - radius * 3, y - radius * 3, radius * 6, radius * 6);

      context.save();
      context.translate(x, y);
      context.rotate((1 - effect) * Math.PI * 4 + time * .12);
      context.shadowColor = 'rgba(107, 235, 220, .62)';
      context.shadowBlur = 5 + pulse * 4;
      context.fillStyle = '#263d3f';
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = '#b2eeea';
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(0, 0, radius * .78, 0, Math.PI * 2);
      context.stroke();
      context.strokeStyle = '#80d8d1';
      context.lineWidth = 1.4;
      for (let spoke = 0; spoke < 4; spoke += 1) {
        const angle = spoke * Math.PI / 2;
        context.beginPath();
        context.moveTo(Math.cos(angle) * radius * .3, Math.sin(angle) * radius * .3);
        context.lineTo(Math.cos(angle) * radius * .74, Math.sin(angle) * radius * .74);
        context.stroke();
      }
      context.fillStyle = '#ddfffa';
      context.beginPath();
      context.arc(0, 0, radius * .22, 0, Math.PI * 2);
      context.fill();
      if (effect > 0) {
        context.globalAlpha = effect;
        context.strokeStyle = '#c6fff5';
        context.lineWidth = 2;
        context.beginPath();
        context.arc(0, 0, radius * (1.3 + (1 - effect) * 1.3), 0, Math.PI * 2);
        context.stroke();
      }
      context.restore();

      const label = nearby
        ? pressure > 0 ? `[E] VENT · -${controlValvePressureRelease}%` : 'PRESSURE STABLE'
        : `VALVE ${String(index + 1).padStart(2, '0')}`;
      context.save();
      context.font = '7px "DM Mono", monospace';
      const labelWidth = context.measureText(label).width + 10;
      context.fillStyle = 'rgba(8, 24, 29, .86)';
      context.fillRect(x - labelWidth / 2, y - radius - 16, labelWidth, 12);
      context.strokeStyle = nearby ? 'rgba(128, 231, 220, .7)' : 'rgba(116, 188, 184, .38)';
      context.lineWidth = 1;
      context.strokeRect(x - labelWidth / 2 + .5, y - radius - 15.5, labelWidth - 1, 11);
      context.fillStyle = nearby ? '#d0fff6' : '#9acbc7';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(label, x, y - radius - 10);
      context.restore();
    }
  }

  function drawCondenserMachines(time) {
    if (activeLevel !== 3 && activeLevel !== 5) return;
    for (const [index, condenser] of activeLevelData.condensers.entries()) {
      const forbidden = activeLevel === 5;
      const activated = activatedCondenserIndices.has(index);
      const activationEffect = condenserActivationEffects[index] || 0;
      const errorEffect = condenserErrorEffects[index] || 0;
      const sequenceOrder = getCondenserSequenceOrder(index);
      const isNext = getCondenserSequence()[condenserSequenceProgress] === index;
      const x = condenser.x * width;
      const baseY = condenser.y * height;
      const machineWidth = condenser.width * width;
      const machineHeight = condenser.height * height;
      const topY = baseY - machineHeight;
      const pulse = .5 + .5 * Math.sin(time * 2.4 + condenser.phase);
      const glow = context.createRadialGradient(x, topY + machineHeight * .48, 1, x, topY + machineHeight * .48, machineWidth * 1.8);
      glow.addColorStop(0, errorEffect > 0
        ? `rgba(255, 104, 91, ${.42 + pulse * .2})`
        : forbidden
          ? `rgba(183, 142, 255, ${activated ? .34 + pulse * .14 : .2 + pulse * .1})`
          : `rgba(94, 224, 242, ${activated ? .3 + pulse * .12 : .18 + pulse * .08})`);
      glow.addColorStop(1, forbidden ? 'rgba(107, 92, 207, 0)' : 'rgba(58, 174, 202, 0)');
      context.fillStyle = glow;
      context.fillRect(x - machineWidth * 2, topY - 12, machineWidth * 4, machineHeight + 24);

      context.save();
      context.shadowColor = errorEffect > 0
        ? 'rgba(255, 106, 92, .92)'
        : forbidden
          ? activated ? 'rgba(214, 188, 255, .9)' : 'rgba(155, 126, 255, .62)'
          : activated ? 'rgba(140, 255, 223, .78)' : 'rgba(72, 218, 241, .48)';
      context.shadowBlur = (activated ? 14 : 9) + pulse * 4;
      const casing = context.createLinearGradient(x - machineWidth / 2, topY, x + machineWidth / 2, baseY);
      casing.addColorStop(0, forbidden ? '#826c9e' : '#58777a');
      casing.addColorStop(.35, forbidden ? '#493852' : '#31494d');
      casing.addColorStop(1, forbidden ? '#221b33' : '#1a2c31');
      context.fillStyle = casing;
      context.fillRect(x - machineWidth / 2, topY + machineHeight * .18, machineWidth, machineHeight * .78);
      context.shadowBlur = 0;
      context.strokeStyle = forbidden ? 'rgba(224, 199, 255, .78)' : 'rgba(190, 245, 245, .7)';
      context.lineWidth = 1;
      context.strokeRect(x - machineWidth / 2 + 1, topY + machineHeight * .18 + 1, machineWidth - 2, machineHeight * .78 - 2);

      context.fillStyle = forbidden ? 'rgba(186, 128, 255, .26)' : 'rgba(111, 226, 239, .25)';
      context.fillRect(x - machineWidth * .25, topY + machineHeight * .38, machineWidth * .5, machineHeight * .36);
      context.strokeStyle = forbidden
        ? `rgba(235, 203, 255, ${.62 + pulse * .24})`
        : `rgba(171, 248, 255, ${.58 + pulse * .25})`;
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(x, topY + machineHeight * .42);
      context.bezierCurveTo(
        x - machineWidth * .2, topY + machineHeight * .52,
        x + machineWidth * .2, topY + machineHeight * .61,
        x, topY + machineHeight * .72
      );
      context.stroke();

      context.strokeStyle = forbidden ? '#e5c27e' : '#8edfe7';
      context.lineWidth = Math.max(2, machineWidth * .08);
      context.beginPath();
      context.moveTo(x - machineWidth * .35, baseY - machineHeight * .04);
      context.lineTo(x - machineWidth * .35, topY + machineHeight * .03);
      context.lineTo(x, topY + machineHeight * .03);
      context.lineTo(x, topY - machineHeight * .1);
      context.moveTo(x + machineWidth * .35, baseY - machineHeight * .04);
      context.lineTo(x + machineWidth * .35, topY + machineHeight * .08);
      context.stroke();

      context.fillStyle = forbidden ? '#271c37' : '#15292e';
      context.beginPath();
      context.arc(x + machineWidth * .23, topY + machineHeight * .27, machineWidth * .12, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = activated
        ? `rgba(177, 255, 224, ${.68 + pulse * .3})`
        : `rgba(181, 247, 255, ${.52 + pulse * .4})`;
      context.beginPath();
      context.arc(x + machineWidth * .23, topY + machineHeight * .27, machineWidth * .09, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = activated ? '#baffdc' : '#b9f8ff';
      if (forbidden) context.fillStyle = activated ? '#f5dc9a' : '#cfb9ff';
      context.fillRect(x - machineWidth * .22, baseY - 2, machineWidth * .44, 3);

      const indicatorColor = errorEffect > 0
        ? '#ff8b7b'
        : activated ? (forbidden ? '#f5dc9a' : '#aef8d5') : isNext ? '#ffd28f' : forbidden ? '#cdbaf0' : '#9dc8cc';
      context.save();
      context.fillStyle = 'rgba(8, 24, 29, .94)';
      context.beginPath();
      context.arc(x - machineWidth * .23, topY + machineHeight * .51, 7, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = indicatorColor;
      context.lineWidth = 1.3;
      context.stroke();
      context.fillStyle = indicatorColor;
      context.font = '7px "DM Mono", monospace';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(String(sequenceOrder), x - machineWidth * .23, topY + machineHeight * .51);
      if (forbidden) {
        context.fillStyle = '#f7e9c2';
        context.font = 'bold 9px sans-serif';
        context.fillText(['↓', '←', '↑', '→'][condenser.gravityIndex], x + machineWidth * .24, topY + machineHeight * .51);
      }
      context.restore();

      if (errorEffect > 0) {
        context.save();
        context.globalAlpha = Math.min(1, errorEffect);
        context.strokeStyle = '#ff8878';
        context.lineWidth = 2;
        context.setLineDash([3, 3]);
        context.strokeRect(x - machineWidth * .62, topY + machineHeight * .12, machineWidth * 1.24, machineHeight * .76);
        context.setLineDash([]);
        context.restore();
      }

      if (activationEffect > 0) {
        context.globalAlpha = activationEffect;
        context.strokeStyle = forbidden ? '#f4d893' : '#baffed';
        context.lineWidth = 2;
        context.beginPath();
        context.arc(x, topY + machineHeight * .52, machineWidth * (.55 + (1 - activationEffect) * 1.4), 0, Math.PI * 2);
        context.stroke();
        context.globalAlpha = 1;
      }

      const nearby = nearbyCondenser && nearbyCondenser.index === index;
      if (nearby || activated || errorEffect > 0) {
        let label;
        if (errorEffect > 0) label = 'ORDER ERROR';
        else if (activated) label = forbidden ? 'CHARGED' : 'ONLINE';
        else if (forbidden && collectedCount < droplets.length) label = 'CATALYSTS REQUIRED';
        else if (forbidden && gravityIndex !== condenser.gravityIndex) {
          label = `SET ${['DOWN', 'LEFT', 'UP', 'RIGHT'][condenser.gravityIndex]}`;
        } else if (forbidden) {
          label = nearby && isNext
            ? `[E] ${condenser.name}`
            : `WAIT · STEP ${String(condenserSequenceProgress + 1).padStart(2, '0')}`;
        }
        else if (vaporCollectedCount < vaporCollectibles.length) label = 'CHARGE REQUIRED';
        else label = isNext ? '[E] ACTIVATE' : `WAIT · STEP ${String(condenserSequenceProgress + 1).padStart(2, '0')}`;
        context.font = '7px "DM Mono", monospace';
        const labelWidth = context.measureText(label).width + 12;
        context.fillStyle = 'rgba(8, 24, 29, .88)';
        context.fillRect(x - labelWidth / 2, topY - 19, labelWidth, 13);
        context.strokeStyle = errorEffect > 0
          ? 'rgba(255, 130, 113, .9)'
          : activated
            ? forbidden ? 'rgba(245, 220, 154, .76)' : 'rgba(128, 246, 202, .65)'
            : forbidden ? 'rgba(188, 160, 255, .68)' : 'rgba(110, 222, 235, .55)';
        context.lineWidth = 1;
        context.strokeRect(x - labelWidth / 2 + .5, topY - 18.5, labelWidth - 1, 12);
        context.fillStyle = errorEffect > 0
          ? '#ffaaa0'
          : activated ? forbidden ? '#f5dc9a' : '#aef8d5' : forbidden ? '#ecddff' : '#d1faff';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(label, x, topY - 12.5);
      }
      context.restore();
    }
  }

  function drawVaporParticles(time) {
    if (activeLevel !== 3) return;
    context.save();
    context.globalCompositeOperation = 'lighter';
    for (const particle of vaporParticles) {
      const condenser = activeLevelData.condensers[particle.condenserIndex];
      const travelSpan = height * .2;
      const travel = (time * particle.speed + particle.phase * 9) % travelSpan;
      const progress = travel / travelSpan;
      const x = condenser.x * width + Math.sin(time * .9 + particle.phase) * particle.spread * width;
      const y = condenser.y * height - condenser.height * height * .8 - travel;
      const alpha = Math.sin(progress * Math.PI) * .32;
      context.globalAlpha = alpha;
      context.fillStyle = '#a4f5ff';
      context.beginPath();
      context.ellipse(x, y, particle.size * (1 + progress), particle.size * 1.6, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#e3fcff';
      context.beginPath();
      context.arc(x - particle.size * .3, y - particle.size * .4, Math.max(1, particle.size * .2), 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawPureElixir(time) {
    if ((activeLevel !== 3 && activeLevel !== 5) || !pureElixirSpawned || pureElixirCollected) return;
    const elixir = activeLevelData.pureElixir;
    const x = elixir.x * width;
    const y = elixir.y * height + Math.sin(time * 1.8 + elixir.phase) * 3;
    const pulse = .9 + .1 * Math.sin(time * 3 + elixir.phase);
    const glow = context.createRadialGradient(x, y, 1, x, y, 34 * pulse);
    glow.addColorStop(0, 'rgba(255, 246, 190, .56)');
    glow.addColorStop(.38, activeLevel === 5 ? 'rgba(170, 125, 255, .32)' : 'rgba(106, 226, 207, .26)');
    glow.addColorStop(1, activeLevel === 5 ? 'rgba(130, 89, 226, 0)' : 'rgba(106, 226, 207, 0)');

    context.save();
    context.globalCompositeOperation = 'lighter';
    context.fillStyle = glow;
    context.fillRect(x - 36, y - 36, 72, 72);
    context.strokeStyle = activeLevel === 5 ? 'rgba(221, 193, 255, .82)' : 'rgba(255, 233, 156, .72)';
    context.lineWidth = 1;
    context.setLineDash([2, 4]);
    context.lineDashOffset = -time * 9;
    context.beginPath();
    context.arc(x, y, 17 * pulse, 0, Math.PI * 2);
    context.stroke();
    context.setLineDash([]);

    for (let index = 0; index < 4; index += 1) {
      const angle = time * .8 + (Math.PI * 2 * index) / 4;
      const sparkleX = x + Math.cos(angle) * 21;
      const sparkleY = y + Math.sin(angle) * 21;
      context.globalAlpha = .55 + .4 * Math.sin(time * 3 + index);
      context.fillStyle = activeLevel === 5
        ? index % 2 === 0 ? '#fff5dc' : '#d6bdff'
        : index % 2 === 0 ? '#fff5c4' : '#9ff5e1';
      context.beginPath();
      context.arc(sparkleX, sparkleY, 1.5, 0, Math.PI * 2);
      context.fill();
    }

    if (pureElixirSpawnEffect > 0) {
      const appearProgress = 1 - pureElixirSpawnEffect / 1.2;
      context.globalAlpha = 1 - appearProgress;
      context.strokeStyle = activeLevel === 5 ? '#ead3ff' : '#fff0a8';
      context.lineWidth = 2;
      context.beginPath();
      context.arc(x, y, 12 + appearProgress * 38, 0, Math.PI * 2);
      context.stroke();
    }
    context.globalAlpha = 1;

    const elixirGradient = context.createLinearGradient(x - 8, y - 12, x + 8, y + 12);
    elixirGradient.addColorStop(0, '#fff9d8');
    elixirGradient.addColorStop(.45, activeLevel === 5 ? '#d0a6ff' : '#e8d687');
    elixirGradient.addColorStop(1, activeLevel === 5 ? '#7350bd' : '#72ddc4');
    context.shadowColor = activeLevel === 5 ? 'rgba(190, 145, 255, .95)' : 'rgba(255, 236, 156, .95)';
    context.shadowBlur = 15;
    context.fillStyle = elixirGradient;
    context.beginPath();
    context.moveTo(x, y - 13);
    context.bezierCurveTo(x + 3, y - 7, x + 10, y - 1, x + 8, y + 5);
    context.bezierCurveTo(x + 6, y + 14, x - 6, y + 14, x - 8, y + 5);
    context.bezierCurveTo(x - 10, y - 1, x - 3, y - 7, x, y - 13);
    context.fill();
    context.shadowBlur = 0;
    context.strokeStyle = activeLevel === 5 ? 'rgba(252, 240, 255, .95)' : 'rgba(255, 255, 226, .9)';
    context.lineWidth = 1;
    context.stroke();
    context.fillStyle = 'rgba(255, 255, 239, .9)';
    context.beginPath();
    context.ellipse(x - 2, y + 1, 2, 4, -.35, 0, Math.PI * 2);
    context.fill();
    context.restore();

    context.save();
    context.font = '7px "DM Mono", monospace';
    context.textAlign = 'center';
    context.fillStyle = activeLevel === 5 ? '#ead6ff' : '#fff0b0';
    context.shadowColor = activeLevel === 5 ? 'rgba(185, 143, 255, .92)' : 'rgba(134, 241, 213, .9)';
    context.shadowBlur = 8;
    context.fillText(activeLevel === 5 ? 'FORBIDDEN ELIXIR' : 'PURE ELIXIR', x, y - 27);
    context.restore();
  }

  function drawEscapeElixirs(time) {
    if (activeLevel !== 4 || !gravityPuzzleComplete) return;
    for (const [index, elixir] of escapeElixirs.entries()) {
      if (elixir.collected) continue;
      const x = elixir.x * width;
      const y = elixir.y * height + Math.sin(time * 1.8 + elixir.phase) * 3;
      const pulse = .9 + .1 * Math.sin(time * 3 + elixir.phase);
      const glow = context.createRadialGradient(x, y, 1, x, y, 32 * pulse);
      glow.addColorStop(0, 'rgba(255, 246, 190, .56)');
      glow.addColorStop(.4, 'rgba(94, 232, 198, .32)');
      glow.addColorStop(1, 'rgba(94, 232, 198, 0)');
      context.fillStyle = glow;
      context.fillRect(x - 34, y - 34, 68, 68);

      context.save();
      context.translate(x, y);
      context.rotate(Math.sin(time * 1.2 + elixir.phase) * .06);
      context.shadowColor = 'rgba(112, 255, 218, .92)';
      context.shadowBlur = 12 + pulse * 5;
      const bottle = context.createLinearGradient(-8, -12, 8, 12);
      bottle.addColorStop(0, '#f8ffe1');
      bottle.addColorStop(.42, '#b8f5d6');
      bottle.addColorStop(1, '#49bda4');
      context.fillStyle = bottle;
      context.beginPath();
      context.moveTo(-3, -13);
      context.lineTo(3, -13);
      context.lineTo(3, -7);
      context.lineTo(7, 2);
      context.quadraticCurveTo(10, 12, 0, 13);
      context.quadraticCurveTo(-10, 12, -7, 2);
      context.lineTo(-3, -7);
      context.closePath();
      context.fill();
      context.shadowBlur = 0;
      context.strokeStyle = 'rgba(242, 255, 229, .94)';
      context.lineWidth = 1;
      context.stroke();
      context.fillStyle = 'rgba(52, 164, 135, .76)';
      context.fillRect(-5, 3, 10, 5);
      context.fillStyle = '#fff7cf';
      context.fillRect(-4, -15, 8, 3);
      context.restore();

      context.save();
      context.font = '7px "DM Mono", monospace';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = '#dcfff0';
      context.shadowColor = 'rgba(94, 232, 198, .9)';
      context.shadowBlur = 6;
      context.fillText(`ESCAPE ELIXIR ${String(index + 1).padStart(2, '0')}`, x, y - 25);
      context.restore();
    }
  }

  function drawBarriers(time) {
    if (activeLevel !== 2 && activeLevel !== 5) return;
    for (const barrier of barriers) {
      const forbidden = activeLevel === 5;
      const length = barrier.length * width;
      const thickness = barrier.thickness * height;
      const warning = barrier.state === 'warning';
      const blink = .55 + .45 * Math.sin(time * 13 + barrier.phaseOffset);
      const color = barrier.feedbackTimer > 0
        ? forbidden ? '#fff0ff' : '#fff0bd'
        : warning
          ? forbidden ? `rgba(210, ${Math.round(135 + blink * 75)}, 255, .98)` : `rgba(255, ${Math.round(135 + blink * 80)}, 89, .98)`
          : barrier.state === 'closed' ? forbidden ? '#b798e8' : '#e5a667' : forbidden ? '#e0c8ff' : '#87e5e9';

      context.save();
      context.translate(barrier.screenX, barrier.screenY);
      context.rotate(barrier.angle);
      context.shadowColor = warning || barrier.feedbackTimer > 0
        ? forbidden ? `rgba(178, 113, 255, ${.58 + blink * .4})` : `rgba(255, 142, 79, ${.55 + blink * .4})`
        : forbidden ? 'rgba(176, 134, 255, .78)' : 'rgba(77, 208, 230, .7)';
      context.shadowBlur = warning ? 14 + blink * 7 : 9;
      context.fillStyle = forbidden
        ? barrier.state === 'closed' ? '#3d2c50' : '#29223b'
        : barrier.state === 'closed' ? '#4a3028' : '#26343a';
      context.fillRect(-length / 2 - 2, -thickness / 2 - 2, length + 4, thickness + 4);
      const metal = context.createLinearGradient(0, -thickness / 2, 0, thickness / 2);
      metal.addColorStop(0, color);
      metal.addColorStop(.5, forbidden ? '#765394' : warning ? '#b96748' : '#568fa0');
      metal.addColorStop(1, forbidden
        ? barrier.state === 'closed' ? '#443056' : '#302748'
        : barrier.state === 'closed' ? '#70432f' : '#244f61');
      context.fillStyle = metal;
      context.fillRect(-length / 2, -thickness / 2, length, thickness);
      context.shadowBlur = 0;
      context.strokeStyle = 'rgba(232, 247, 241, .7)';
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(-length * .32, 0);
      context.lineTo(length * .32, 0);
      context.stroke();
      for (const end of [-1, 1]) {
        context.fillStyle = '#d9d4c2';
        context.beginPath();
        context.arc(end * (length / 2 - 3), 0, Math.max(1.5, thickness * .22), 0, Math.PI * 2);
        context.fill();
      }
      context.restore();

      if (warning) {
        context.save();
        context.globalAlpha = .4 + blink * .45;
        context.strokeStyle = forbidden
          ? barrier.waitingForClear ? '#fff0bd' : '#d0a6ff'
          : barrier.waitingForClear ? '#ffdb8d' : '#ff975b';
        context.lineWidth = 1.5;
        context.setLineDash([3, 4]);
        context.beginPath();
        context.arc(barrier.screenX, barrier.screenY, length / 2 + 7 + blink * 3, 0, Math.PI * 2);
        context.stroke();
        context.restore();
      }
    }
  }

  function drawPathIndicators(time) {
    const routes = gateUnlocked && activeLevel !== 3
      ? pathRoutes.concat([[[.85, .43], [exitFlask.x, exitFlask.y]]])
      : pathRoutes;
    for (let routeIndex = 0; routeIndex < routes.length; routeIndex += 1) {
      const route = routes[routeIndex];
      for (let segmentIndex = 0; segmentIndex < route.length - 1; segmentIndex += 1) {
        const start = route[segmentIndex];
        const end = route[segmentIndex + 1];
        const startX = start[0] * width;
        const startY = start[1] * height;
        const deltaX = (end[0] - start[0]) * width;
        const deltaY = (end[1] - start[1]) * height;
        const length = Math.hypot(deltaX, deltaY);
        const angle = Math.atan2(deltaY, deltaX);

        context.save();
        context.beginPath();
        context.moveTo(startX, startY);
        context.lineTo(end[0] * width, end[1] * height);
        context.setLineDash([2, 9]);
        context.lineDashOffset = -time * 9;
        context.strokeStyle = activeLevel === 2
          ? 'rgba(255, 157, 118, .4)'
          : activeLevel === 3 ? 'rgba(126, 234, 245, .4)'
            : activeLevel === 5 ? 'rgba(199, 168, 255, .42)' : 'rgba(255, 195, 115, .34)';
        context.lineWidth = 1;
        context.shadowColor = activeLevel === 2
          ? 'rgba(239, 97, 75, .68)'
          : activeLevel === 3 ? 'rgba(63, 206, 232, .7)'
            : activeLevel === 5 ? 'rgba(161, 112, 255, .76)' : 'rgba(255, 157, 71, .58)';
        context.shadowBlur = 5;
        context.stroke();
        context.restore();

        for (let distance = 24; distance < length; distance += 48) {
          const pulse = .65 + .35 * Math.sin(time * 2.5 - distance * .04 + routeIndex);
          const x = startX + Math.cos(angle) * distance;
          const y = startY + Math.sin(angle) * distance;
          context.save();
          context.translate(x, y);
          context.rotate(angle);
          context.globalAlpha = pulse;
          context.fillStyle = activeLevel === 2
            ? '#ffc0a0'
            : activeLevel === 3 ? '#c1f8ff' : activeLevel === 5 ? '#e5d2ff' : '#ffd394';
          context.shadowColor = activeLevel === 2
            ? '#ef795f'
            : activeLevel === 3 ? '#69dce9' : activeLevel === 5 ? '#ad7fff' : '#f19a4f';
          context.shadowBlur = 7;
          context.beginPath();
          context.moveTo(4, 0);
          context.lineTo(-3, -3);
          context.lineTo(-1, 0);
          context.lineTo(-3, 3);
          context.closePath();
          context.fill();
          context.restore();
        }
      }
    }
  }

  function drawExitFlask(time) {
    const vaporTheme = activeLevel === 3;
    const forbiddenTheme = activeLevel === 5;
    const scale = clamp(width / 800, .65, 1.05);
    const x = exitFlask.screenX;
    const y = exitFlask.screenY + Math.sin(time * 2 + exitFlask.phase) * 2;
    const pulse = .9 + .1 * Math.sin(time * 3.2 + exitFlask.phase);
    const glow = context.createRadialGradient(x, y, 1, x, y, 35 * scale * pulse);
    glow.addColorStop(0, vaporTheme ? 'rgba(177, 248, 255, .54)'
      : forbiddenTheme ? 'rgba(210, 178, 255, .58)' : 'rgba(255, 202, 105, .52)');
    glow.addColorStop(.42, vaporTheme ? 'rgba(51, 194, 216, .24)'
      : forbiddenTheme ? 'rgba(139, 94, 210, .28)' : 'rgba(241, 135, 49, .2)');
    glow.addColorStop(1, vaporTheme ? 'rgba(51, 194, 216, 0)'
      : forbiddenTheme ? 'rgba(139, 94, 210, 0)' : 'rgba(241, 135, 49, 0)');
    context.fillStyle = glow;
    context.fillRect(x - 38 * scale, y - 38 * scale, 76 * scale, 76 * scale);

    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.globalAlpha = .86 + pulse * .14;
    context.shadowColor = vaporTheme ? 'rgba(90, 225, 240, .94)'
      : forbiddenTheme ? 'rgba(186, 143, 255, .95)' : 'rgba(255, 165, 70, .92)';
    context.shadowBlur = 13;

    context.beginPath();
    context.moveTo(-4, -15);
    context.lineTo(4, -15);
    context.lineTo(4, -7);
    context.lineTo(10, 2);
    context.quadraticCurveTo(14, 8, 10, 13);
    context.quadraticCurveTo(8, 16, 0, 16);
    context.quadraticCurveTo(-8, 16, -10, 13);
    context.quadraticCurveTo(-14, 8, -10, 2);
    context.lineTo(-4, -7);
    context.closePath();
    const glass = context.createLinearGradient(-10, -12, 10, 12);
    glass.addColorStop(0, vaporTheme ? 'rgba(226, 255, 255, .98)'
      : forbiddenTheme ? 'rgba(245, 231, 255, .98)' : 'rgba(255, 235, 174, .96)');
    glass.addColorStop(.4, vaporTheme ? 'rgba(87, 211, 225, .9)'
      : forbiddenTheme ? 'rgba(177, 129, 234, .92)' : 'rgba(235, 157, 69, .88)');
    glass.addColorStop(1, vaporTheme ? 'rgba(25, 86, 100, .98)'
      : forbiddenTheme ? 'rgba(57, 39, 87, .98)' : 'rgba(111, 54, 29, .96)');
    context.fillStyle = glass;
    context.fill();
    context.strokeStyle = vaporTheme ? 'rgba(207, 251, 255, .96)'
      : forbiddenTheme ? 'rgba(240, 218, 255, .98)' : 'rgba(255, 222, 154, .92)';
    context.lineWidth = 1.3;
    context.stroke();

    context.shadowBlur = 0;
    context.fillStyle = vaporTheme ? 'rgba(103, 226, 239, .93)'
      : forbiddenTheme ? 'rgba(201, 160, 255, .94)' : 'rgba(255, 201, 99, .9)';
    context.beginPath();
    context.moveTo(-9, 5);
    context.quadraticCurveTo(0, 1, 9, 5);
    context.lineTo(11, 12);
    context.quadraticCurveTo(8, 15, 0, 15);
    context.quadraticCurveTo(-8, 15, -11, 12);
    context.closePath();
    context.fill();

    context.fillStyle = vaporTheme ? '#c8faff' : forbiddenTheme ? '#f0dfff' : '#ffdb98';
    context.fillRect(-5, -19, 10, 4);
    context.strokeStyle = 'rgba(255, 244, 208, .88)';
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(-3, -9);
    context.lineTo(-6, -2);
    context.stroke();
    context.restore();
  }

  function drawAmberGate(time) {
    const x = gate.x;
    const y = gate.y;
    const gateWidth = gate.width;
    const gateHeight = gate.height;
    const progress = gate.openProgress;
    const pulse = .5 + .5 * Math.sin(time * 2.8);
    const glowAlpha = gateUnlocked ? .22 + pulse * .12 : .08 + pulse * .06 + gate.lockedFlash * .34;
    const glow = context.createRadialGradient(
      x + gateWidth / 2, y + gateHeight * .58, 1,
      x + gateWidth / 2, y + gateHeight * .58, gateWidth * 1.8
    );
    glow.addColorStop(0, `rgba(255, 170, 72, ${glowAlpha})`);
    glow.addColorStop(1, 'rgba(255, 125, 44, 0)');
    context.fillStyle = glow;
    context.fillRect(x - gateWidth, y - 10, gateWidth * 3, gateHeight + 20);

    context.save();
    const shake = gate.lockedFlash > 0 ? Math.sin(time * 68) * gate.lockedFlash * 2 : 0;
    context.translate(shake, 0);

    context.shadowColor = 'rgba(8, 5, 6, .9)';
    context.shadowBlur = 12;
    context.shadowOffsetX = 3;
    context.shadowOffsetY = 5;
    context.beginPath();
    context.moveTo(x, y + gateHeight);
    context.lineTo(x, y + gateHeight * .34);
    context.quadraticCurveTo(x, y, x + gateWidth / 2, y);
    context.quadraticCurveTo(x + gateWidth, y, x + gateWidth, y + gateHeight * .34);
    context.lineTo(x + gateWidth, y + gateHeight);
    context.closePath();
    const frame = context.createLinearGradient(x, y, x + gateWidth, y + gateHeight);
    frame.addColorStop(0, '#91694a');
    frame.addColorStop(.42, '#543a2d');
    frame.addColorStop(1, '#281b19');
    context.fillStyle = frame;
    context.fill();
    context.shadowColor = 'transparent';
    context.shadowBlur = 0;
    context.shadowOffsetX = 0;
    context.shadowOffsetY = 0;
    context.strokeStyle = 'rgba(245, 196, 132, .56)';
    context.lineWidth = 1;
    context.stroke();

    const inset = Math.max(2, Math.min(5, gateWidth * .14));
    const innerX = x + inset;
    const innerY = y + inset;
    const innerWidth = gateWidth - inset * 2;
    const innerHeight = gateHeight - inset;
    context.beginPath();
    context.moveTo(innerX, y + gateHeight);
    context.lineTo(innerX, innerY + innerHeight * .35);
    context.quadraticCurveTo(innerX, innerY, innerX + innerWidth / 2, innerY);
    context.quadraticCurveTo(innerX + innerWidth, innerY, innerX + innerWidth, innerY + innerHeight * .35);
    context.lineTo(innerX + innerWidth, y + gateHeight);
    context.closePath();
    const opening = context.createLinearGradient(0, innerY, 0, y + gateHeight);
    opening.addColorStop(0, '#140d0e');
    opening.addColorStop(1, '#080708');
    context.fillStyle = opening;
    context.fill();

    if (progress > 0) {
      context.fillStyle = `rgba(255, 175, 73, ${progress * .32})`;
      context.fillRect(innerX + 1, innerY + innerHeight * .38, innerWidth - 2, innerHeight * .62);
    }

    const doorTop = innerY + innerHeight * .38;
    const doorHeight = innerHeight * .62;
    const doorWidth = innerWidth - 2;
    const halfDoor = doorWidth / 2;
    const slide = progress * doorWidth * .62;
    context.save();
    context.globalAlpha = 1 - progress * .45;
    const panel = context.createLinearGradient(0, doorTop, 0, doorTop + doorHeight);
    panel.addColorStop(0, '#e3a34f');
    panel.addColorStop(.18, '#b36b37');
    panel.addColorStop(1, '#673821');
    for (let side = 0; side < 2; side += 1) {
      const panelX = side === 0
        ? innerX + 1 - slide
        : innerX + 1 + halfDoor + slide;
      context.fillStyle = panel;
      context.fillRect(panelX, doorTop, halfDoor, doorHeight);
      context.strokeStyle = 'rgba(255, 211, 139, .62)';
      context.lineWidth = 1;
      context.strokeRect(panelX + .5, doorTop + .5, Math.max(0, halfDoor - 1), doorHeight - 1);
      context.strokeStyle = 'rgba(78, 42, 26, .64)';
      context.beginPath();
      context.moveTo(panelX + halfDoor * .5, doorTop + 4);
      context.lineTo(panelX + halfDoor * .5, doorTop + doorHeight - 4);
      context.stroke();
    }
    context.restore();

    if (!gateUnlocked) {
      context.fillStyle = `rgba(255, 219, 152, ${.55 + pulse * .4 + gate.lockedFlash * .25})`;
      context.beginPath();
      context.arc(x + gateWidth / 2 + shake, y + gateHeight * .58, Math.max(2, gateWidth * .06), 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawMotes(time) {
    context.save();
    context.globalCompositeOperation = 'lighter';
    for (const mote of motes) {
      const y = (mote.y + Math.sin(time * mote.drift + mote.phase) * 15 + height) % height;
      const x = mote.x + Math.cos(time * mote.drift * .62 + mote.phase) * 8;
      const flicker = .45 + .55 * Math.sin(time * 1.7 + mote.phase) ** 2;
      context.fillStyle = mote.warmth
        ? `rgba(255, 179, 91, ${.26 * flicker})`
        : `rgba(233, 207, 176, ${.16 * flicker})`;
      context.beginPath();
      context.arc(x, y, mote.size * flicker, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawPlayer(time) {
    context.save();
    if (invulnerability > 0 && Math.floor(elapsed * 12) % 2 === 0) {
      context.globalAlpha = .48;
    }
    const bob = started ? Math.sin(time * 5) * 1.6 : Math.sin(time * 2.2) * 1;
    const x = player.x;
    const y = player.y + bob;
    if (activeLevel === 4 || activeLevel === 5) {
      context.translate(x, y);
      context.rotate(-environmentRotation);
      context.translate(-x, -y);
    }

    const pool = context.createRadialGradient(x, y + 7, 1, x, y + 7, 97);
    pool.addColorStop(0, 'rgba(247, 158, 70, .29)');
    pool.addColorStop(.34, 'rgba(226, 116, 49, .12)');
    pool.addColorStop(1, 'rgba(222, 115, 49, 0)');
    context.fillStyle = pool;
    context.fillRect(x - 100, y - 92, 200, 200);

    if (heat > 0) {
      const heatGlow = context.createRadialGradient(x + 7, y + 1, 1, x + 7, y + 1, 14 + heat * .2);
      heatGlow.addColorStop(0, `rgba(255, ${Math.round(176 - heat * .55)}, 74, ${.25 + heat * .004})`);
      heatGlow.addColorStop(1, 'rgba(255, 75, 35, 0)');
      context.fillStyle = heatGlow;
      context.fillRect(x - 20, y - 25, 55, 55);
    }

    const groundShadow = context.createRadialGradient(x, y + 22, 1, x, y + 22, 25);
    groundShadow.addColorStop(0, 'rgba(9, 7, 8, .6)');
    groundShadow.addColorStop(1, 'rgba(9, 7, 8, 0)');
    context.fillStyle = groundShadow;
    context.fillRect(x - 27, y + 4, 54, 38);

    context.save();
    context.translate(x, y);
    context.fillStyle = '#2c1b19';
    context.beginPath();
    context.moveTo(-10, -2);
    context.quadraticCurveTo(-16, 8, -11, 18);
    context.lineTo(10, 18);
    context.quadraticCurveTo(15, 6, 8, -2);
    context.closePath();
    context.fill();
    context.fillStyle = '#70402d';
    context.beginPath();
    context.moveTo(-9, 2);
    context.quadraticCurveTo(-5, 0, -3, 5);
    context.lineTo(-5, 17);
    context.lineTo(-12, 16);
    context.closePath();
    context.fill();
    context.fillStyle = '#d7b18b';
    context.beginPath();
    context.ellipse(0, -8, 7, 8, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#34221e';
    context.beginPath();
    context.arc(0, -11, 7.5, Math.PI, Math.PI * 2);
    context.lineTo(8, -7);
    context.quadraticCurveTo(0, -10, -8, -5);
    context.closePath();
    context.fill();
    context.fillStyle = '#f6c26f';
    context.beginPath();
    context.arc(7, 1, 2.8 + Math.sin(time * 8) * .35, 0, Math.PI * 2);
    context.fill();
    context.restore();
    context.restore();
  }

  function drawDroplets(time) {
    const hasGravityPuzzle = activeLevel === 4 || activeLevel === 5;
    const nextPuzzleDrop = hasGravityPuzzle ? droplets.find((droplet) => !droplet.collected) : null;
    for (const droplet of droplets) {
      if (droplet.collected) continue;
      const bob = Math.sin(time * 1.8 + droplet.phase) * 4;
      const x = droplet.screenX;
      const y = droplet.screenY + bob;
      const pulse = .9 + .1 * Math.sin(time * 3 + droplet.phase);
      const glow = context.createRadialGradient(x, y, 1, x, y, 28 * pulse);
      glow.addColorStop(0, activeLevel === 3 ? 'rgba(167, 248, 255, .55)'
        : activeLevel === 5 ? 'rgba(217, 171, 255, .58)' : 'rgba(255, 190, 92, .48)');
      glow.addColorStop(1, activeLevel === 3 ? 'rgba(58, 194, 216, 0)'
        : activeLevel === 5 ? 'rgba(139, 77, 220, 0)' : 'rgba(255, 143, 49, 0)');
      context.fillStyle = glow;
      context.fillRect(x - 30, y - 32, 60, 64);

      context.save();
      context.translate(x, y);
      context.scale(pulse, pulse);
      const sprite = context.createLinearGradient(-8, -14, 8, 13);
      sprite.addColorStop(0, activeLevel === 3 ? '#f0ffff' : activeLevel === 2 ? '#ffe0bd' : activeLevel === 5 ? '#fff1ff' : '#fff0b0');
      sprite.addColorStop(.28, activeLevel === 3 ? '#a4f5ff' : activeLevel === 2 ? '#ffac72' : activeLevel === 5 ? '#d1a5ff' : '#ffc45f');
      sprite.addColorStop(.68, activeLevel === 3 ? '#39bed1' : activeLevel === 2 ? '#d95f3f' : activeLevel === 5 ? '#8a4ccd' : '#e78a32');
      sprite.addColorStop(1, activeLevel === 3 ? '#155766' : activeLevel === 2 ? '#7c2d2b' : activeLevel === 5 ? '#432064' : '#a84e24');
      context.beginPath();
      context.moveTo(0, -14);
      context.bezierCurveTo(-3, -8, -12, 1, -11, 6);
      context.bezierCurveTo(-11, 14, -5, 18, 0, 18);
      context.bezierCurveTo(8, 18, 12, 12, 11, 6);
      context.bezierCurveTo(10, 0, 3, -9, 0, -14);
      context.closePath();
      context.fillStyle = sprite;
      context.fill();
      context.strokeStyle = activeLevel === 3 ? 'rgba(202, 250, 255, .92)'
        : activeLevel === 5 ? 'rgba(242, 219, 255, .94)' : 'rgba(255, 224, 159, .76)';
      context.lineWidth = 1;
      context.stroke();
      context.fillStyle = 'rgba(255, 248, 211, .9)';
      context.beginPath();
      context.ellipse(-4, 5, 1.5, 4, -.35, 0, Math.PI * 2);
      context.fill();
      context.restore();

      if (hasGravityPuzzle && droplet.gravityIndex !== undefined) {
        const isNext = droplet === nextPuzzleDrop;
        const badgeY = y + 25;
        context.save();
        context.fillStyle = 'rgba(25, 16, 11, .9)';
        context.beginPath();
        context.arc(x, badgeY, 8, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = isNext ? '#ffe4a8' : 'rgba(229, 181, 124, .62)';
        context.lineWidth = isNext ? 1.5 : 1;
        context.stroke();
        context.fillStyle = isNext ? '#fff0c7' : '#e5b57c';
        context.font = 'bold 10px sans-serif';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(['↓', '←', '↑', '→'][droplet.gravityIndex], x, badgeY);
        context.restore();
      }
    }
  }

  function drawVaporCollectibles(time) {
    if (activeLevel !== 3) return;
    for (const mote of vaporCollectibles) {
      if (mote.collected) continue;
      const bob = Math.sin(time * 1.5 + mote.phase) * 5;
      const x = mote.screenX + Math.sin(time * .7 + mote.phase) * 3;
      const y = mote.screenY + bob;
      const pulse = .9 + .1 * Math.sin(time * 2.8 + mote.phase);
      const glow = context.createRadialGradient(x, y, 1, x, y, 29 * pulse);
      glow.addColorStop(0, 'rgba(190, 255, 255, .48)');
      glow.addColorStop(.42, 'rgba(91, 224, 240, .24)');
      glow.addColorStop(1, 'rgba(57, 187, 211, 0)');
      context.fillStyle = glow;
      context.fillRect(x - 31, y - 31, 62, 62);

      context.save();
      context.translate(x, y);
      context.rotate(Math.sin(time * 1.1 + mote.phase) * .16);
      context.scale(pulse, pulse);
      context.globalAlpha = .78;
      for (let wisp = 0; wisp < 3; wisp += 1) {
        const offset = wisp - 1;
        context.save();
        context.translate(offset * 4, -offset * 3);
        context.rotate(offset * .42 + Math.sin(time * 1.8 + mote.phase + wisp) * .12);
        context.beginPath();
        context.ellipse(0, 0, 5 + (wisp % 2), 3.2, 0, 0, Math.PI * 2);
        context.fillStyle = wisp === 1 ? 'rgba(221, 255, 255, .9)' : 'rgba(112, 235, 246, .72)';
        context.fill();
        context.restore();
      }
      context.globalAlpha = .9;
      context.strokeStyle = 'rgba(214, 255, 255, .86)';
      context.lineWidth = 1;
      context.beginPath();
      context.arc(0, 0, 7, -.85, .55);
      context.stroke();
      context.restore();
    }
  }

  function drawCoolantDrops(time) {
    if (activeLevel !== 2) return;
    for (const drop of coolantDrops) {
      if (drop.collected) continue;
      const bob = Math.sin(time * 2.2 + drop.phase) * 4;
      const x = drop.screenX;
      const y = drop.screenY + bob;
      const pulse = .9 + .1 * Math.sin(time * 3.4 + drop.phase);
      const glow = context.createRadialGradient(x, y, 1, x, y, 31 * pulse);
      glow.addColorStop(0, 'rgba(107, 220, 255, .58)');
      glow.addColorStop(1, 'rgba(55, 167, 255, 0)');
      context.fillStyle = glow;
      context.fillRect(x - 34, y - 34, 68, 68);

      context.save();
      context.translate(x, y);
      context.rotate(Math.sin(time * 1.4 + drop.phase) * .08);
      context.scale(pulse, pulse);
      const sprite = context.createLinearGradient(-8, -14, 8, 15);
      sprite.addColorStop(0, '#f1ffff');
      sprite.addColorStop(.28, '#91edff');
      sprite.addColorStop(.68, '#38b8ec');
      sprite.addColorStop(1, '#17698f');
      context.beginPath();
      context.moveTo(0, -14);
      context.bezierCurveTo(-3, -8, -12, 1, -11, 6);
      context.bezierCurveTo(-11, 14, -5, 18, 0, 18);
      context.bezierCurveTo(8, 18, 12, 12, 11, 6);
      context.bezierCurveTo(10, 0, 3, -9, 0, -14);
      context.closePath();
      context.fillStyle = sprite;
      context.fill();
      context.strokeStyle = 'rgba(199, 247, 255, .92)';
      context.lineWidth = 1.2;
      context.stroke();
      context.fillStyle = 'rgba(255, 255, 255, .95)';
      context.beginPath();
      context.ellipse(-4, 5, 1.5, 4, -.35, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
  }

  function drawPickupParticles() {
    for (const particle of pickupParticles) {
      const alpha = clamp(particle.life / particle.maxLife, 0, 1);
      context.save();
      context.globalAlpha = alpha;
      context.fillStyle = particle.elixir
        ? '#fff1ae'
        : particle.vapor
        ? '#b9fbff'
        : particle.coolant ? '#8deeff' : particle.warmth ? '#ffd58c' : '#f09142';
      if (particle.vapor || particle.elixir) {
        context.shadowColor = particle.elixir ? 'rgba(255, 227, 139, .95)' : 'rgba(107, 235, 246, .9)';
        context.shadowBlur = particle.elixir ? 12 : 9;
      }
      context.beginPath();
      if (particle.elixir) {
        context.moveTo(particle.x, particle.y - particle.size * alpha * 1.8);
        context.lineTo(particle.x + particle.size * alpha, particle.y);
        context.lineTo(particle.x, particle.y + particle.size * alpha * 1.8);
        context.lineTo(particle.x - particle.size * alpha, particle.y);
        context.closePath();
      } else if (particle.vapor) {
        context.ellipse(particle.x, particle.y, particle.size * alpha * 1.5, particle.size * alpha * .7, particle.angle, 0, Math.PI * 2);
      } else {
        context.arc(particle.x, particle.y, particle.size * alpha, 0, Math.PI * 2);
      }
      context.fill();
      context.restore();
    }
  }

  function spawnPickupBurst(x, y, coolant = false, vapor = false, elixir = false) {
    const particleCount = elixir ? 28 : 18;
    for (let i = 0; i < particleCount; i += 1) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const speed = (elixir ? 48 : 35) + (i % 4) * (elixir ? 15 : 13);
      pickupParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (elixir ? 20 : vapor ? 16 : 0),
        size: elixir ? 2.5 + (i % 4) : vapor ? 2 + (i % 4) : 1.5 + (i % 3),
        life: elixir ? 1.1 : vapor ? .8 : .65,
        maxLife: elixir ? 1.1 : vapor ? .8 : .65,
        warmth: i % 2 === 0,
        coolant,
        vapor,
        elixir,
        angle
      });
    }
  }

  function playCollectSoundPlaceholder() {
    if (!window.AudioContext) return;
    if (!audioContext) audioContext = new window.AudioContext();
    if (audioContext.state === 'suspended') audioContext.resume();

    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(660, now);
    oscillator.frequency.exponentialRampToValueAtTime(990, now + .12);
    volume.gain.setValueAtTime(.0001, now);
    volume.gain.exponentialRampToValueAtTime(.13, now + .025);
    volume.gain.exponentialRampToValueAtTime(.0001, now + .3);
    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + .31);
  }

  function collectDroplets() {
    const playerLeft = player.x - 12;
    const playerRight = player.x + 12;
    const playerTop = player.y - 19;
    const playerBottom = player.y + 18;
    const hasGravityPuzzle = activeLevel === 4 || activeLevel === 5;
    const nextPuzzleDropIndex = hasGravityPuzzle
      ? droplets.findIndex((droplet) => !droplet.collected)
      : -1;

    for (const [index, droplet] of droplets.entries()) {
      if (droplet.collected) continue;
      const closestX = clamp(droplet.screenX, playerLeft, playerRight);
      const closestY = clamp(droplet.screenY, playerTop, playerBottom);
      const distanceX = droplet.screenX - closestX;
      const distanceY = droplet.screenY - closestY;
      if (distanceX * distanceX + distanceY * distanceY > 13 * 13) continue;
      if (hasGravityPuzzle && index !== nextPuzzleDropIndex) {
        gravityFeedback = `RECOVER DROP ${String(nextPuzzleDropIndex + 1).padStart(2, '0')} FIRST`;
        gravityFeedbackTimer = 2.4;
        updateObjectiveHud();
        continue;
      }
      if (hasGravityPuzzle && gravityIndex !== droplet.gravityIndex) {
        showGravityRequirementFeedback(`DROP ${String(index + 1).padStart(2, '0')}`, droplet.gravityIndex);
        continue;
      }

      droplet.collected = true;
      collectedCount += 1;
      collectibleValue.textContent = `${collectedCount} / ${droplets.length}`;
      spawnPickupBurst(droplet.screenX, droplet.screenY);
      playCollectSoundPlaceholder();
      if (hasGravityPuzzle) {
        if (collectedCount === droplets.length) {
          gravityPuzzleComplete = true;
          gravityShiftFlash = .42;
          gravityFeedback = activeLevel === 5
            ? 'ALL CATALYSTS CHARGED · ALEMBIC MACHINES RELEASED'
            : 'ALL SEALS ALIGNED · ESCAPE ELIXIRS RELEASED';
          gravityFeedbackTimer = 4.5;
          updatePureElixirHud();
        } else {
          const nextDroplet = droplets.find((next) => !next.collected);
          gravityFeedback = `SEAL ${String(index + 1).padStart(2, '0')} ALIGNED · NEXT ${gravityDirections[nextDroplet.gravityIndex].label}`;
          gravityFeedbackTimer = 2.4;
        }
        updateObjectiveHud();
      }
      checkGateRequirements();
    }
  }

  function collectPureElixir() {
    if ((activeLevel !== 3 && activeLevel !== 5) || !pureElixirSpawned || pureElixirCollected) return;
    const elixir = activeLevelData.pureElixir;
    const elixirX = elixir.x * width;
    const elixirY = elixir.y * height;
    const playerLeft = player.x - 12;
    const playerRight = player.x + 12;
    const playerTop = player.y - 19;
    const playerBottom = player.y + 18;
    const closestX = clamp(elixirX, playerLeft, playerRight);
    const closestY = clamp(elixirY, playerTop, playerBottom);
    const distanceX = elixirX - closestX;
    const distanceY = elixirY - closestY;
    if (distanceX * distanceX + distanceY * distanceY > 16 * 16) return;

    pureElixirCollected = true;
    pureElixirSpawnEffect = 0;
    spawnPickupBurst(elixirX, elixirY, false, false, true);
    updatePureElixirHud();
    playCollectSoundPlaceholder();
    checkGateRequirements();
  }

  function collectEscapeElixirs() {
    if (activeLevel !== 4 || !gravityPuzzleComplete) return;
    const nextElixirIndex = escapeElixirs.findIndex((elixir) => !elixir.collected);
    if (nextElixirIndex < 0) return;
    const playerLeft = player.x - 12;
    const playerRight = player.x + 12;
    const playerTop = player.y - 19;
    const playerBottom = player.y + 18;

    for (const [index, elixir] of escapeElixirs.entries()) {
      if (elixir.collected) continue;
      const elixirX = elixir.x * width;
      const elixirY = elixir.y * height + Math.sin(elapsed * 1.8 + elixir.phase) * 3;
      const closestX = clamp(elixirX, playerLeft, playerRight);
      const closestY = clamp(elixirY, playerTop, playerBottom);
      const distanceX = elixirX - closestX;
      const distanceY = elixirY - closestY;
      if (distanceX * distanceX + distanceY * distanceY > 16 * 16) continue;
      if (index !== nextElixirIndex) {
        gravityFeedback = `RECOVER ELIXIR ${String(nextElixirIndex + 1).padStart(2, '0')} FIRST`;
        gravityFeedbackTimer = 2.4;
        updateObjectiveHud();
        return;
      }

      elixir.collected = true;
      const escapeElixirCount = getCollectedEscapeElixirCount();
      spawnPickupBurst(elixirX, elixirY, false, false, true);
      if (escapeElixirCount === escapeElixirs.length) {
        gravityShiftFlash = .42;
        gravityFeedback = 'ESCAPE ELIXIRS SECURED · EXIT ROUTE OPEN';
        gravityFeedbackTimer = 4;
      } else {
        gravityFeedback = `ELIXIR ${String(index + 1).padStart(2, '0')} SECURED · REACH ELIXIR 02`;
        gravityFeedbackTimer = 2.6;
      }
      updatePureElixirHud();
      updateObjectiveHud();
      playCollectSoundPlaceholder();
      checkGateRequirements();
      return;
    }
  }

  function collectVaporMotes() {
    if (activeLevel !== 3) return;
    const playerLeft = player.x - 12;
    const playerRight = player.x + 12;
    const playerTop = player.y - 19;
    const playerBottom = player.y + 18;

    for (const mote of vaporCollectibles) {
      if (mote.collected) continue;
      const closestX = clamp(mote.screenX, playerLeft, playerRight);
      const closestY = clamp(mote.screenY, playerTop, playerBottom);
      const distanceX = mote.screenX - closestX;
      const distanceY = mote.screenY - closestY;
      if (distanceX * distanceX + distanceY * distanceY > 15 * 15) continue;
      if (mote.gravityIndex !== undefined && gravityIndex !== mote.gravityIndex) {
        showGravityRequirementFeedback('VAPOR MOTE', mote.gravityIndex);
        continue;
      }

      mote.collected = true;
      vaporCollectedCount += 1;
      updateVaporHud();
      spawnPickupBurst(mote.screenX, mote.screenY, false, true);
      playCollectSoundPlaceholder();
      if (vaporCollectedCount === vaporCollectibles.length) {
        vaporFeedback = 'VAPOR CHARGED · FOLLOW CONDENSER ORDER';
        vaporFeedbackTimer = 3;
      }
      updateObjectiveHud();
      checkGateRequirements();
    }
  }

  function collectCoolantDrops() {
    if (activeLevel !== 2) return;
    const playerLeft = player.x - 12;
    const playerRight = player.x + 12;
    const playerTop = player.y - 19;
    const playerBottom = player.y + 18;

    for (const drop of coolantDrops) {
      if (drop.collected) continue;
      const closestX = clamp(drop.screenX, playerLeft, playerRight);
      const closestY = clamp(drop.screenY, playerTop, playerBottom);
      const distanceX = drop.screenX - closestX;
      const distanceY = drop.screenY - closestY;
      if (distanceX * distanceX + distanceY * distanceY > 13 * 13) continue;

      drop.collected = true;
      coolantCollectedCount += 1;
      const previousHeat = heat;
      heat = clamp(heat - coolantCoolingAmount, 0, maxHeat);
      coolantFeedbackCooledAmount = Math.round(previousHeat - heat);
      coolantFeedbackTimer = 2.2;
      spawnPickupBurst(drop.screenX, drop.screenY, true);
      updateHeatHud();
      updateCoolantHud();
    }
  }

  function checkExitFlask() {
    if (!gateUnlocked || gate.openProgress < 1 || collectedCount !== droplets.length || gameOver || levelComplete) return;
    const playerLeft = player.x - 12;
    const playerRight = player.x + 12;
    const playerTop = player.y - 19;
    const playerBottom = player.y + 18;
    const closestX = clamp(exitFlask.screenX, playerLeft, playerRight);
    const closestY = clamp(exitFlask.screenY, playerTop, playerBottom);
    const distanceX = exitFlask.screenX - closestX;
    const distanceY = exitFlask.screenY - closestY;
    if (distanceX * distanceX + distanceY * distanceY <= exitFlask.radius * exitFlask.radius) {
      completeLevel();
    }
  }

  function overlapsWall(x, y, wall) {
    const playerLeft = x - playerHalfWidth;
    const playerRight = x + playerHalfWidth;
    const playerTop = y - playerHalfHeight;
    const playerBottom = y + playerHalfHeight;
    return playerRight > wall.x &&
      playerLeft < wall.x + wall.width &&
      playerBottom > wall.y &&
      playerTop < wall.y + wall.height;
  }

  function resolvePlayerOverlaps() {
    for (const wall of collisionWalls) {
      if (!overlapsWall(player.x, player.y, wall)) continue;
      const horizontalPush = player.x < wall.x + wall.width / 2
        ? wall.x - playerHalfWidth
        : wall.x + wall.width + playerHalfWidth;
      const verticalPush = player.y < wall.y + wall.height / 2
        ? wall.y - playerHalfHeight
        : wall.y + wall.height + playerHalfHeight;
      if (Math.abs(horizontalPush - player.x) < Math.abs(verticalPush - player.y)) {
        player.x = clamp(horizontalPush, playerHalfWidth + 1, width - playerHalfWidth - 1);
      } else {
        player.y = clamp(verticalPush, height * .25 + playerHalfHeight, height - playerHalfHeight - 33);
      }
      player.vx = 0;
      player.vy = 0;
    }
  }

  function movePlayerAxis(axis, delta) {
    const isHorizontal = axis === 'x';
    const velocityKey = isHorizontal ? 'vx' : 'vy';
    const halfSize = isHorizontal ? playerHalfWidth : playerHalfHeight;
    const min = isHorizontal ? halfSize + 1 : height * .25 + halfSize;
    const max = isHorizontal ? width - halfSize - 1 : height - halfSize - 33;
    const movement = player[velocityKey] * delta;
    if (movement === 0) return;
    const steps = Math.max(1, Math.ceil(Math.abs(movement) / 4));
    const step = movement / steps;

    for (let i = 0; i < steps; i += 1) {
      const previousPosition = player[axis];
      const requestedPosition = previousPosition + step;
      player[axis] = clamp(requestedPosition, min, max);
      const wall = collisionWalls.find((obstacle) => overlapsWall(player.x, player.y, obstacle));
      if (wall) {
        if (wall === gate) showLockedGateFeedback();
        else if (wall.barrierIndex !== undefined) showBarrierFeedback(wall.barrierIndex);
        player[axis] = isHorizontal
          ? (step > 0 ? wall.x - halfSize : wall.x + wall.width + halfSize)
          : (step > 0 ? wall.y - halfSize : wall.y + wall.height + halfSize);
        player[axis] = clamp(player[axis], min, max);
        player[velocityKey] = 0;
        break;
      }
      if (player[axis] !== requestedPosition) {
        player[velocityKey] = 0;
        break;
      }
    }
  }

  function update(delta) {
    invulnerability = Math.max(0, invulnerability - delta);
    damageFlash = Math.max(0, damageFlash - delta);
    screenShake = Math.max(0, screenShake - delta);
    gravityShiftFlash = Math.max(0, gravityShiftFlash - delta);
    if (coolantFeedbackTimer > 0) {
      coolantFeedbackTimer = Math.max(0, coolantFeedbackTimer - delta);
      if (coolantFeedbackTimer === 0) updateCoolantHud();
    }
    gate.lockedFlash = Math.max(0, gate.lockedFlash - delta);
    if (gateFeedbackTimer > 0) {
      gateFeedbackTimer = Math.max(0, gateFeedbackTimer - delta);
      if (gateFeedbackTimer === 0 && !gateUnlocked) updateGateHud();
    }
    if (condenserFeedbackTimer > 0) {
      condenserFeedbackTimer = Math.max(0, condenserFeedbackTimer - delta);
      if (condenserFeedbackTimer === 0) updateObjectiveHud();
    }
    if (vaporFeedbackTimer > 0) {
      vaporFeedbackTimer = Math.max(0, vaporFeedbackTimer - delta);
      if (vaporFeedbackTimer === 0) updateObjectiveHud();
    }
    if (pressureFeedbackTimer > 0) {
      pressureFeedbackTimer = Math.max(0, pressureFeedbackTimer - delta);
      if (pressureFeedbackTimer === 0) {
        updatePressureHud();
        updateObjectiveHud();
      }
    }
    if (gravityFeedbackTimer > 0) {
      gravityFeedbackTimer = Math.max(0, gravityFeedbackTimer - delta);
      if (gravityFeedbackTimer === 0) updateObjectiveHud();
    }
    if (checkpointFeedbackTimer > 0) {
      checkpointFeedbackTimer = Math.max(0, checkpointFeedbackTimer - delta);
      if (checkpointFeedbackTimer === 0) updateObjectiveHud();
    }
    for (let index = 0; index < controlValveEffects.length; index += 1) {
      controlValveEffects[index] = Math.max(0, (controlValveEffects[index] || 0) - delta);
    }
    for (const gravitySwitch of gravitySwitches) {
      gravitySwitch.effect = Math.max(0, gravitySwitch.effect - delta);
    }
    for (let index = 0; index < condenserActivationEffects.length; index += 1) {
      condenserActivationEffects[index] = Math.max(0, (condenserActivationEffects[index] || 0) - delta);
      condenserErrorEffects[index] = Math.max(0, (condenserErrorEffects[index] || 0) - delta);
    }
    pureElixirSpawnEffect = Math.max(0, pureElixirSpawnEffect - delta);
    if (condenserSequenceErrorTimer > 0) {
      condenserSequenceErrorTimer = Math.max(0, condenserSequenceErrorTimer - delta);
      if (condenserSequenceErrorTimer === 0) updateCondenserHud();
    }
    if (gateUnlocked) gate.openProgress = Math.min(1, gate.openProgress + delta * 1.25);
    for (let i = pickupParticles.length - 1; i >= 0; i -= 1) {
      const particle = pickupParticles[i];
      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      particle.vx *= Math.exp(-2.2 * delta);
      particle.vy *= Math.exp(-2.2 * delta);
      particle.life -= delta;
      if (particle.life <= 0) pickupParticles.splice(i, 1);
    }
    if (!started || gameOver || levelComplete) return;
    if (activeLevel === 2) {
      gravityCycleElapsed += delta;
      if (gravityCycleElapsed >= gravityShiftInterval) {
        const shifts = Math.floor(gravityCycleElapsed / gravityShiftInterval);
        gravityCycleElapsed %= gravityShiftInterval;
        gravityIndex = (gravityIndex + shifts) % gravityDirections.length;
        gravityShiftFlash = .42;
      }
      updateGravityHud();
    }
    updateMovingPlatforms(delta);
    updateResinHazards(delta);
    updateFallingDrips(delta);
    updateBarriers(delta);
    let inputX = 0;
    let inputY = 0;
    if (keys.has('a') || keys.has('arrowleft')) inputX -= 1;
    if (keys.has('d') || keys.has('arrowright')) inputX += 1;
    if (keys.has('w') || keys.has('arrowup')) inputY -= 1;
    if (keys.has('s') || keys.has('arrowdown')) inputY += 1;
    if (inputX && inputY) {
      inputX *= Math.SQRT1_2;
      inputY *= Math.SQRT1_2;
    }
    if (activeLevel === 4 || activeLevel === 5) {
      const screenInputX = inputX;
      const screenInputY = inputY;
      const cosine = Math.cos(environmentRotation);
      const sine = Math.sin(environmentRotation);
      inputX = cosine * screenInputX + sine * screenInputY;
      inputY = -sine * screenInputX + cosine * screenInputY;
    }

    const vaporStreamContact = getVaporStreamAtPlayer();
    const nextVaporStreamIndex = vaporStreamContact ? vaporStreamContact.index : -1;
    if (nextVaporStreamIndex !== activeVaporStreamIndex) {
      if (activeVaporStreamIndex >= 0) {
        spawnVaporStreamContactParticles(activeLevelData.vaporStreams[activeVaporStreamIndex], false);
      }
      if (vaporStreamContact) spawnVaporStreamContactParticles(vaporStreamContact.stream, true);
      activeVaporStreamIndex = nextVaporStreamIndex;
    }

    const acceleration = 1100;
    const maxSpeed = 235;
    const gravityField = getGravityFieldAtPlayer();
    const effectiveGravityIndex = (activeLevel === 4 || activeLevel === 5) && gravityField && gravityField.gravityIndex !== undefined
      ? gravityField.gravityIndex
      : gravityIndex;
    const gravity = gravityDirections[effectiveGravityIndex];
    const gravityStrength = gravityField &&
      ((activeLevel === 4 || activeLevel === 5) || gravityField.gravityIndex === undefined || gravityField.gravityIndex === gravityIndex)
      ? gravityField.strength
      : 120;
    player.vx += inputX * acceleration * delta;
    player.vy += inputY * acceleration * delta;
    if (vaporStreamContact) {
      const directionLength = Math.hypot(vaporStreamContact.stream.directionX, vaporStreamContact.stream.directionY) || 1;
      const streamForce = vaporStreamContact.stream.strength * delta;
      player.vx += (vaporStreamContact.stream.directionX / directionLength) * streamForce;
      player.vy += (vaporStreamContact.stream.directionY / directionLength) * streamForce;
    }
    player.vx += gravity.x * gravityStrength * delta;
    player.vy += gravity.y * gravityStrength * delta;
    if (!inputX) player.vx *= Math.exp(-7 * delta);
    if (!inputY) player.vy *= Math.exp(-7 * delta);
    const speed = Math.hypot(player.vx, player.vy);
    if (speed > maxSpeed) {
      player.vx = (player.vx / speed) * maxSpeed;
      player.vy = (player.vy / speed) * maxSpeed;
    }

    const previousX = player.x;
    const previousY = player.y;
    movePlayerAxis('x', delta);
    movePlayerAxis('y', delta);
    updateEnvironmentRotation(delta);
    if (activeLevel === 4 || activeLevel === 5) updateGravityHud();
    const distanceMoved = Math.hypot(player.x - previousX, player.y - previousY);
    const previousNearbyCondenser = nearbyCondenser ? nearbyCondenser.index : -1;
    const previousNearbyValve = nearbyControlValve ? nearbyControlValve.index : -1;
    const previousNearbyGravitySwitch = nearbyGravitySwitch ? nearbyGravitySwitch.index : -1;
    nearbyCondenser = getNearbyCondenser();
    nearbyControlValve = getNearbyControlValve();
    nearbyGravitySwitch = getNearbyGravitySwitch();
    if ((nearbyCondenser ? nearbyCondenser.index : -1) !== previousNearbyCondenser ||
      (nearbyControlValve ? nearbyControlValve.index : -1) !== previousNearbyValve ||
      (nearbyGravitySwitch ? nearbyGravitySwitch.index : -1) !== previousNearbyGravitySwitch) {
      updateObjectiveHud();
      updateGravityHud();
    }
    if (delta > 0) {
      const intentionalMovement = (inputX !== 0 || inputY !== 0) && distanceMoved > delta * 8;
      const heatZone = getHeatZoneAtPlayer();
      const safeZone = getSafeZoneAtPlayer();
      const condenser = getCondenserAtPlayer();
      updateSafeZoneHud(safeZone);
      updateHeatZoneHud(safeZone ? { safeZone: true } : heatZone || (condenser ? { condenser: true } : null));
      const heatChangeRate = safeZone
        ? -safeZone.coolingRate
        : (intentionalMovement
          ? heatGainPerSecond
          : -heatCoolPerSecond - (condenser ? condenser.coolingBonus : 0)) +
          (heatZone ? heatZone.heatRate : 0);
      heat = clamp(heat + heatChangeRate * delta, 0, maxHeat);
    }

    collectCoolantDrops();
    updateHeatHud();
    if (heat >= maxHeat) {
      triggerGameOver();
      return;
    }

    checkResinCollisions();
    checkFallingDripCollisions();
    collectDroplets();
    updatePuzzleCheckpoints();
    collectEscapeElixirs();
    collectVaporMotes();
    collectPureElixir();
    checkExitFlask();
    if (levelComplete) return;
    positionValue.textContent = `X ${(player.x / width * 100).toFixed(1).padStart(4, '0')} / Y ${(player.y / height * 100).toFixed(1).padStart(4, '0')}`;
    depthValue.textContent = String(Math.max(1, Math.floor((player.y / height) * 3))).padStart(2, '0');
  }

  function frame(timestamp) {
    const delta = lastTime ? Math.min((timestamp - lastTime) / 1000, .04) : 0;
    lastTime = timestamp;
    elapsed = timestamp / 1000;
    update(delta);
    drawCavern(elapsed);
    window.requestAnimationFrame(frame);
  }

  function begin() {
    if (started) return;
    started = true;
    startScreen.classList.add('is-hidden');
    beginButton.blur();
  }

  window.addEventListener('resize', resize);
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      event.preventDefault();
    }
    if (key === 'enter' && !started) {
      begin();
      return;
    }
    if (key === 'enter' && gameOver) {
      restartLevel();
      return;
    }
    if (key === 'e' && !event.repeat && started && !gameOver && !levelComplete) {
      interactWithNearbyMechanism();
      return;
    }
    if (!gameOver && !levelComplete && started && movementKeys.includes(key) && !keys.has(key)) {
      keys.add(key);
      if (activeLevel !== 2 && activeLevel !== 4 && activeLevel !== 5) {
        movementActions += 1;
        if (movementActions === 5) {
          movementActions = 0;
          gravityIndex = (gravityIndex + 1) % gravityDirections.length;
          gravityShiftFlash = .42;
          gravityFeedback = `GRAVITY SHIFTED · ${gravityDirections[gravityIndex].label}`;
          gravityFeedbackTimer = 1.8;
          updateGravityHud();
          updateObjectiveHud();
        }
      }
    }
  });
  window.addEventListener('keyup', (event) => keys.delete(event.key.toLowerCase()));
  window.addEventListener('blur', () => keys.clear());
  beginButton.addEventListener('click', begin);
  restartButton.addEventListener('click', restartLevel);
  completionProgressButton.addEventListener('click', activateCompletionProgress);
  completionRestartButton.addEventListener('click', replayCompletedLevel);
  level2StartButton.addEventListener('click', beginLevel2);
  level2BackButton.addEventListener('click', returnToLevel1Results);
  level3StartButton.addEventListener('click', beginLevel3);
  level3BackButton.addEventListener('click', returnToLevel2Results);
  level4StartButton.addEventListener('click', beginLevel4);
  level4BackButton.addEventListener('click', returnToLevel3Results);
  level5StartButton.addEventListener('click', beginLevel5);
  level5BackButton.addEventListener('click', returnToLevel4Results);

  resize();
  updateLevelHud();
  updateObjectiveHud();
  updateCompletionActions();
  window.requestAnimationFrame(frame);
})();