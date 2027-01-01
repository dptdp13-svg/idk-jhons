// Generated from src/roster.json
export const HEROES = [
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
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "spider": 20
      },
      "items": {
        "moss_block": 32,
        "emerald": 8
      }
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
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "skeleton": 20
      },
      "items": {
        "string": 32,
        "feather": 24
      }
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
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "zombie": 20
      },
      "items": {
        "iron_ingot": 24
      }
    }
  },
  {
    "id": "brassbound",
    "name": "Brassbound",
    "tagline": "An inventor with a loyal iron friend",
    "colors": [
      "#8a6d2f",
      "#3a2e1a",
      "#ffcf5c"
    ],
    "emblem": "diamond",
    "mask": "full",
    "passives": [
      [
        "resistance",
        0
      ],
      [
        "haste",
        1
      ]
    ],
    "primary": {
      "type": "smash",
      "label": "Piston Punch",
      "cooldown": 4,
      "damage": 10,
      "radius": 4,
      "push": 2.0,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "summon",
      "label": "Iron Friend",
      "cooldown": 90,
      "mob": "minecraft:iron_golem",
      "count": 1,
      "duration": 40
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "pillager": 15
      },
      "items": {
        "iron_block": 8
      }
    }
  },
  {
    "id": "cragwolf",
    "name": "Cragwolf",
    "tagline": "Raised by a pack above the snow line",
    "colors": [
      "#5b5f66",
      "#c9ced6",
      "#d9482b"
    ],
    "emblem": "leaf",
    "mask": "domino",
    "passives": [
      [
        "speed",
        1
      ],
      [
        "strength",
        0
      ]
    ],
    "primary": {
      "type": "dash",
      "label": "Pounce",
      "cooldown": 4,
      "damage": 8,
      "force": 3.0,
      "particle": "minecraft:villager_happy"
    },
    "secondary": {
      "type": "summon",
      "label": "Call the Pack",
      "cooldown": 60,
      "mob": "minecraft:wolf",
      "count": 3,
      "duration": 30,
      "tame": true
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "skeleton": 30,
        "spider": 15
      },
      "items": {
        "bone": 48
      }
    }
  },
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
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "blaze": 40
      },
      "items": {
        "blaze_rod": 24,
        "magma_block": 32
      }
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
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "drowned": 40,
        "guardian": 10
      },
      "items": {
        "nautilus_shell": 4
      }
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
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "creeper": 40
      },
      "items": {
        "gold_ingot": 32,
        "redstone_block": 8
      }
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
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "stray": 30
      },
      "items": {
        "blue_ice": 32,
        "amethyst_shard": 24
      }
    }
  },
  {
    "id": "skylark",
    "name": "Skylark Vale",
    "tagline": "A choir singer who can lift anything but her own doubts",
    "colors": [
      "#7ec8e3",
      "#ffffff",
      "#f7b32b"
    ],
    "emblem": "wing",
    "mask": "open",
    "passives": [
      [
        "slow_falling",
        0
      ],
      [
        "jump_boost",
        1
      ]
    ],
    "primary": {
      "type": "levitate",
      "label": "High Note",
      "cooldown": 9,
      "radius": 8,
      "duration": 4,
      "damage": 2,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "flight",
      "label": "Soar",
      "cooldown": 1
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "phantom": 20
      },
      "items": {
        "phantom_membrane": 16
      }
    }
  },
  {
    "id": "duskmoth",
    "name": "Duskmoth",
    "tagline": "A thief who steals light, then gives it back",
    "colors": [
      "#3b2a3f",
      "#b08bbb",
      "#f2d7ff"
    ],
    "emblem": "wing",
    "mask": "full",
    "passives": [
      [
        "night_vision",
        0
      ],
      [
        "slow_falling",
        0
      ]
    ],
    "primary": {
      "type": "drain",
      "label": "Dust Kiss",
      "cooldown": 4,
      "damage": 6,
      "range": 18,
      "heal": 4,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "vanish",
      "label": "Dim",
      "cooldown": 20,
      "duration": 12
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "witch": 10,
        "phantom": 10
      },
      "items": {
        "glowstone": 32
      }
    }
  },
  {
    "id": "saltspear",
    "name": "Saltspear",
    "tagline": "The last harpooner of a drowned town",
    "colors": [
      "#274b4a",
      "#c7d3c0",
      "#ff7f50"
    ],
    "emblem": "wave",
    "mask": "open",
    "passives": [
      [
        "water_breathing",
        0
      ],
      [
        "strength",
        1
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Harpoon Throw",
      "cooldown": 3,
      "damage": 11,
      "range": 30,
      "particle": "minecraft:villager_happy"
    },
    "secondary": {
      "type": "grapple",
      "label": "Haul Line",
      "cooldown": 3,
      "range": 40
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "drowned": 60
      },
      "items": {
        "trident": 1
      }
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
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "ravager": 3,
        "vindicator": 30
      },
      "items": {
        "diamond_block": 4
      }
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
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "enderman": 60
      },
      "items": {
        "ender_pearl": 32,
        "obsidian": 32
      }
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
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "blaze": 60,
        "piglin_brute": 5
      },
      "items": {
        "gold_block": 16
      }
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
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "wither_skeleton": 40,
        "ghast": 5
      },
      "items": {
        "ghast_tear": 6
      }
    }
  },
  {
    "id": "glacierjaw",
    "name": "Glacierjaw",
    "tagline": "A polar diver who came up changed",
    "colors": [
      "#1f5f8b",
      "#e8f7ff",
      "#8fd3ff"
    ],
    "emblem": "diamond",
    "mask": "full",
    "passives": [
      [
        "resistance",
        1
      ],
      [
        "strength",
        1
      ]
    ],
    "primary": {
      "type": "freeze",
      "label": "Deep Freeze",
      "cooldown": 10,
      "damage": 7,
      "radius": 8,
      "duration": 7,
      "particle": "minecraft:snowflake_particle"
    },
    "secondary": {
      "type": "shield",
      "label": "Ice Plate",
      "cooldown": 22,
      "duration": 12
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "elder_guardian": 3
      },
      "items": {
        "heart_of_the_sea": 2,
        "blue_ice": 64
      }
    }
  },
  {
    "id": "wick",
    "name": "Wick",
    "tagline": "A candle maker whose shadow moves on its own",
    "colors": [
      "#f3e9d2",
      "#4a3b2a",
      "#ffae00"
    ],
    "emblem": "flame",
    "mask": "domino",
    "passives": [
      [
        "night_vision",
        0
      ],
      [
        "fire_resistance",
        0
      ]
    ],
    "primary": {
      "type": "blink",
      "label": "Flicker",
      "cooldown": 3,
      "range": 24
    },
    "secondary": {
      "type": "rewind",
      "label": "Relight",
      "cooldown": 20,
      "seconds": 6
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "evocation_illager": 5
      },
      "items": {
        "totem_of_undying": 2
      }
    }
  },
  {
    "id": "meridian",
    "name": "Meridian",
    "tagline": "A surveyor who can fold the map",
    "colors": [
      "#124e3f",
      "#d9c27a",
      "#7affc9"
    ],
    "emblem": "ring",
    "mask": "open",
    "passives": [
      [
        "speed",
        2
      ]
    ],
    "primary": {
      "type": "blink",
      "label": "Fold",
      "cooldown": 2,
      "range": 40
    },
    "secondary": {
      "type": "vortex",
      "label": "Crossroads",
      "cooldown": 14,
      "radius": 14,
      "damage": 8,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "shulker": 20,
        "enderman": 40
      },
      "items": {
        "shulker_shell": 8
      }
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
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "warden": 1
      },
      "items": {
        "clock": 4,
        "echo_shard": 8
      }
    }
  },
  {
    "id": "starwell",
    "name": "Starwell",
    "tagline": "An astronomer who swallowed a falling star",
    "colors": [
      "#0d1040",
      "#6a4cff",
      "#ffe98a"
    ],
    "emblem": "star",
    "mask": "full",
    "passives": [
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
      "type": "vortex",
      "label": "Collapse",
      "cooldown": 10,
      "radius": 12,
      "damage": 6,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "flight",
      "label": "Orbit",
      "cooldown": 1
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "ender_dragon": 1
      },
      "items": {
        "nether_star": 2,
        "dragon_breath": 8
      }
    }
  },
  {
    "id": "ashregent",
    "name": "Ashen Regent",
    "tagline": "A deposed queen of a burnt kingdom",
    "colors": [
      "#2b2b2b",
      "#9c1c1c",
      "#ff9d2e"
    ],
    "emblem": "sun",
    "mask": "domino",
    "passives": [
      [
        "fire_resistance",
        0
      ],
      [
        "strength",
        1
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Cinder Decree",
      "cooldown": 3,
      "damage": 12,
      "range": 28,
      "fire": 6,
      "particle": "minecraft:basic_flame_particle"
    },
    "secondary": {
      "type": "smash",
      "label": "Scorched Court",
      "cooldown": 12,
      "damage": 10,
      "radius": 9,
      "push": 1.5,
      "particle": "minecraft:basic_flame_particle"
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "wither": 1
      },
      "items": {
        "netherite_ingot": 2
      }
    }
  },
  {
    "id": "stormmother",
    "name": "Stormmother",
    "tagline": "She talks to the weather and it answers",
    "colors": [
      "#30364a",
      "#9fb4d8",
      "#fff45c"
    ],
    "emblem": "bolt",
    "mask": "open",
    "passives": [
      [
        "slow_falling",
        0
      ],
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "lightning",
      "label": "Judgement",
      "cooldown": 6,
      "range": 48
    },
    "secondary": {
      "type": "flight",
      "label": "Ride the Gale",
      "cooldown": 1
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "wither": 2,
        "breeze": 30
      },
      "items": {
        "nether_star": 1,
        "lightning_rod": 16
      }
    }
  },
  {
    "id": "lastward",
    "name": "The Last Ward",
    "tagline": "The shield that stands when every other has fallen",
    "colors": [
      "#e6e6ef",
      "#c9a227",
      "#3fd0ff"
    ],
    "emblem": "sun",
    "mask": "full",
    "passives": [
      [
        "resistance",
        2
      ],
      [
        "strength",
        2
      ],
      [
        "regeneration",
        0
      ]
    ],
    "primary": {
      "type": "smash",
      "label": "Aegis Burst",
      "cooldown": 8,
      "damage": 16,
      "radius": 9,
      "push": 2.5,
      "particle": "minecraft:large_explosion"
    },
    "secondary": {
      "type": "shield",
      "label": "Unbroken",
      "cooldown": 30,
      "duration": 15
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "ender_dragon": 2,
        "wither": 3,
        "warden": 2
      },
      "items": {
        "nether_star": 3,
        "netherite_block": 1
      }
    }
  }
];
