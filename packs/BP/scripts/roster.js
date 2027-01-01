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
    "id": "ricochet",
    "name": "Ricochet Ruiz",
    "tagline": "Every throw comes back with interest",
    "colors": [
      "#1f3a93",
      "#e8e8e8",
      "#e63946"
    ],
    "emblem": "ring",
    "mask": "domino",
    "passives": [
      [
        "speed",
        1
      ],
      [
        "strength",
        1
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Disc Throw",
      "cooldown": 3,
      "damage": 8,
      "range": 28,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "leap",
      "label": "Bank Shot",
      "cooldown": 6,
      "force": 1.6,
      "up": 1.2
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
    "id": "ironquill",
    "name": "Ironquill",
    "tagline": "A poet covered in steel spines",
    "colors": [
      "#4a4e69",
      "#9a8c98",
      "#f2e9e4"
    ],
    "emblem": "star",
    "mask": "full",
    "passives": [
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "smash",
      "label": "Quill Burst",
      "cooldown": 7,
      "damage": 8,
      "radius": 6,
      "push": 1.6,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "shield",
      "label": "Bristle",
      "cooldown": 25,
      "duration": 10
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "skeleton": 20
      },
      "items": {
        "copper_ingot": 48
      }
    }
  },
  {
    "id": "bramble",
    "name": "Bramble Queen",
    "tagline": "Her garden bites back",
    "colors": [
      "#386641",
      "#a7c957",
      "#bc4749"
    ],
    "emblem": "leaf",
    "mask": "open",
    "passives": [
      [
        "regeneration",
        0
      ]
    ],
    "primary": {
      "type": "freeze",
      "label": "Thorn Bind",
      "cooldown": 12,
      "damage": 3,
      "radius": 8,
      "duration": 5,
      "particle": "minecraft:villager_happy"
    },
    "secondary": {
      "type": "bolt",
      "label": "Seed Shot",
      "cooldown": 3,
      "damage": 7,
      "range": 28,
      "particle": "minecraft:villager_happy"
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "spider": 20
      },
      "items": {
        "emerald": 8
      }
    }
  },
  {
    "id": "cobaltrush",
    "name": "Cobalt Rush",
    "tagline": "Runs first, thinks later",
    "colors": [
      "#0047ab",
      "#7df9ff",
      "#ffffff"
    ],
    "emblem": "bolt",
    "mask": "domino",
    "passives": [
      [
        "speed",
        1
      ],
      [
        "jump_boost",
        1
      ]
    ],
    "primary": {
      "type": "dash",
      "label": "Blue Streak",
      "cooldown": 3,
      "damage": 8,
      "force": 3.5,
      "particle": "minecraft:electric_spark_particle"
    },
    "secondary": {
      "type": "leap",
      "label": "Hurdle",
      "cooldown": 6,
      "force": 1.6,
      "up": 1.2
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "pillager": 20
      },
      "items": {
        "gold_ingot": 8
      }
    }
  },
  {
    "id": "mudlark",
    "name": "Mudlark",
    "tagline": "A river scavenger who always finds a way out",
    "colors": [
      "#6b4f2a",
      "#a89060",
      "#4fb0a5"
    ],
    "emblem": "wave",
    "mask": "open",
    "passives": [
      [
        "water_breathing",
        0
      ],
      [
        "speed",
        1
      ]
    ],
    "primary": {
      "type": "wave",
      "label": "Silt Surge",
      "cooldown": 7,
      "damage": 5,
      "radius": 8,
      "push": 2.4,
      "particle": "minecraft:villager_happy"
    },
    "secondary": {
      "type": "vanish",
      "label": "Murk",
      "cooldown": 20,
      "duration": 10
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "husk": 20
      },
      "items": {
        "lapis_lazuli": 24
      }
    }
  },
  {
    "id": "sparrow",
    "name": "Sgt. Sparrow",
    "tagline": "Retired scout, unretired knees",
    "colors": [
      "#556b2f",
      "#c2b280",
      "#ffd166"
    ],
    "emblem": "wing",
    "mask": "domino",
    "passives": [
      [
        "jump_boost",
        1
      ],
      [
        "night_vision",
        0
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Flare Shot",
      "cooldown": 3,
      "damage": 7,
      "range": 28,
      "particle": "minecraft:basic_flame_particle",
      "fire": 3
    },
    "secondary": {
      "type": "leap",
      "label": "Scout Hop",
      "cooldown": 6,
      "force": 1.6,
      "up": 1.2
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
    "id": "patchwork",
    "name": "Patchwork",
    "tagline": "Stitched together and proud of it",
    "colors": [
      "#7b2d8e",
      "#f4a261",
      "#2a9d8f"
    ],
    "emblem": "ring",
    "mask": "full",
    "passives": [
      [
        "regeneration",
        0
      ]
    ],
    "primary": {
      "type": "drain",
      "label": "Thread Pull",
      "cooldown": 4,
      "damage": 6,
      "range": 18,
      "heal": 4,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "heal",
      "label": "Stitch Up",
      "cooldown": 18,
      "radius": 7
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "skeleton": 20
      },
      "items": {
        "copper_ingot": 48
      }
    }
  },
  {
    "id": "gearfist",
    "name": "Gearfist",
    "tagline": "One mechanical arm, endless warranty claims",
    "colors": [
      "#b87333",
      "#2f2f2f",
      "#ffd700"
    ],
    "emblem": "diamond",
    "mask": "open",
    "passives": [
      [
        "strength",
        1
      ],
      [
        "haste",
        1
      ]
    ],
    "primary": {
      "type": "smash",
      "label": "Gear Slam",
      "cooldown": 7,
      "damage": 10,
      "radius": 6,
      "push": 1.6,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "dash",
      "label": "Piston Rush",
      "cooldown": 3,
      "damage": 8,
      "force": 3.5,
      "particle": "minecraft:electric_spark_particle"
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "spider": 20
      },
      "items": {
        "emerald": 8
      }
    }
  },
  {
    "id": "redline",
    "name": "Redline Rosa",
    "tagline": "An engine tuner with no off switch",
    "colors": [
      "#b80c09",
      "#141301",
      "#f4f4f4"
    ],
    "emblem": "bolt",
    "mask": "open",
    "passives": [
      [
        "speed",
        1
      ],
      [
        "jump_boost",
        1
      ]
    ],
    "primary": {
      "type": "dash",
      "label": "Hard Shift",
      "cooldown": 3,
      "damage": 8,
      "force": 3.5,
      "particle": "minecraft:electric_spark_particle"
    },
    "secondary": {
      "type": "frenzy",
      "label": "Redline",
      "cooldown": 30,
      "duration": 12
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "zombie": 25
      },
      "items": {
        "iron_ingot": 32
      }
    }
  },
  {
    "id": "geysergus",
    "name": "Geyser Gus",
    "tagline": "A plumber who found something under the town",
    "colors": [
      "#1d7874",
      "#ee964b",
      "#f4f1de"
    ],
    "emblem": "wave",
    "mask": "open",
    "passives": [
      [
        "water_breathing",
        0
      ],
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "launch",
      "label": "Geyser",
      "cooldown": 10,
      "damage": 5,
      "radius": 7,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "heal",
      "label": "Warm Spring",
      "cooldown": 18,
      "radius": 7
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "skeleton": 25
      },
      "items": {
        "copper_ingot": 64
      }
    }
  },
  {
    "id": "hookline",
    "name": "Hookline Harper",
    "tagline": "Trawler hand with a very long reach",
    "colors": [
      "#264653",
      "#e9c46a",
      "#f4a261"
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
      "type": "yank",
      "label": "Reel In",
      "cooldown": 4,
      "damage": 5,
      "range": 24,
      "particle": "minecraft:villager_happy"
    },
    "secondary": {
      "type": "bolt",
      "label": "Gaff Throw",
      "cooldown": 3,
      "damage": 9,
      "range": 28,
      "particle": "minecraft:critical_hit_emitter"
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "spider": 25
      },
      "items": {
        "emerald": 12
      }
    }
  },
  {
    "id": "catapult",
    "name": "Catapult Cass",
    "tagline": "Siege engineering as a hobby",
    "colors": [
      "#7f5539",
      "#b08968",
      "#ede0d4"
    ],
    "emblem": "diamond",
    "mask": "open",
    "passives": [
      [
        "strength",
        1
      ],
      [
        "jump_boost",
        1
      ]
    ],
    "primary": {
      "type": "launch",
      "label": "Seesaw",
      "cooldown": 10,
      "damage": 5,
      "radius": 7,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "leap",
      "label": "Self Launch",
      "cooldown": 6,
      "force": 1.6,
      "up": 1.2
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "husk": 25
      },
      "items": {
        "gold_ingot": 12
      }
    }
  },
  {
    "id": "pinball",
    "name": "Pinball Priya",
    "tagline": "Bounces first, aims later",
    "colors": [
      "#7209b7",
      "#4cc9f0",
      "#f72585"
    ],
    "emblem": "star",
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
      "type": "dash",
      "label": "Ricochet Run",
      "cooldown": 3,
      "damage": 8,
      "force": 3.5,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "swap",
      "label": "Flipper",
      "cooldown": 6,
      "range": 32
    },
    "unlock": {
      "tier": "Rookie",
      "kills": {
        "zombie": 25
      },
      "items": {
        "iron_ingot": 32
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
        "magma": 32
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
    "id": "threadrunner",
    "name": "Threadrunner",
    "tagline": "A courier who swings between rooftops on her own silk cord",
    "colors": [
      "#0f7c80",
      "#f28c28",
      "#ffffff"
    ],
    "emblem": "bolt",
    "mask": "full",
    "passives": [
      [
        "jump_boost",
        1
      ],
      [
        "strength",
        1
      ],
      [
        "slow_falling",
        0
      ]
    ],
    "primary": {
      "type": "swing",
      "label": "Cord Swing",
      "cooldown": 0.5
    },
    "secondary": {
      "type": "freeze",
      "label": "Tangle Line",
      "cooldown": 12,
      "damage": 3,
      "radius": 8,
      "duration": 5,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "creeper": 35
      },
      "items": {
        "redstone_block": 12
      }
    },
    "climb": true
  },
  {
    "id": "lanternfox",
    "name": "Lanternfox",
    "tagline": "A fox spirit living a very busy human life",
    "colors": [
      "#f2f0ea",
      "#d9531e",
      "#7fe0ff"
    ],
    "emblem": "flame",
    "mask": "domino",
    "passives": [
      [
        "speed",
        1
      ],
      [
        "jump_boost",
        1
      ],
      [
        "night_vision",
        0
      ]
    ],
    "primary": {
      "type": "dash",
      "label": "Fox Pounce",
      "cooldown": 3,
      "damage": 9,
      "force": 3.5,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "vanish",
      "label": "Fox Trick",
      "cooldown": 20,
      "duration": 10
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "drowned": 35
      },
      "items": {
        "prismarine_crystals": 24
      }
    }
  },
  {
    "id": "mistral",
    "name": "Mistral",
    "tagline": "A kite maker who commands the wind",
    "colors": [
      "#a8dadc",
      "#457b9d",
      "#f1faee"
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
      "type": "wave",
      "label": "Gale Push",
      "cooldown": 7,
      "damage": 5,
      "radius": 8,
      "push": 2.4,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "flight",
      "label": "Wind Ride",
      "cooldown": 1
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "stray": 35
      },
      "items": {
        "amethyst_shard": 32
      }
    }
  },
  {
    "id": "howler",
    "name": "Howler Hale",
    "tagline": "A radio host with a dangerous voice",
    "colors": [
      "#d62828",
      "#003049",
      "#fcbf49"
    ],
    "emblem": "star",
    "mask": "open",
    "passives": [
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "wave",
      "label": "Sonic Shout",
      "cooldown": 7,
      "damage": 5,
      "radius": 8,
      "push": 2.4,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "bolt",
      "label": "Feedback",
      "cooldown": 3,
      "damage": 9,
      "range": 28,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "witch": 35
      },
      "items": {
        "glowstone": 32
      }
    }
  },
  {
    "id": "obsidia",
    "name": "Obsidia",
    "tagline": "Volcanic glass made person",
    "colors": [
      "#14121f",
      "#6d28d9",
      "#f97316"
    ],
    "emblem": "diamond",
    "mask": "full",
    "passives": [
      [
        "fire_resistance",
        0
      ],
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Glass Shard",
      "cooldown": 3,
      "damage": 10,
      "range": 28,
      "particle": "minecraft:basic_flame_particle"
    },
    "secondary": {
      "type": "smash",
      "label": "Eruption",
      "cooldown": 7,
      "damage": 11,
      "radius": 6,
      "push": 1.6,
      "particle": "minecraft:basic_flame_particle"
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "blaze": 35
      },
      "items": {
        "blaze_rod": 16
      }
    }
  },
  {
    "id": "pearlguard",
    "name": "Pearl Guard",
    "tagline": "Bodyguard of the reef court",
    "colors": [
      "#f8edeb",
      "#2ec4b6",
      "#ff9f9f"
    ],
    "emblem": "wave",
    "mask": "domino",
    "passives": [
      [
        "water_breathing",
        0
      ],
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "shield",
      "label": "Shell Wall",
      "cooldown": 25,
      "duration": 10
    },
    "secondary": {
      "type": "wave",
      "label": "Breaker",
      "cooldown": 7,
      "damage": 5,
      "radius": 8,
      "push": 2.4,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "phantom": 35
      },
      "items": {
        "phantom_membrane": 12
      }
    }
  },
  {
    "id": "hexley",
    "name": "Hexley",
    "tagline": "A librarian who read the forbidden shelf",
    "colors": [
      "#240046",
      "#c77dff",
      "#ffea00"
    ],
    "emblem": "star",
    "mask": "domino",
    "passives": [
      [
        "night_vision",
        0
      ]
    ],
    "primary": {
      "type": "levitate",
      "label": "Unbind",
      "cooldown": 10,
      "radius": 8,
      "duration": 4,
      "damage": 2,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "bolt",
      "label": "Hex Mark",
      "cooldown": 3,
      "damage": 10,
      "range": 28,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "creeper": 35
      },
      "items": {
        "redstone_block": 12
      }
    }
  },
  {
    "id": "swarmkeeper",
    "name": "Swarmkeeper",
    "tagline": "Speaks softly to wolves and strays",
    "colors": [
      "#5f4b32",
      "#d4a373",
      "#e9edc9"
    ],
    "emblem": "leaf",
    "mask": "open",
    "passives": [
      [
        "regeneration",
        0
      ],
      [
        "night_vision",
        0
      ]
    ],
    "primary": {
      "type": "summon",
      "label": "Wild Call",
      "cooldown": 60,
      "mob": "minecraft:wolf",
      "count": 4,
      "duration": 30,
      "tame": true
    },
    "secondary": {
      "type": "heal",
      "label": "Pack Bond",
      "cooldown": 18,
      "radius": 7
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "drowned": 35
      },
      "items": {
        "prismarine_crystals": 24
      }
    }
  },
  {
    "id": "quickdraw",
    "name": "Quickdraw Vega",
    "tagline": "Never misses, rarely apologises",
    "colors": [
      "#7f1d1d",
      "#d6ccc2",
      "#111111"
    ],
    "emblem": "ring",
    "mask": "domino",
    "passives": [
      [
        "speed",
        1
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Trick Shot",
      "cooldown": 3,
      "damage": 11,
      "range": 28,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "blink",
      "label": "Sidestep",
      "cooldown": 4,
      "range": 20
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "stray": 35
      },
      "items": {
        "amethyst_shard": 32
      }
    }
  },
  {
    "id": "mirrorjack",
    "name": "Mirrorjack",
    "tagline": "Which one is the real one?",
    "colors": [
      "#c0c0c0",
      "#4361ee",
      "#f72585"
    ],
    "emblem": "diamond",
    "mask": "full",
    "passives": [
      [
        "speed",
        1
      ],
      [
        "night_vision",
        0
      ]
    ],
    "primary": {
      "type": "blink",
      "label": "Mirror Step",
      "cooldown": 4,
      "range": 20
    },
    "secondary": {
      "type": "vanish",
      "label": "Refraction",
      "cooldown": 20,
      "duration": 10
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "witch": 35
      },
      "items": {
        "glowstone": 32
      }
    }
  },
  {
    "id": "magnetta",
    "name": "Magnetta",
    "tagline": "Everything metal loves her",
    "colors": [
      "#800f2f",
      "#adb5bd",
      "#ff4d6d"
    ],
    "emblem": "ring",
    "mask": "domino",
    "passives": [
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "vortex",
      "label": "Draw In",
      "cooldown": 12,
      "radius": 11,
      "damage": 6,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "wave",
      "label": "Repel",
      "cooldown": 7,
      "damage": 5,
      "radius": 8,
      "push": 2.4,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "blaze": 35
      },
      "items": {
        "blaze_rod": 16
      }
    }
  },
  {
    "id": "hailmary",
    "name": "Hailstorm Hettie",
    "tagline": "Brings her own weather to arguments",
    "colors": [
      "#2b6a8f",
      "#d6f4ff",
      "#6fd3ff"
    ],
    "emblem": "star",
    "mask": "domino",
    "passives": [
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "meteor",
      "label": "Hail Drop",
      "cooldown": 9,
      "damage": 12,
      "radius": 5,
      "range": 40,
      "fire": 0,
      "particle": "minecraft:snowflake_particle"
    },
    "secondary": {
      "type": "shield",
      "label": "Frost Coat",
      "cooldown": 25,
      "duration": 10
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "creeper": 40
      },
      "items": {
        "redstone_block": 16
      }
    }
  },
  {
    "id": "chainmo",
    "name": "Chainbreaker Mo",
    "tagline": "Escaped every lock, then kept the chains",
    "colors": [
      "#3b3b3f",
      "#c98b3b",
      "#e8e4da"
    ],
    "emblem": "ring",
    "mask": "open",
    "passives": [
      [
        "strength",
        1
      ],
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "yank",
      "label": "Chain Haul",
      "cooldown": 4,
      "damage": 5,
      "range": 24,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "smash",
      "label": "Link Slam",
      "cooldown": 7,
      "damage": 10,
      "radius": 6,
      "push": 1.6,
      "particle": "minecraft:critical_hit_emitter"
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "drowned": 40
      },
      "items": {
        "prismarine_crystals": 32
      }
    }
  },
  {
    "id": "switchback",
    "name": "Switchback",
    "tagline": "Never where you left them",
    "colors": [
      "#0f4c3a",
      "#f2c14e",
      "#f78154"
    ],
    "emblem": "wing",
    "mask": "domino",
    "passives": [
      [
        "speed",
        1
      ]
    ],
    "primary": {
      "type": "swap",
      "label": "Trade Places",
      "cooldown": 6,
      "range": 32
    },
    "secondary": {
      "type": "dash",
      "label": "Cut Corner",
      "cooldown": 3,
      "damage": 8,
      "force": 3.5,
      "particle": "minecraft:electric_spark_particle"
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "witch": 40
      },
      "items": {
        "glowstone": 48
      }
    }
  },
  {
    "id": "starling",
    "name": "Starling",
    "tagline": "Moves like a whole flock",
    "colors": [
      "#2e294e",
      "#1b998b",
      "#f46036"
    ],
    "emblem": "wing",
    "mask": "domino",
    "passives": [
      [
        "speed",
        1
      ],
      [
        "slow_falling",
        0
      ]
    ],
    "primary": {
      "type": "barrage",
      "label": "Flock Strike",
      "cooldown": 8,
      "damage": 7,
      "radius": 14,
      "targets": 5,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "blink",
      "label": "Murmuration",
      "cooldown": 4,
      "range": 22
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "blaze": 40
      },
      "items": {
        "blaze_rod": 20
      }
    }
  },
  {
    "id": "rumble",
    "name": "Rumble Rafferty",
    "tagline": "A drummer you feel in your teeth",
    "colors": [
      "#6a040f",
      "#faa307",
      "#ffffff"
    ],
    "emblem": "ring",
    "mask": "open",
    "passives": [
      [
        "strength",
        1
      ]
    ],
    "primary": {
      "type": "launch",
      "label": "Downbeat",
      "cooldown": 10,
      "damage": 5,
      "radius": 7,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "frenzy",
      "label": "Drum Roll",
      "cooldown": 30,
      "duration": 12
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "stray": 40
      },
      "items": {
        "amethyst_shard": 48
      }
    }
  },
  {
    "id": "magpie",
    "name": "Magpie",
    "tagline": "If it shines, it is already gone",
    "colors": [
      "#111111",
      "#f8f9fa",
      "#00b4d8"
    ],
    "emblem": "diamond",
    "mask": "domino",
    "passives": [
      [
        "speed",
        1
      ],
      [
        "night_vision",
        0
      ]
    ],
    "primary": {
      "type": "yank",
      "label": "Snatch",
      "cooldown": 4,
      "damage": 5,
      "range": 24,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "swap",
      "label": "Sleight",
      "cooldown": 6,
      "range": 32
    },
    "unlock": {
      "tier": "Veteran",
      "kills": {
        "creeper": 40
      },
      "items": {
        "redstone_block": 16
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
    "id": "anviladisa",
    "name": "Anvil Adisa",
    "tagline": "A boxing coach whom nothing has managed to hurt",
    "colors": [
      "#5a3a22",
      "#d9a441",
      "#f4f1ea"
    ],
    "emblem": "diamond",
    "mask": "open",
    "passives": [
      [
        "resistance",
        1
      ],
      [
        "strength",
        1
      ],
      [
        "regeneration",
        0
      ]
    ],
    "primary": {
      "type": "smash",
      "label": "Haymaker",
      "cooldown": 7,
      "damage": 14,
      "radius": 6,
      "push": 1.6,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "shield",
      "label": "Stand Firm",
      "cooldown": 25,
      "duration": 10
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "enderman": 50
      },
      "items": {
        "diamond_block": 3
      }
    }
  },
  {
    "id": "razorpelt",
    "name": "Razorpelt",
    "tagline": "Claws out, patience gone",
    "colors": [
      "#e9c46a",
      "#264653",
      "#e76f51"
    ],
    "emblem": "leaf",
    "mask": "domino",
    "passives": [
      [
        "strength",
        1
      ],
      [
        "regeneration",
        0
      ],
      [
        "speed",
        1
      ]
    ],
    "primary": {
      "type": "dash",
      "label": "Claw Rush",
      "cooldown": 3,
      "damage": 12,
      "force": 3.5,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "leap",
      "label": "Predator Leap",
      "cooldown": 6,
      "force": 1.6,
      "up": 1.2
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "wither_skeleton": 50
      },
      "items": {
        "obsidian": 48
      }
    }
  },
  {
    "id": "colossa",
    "name": "Colossa",
    "tagline": "Small town, very big woman",
    "colors": [
      "#1d3557",
      "#e63946",
      "#f1faee"
    ],
    "emblem": "sun",
    "mask": "open",
    "passives": [
      [
        "strength",
        1
      ],
      [
        "resistance",
        1
      ],
      [
        "jump_boost",
        1
      ]
    ],
    "primary": {
      "type": "smash",
      "label": "Giant Stomp",
      "cooldown": 7,
      "damage": 14,
      "radius": 6,
      "push": 1.6,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "leap",
      "label": "Long Stride",
      "cooldown": 6,
      "force": 1.6,
      "up": 1.2
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "vindicator": 50
      },
      "items": {
        "emerald_block": 16
      }
    }
  },
  {
    "id": "voidchild",
    "name": "Voidchild",
    "tagline": "Came back from the End a little different",
    "colors": [
      "#10002b",
      "#5a189a",
      "#80ffdb"
    ],
    "emblem": "ring",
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
      "type": "blink",
      "label": "Void Step",
      "cooldown": 4,
      "range": 20
    },
    "secondary": {
      "type": "vortex",
      "label": "Singularity",
      "cooldown": 12,
      "radius": 11,
      "damage": 6,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "ghast": 50
      },
      "items": {
        "ghast_tear": 6
      }
    }
  },
  {
    "id": "tempest",
    "name": "Tempest Twin",
    "tagline": "Half of a storm, looking for the other half",
    "colors": [
      "#023047",
      "#219ebc",
      "#ffb703"
    ],
    "emblem": "bolt",
    "mask": "open",
    "passives": [
      [
        "speed",
        1
      ],
      [
        "slow_falling",
        0
      ]
    ],
    "primary": {
      "type": "lightning",
      "label": "Fork Strike",
      "cooldown": 10,
      "range": 36
    },
    "secondary": {
      "type": "flight",
      "label": "Updraft Flight",
      "cooldown": 1
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "piglin_brute": 8
      },
      "items": {
        "gold_block": 16
      }
    }
  },
  {
    "id": "pyrrha",
    "name": "Pyrrha Prime",
    "tagline": "A test pilot in a suit that burns",
    "colors": [
      "#d00000",
      "#ffba08",
      "#370617"
    ],
    "emblem": "flame",
    "mask": "full",
    "passives": [
      [
        "fire_resistance",
        0
      ],
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Thruster Blast",
      "cooldown": 3,
      "damage": 12,
      "range": 28,
      "particle": "minecraft:basic_flame_particle",
      "fire": 4
    },
    "secondary": {
      "type": "flight",
      "label": "Burner Flight",
      "cooldown": 1
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "shulker": 50
      },
      "items": {
        "shulker_shell": 6
      }
    }
  },
  {
    "id": "rimewright",
    "name": "Rimewright",
    "tagline": "Builds palaces of ice, then fights in them",
    "colors": [
      "#caf0f8",
      "#0077b6",
      "#ffffff"
    ],
    "emblem": "star",
    "mask": "domino",
    "passives": [
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "freeze",
      "label": "Flash Freeze",
      "cooldown": 12,
      "damage": 3,
      "radius": 8,
      "duration": 5,
      "particle": "minecraft:snowflake_particle"
    },
    "secondary": {
      "type": "bolt",
      "label": "Icicle",
      "cooldown": 3,
      "damage": 10,
      "range": 28,
      "particle": "minecraft:snowflake_particle",
      "slow": 4
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "enderman": 50
      },
      "items": {
        "diamond_block": 3
      }
    }
  },
  {
    "id": "gravewalker",
    "name": "Gravewalker",
    "tagline": "Night shift at the cemetery got strange",
    "colors": [
      "#2b2d42",
      "#8d99ae",
      "#80ed99"
    ],
    "emblem": "ring",
    "mask": "full",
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
      "label": "Last Breath",
      "cooldown": 4,
      "damage": 6,
      "range": 18,
      "heal": 4,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "vanish",
      "label": "Fade",
      "cooldown": 20,
      "duration": 10
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "wither_skeleton": 50
      },
      "items": {
        "obsidian": 48
      }
    }
  },
  {
    "id": "psalm",
    "name": "Psalm",
    "tagline": "Her thoughts have weight",
    "colors": [
      "#ffafcc",
      "#5e548e",
      "#ffffff"
    ],
    "emblem": "sun",
    "mask": "open",
    "passives": [
      [
        "slow_falling",
        0
      ]
    ],
    "primary": {
      "type": "levitate",
      "label": "Mind Lift",
      "cooldown": 10,
      "radius": 8,
      "duration": 4,
      "damage": 2,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "wave",
      "label": "Mind Push",
      "cooldown": 7,
      "damage": 5,
      "radius": 8,
      "push": 2.4,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "vindicator": 50
      },
      "items": {
        "emerald_block": 16
      }
    }
  },
  {
    "id": "warforge",
    "name": "Warforge",
    "tagline": "An old soldier in older armour",
    "colors": [
      "#495057",
      "#bc6c25",
      "#dee2e6"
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
      "type": "smash",
      "label": "Hammerfall",
      "cooldown": 7,
      "damage": 13,
      "radius": 6,
      "push": 1.6,
      "particle": "minecraft:critical_hit_emitter"
    },
    "secondary": {
      "type": "summon",
      "label": "Forge Sentry",
      "cooldown": 60,
      "mob": "minecraft:iron_golem",
      "count": 1,
      "duration": 30
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "ghast": 50
      },
      "items": {
        "ghast_tear": 6
      }
    }
  },
  {
    "id": "zephyrking",
    "name": "Zephyr King",
    "tagline": "Rules a kingdom nobody can find",
    "colors": [
      "#e0fbfc",
      "#3d5a80",
      "#ee6c4d"
    ],
    "emblem": "wing",
    "mask": "domino",
    "passives": [
      [
        "slow_falling",
        0
      ],
      [
        "speed",
        1
      ]
    ],
    "primary": {
      "type": "vortex",
      "label": "Cyclone",
      "cooldown": 12,
      "radius": 11,
      "damage": 6,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "flight",
      "label": "Sky Throne",
      "cooldown": 1
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "piglin_brute": 8
      },
      "items": {
        "gold_block": 16
      }
    }
  },
  {
    "id": "skyfall",
    "name": "Skyfall Imani",
    "tagline": "She asks the sky for rocks and it obliges",
    "colors": [
      "#1b1f3b",
      "#ff7b00",
      "#ffe8a3"
    ],
    "emblem": "star",
    "mask": "full",
    "passives": [
      [
        "fire_resistance",
        0
      ],
      [
        "night_vision",
        0
      ]
    ],
    "primary": {
      "type": "meteor",
      "label": "Falling Star",
      "cooldown": 9,
      "damage": 12,
      "radius": 5,
      "range": 40,
      "fire": 4,
      "particle": "minecraft:basic_flame_particle"
    },
    "secondary": {
      "type": "leap",
      "label": "Launch Off",
      "cooldown": 6,
      "force": 1.6,
      "up": 1.2
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "enderman": 55
      },
      "items": {
        "diamond_block": 5
      }
    }
  },
  {
    "id": "overclock",
    "name": "Overclock Oda",
    "tagline": "Runs her own nervous system too fast",
    "colors": [
      "#101010",
      "#00f5d4",
      "#f15bb5"
    ],
    "emblem": "bolt",
    "mask": "full",
    "passives": [
      [
        "haste",
        1
      ],
      [
        "speed",
        1
      ]
    ],
    "primary": {
      "type": "frenzy",
      "label": "Overclock",
      "cooldown": 30,
      "duration": 12
    },
    "secondary": {
      "type": "barrage",
      "label": "Spark Burst",
      "cooldown": 8,
      "damage": 7,
      "radius": 14,
      "targets": 5,
      "particle": "minecraft:electric_spark_particle"
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "wither_skeleton": 55
      },
      "items": {
        "obsidian": 64
      }
    }
  },
  {
    "id": "thornknight",
    "name": "Thorn Knight",
    "tagline": "Sworn to a garden that no longer exists",
    "colors": [
      "#1b4332",
      "#95d5b2",
      "#d00000"
    ],
    "emblem": "leaf",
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
      "type": "yank",
      "label": "Vine Lash",
      "cooldown": 4,
      "damage": 5,
      "range": 24,
      "particle": "minecraft:villager_happy"
    },
    "secondary": {
      "type": "frenzy",
      "label": "Green Oath",
      "cooldown": 30,
      "duration": 12
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "vindicator": 55
      },
      "items": {
        "emerald_block": 24
      }
    }
  },
  {
    "id": "duchessdusk",
    "name": "Duchess Dusk",
    "tagline": "Hosts parties that end at midnight",
    "colors": [
      "#240046",
      "#ff9e00",
      "#e0aaff"
    ],
    "emblem": "sun",
    "mask": "domino",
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
      "type": "barrage",
      "label": "Last Dance",
      "cooldown": 8,
      "damage": 7,
      "radius": 14,
      "targets": 5,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "swap",
      "label": "Change Partners",
      "cooldown": 6,
      "range": 32
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "ghast": 55
      },
      "items": {
        "ghast_tear": 8
      }
    }
  },
  {
    "id": "boilerplate",
    "name": "Boilerplate",
    "tagline": "A steam suit with someone inside, probably",
    "colors": [
      "#6c584c",
      "#adc178",
      "#dde5b6"
    ],
    "emblem": "ring",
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
      "type": "launch",
      "label": "Pressure Vent",
      "cooldown": 10,
      "damage": 5,
      "radius": 7,
      "particle": "minecraft:basic_flame_particle"
    },
    "secondary": {
      "type": "meteor",
      "label": "Mortar Shot",
      "cooldown": 9,
      "damage": 12,
      "radius": 5,
      "range": 40,
      "fire": 0,
      "particle": "minecraft:critical_hit_emitter"
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "enderman": 55
      },
      "items": {
        "diamond_block": 5
      }
    }
  },
  {
    "id": "auroraking",
    "name": "Aurora Ranger",
    "tagline": "Patrols where the sky glows",
    "colors": [
      "#023e8a",
      "#80ffdb",
      "#ffafcc"
    ],
    "emblem": "star",
    "mask": "open",
    "passives": [
      [
        "night_vision",
        0
      ],
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "barrage",
      "label": "Northern Lights",
      "cooldown": 8,
      "damage": 7,
      "radius": 14,
      "targets": 5,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "flight",
      "label": "Glow Trail",
      "cooldown": 1
    },
    "unlock": {
      "tier": "Elite",
      "kills": {
        "wither_skeleton": 55
      },
      "items": {
        "obsidian": 64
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
        "warden": 1,
        "ah:ironmaw": 1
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
        "ender_dragon": 1,
        "ah:unmaker": 1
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
        "wither": 1,
        "ah:madamestatic": 1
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
        "breeze": 30,
        "ah:frostbaron": 1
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
        "warden": 2,
        "ah:unmaker": 1
      },
      "items": {
        "nether_star": 3,
        "netherite_block": 1
      }
    }
  },
  {
    "id": "eclipsa",
    "name": "Eclipsa",
    "tagline": "Noon and midnight share one body",
    "colors": [
      "#000814",
      "#ffc300",
      "#ffffff"
    ],
    "emblem": "sun",
    "mask": "domino",
    "passives": [
      [
        "night_vision",
        0
      ],
      [
        "strength",
        1
      ],
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "bolt",
      "label": "Corona",
      "cooldown": 3,
      "damage": 16,
      "range": 28,
      "particle": "minecraft:basic_flame_particle",
      "fire": 5
    },
    "secondary": {
      "type": "vortex",
      "label": "Totality",
      "cooldown": 12,
      "radius": 11,
      "damage": 6,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "warden": 2,
        "ah:hollowchoir": 1
      },
      "items": {
        "echo_shard": 12
      }
    }
  },
  {
    "id": "primewarden",
    "name": "Prime Warden",
    "tagline": "Keeper of the deep dark",
    "colors": [
      "#053b44",
      "#0a9396",
      "#94fdff"
    ],
    "emblem": "ring",
    "mask": "full",
    "passives": [
      [
        "resistance",
        1
      ],
      [
        "night_vision",
        0
      ],
      [
        "strength",
        1
      ]
    ],
    "primary": {
      "type": "wave",
      "label": "Sonic Ruin",
      "cooldown": 7,
      "damage": 5,
      "radius": 8,
      "push": 2.4,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "shield",
      "label": "Deep Hide",
      "cooldown": 25,
      "duration": 10
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "wither": 3,
        "ah:ironmaw": 1
      },
      "items": {
        "netherite_ingot": 3
      }
    }
  },
  {
    "id": "novaheart",
    "name": "Novaheart",
    "tagline": "A reactor where her heart used to be",
    "colors": [
      "#ffffff",
      "#ff006e",
      "#3a86ff"
    ],
    "emblem": "star",
    "mask": "open",
    "passives": [
      [
        "fire_resistance",
        0
      ],
      [
        "resistance",
        1
      ],
      [
        "slow_falling",
        0
      ]
    ],
    "primary": {
      "type": "smash",
      "label": "Supernova",
      "cooldown": 7,
      "damage": 18,
      "radius": 6,
      "push": 1.6,
      "particle": "minecraft:large_explosion"
    },
    "secondary": {
      "type": "flight",
      "label": "Star Flight",
      "cooldown": 1
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "ender_dragon": 2,
        "ah:madamestatic": 1
      },
      "items": {
        "nether_star": 2
      }
    }
  },
  {
    "id": "chronarch",
    "name": "Chronarch",
    "tagline": "Has seen how this ends and disagrees",
    "colors": [
      "#463f3a",
      "#e0afa0",
      "#f4f3ee"
    ],
    "emblem": "ring",
    "mask": "full",
    "passives": [
      [
        "resistance",
        1
      ],
      [
        "speed",
        1
      ]
    ],
    "primary": {
      "type": "freeze",
      "label": "Time Stop",
      "cooldown": 12,
      "damage": 3,
      "radius": 8,
      "duration": 5,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "rewind",
      "label": "Undo",
      "cooldown": 18,
      "seconds": 8
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "warden": 2,
        "ah:frostbaron": 1
      },
      "items": {
        "echo_shard": 12
      }
    }
  },
  {
    "id": "worldroot",
    "name": "Worldroot",
    "tagline": "The oldest tree woke up",
    "colors": [
      "#283618",
      "#606c38",
      "#fefae0"
    ],
    "emblem": "leaf",
    "mask": "full",
    "passives": [
      [
        "resistance",
        1
      ],
      [
        "regeneration",
        0
      ],
      [
        "strength",
        1
      ]
    ],
    "primary": {
      "type": "smash",
      "label": "Root Quake",
      "cooldown": 7,
      "damage": 15,
      "radius": 6,
      "push": 1.6,
      "particle": "minecraft:villager_happy"
    },
    "secondary": {
      "type": "heal",
      "label": "Bloom",
      "cooldown": 18,
      "radius": 7
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "wither": 3,
        "ah:hollowchoir": 1
      },
      "items": {
        "netherite_ingot": 3
      }
    }
  },
  {
    "id": "riftqueen",
    "name": "Rift Queen",
    "tagline": "Doors open wherever she points",
    "colors": [
      "#3c096c",
      "#ff9e00",
      "#e0aaff"
    ],
    "emblem": "diamond",
    "mask": "domino",
    "passives": [
      [
        "slow_falling",
        0
      ],
      [
        "night_vision",
        0
      ],
      [
        "resistance",
        1
      ]
    ],
    "primary": {
      "type": "blink",
      "label": "Rift",
      "cooldown": 4,
      "range": 20
    },
    "secondary": {
      "type": "levitate",
      "label": "Unmake Gravity",
      "cooldown": 10,
      "radius": 8,
      "duration": 4,
      "damage": 2,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "ender_dragon": 2,
        "ah:unmaker": 1
      },
      "items": {
        "nether_star": 2
      }
    }
  },
  {
    "id": "cometkeeper",
    "name": "Comet Keeper",
    "tagline": "Tends a small comet like a pet",
    "colors": [
      "#14213d",
      "#fca311",
      "#e5e5e5"
    ],
    "emblem": "sun",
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
      "type": "meteor",
      "label": "Comet Fall",
      "cooldown": 9,
      "damage": 12,
      "radius": 5,
      "range": 40,
      "fire": 6,
      "particle": "minecraft:endrod"
    },
    "secondary": {
      "type": "flight",
      "label": "Tail Ride",
      "cooldown": 1
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "ah:mothermire": 1
      },
      "items": {
        "netherite_ingot": 3
      }
    }
  },
  {
    "id": "cataclysm",
    "name": "Cataclysm Kid",
    "tagline": "Twelve years old and extremely grounded",
    "colors": [
      "#370617",
      "#dc2f02",
      "#ffba08"
    ],
    "emblem": "flame",
    "mask": "open",
    "passives": [
      [
        "fire_resistance",
        0
      ],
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
      "type": "meteor",
      "label": "Doomfall",
      "cooldown": 9,
      "damage": 12,
      "radius": 5,
      "range": 40,
      "fire": 8,
      "particle": "minecraft:basic_flame_particle"
    },
    "secondary": {
      "type": "launch",
      "label": "Tantrum",
      "cooldown": 10,
      "damage": 5,
      "radius": 7,
      "particle": "minecraft:basic_flame_particle"
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "ah:cindercolossus": 1
      },
      "items": {
        "nether_star": 2
      }
    }
  },
  {
    "id": "paradox",
    "name": "Paradox",
    "tagline": "Met themselves once and did not get along",
    "colors": [
      "#f8f9fa",
      "#212529",
      "#7b2cbf"
    ],
    "emblem": "ring",
    "mask": "full",
    "passives": [
      [
        "resistance",
        1
      ],
      [
        "speed",
        1
      ],
      [
        "regeneration",
        0
      ]
    ],
    "primary": {
      "type": "swap",
      "label": "Cause and Effect",
      "cooldown": 6,
      "range": 32
    },
    "secondary": {
      "type": "barrage",
      "label": "Every Timeline",
      "cooldown": 8,
      "damage": 7,
      "radius": 14,
      "targets": 5,
      "particle": "minecraft:endrod"
    },
    "unlock": {
      "tier": "Legend",
      "kills": {
        "ah:clockworkjudge": 1
      },
      "items": {
        "echo_shard": 16
      }
    }
  }
];
