// Generated from src/roster.json
export const HEROES = [
  {
    "id": "cinderwing",
    "name": "Cinderwing",
    "tagline": "A firefighter who came out of the blaze with wings of flame",
    "colors": [
      "#b3261e",
      "#ff8c1a",
      "#ffd54a"
    ],
    "emblem": "flame",
    "mask": "open",
    "passives": [
      [
        "fire_resistance",
        0
      ],
      [
        "strength",
        0
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Ember Lance",
      "damage": 8,
      "range": 24,
      "fire": 5,
      "particle": "minecraft:basic_flame_particle",
      "cooldown": 2
    },
    "secondary": {
      "type": "flight",
      "label": "Flame Flight",
      "cooldown": 1
    }
  },
  {
    "id": "tidewarden",
    "name": "Tidewarden",
    "tagline": "Lighthouse keeper sworn to the deep",
    "colors": [
      "#0b4f6c",
      "#18a999",
      "#d7f9f1"
    ],
    "emblem": "wave",
    "mask": "domino",
    "passives": [
      [
        "water_breathing",
        0
      ],
      [
        "night_vision",
        0
      ],
      [
        "resistance",
        0
      ]
    ],
    "primary": {
      "type": "wave",
      "label": "Riptide",
      "damage": 5,
      "radius": 7,
      "push": 2.0,
      "particle": "minecraft:endrod",
      "cooldown": 5
    },
    "secondary": {
      "type": "heal",
      "label": "Sea Mend",
      "radius": 8,
      "cooldown": 20
    }
  },
  {
    "id": "mossback",
    "name": "Mossback",
    "tagline": "A park ranger the forest refused to let die",
    "colors": [
      "#2f5d28",
      "#7a5a32",
      "#b6e354"
    ],
    "emblem": "leaf",
    "mask": "full",
    "passives": [
      [
        "regeneration",
        0
      ],
      [
        "resistance",
        0
      ]
    ],
    "primary": {
      "type": "freeze",
      "label": "Root Snare",
      "damage": 3,
      "radius": 7,
      "duration": 6,
      "particle": "minecraft:villager_happy",
      "cooldown": 8
    },
    "secondary": {
      "type": "shield",
      "label": "Bark Skin",
      "duration": 10,
      "cooldown": 25
    }
  },
  {
    "id": "voltcourier",
    "name": "Volt Courier",
    "tagline": "The fastest bike messenger in the city, now much faster",
    "colors": [
      "#1d1d2b",
      "#f5d000",
      "#6ee7ff"
    ],
    "emblem": "bolt",
    "mask": "domino",
    "passives": [
      [
        "speed",
        3
      ],
      [
        "jump_boost",
        0
      ]
    ],
    "primary": {
      "type": "dash",
      "label": "Arc Dash",
      "damage": 7,
      "force": 4.5,
      "particle": "minecraft:electric_spark_particle",
      "cooldown": 3
    },
    "secondary": {
      "type": "lightning",
      "label": "Called Strike",
      "range": 32,
      "cooldown": 15
    }
  },
  {
    "id": "graveclock",
    "name": "Graveclock",
    "tagline": "A watchmaker who owes time a debt",
    "colors": [
      "#2d2a32",
      "#a8894f",
      "#e9e3d0"
    ],
    "emblem": "ring",
    "mask": "full",
    "passives": [
      [
        "resistance",
        0
      ],
      [
        "night_vision",
        0
      ]
    ],
    "primary": {
      "type": "freeze",
      "label": "Stopped Second",
      "damage": 2,
      "radius": 9,
      "duration": 5,
      "particle": "minecraft:endrod",
      "cooldown": 12
    },
    "secondary": {
      "type": "rewind",
      "label": "Rewind",
      "seconds": 5,
      "cooldown": 25
    }
  },
  {
    "id": "boulderheart",
    "name": "Boulderheart",
    "tagline": "A quarry worker with a chest full of living stone",
    "colors": [
      "#6f6a63",
      "#3f3b37",
      "#ff6a3d"
    ],
    "emblem": "diamond",
    "mask": "open",
    "passives": [
      [
        "strength",
        2
      ],
      [
        "resistance",
        1
      ],
      [
        "slowness",
        0
      ]
    ],
    "primary": {
      "type": "smash",
      "label": "Faultline",
      "damage": 12,
      "radius": 6,
      "push": 1.6,
      "particle": "minecraft:large_explosion",
      "cooldown": 7
    },
    "secondary": {
      "type": "leap",
      "label": "Rockslide Leap",
      "force": 2.0,
      "up": 1.1,
      "cooldown": 8
    }
  },
  {
    "id": "nightjar",
    "name": "Nightjar",
    "tagline": "Nobody has seen her face, and few have seen her arrive",
    "colors": [
      "#15131f",
      "#4b2a7b",
      "#c9a7ff"
    ],
    "emblem": "wing",
    "mask": "full",
    "passives": [
      [
        "night_vision",
        0
      ],
      [
        "speed",
        1
      ]
    ],
    "primary": {
      "type": "blink",
      "label": "Shadow Step",
      "range": 18,
      "cooldown": 4
    },
    "secondary": {
      "type": "vanish",
      "label": "Nightfall",
      "duration": 10,
      "cooldown": 20
    }
  },
  {
    "id": "frostbell",
    "name": "Frostbell",
    "tagline": "A busker whose song turns breath to ice",
    "colors": [
      "#3a78b8",
      "#bfe9ff",
      "#ffffff"
    ],
    "emblem": "star",
    "mask": "open",
    "passives": [
      [
        "fire_resistance",
        0
      ],
      [
        "jump_boost",
        0
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Cold Note",
      "damage": 6,
      "range": 24,
      "slow": 5,
      "particle": "minecraft:snowflake_particle",
      "cooldown": 2
    },
    "secondary": {
      "type": "freeze",
      "label": "Winter Chorus",
      "damage": 4,
      "radius": 8,
      "duration": 6,
      "particle": "minecraft:snowflake_particle",
      "cooldown": 14
    }
  },
  {
    "id": "kestrel",
    "name": "Kestrel Kite",
    "tagline": "Stunt glider, grappling line, no fear of heights",
    "colors": [
      "#8c4a1f",
      "#f2e2c4",
      "#2e8b8b"
    ],
    "emblem": "wing",
    "mask": "domino",
    "passives": [
      [
        "jump_boost",
        1
      ],
      [
        "slow_falling",
        0
      ]
    ],
    "primary": {
      "type": "grapple",
      "label": "Line Shot",
      "range": 40,
      "cooldown": 2
    },
    "secondary": {
      "type": "leap",
      "label": "Updraft",
      "force": 1.0,
      "up": 1.6,
      "cooldown": 6
    }
  },
  {
    "id": "sunsmith",
    "name": "Sunsmith",
    "tagline": "An engineer who bottled daylight",
    "colors": [
      "#f0a500",
      "#fff3bf",
      "#7a3e00"
    ],
    "emblem": "sun",
    "mask": "full",
    "passives": [
      [
        "fire_resistance",
        0
      ],
      [
        "haste",
        1
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Solar Rivet",
      "damage": 10,
      "range": 40,
      "fire": 3,
      "particle": "minecraft:endrod",
      "cooldown": 3
    },
    "secondary": {
      "type": "flight",
      "label": "Dawn Rig",
      "cooldown": 1
    }
  },
  {
    "id": "palelantern",
    "name": "Pale Lantern",
    "tagline": "She carries a light that lost souls follow",
    "colors": [
      "#dfe8e4",
      "#5f8f86",
      "#aaffdd"
    ],
    "emblem": "ring",
    "mask": "domino",
    "passives": [
      [
        "night_vision",
        0
      ],
      [
        "regeneration",
        0
      ]
    ],
    "primary": {
      "type": "drain",
      "label": "Soul Draw",
      "damage": 6,
      "range": 16,
      "heal": 4,
      "particle": "minecraft:endrod",
      "cooldown": 4
    },
    "secondary": {
      "type": "wave",
      "label": "Banish",
      "damage": 6,
      "radius": 8,
      "push": 2.5,
      "particle": "minecraft:endrod",
      "cooldown": 12
    }
  },
  {
    "id": "tinkerjack",
    "name": "Tinkerjack",
    "tagline": "No powers at all, just a very good toolbox",
    "colors": [
      "#c0392b",
      "#34495e",
      "#bdc3c7"
    ],
    "emblem": "diamond",
    "mask": "open",
    "passives": [
      [
        "haste",
        1
      ],
      [
        "strength",
        0
      ]
    ],
    "primary": {
      "type": "smash",
      "label": "Shock Mallet",
      "damage": 9,
      "radius": 4,
      "push": 1.2,
      "particle": "minecraft:critical_hit_emitter",
      "cooldown": 4
    },
    "secondary": {
      "type": "heal",
      "label": "Field Kit",
      "radius": 5,
      "cooldown": 18
    }
  }
];
