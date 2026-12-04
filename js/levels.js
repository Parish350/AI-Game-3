// js/levels.js - 10 Handcrafted levels + Endless Mode Procedural Generator

const CAMPAIGN_LEVELS = [
  // Level 1: Introduction to Hooking
  {
    id: 1,
    name: 'First Leap',
    startX: 120,
    startY: 380,
    finishX: 2000,
    pitY: 960,
    parTime3Stars: 4.8,
    parTime2Stars: 7.5,
    anchors: [
      { id: '1-1', x: 400, y: 200, radius: 14 },
      { id: '1-2', x: 860, y: 190, radius: 14 },
      { id: '1-3', x: 1320, y: 190, radius: 14 },
      { id: '1-4', x: 1720, y: 200, radius: 14 }
    ],
    bouncePads: [
      { x: 620, y: 560, width: 160, height: 24, bounceForce: 1100, forwardBoost: 160 },
      { x: 1080, y: 560, width: 160, height: 24, bounceForce: 1100, forwardBoost: 160 },
      { x: 1520, y: 560, width: 160, height: 24, bounceForce: 1100, forwardBoost: 160 }
    ],
    boostRings: [],
    hazards: []
  },

  // Level 2: Trampoline Fun
  {
    id: 2,
    name: 'Bounce City',
    startX: 120,
    startY: 380,
    finishX: 2400,
    pitY: 960,
    parTime3Stars: 5.2,
    parTime2Stars: 8.0,
    anchors: [
      { id: '2-1', x: 450, y: 210, radius: 14 },
      { id: '2-2', x: 1100, y: 180, radius: 14 },
      { id: '2-3', x: 1750, y: 190, radius: 14 },
      { id: '2-4', x: 2150, y: 200, radius: 14 }
    ],
    bouncePads: [
      { x: 720, y: 570, width: 160, height: 24, bounceForce: 1200, forwardBoost: 180 },
      { x: 1380, y: 570, width: 160, height: 24, bounceForce: 1200, forwardBoost: 180 }
    ],
    boostRings: [],
    hazards: []
  },

  // Level 3: Triple Altitude Swing
  {
    id: 3,
    name: 'High Altitude',
    startX: 120,
    startY: 380,
    finishX: 2750,
    pitY: 960,
    parTime3Stars: 5.8,
    parTime2Stars: 9.0,
    anchors: [
      { id: '3-1', x: 420, y: 190, radius: 14 },
      { id: '3-2', x: 920, y: 160, radius: 14 },
      { id: '3-3', x: 1460, y: 180, radius: 14 },
      { id: '3-4', x: 2020, y: 170, radius: 14 },
      { id: '3-5', x: 2450, y: 200, radius: 14 }
    ],
    bouncePads: [
      { x: 670, y: 570, width: 150, height: 24, bounceForce: 1100, forwardBoost: 150 },
      { x: 1200, y: 570, width: 150, height: 24, bounceForce: 1150, forwardBoost: 160 },
      { x: 1740, y: 570, width: 150, height: 24, bounceForce: 1150, forwardBoost: 160 }
    ],
    boostRings: [],
    hazards: []
  },

  // Level 4: Introduction to Hazards
  {
    id: 4,
    name: 'Hazard Valley',
    startX: 120,
    startY: 380,
    finishX: 2800,
    pitY: 960,
    parTime3Stars: 6.2,
    parTime2Stars: 9.5,
    anchors: [
      { id: '4-1', x: 450, y: 210, radius: 14 },
      { id: '4-2', x: 1020, y: 180, radius: 14 },
      { id: '4-3', x: 1620, y: 180, radius: 14 },
      { id: '4-4', x: 2250, y: 200, radius: 14 },
      { id: '4-5', x: 2600, y: 210, radius: 14 }
    ],
    bouncePads: [
      { x: 720, y: 570, width: 150, height: 24, bounceForce: 1150, forwardBoost: 160 },
      { x: 1920, y: 570, width: 150, height: 24, bounceForce: 1150, forwardBoost: 160 }
    ],
    boostRings: [],
    hazards: [
      // Floor spikes under gap
      { type: 'spikes', x: 1250, y: 640, width: 380, height: 35 },
      // Floating sawblade to swing cleanly over/under
      { type: 'sawblade', x: 1320, y: 280, radius: 36, spinSpeed: 5 }
    ]
  },

  // Level 5: Moving Pins Timing
  {
    id: 5,
    name: 'Moving Pins',
    startX: 120,
    startY: 380,
    finishX: 3000,
    pitY: 960,
    parTime3Stars: 6.8,
    parTime2Stars: 10.0,
    anchors: [
      { id: '5-1', x: 450, y: 220, radius: 14 },
      {
        id: '5-2',
        x: 960,
        y: 200,
        initialX: 960,
        initialY: 200,
        radius: 14,
        moving: { type: 'vertical', range: 80, speed: 2.2 }
      },
      {
        id: '5-3',
        x: 1550,
        y: 190,
        initialX: 1550,
        initialY: 190,
        radius: 14,
        moving: { type: 'vertical', range: 90, speed: 2.6 }
      },
      { id: '5-4', x: 2150, y: 200, radius: 14 },
      { id: '5-5', x: 2650, y: 210, radius: 14 }
    ],
    bouncePads: [
      { x: 680, y: 570, width: 150, height: 24, bounceForce: 1100, forwardBoost: 150 },
      { x: 1260, y: 570, width: 150, height: 24, bounceForce: 1150, forwardBoost: 160 },
      { x: 1850, y: 570, width: 150, height: 24, bounceForce: 1150, forwardBoost: 160 }
    ],
    boostRings: [],
    hazards: [
      { type: 'spikes', x: 1450, y: 650, width: 320, height: 35 }
    ]
  },

  // Level 6: Hyper Speed Boost
  {
    id: 6,
    name: 'Hyper Warp',
    startX: 120,
    startY: 380,
    finishX: 3300,
    pitY: 960,
    parTime3Stars: 5.5,
    parTime2Stars: 8.5,
    anchors: [
      { id: '6-1', x: 440, y: 210, radius: 14 },
      { id: '6-2', x: 1150, y: 170, radius: 14 },
      { id: '6-3', x: 1950, y: 180, radius: 14 },
      { id: '6-4', x: 2700, y: 200, radius: 14 }
    ],
    bouncePads: [
      { x: 740, y: 570, width: 150, height: 24, bounceForce: 1200, forwardBoost: 180 },
      { x: 1550, y: 570, width: 150, height: 24, bounceForce: 1200, forwardBoost: 180 },
      { x: 2320, y: 570, width: 150, height: 24, bounceForce: 1200, forwardBoost: 180 }
    ],
    boostRings: [
      { x: 1500, y: 260, radius: 36, boostVx: 680 },
      { x: 2300, y: 250, radius: 36, boostVx: 720 }
    ],
    hazards: [
      { type: 'sawblade', x: 1750, y: 360, radius: 38, spinSpeed: 5 }
    ]
  },

  // Level 7: The Floor is Lava!
  {
    id: 7,
    name: 'Lava Canyon',
    startX: 120,
    startY: 380,
    finishX: 3450,
    pitY: 960,
    parTime3Stars: 7.0,
    parTime2Stars: 10.5,
    anchors: [
      { id: '7-1', x: 450, y: 210, radius: 14 },
      { id: '7-2', x: 1020, y: 180, radius: 14 },
      { id: '7-3', x: 1650, y: 190, radius: 14 },
      { id: '7-4', x: 2300, y: 180, radius: 14 },
      { id: '7-5', x: 2950, y: 200, radius: 14 }
    ],
    bouncePads: [
      { x: 720, y: 570, width: 130, height: 24, bounceForce: 1150, forwardBoost: 160 },
      { x: 1340, y: 570, width: 130, height: 24, bounceForce: 1150, forwardBoost: 160 },
      { x: 1980, y: 570, width: 130, height: 24, bounceForce: 1150, forwardBoost: 160 },
      { x: 2620, y: 570, width: 140, height: 24, bounceForce: 1180, forwardBoost: 170 }
    ],
    boostRings: [],
    hazards: [
      { type: 'spikes', x: 400, y: 660, width: 2800, height: 40 },
      { type: 'sawblade', x: 1500, y: 310, radius: 38, spinSpeed: 5 }
    ]
  },

  // Level 8: Sawblade Circus
  {
    id: 8,
    name: 'Sawblade Circus',
    startX: 120,
    startY: 380,
    finishX: 3600,
    pitY: 960,
    parTime3Stars: 7.2,
    parTime2Stars: 11.0,
    anchors: [
      { id: '8-1', x: 460, y: 210, radius: 14 },
      {
        id: '8-2',
        x: 1040,
        y: 190,
        initialX: 1040,
        initialY: 190,
        radius: 14,
        moving: { type: 'vertical', range: 80, speed: 2.4 }
      },
      { id: '8-3', x: 1680, y: 180, radius: 14 },
      {
        id: '8-4',
        x: 2360,
        y: 200,
        initialX: 2360,
        initialY: 200,
        radius: 14,
        moving: { type: 'vertical', range: 80, speed: 2.8 }
      },
      { id: '8-5', x: 3050, y: 210, radius: 14 }
    ],
    bouncePads: [
      { x: 740, y: 570, width: 140, height: 24, bounceForce: 1180, forwardBoost: 160 },
      { x: 1360, y: 570, width: 140, height: 24, bounceForce: 1180, forwardBoost: 160 },
      { x: 2020, y: 570, width: 140, height: 24, bounceForce: 1200, forwardBoost: 170 },
      { x: 2700, y: 570, width: 140, height: 24, bounceForce: 1200, forwardBoost: 170 }
    ],
    boostRings: [
      { x: 1360, y: 260, radius: 36, boostVx: 600 }
    ],
    hazards: [
      { type: 'sawblade', x: 1220, y: 310, radius: 38, spinSpeed: 6 },
      { type: 'sawblade', x: 1880, y: 330, radius: 40, spinSpeed: -6 },
      { type: 'sawblade', x: 2680, y: 300, radius: 38, spinSpeed: 6 },
      { type: 'spikes', x: 1100, y: 650, width: 800, height: 35 }
    ]
  },

  // Level 9: Skyline Orbit
  {
    id: 9,
    name: 'Skyline Orbit',
    startX: 120,
    startY: 380,
    finishX: 4100,
    pitY: 960,
    parTime3Stars: 7.8,
    parTime2Stars: 11.5,
    anchors: [
      { id: '9-1', x: 480, y: 200, radius: 14 },
      { id: '9-2', x: 1120, y: 160, radius: 14 },
      { id: '9-3', x: 1820, y: 180, radius: 14 },
      {
        id: '9-4',
        x: 2550,
        y: 190,
        initialX: 2550,
        initialY: 190,
        radius: 14,
        moving: { type: 'vertical', range: 90, speed: 3.0 }
      },
      { id: '9-5', x: 3300, y: 200, radius: 14 },
      { id: '9-6', x: 3800, y: 210, radius: 14 }
    ],
    bouncePads: [
      { x: 780, y: 570, width: 150, height: 24, bounceForce: 1250, forwardBoost: 200 },
      { x: 1460, y: 570, width: 140, height: 24, bounceForce: 1250, forwardBoost: 220 },
      { x: 2180, y: 570, width: 140, height: 24, bounceForce: 1250, forwardBoost: 220 },
      { x: 2920, y: 570, width: 140, height: 24, bounceForce: 1300, forwardBoost: 240 }
    ],
    boostRings: [
      { x: 1680, y: 220, radius: 36, boostVx: 750 },
      { x: 3100, y: 230, radius: 36, boostVx: 800 }
    ],
    hazards: [
      { type: 'spikes', x: 600, y: 670, width: 2800, height: 40 },
      { type: 'sawblade', x: 2020, y: 290, radius: 42, spinSpeed: 6 }
    ]
  },

  // Level 10: The Master Gauntlet
  {
    id: 10,
    name: 'Master Gauntlet',
    startX: 120,
    startY: 380,
    finishX: 4600,
    pitY: 960,
    parTime3Stars: 9.2,
    parTime2Stars: 13.5,
    anchors: [
      { id: '10-1', x: 460, y: 210, radius: 14 },
      {
        id: '10-2',
        x: 1050,
        y: 190,
        initialX: 1050,
        initialY: 190,
        radius: 14,
        moving: { type: 'vertical', range: 80, speed: 2.6 }
      },
      { id: '10-3', x: 1700, y: 170, radius: 14 },
      {
        id: '10-4',
        x: 2380,
        y: 200,
        initialX: 2380,
        initialY: 200,
        radius: 14,
        moving: { type: 'vertical', range: 90, speed: 2.8 }
      },
      { id: '10-5', x: 3100, y: 180, radius: 14 },
      {
        id: '10-6',
        x: 3850,
        y: 190,
        initialX: 3850,
        initialY: 190,
        radius: 14,
        moving: { type: 'vertical', range: 90, speed: 3.0 }
      },
      { id: '10-7', x: 4300, y: 200, radius: 14 }
    ],
    bouncePads: [
      { x: 720, y: 570, width: 140, height: 24, bounceForce: 1200, forwardBoost: 160 },
      { x: 1380, y: 570, width: 140, height: 24, bounceForce: 1220, forwardBoost: 170 },
      { x: 2040, y: 570, width: 140, height: 24, bounceForce: 1250, forwardBoost: 180 },
      { x: 2740, y: 570, width: 140, height: 24, bounceForce: 1280, forwardBoost: 180 },
      { x: 3480, y: 570, width: 140, height: 24, bounceForce: 1300, forwardBoost: 200 }
    ],
    boostRings: [
      { x: 1540, y: 240, radius: 36, boostVx: 700 },
      { x: 2900, y: 230, radius: 36, boostVx: 750 }
    ],
    hazards: [
      { type: 'spikes', x: 500, y: 680, width: 3600, height: 40 },
      { type: 'sawblade', x: 1220, y: 310, radius: 38, spinSpeed: 6 },
      { type: 'sawblade', x: 1880, y: 330, radius: 40, spinSpeed: -6 },
      { type: 'sawblade', x: 2560, y: 300, radius: 40, spinSpeed: 6 },
      { type: 'sawblade', x: 3300, y: 320, radius: 42, spinSpeed: -6 }
    ]
  },

  // ── LEVEL 11: Speed Demon ───────────────────────────────────────────
  {
    id: 11,
    name: 'Speed Demon',
    startX: 120,
    startY: 380,
    finishX: 3800,
    pitY: 960,
    parTime3Stars: 6.0,
    parTime2Stars: 9.0,
    anchors: [
      { id: '11-1', x: 400,  y: 200, radius: 14 },
      { id: '11-2', x: 850,  y: 190, radius: 14 },
      { id: '11-3', x: 1300, y: 185, radius: 14 },
      { id: '11-4', x: 1750, y: 195, radius: 14 },
      { id: '11-5', x: 2200, y: 185, radius: 14 },
      { id: '11-6', x: 2650, y: 190, radius: 14 },
      { id: '11-7', x: 3100, y: 185, radius: 14 },
      { id: '11-8', x: 3550, y: 195, radius: 14 }
    ],
    bouncePads: [
      { x: 600,  y: 570, width: 110, height: 24, bounceForce: 1250, forwardBoost: 220 },
      { x: 1500, y: 570, width: 110, height: 24, bounceForce: 1280, forwardBoost: 230 },
      { x: 2400, y: 570, width: 110, height: 24, bounceForce: 1300, forwardBoost: 240 }
    ],
    boostRings: [
      { x: 650,  y: 220, radius: 36, boostVx: 760 },
      { x: 1550, y: 215, radius: 36, boostVx: 780 },
      { x: 2500, y: 220, radius: 36, boostVx: 800 },
      { x: 3300, y: 210, radius: 36, boostVx: 820 }
    ],
    hazards: [
      { type: 'spikes', x: 400, y: 700, width: 3100, height: 35 }
    ]
  },

  // ── LEVEL 12: The Labyrinth ─────────────────────────────────────────
  {
    id: 12,
    name: 'The Labyrinth',
    startX: 120,
    startY: 380,
    finishX: 4200,
    pitY: 960,
    parTime3Stars: 10.0,
    parTime2Stars: 15.0,
    anchors: [
      { id: '12-1', x: 480,  y: 200, radius: 14 },
      { id: '12-2', x: 1020, y: 175, radius: 14 },
      { id: '12-3', x: 1600, y: 210, radius: 14 },
      { id: '12-4', x: 2180, y: 180, radius: 14 },
      { id: '12-5', x: 2800, y: 200, radius: 14 },
      { id: '12-6', x: 3450, y: 175, radius: 14 },
      { id: '12-7', x: 3980, y: 195, radius: 14 }
    ],
    bouncePads: [
      { x: 740,  y: 580, width: 120, height: 24, bounceForce: 1200, forwardBoost: 160 },
      { x: 1900, y: 580, width: 120, height: 24, bounceForce: 1220, forwardBoost: 165 },
      { x: 3100, y: 580, width: 120, height: 24, bounceForce: 1230, forwardBoost: 165 }
    ],
    boostRings: [],
    hazards: [
      { type: 'sawblade', x: 760,  y: 310, radius: 44, spinSpeed: 7  },
      { type: 'sawblade', x: 1300, y: 290, radius: 42, spinSpeed: -7 },
      { type: 'sawblade', x: 1820, y: 320, radius: 44, spinSpeed: 7  },
      { type: 'sawblade', x: 2420, y: 300, radius: 44, spinSpeed: -8 },
      { type: 'sawblade', x: 3000, y: 290, radius: 44, spinSpeed: 8  },
      { type: 'sawblade', x: 3650, y: 315, radius: 46, spinSpeed: -8 },
      { type: 'spikes',   x: 300,  y: 700, width: 3600, height: 35  }
    ]
  },

  // ── LEVEL 13: Double Pendulum ───────────────────────────────────────
  {
    id: 13,
    name: 'Double Pendulum',
    startX: 120,
    startY: 380,
    finishX: 4000,
    pitY: 960,
    parTime3Stars: 8.5,
    parTime2Stars: 12.5,
    anchors: [
      { id: '13-1a', x: 430,  y: 185, radius: 14 },
      { id: '13-1b', x: 630,  y: 215, radius: 14 },
      { id: '13-2a', x: 980,  y: 190, radius: 14 },
      { id: '13-2b', x: 1180, y: 170, radius: 14 },
      { id: '13-3a', x: 1600, y: 200, radius: 14 },
      { id: '13-3b', x: 1800, y: 185, radius: 14 },
      { id: '13-4a', x: 2250, y: 195, radius: 14 },
      { id: '13-4b', x: 2450, y: 175, radius: 14 },
      { id: '13-5a', x: 2900, y: 190, radius: 14 },
      { id: '13-5b', x: 3100, y: 210, radius: 14 },
      { id: '13-6a', x: 3550, y: 185, radius: 14 },
      { id: '13-6b', x: 3750, y: 200, radius: 14 }
    ],
    bouncePads: [
      { x: 800,  y: 570, width: 120, height: 24, bounceForce: 1180, forwardBoost: 155 },
      { x: 2050, y: 570, width: 120, height: 24, bounceForce: 1200, forwardBoost: 160 },
      { x: 3300, y: 570, width: 120, height: 24, bounceForce: 1220, forwardBoost: 165 }
    ],
    boostRings: [
      { x: 1380, y: 210, radius: 36, boostVx: 680 },
      { x: 2680, y: 205, radius: 36, boostVx: 700 }
    ],
    hazards: [
      { type: 'spikes', x: 400, y: 690, width: 3400, height: 35 }
    ]
  },

  // ── LEVEL 14: Frozen Falls ──────────────────────────────────────────
  {
    id: 14,
    name: 'Frozen Falls',
    startX: 120,
    startY: 340,
    finishX: 4400,
    pitY: 960,
    parTime3Stars: 10.5,
    parTime2Stars: 15.5,
    anchors: [
      { id: '14-1', x: 520,  y: 165, radius: 14 },
      { id: '14-2', x: 1120, y: 220, radius: 14 },
      { id: '14-3', x: 1680, y: 160, radius: 14 },
      { id: '14-4', x: 2320, y: 225, radius: 14 },
      { id: '14-5', x: 2960, y: 165, radius: 14 },
      { id: '14-6', x: 3600, y: 220, radius: 14 },
      { id: '14-7', x: 4150, y: 170, radius: 14 }
    ],
    bouncePads: [
      { x: 820,  y: 600, width: 130, height: 24, bounceForce: 1300, forwardBoost: 190 },
      { x: 2000, y: 600, width: 130, height: 24, bounceForce: 1320, forwardBoost: 195 },
      { x: 3240, y: 600, width: 130, height: 24, bounceForce: 1350, forwardBoost: 200 }
    ],
    boostRings: [],
    hazards: [
      { type: 'spikes',   x: 300,  y: 700, width: 3900, height: 35 },
      { type: 'sawblade', x: 820,  y: 350, radius: 40, spinSpeed: -5 },
      { type: 'sawblade', x: 2000, y: 340, radius: 40, spinSpeed: 5  },
      { type: 'sawblade', x: 3240, y: 350, radius: 42, spinSpeed: -5 }
    ]
  },

  // ── LEVEL 15: Chaos Engine ──────────────────────────────────────────
  {
    id: 15,
    name: 'Chaos Engine',
    startX: 120,
    startY: 380,
    finishX: 5000,
    pitY: 960,
    parTime3Stars: 11.0,
    parTime2Stars: 16.0,
    anchors: [
      { id: '15-1', x: 500,  y: 200, radius: 14 },
      {
        id: '15-2', x: 1100, y: 190, initialX: 1100, initialY: 190, radius: 14,
        moving: { type: 'horizontal', range: 100, speed: 2.8 }
      },
      { id: '15-3', x: 1750, y: 175, radius: 14 },
      {
        id: '15-4', x: 2400, y: 200, initialX: 2400, initialY: 200, radius: 14,
        moving: { type: 'vertical', range: 90, speed: 3.0 }
      },
      { id: '15-5', x: 3100, y: 185, radius: 14 },
      {
        id: '15-6', x: 3800, y: 195, initialX: 3800, initialY: 195, radius: 14,
        moving: { type: 'horizontal', range: 110, speed: 3.2 }
      },
      { id: '15-7', x: 4500, y: 180, radius: 14 }
    ],
    bouncePads: [
      { x: 800,  y: 580, width: 130, height: 24, bounceForce: 1230, forwardBoost: 180 },
      { x: 2000, y: 580, width: 130, height: 24, bounceForce: 1250, forwardBoost: 185 },
      { x: 3400, y: 580, width: 130, height: 24, bounceForce: 1270, forwardBoost: 190 }
    ],
    boostRings: [
      { x: 1500, y: 215, radius: 36, boostVx: 720 },
      { x: 3000, y: 205, radius: 36, boostVx: 740 },
      { x: 4300, y: 215, radius: 36, boostVx: 760 }
    ],
    hazards: [
      { type: 'spikes',   x: 400,  y: 700, width: 4300, height: 35 },
      { type: 'sawblade', x: 1400, y: 310, radius: 44, spinSpeed: 7   },
      { type: 'sawblade', x: 2200, y: 300, radius: 44, spinSpeed: -7  },
      { type: 'sawblade', x: 3000, y: 320, radius: 46, spinSpeed: 8   },
      { type: 'sawblade', x: 3900, y: 305, radius: 46, spinSpeed: -8  }
    ]
  },

  // ── LEVEL 16: The Gauntlet II ───────────────────────────────────────
  {
    id: 16,
    name: 'The Gauntlet II',
    startX: 120,
    startY: 380,
    finishX: 5500,
    pitY: 960,
    parTime3Stars: 12.0,
    parTime2Stars: 18.0,
    anchors: [
      { id: '16-1', x: 520,  y: 205, radius: 14 },
      { id: '16-2', x: 1080, y: 185, radius: 14 },
      {
        id: '16-3', x: 1680, y: 195, initialX: 1680, initialY: 195, radius: 14,
        moving: { type: 'vertical', range: 85, speed: 2.6 }
      },
      { id: '16-4', x: 2320, y: 180, radius: 14 },
      {
        id: '16-5', x: 2960, y: 200, initialX: 2960, initialY: 200, radius: 14,
        moving: { type: 'horizontal', range: 100, speed: 2.9 }
      },
      { id: '16-6', x: 3600, y: 185, radius: 14 },
      {
        id: '16-7', x: 4280, y: 195, initialX: 4280, initialY: 195, radius: 14,
        moving: { type: 'vertical', range: 95, speed: 3.1 }
      },
      { id: '16-8', x: 5100, y: 185, radius: 14 }
    ],
    bouncePads: [
      { x: 800,  y: 580, width: 130, height: 24, bounceForce: 1230, forwardBoost: 170 },
      { x: 2000, y: 580, width: 130, height: 24, bounceForce: 1260, forwardBoost: 180 },
      { x: 3240, y: 580, width: 130, height: 24, bounceForce: 1280, forwardBoost: 185 },
      { x: 4600, y: 580, width: 130, height: 24, bounceForce: 1300, forwardBoost: 195 }
    ],
    boostRings: [
      { x: 1340, y: 215, radius: 36, boostVx: 710 },
      { x: 2640, y: 205, radius: 36, boostVx: 730 },
      { x: 3960, y: 215, radius: 36, boostVx: 760 }
    ],
    hazards: [
      { type: 'spikes',   x: 500,  y: 700, width: 4700, height: 35 },
      { type: 'sawblade', x: 1200, y: 310, radius: 44, spinSpeed: 7   },
      { type: 'sawblade', x: 1900, y: 295, radius: 44, spinSpeed: -7  },
      { type: 'sawblade', x: 2640, y: 320, radius: 46, spinSpeed: 8   },
      { type: 'sawblade', x: 3400, y: 300, radius: 46, spinSpeed: -8  },
      { type: 'sawblade', x: 4800, y: 315, radius: 48, spinSpeed: 8   }
    ]
  },

  // ── LEVEL 17: Sky Highway ───────────────────────────────────────────
  {
    id: 17,
    name: 'Sky Highway',
    startX: 120,
    startY: 340,
    finishX: 5000,
    pitY: 960,
    parTime3Stars: 9.0,
    parTime2Stars: 13.5,
    anchors: [
      { id: '17-1', x: 460,  y: 155, radius: 14 },
      { id: '17-2', x: 920,  y: 140, radius: 14 },
      { id: '17-3', x: 1420, y: 160, radius: 14 },
      { id: '17-4', x: 1920, y: 145, radius: 14 },
      { id: '17-5', x: 2460, y: 155, radius: 14 },
      { id: '17-6', x: 2980, y: 140, radius: 14 },
      { id: '17-7', x: 3520, y: 160, radius: 14 },
      { id: '17-8', x: 4080, y: 145, radius: 14 },
      { id: '17-9', x: 4660, y: 155, radius: 14 }
    ],
    bouncePads: [
      { x: 680,  y: 560, width: 120, height: 24, bounceForce: 1350, forwardBoost: 230 },
      { x: 1680, y: 560, width: 120, height: 24, bounceForce: 1370, forwardBoost: 240 },
      { x: 2720, y: 560, width: 120, height: 24, bounceForce: 1380, forwardBoost: 245 },
      { x: 3800, y: 560, width: 120, height: 24, bounceForce: 1400, forwardBoost: 250 }
    ],
    boostRings: [
      { x: 700,  y: 180, radius: 36, boostVx: 800 },
      { x: 1700, y: 175, radius: 36, boostVx: 820 },
      { x: 2740, y: 180, radius: 36, boostVx: 840 },
      { x: 3820, y: 175, radius: 36, boostVx: 850 }
    ],
    hazards: [
      { type: 'spikes', x: 400, y: 700, width: 4350, height: 35 }
    ]
  },

  // ── LEVEL 18: Narrow Escape ─────────────────────────────────────────
  {
    id: 18,
    name: 'Narrow Escape',
    startX: 120,
    startY: 380,
    finishX: 4600,
    pitY: 960,
    parTime3Stars: 11.0,
    parTime2Stars: 16.5,
    anchors: [
      { id: '18-1', x: 500,  y: 195, radius: 14 },
      { id: '18-2', x: 1060, y: 185, radius: 14 },
      { id: '18-3', x: 1640, y: 200, radius: 14 },
      { id: '18-4', x: 2240, y: 185, radius: 14 },
      { id: '18-5', x: 2860, y: 195, radius: 14 },
      { id: '18-6', x: 3500, y: 185, radius: 14 },
      { id: '18-7', x: 4160, y: 200, radius: 14 }
    ],
    bouncePads: [
      { x: 780,  y: 580, width: 110, height: 24, bounceForce: 1220, forwardBoost: 160 },
      { x: 1950, y: 580, width: 110, height: 24, bounceForce: 1240, forwardBoost: 165 },
      { x: 3180, y: 580, width: 110, height: 24, bounceForce: 1260, forwardBoost: 170 }
    ],
    boostRings: [
      { x: 1340, y: 215, radius: 36, boostVx: 700 },
      { x: 2540, y: 210, radius: 36, boostVx: 720 },
      { x: 3820, y: 215, radius: 36, boostVx: 740 }
    ],
    hazards: [
      { type: 'spikes',   x: 300,  y: 700, width: 4000, height: 35 },
      { type: 'sawblade', x: 760,  y: 300, radius: 48, spinSpeed: 8   },
      { type: 'sawblade', x: 1200, y: 320, radius: 48, spinSpeed: -8  },
      { type: 'sawblade', x: 1800, y: 300, radius: 48, spinSpeed: 8   },
      { type: 'sawblade', x: 2440, y: 320, radius: 50, spinSpeed: -9  },
      { type: 'sawblade', x: 3080, y: 305, radius: 50, spinSpeed: 9   },
      { type: 'sawblade', x: 3720, y: 315, radius: 50, spinSpeed: -9  }
    ]
  },

  // ── LEVEL 19: Chain Reaction ────────────────────────────────────────
  {
    id: 19,
    name: 'Chain Reaction',
    startX: 120,
    startY: 380,
    finishX: 5200,
    pitY: 960,
    parTime3Stars: 11.5,
    parTime2Stars: 17.0,
    anchors: [
      { id: '19-1', x: 480,  y: 200, radius: 14 },
      {
        id: '19-2', x: 1080, y: 185, initialX: 1080, initialY: 185, radius: 14,
        moving: { type: 'vertical', range: 80, speed: 2.5 }
      },
      { id: '19-3', x: 1700, y: 195, radius: 14 },
      {
        id: '19-4', x: 2360, y: 180, initialX: 2360, initialY: 180, radius: 14,
        moving: { type: 'horizontal', range: 100, speed: 2.8 }
      },
      { id: '19-5', x: 3040, y: 200, radius: 14 },
      {
        id: '19-6', x: 3720, y: 185, initialX: 3720, initialY: 185, radius: 14,
        moving: { type: 'vertical', range: 90, speed: 3.0 }
      },
      { id: '19-7', x: 4440, y: 195, radius: 14 },
      { id: '19-8', x: 4960, y: 180, radius: 14 }
    ],
    bouncePads: [
      { x: 780,  y: 580, width: 130, height: 24, bounceForce: 1230, forwardBoost: 180 },
      { x: 1980, y: 580, width: 130, height: 24, bounceForce: 1260, forwardBoost: 190 },
      { x: 3280, y: 580, width: 130, height: 24, bounceForce: 1280, forwardBoost: 195 },
      { x: 4680, y: 580, width: 130, height: 24, bounceForce: 1300, forwardBoost: 200 }
    ],
    boostRings: [
      { x: 800,  y: 220, radius: 36, boostVx: 720 },
      { x: 2000, y: 210, radius: 36, boostVx: 740 },
      { x: 3300, y: 220, radius: 36, boostVx: 760 },
      { x: 4700, y: 210, radius: 36, boostVx: 780 }
    ],
    hazards: [
      { type: 'spikes',   x: 400,  y: 700, width: 4600, height: 35 },
      { type: 'sawblade', x: 1400, y: 310, radius: 46, spinSpeed: 8   },
      { type: 'sawblade', x: 2200, y: 300, radius: 46, spinSpeed: -8  },
      { type: 'sawblade', x: 3080, y: 320, radius: 48, spinSpeed: 9   },
      { type: 'sawblade', x: 4000, y: 305, radius: 48, spinSpeed: -9  }
    ]
  },

  // ── LEVEL 20: The Final Run ─────────────────────────────────────────
  {
    id: 20,
    name: 'The Final Run',
    startX: 120,
    startY: 380,
    finishX: 6000,
    pitY: 960,
    parTime3Stars: 14.0,
    parTime2Stars: 21.0,
    anchors: [
      { id: '20-1', x: 500,  y: 200, radius: 14 },
      { id: '20-2', x: 1000, y: 185, radius: 14 },
      {
        id: '20-3', x: 1600, y: 195, initialX: 1600, initialY: 195, radius: 14,
        moving: { type: 'vertical', range: 90, speed: 2.6 }
      },
      { id: '20-4', x: 2200, y: 175, radius: 14 },
      {
        id: '20-5', x: 2900, y: 200, initialX: 2900, initialY: 200, radius: 14,
        moving: { type: 'horizontal', range: 110, speed: 3.0 }
      },
      { id: '20-6', x: 3600, y: 180, radius: 14 },
      {
        id: '20-7', x: 4320, y: 195, initialX: 4320, initialY: 195, radius: 14,
        moving: { type: 'vertical', range: 100, speed: 3.2 }
      },
      { id: '20-8', x: 5080, y: 175, radius: 14 },
      { id: '20-9', x: 5700, y: 190, radius: 14 }
    ],
    bouncePads: [
      { x: 760,  y: 580, width: 140, height: 24, bounceForce: 1250, forwardBoost: 190 },
      { x: 1900, y: 580, width: 140, height: 24, bounceForce: 1270, forwardBoost: 195 },
      { x: 3100, y: 580, width: 140, height: 24, bounceForce: 1300, forwardBoost: 200 },
      { x: 4560, y: 580, width: 140, height: 24, bounceForce: 1320, forwardBoost: 210 }
    ],
    boostRings: [
      { x: 800,  y: 220, radius: 36, boostVx: 720 },
      { x: 1960, y: 210, radius: 36, boostVx: 740 },
      { x: 3160, y: 220, radius: 36, boostVx: 760 },
      { x: 4620, y: 210, radius: 36, boostVx: 780 },
      { x: 5500, y: 220, radius: 36, boostVx: 800 }
    ],
    hazards: [
      { type: 'spikes',   x: 400,  y: 700, width: 5300, height: 35 },
      { type: 'sawblade', x: 1200, y: 310, radius: 44, spinSpeed: 7   },
      { type: 'sawblade', x: 1800, y: 295, radius: 46, spinSpeed: -7  },
      { type: 'sawblade', x: 2560, y: 315, radius: 46, spinSpeed: 8   },
      { type: 'sawblade', x: 3400, y: 300, radius: 48, spinSpeed: -8  },
      { type: 'sawblade', x: 4200, y: 320, radius: 48, spinSpeed: 9   },
      { type: 'sawblade', x: 5000, y: 305, radius: 50, spinSpeed: -9  }
    ]
  }
];

// Procedural generator for Endless Mode
class EndlessGenerator {
  constructor() {
    this.reset();
  }

  reset() {
    this.currentX = 400;
    this.chunkId = 0;
    this.level = {
      isEndless: true,
      name: 'Infinite Swing',
      startX: 120,
      startY: 380,
      finishX: Infinity,
      pitY: 960,
      anchors: [],
      bouncePads: [],
      boostRings: [],
      hazards: []
    };
    // Seed initial safe anchors with varied hook types
    this.level.anchors.push({ id: 'e-start-1', x: 450, y: 220, radius: 14, hookType: 'standard' });
    this.level.anchors.push({ id: 'e-start-2', x: 920, y: 190, radius: 14, hookType: 'bungee' });
    this.level.bouncePads.push({
      x: 680,
      y: 570,
      width: 150,
      height: 24,
      bounceForce: 1150,
      forwardBoost: 160
    });
    this.currentX = 920;
    this.extend(2800);
  }

  extend(targetX) {
    while (this.currentX < targetX) {
      this.chunkId++;
      const difficulty = Math.min(1.0, this.currentX / 15000); // escalates over 15km
      const gap = 440 + Math.random() * 180;
      this.currentX += gap;

      const anchorY = 170 + Math.random() * 80;
      const isMoving = difficulty > 0.25 && Math.random() < 0.45;

      // Pick dynamic hook type in Endless Mode
      // Types: standard (cyan), bungee (pink slingshot), boost (gold rocket), gravity (purple vortex)
      let hookType = 'standard';
      const r = Math.random();
      if (difficulty < 0.08) {
        // Early distance: introduce Bungee Spring Hook
        if (r < 0.40) hookType = 'bungee';
      } else if (difficulty < 0.25) {
        // Mid distance: Bungee + Rocket Boost Hooks
        if (r < 0.35) hookType = 'bungee';
        else if (r < 0.65) hookType = 'boost';
      } else {
        // High distance: Full variety including Gravity Vortex Hooks
        if (r < 0.30) hookType = 'bungee';
        else if (r < 0.55) hookType = 'boost';
        else if (r < 0.80) hookType = 'gravity';
      }

      const anchor = {
        id: `e-anchor-${this.chunkId}`,
        x: this.currentX,
        y: anchorY,
        radius: 14,
        hookType: hookType
      };

      if (isMoving) {
        anchor.initialX = this.currentX;
        anchor.initialY = anchorY;
        anchor.moving = {
          type: 'vertical',
          range: 50 + Math.random() * 45,
          speed: 2.0 + Math.random() * 1.5
        };
      }
      this.level.anchors.push(anchor);

      // Bounce pad below
      if (Math.random() < 0.75) {
        const padX = this.currentX - gap * 0.45 + (Math.random() - 0.5) * 50;
        this.level.bouncePads.push({
          x: padX,
          y: 570 + Math.random() * 20,
          width: 130 + Math.random() * 30,
          height: 24,
          bounceForce: 1100 + Math.random() * 180,
          forwardBoost: 160 + Math.random() * 70
        });
      }

      // Boost ring
      if (Math.random() < 0.3) {
        this.level.boostRings.push({
          x: this.currentX + gap * 0.35,
          y: anchorY + 70 + Math.random() * 60,
          radius: 36,
          boostVx: 600 + Math.random() * 150
        });
      }

      // Hazards at higher difficulties
      if (difficulty > 0.15 && Math.random() < 0.45) {
        if (Math.random() < 0.5) {
          // Sawblade
          this.level.hazards.push({
            type: 'sawblade',
            x: this.currentX - gap * 0.5,
            y: anchorY + 110 + Math.random() * 70,
            radius: 36 + Math.random() * 8,
            spinSpeed: (Math.random() > 0.5 ? 1 : -1) * (5 + Math.random() * 2)
          });
        } else {
          // Bottom spikes
          this.level.hazards.push({
            type: 'spikes',
            x: this.currentX - gap * 0.8,
            y: 660,
            width: gap * 0.65,
            height: 35
          });
        }
      }
    }
  }

  // Clean up objects that are far behind player to keep memory lean
  cull(playerX) {
    const minX = playerX - 1400;
    this.level.anchors = this.level.anchors.filter(a => a.x > minX);
    this.level.bouncePads = this.level.bouncePads.filter(p => p.x + p.width > minX);
    this.level.boostRings = this.level.boostRings.filter(r => r.x + r.radius > minX);
    this.level.hazards = this.level.hazards.filter(h => (h.x + (h.width || h.radius * 2)) > minX);
  }
}
