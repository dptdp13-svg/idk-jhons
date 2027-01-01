"""Extra model pieces that give each villain its own silhouette.

Each part is (bone, x, y, z, width, height, depth, colour). Model units: the head spans y 24-32,
the torso y 12-24, arms x 4-8 either side, and the face points towards -z.
Colour is "p" (primary), "s" (secondary), "a" (accent) or a hex value.
"""

def pair(bone, x, y, z, w, h, d, c):
    """A part and its mirror image; `bone` names the right-hand side (negative x)."""
    other = bone.replace("right", "left")
    return [(bone, x, y, z, w, h, d, c), (other, -x - w, y, z, w, h, d, c)]

PARTS = {
    "ironmaw": [("head", -5, 22, -6, 10, 3, 4, "s"), ("head", -4, 25, -5, 1, 2, 1, "#e8e4da"), ("head", 3, 25, -5, 1, 2, 1, "#e8e4da"),
                *pair("rightArm", -11, 20, -3, 6, 6, 6, "p"), *pair("rightArm", -9, 11, -3, 6, 5, 6, "s"),
                ("body", -4, 16, 2, 3, 14, 3, "s"), ("body", 1, 16, 2, 3, 14, 3, "s"),
                ("body", -4, 30, 2, 3, 1, 3, "a"), ("body", 1, 30, 2, 3, 1, 3, "a")],
    "madamestatic": [("head", -3, 32, -1, 1, 9, 1, "#b87333"), ("head", 2, 32, -1, 1, 9, 1, "#b87333"),
                     ("head", -4, 41, -2, 3, 3, 3, "a"), ("head", 1, 41, -2, 3, 3, 3, "a"), ("head", -5, 30, -5, 10, 3, 1, "s"),
                     *pair("rightArm", -9, 23, -3, 6, 1, 6, "#b87333"), *pair("rightArm", -9, 25, -3, 6, 1, 6, "s"),
                     ("body", -5, 2, 2, 10, 20, 1, "p")],
    "frostbaron": [("head", -4, 32, -4, 2, 5, 2, "p"), ("head", -1, 32, -4, 2, 8, 2, "a"), ("head", 2, 32, -4, 2, 5, 2, "p"),
                   ("head", -4, 32, 2, 2, 4, 2, "p"), ("head", 2, 32, 2, 2, 4, 2, "p"), ("head", -3, 19, -5, 6, 6, 1, "#ffffff"),
                   *pair("rightArm", -10, 22, -2, 4, 4, 4, "a"), *pair("rightArm", -11, 26, -1, 2, 5, 2, "p"),
                   ("body", -7, 1, 2, 14, 23, 1, "s")],
    "hollowchoir": [("head", -13, 29, -2, 5, 5, 5, "#d8d8c8"), ("head", 8, 29, -2, 5, 5, 5, "#d8d8c8"), ("head", -3, 36, -2, 5, 5, 5, "#d8d8c8"),
                    ("head", -5, 31, -5, 10, 2, 10, "p"), ("body", -6, 0, -3, 12, 12, 6, "p"), ("body", -5, 18, -3, 10, 2, 1, "a")],
    "mothermire": [("head", -7, 30, -1, 3, 2, 2, "#5a4028"), ("head", -9, 31, -1, 2, 7, 2, "#5a4028"), ("head", 4, 30, -1, 3, 2, 2, "#5a4028"),
                   ("head", 7, 31, -1, 2, 9, 2, "#5a4028"), ("head", -11, 35, -1, 2, 2, 2, "#5a4028"), ("head", 9, 36, -1, 3, 2, 2, "#5a4028"),
                   ("body", -6, 18, 2, 12, 9, 6, "p"), ("body", -5, 20, -3, 10, 5, 1, "a"), ("body", -6, 2, -3, 12, 11, 6, "s"),
                   *pair("rightArm", -9, 8, -3, 6, 4, 6, "#5a4028")],
    "captainbrine": [("head", -6, 31, -6, 12, 2, 12, "#1a1a22"), ("head", -4, 33, -4, 8, 4, 8, "#1a1a22"), ("head", -1, 34, -5, 2, 2, 1, "#f2f2f2"),
                     ("head", -4, 20, -6, 8, 5, 2, "#3a2a1c"), ("body", -6, 4, 1, 12, 20, 2, "p"),
                     ("rightArm", -7, 7, -1, 2, 5, 2, "#b0b4ba"), ("rightArm", -9, 7, -1, 2, 2, 2, "#b0b4ba"),
                     ("leftArm", 5, 3, -1, 2, 12, 2, "#c8c8d0"), ("leftArm", 3, 13, -2, 6, 1, 4, "a")],
    "cindercolossus": [*pair("rightArm", -13, 20, -4, 8, 8, 8, "p"), *pair("rightArm", -11, 8, -4, 7, 7, 8, "s"),
                       *pair("rightArm", -10, 28, -1, 3, 5, 3, "a"), ("body", -6, 15, 2, 12, 11, 5, "p"),
                       ("body", -1, 26, 3, 2, 6, 2, "a"), ("body", -5, 24, 4, 2, 4, 2, "a"), ("body", 3, 24, 4, 2, 4, 2, "a"),
                       ("body", -3, 15, -3, 6, 6, 1, "a")],
    "dunetyrant": [("head", -6, 22, -2, 2, 11, 6, "p"), ("head", 4, 22, -2, 2, 11, 6, "p"), ("head", -5, 32, -5, 10, 2, 10, "p"),
                   ("head", -1, 34, -5, 2, 4, 2, "a"), ("head", -1, 20, -5, 2, 5, 1, "s"), ("body", -6, 21, -3, 12, 3, 6, "a"),
                   ("body", -5, 5, -3, 10, 7, 1, "s"), ("rightArm", -10, 0, -3, 2, 32, 2, "s"), ("rightArm", -11, 32, -4, 4, 4, 4, "a")],
    "clockworkjudge": [("head", -5, 32, -5, 10, 1, 10, "s"), ("head", -3, 33, -3, 6, 9, 6, "s"), ("head", -4, 35, -4, 8, 1, 8, "a"),
                       ("head", 0, 26, -5, 3, 3, 1, "a"), ("body", -7, 16, 2, 14, 4, 2, "p"), ("body", -2, 11, 2, 4, 14, 2, "p"),
                       ("body", -6, 6, -3, 12, 6, 1, "#1a1a22"), ("rightArm", -7, 2, -1, 2, 12, 2, "#6b4a2a"), ("rightArm", -10, 0, -3, 8, 4, 6, "p")],
    "unmaker": [*pair("head", -8, 29, -1, 4, 3, 3, "s"), *pair("head", -10, 30, -1, 3, 8, 3, "s"), *pair("head", -9, 38, -1, 2, 5, 2, "a"),
                ("head", -2, 35, -2, 4, 4, 4, "a"), *pair("rightArm", -11, 22, -3, 7, 4, 6, "s"), *pair("rightArm", -10, 26, -1, 2, 6, 2, "a"),
                ("body", -18, 14, 3, 12, 14, 1, "p"), ("body", 6, 14, 3, 12, 14, 1, "p"),
                ("body", -20, 24, 3, 4, 12, 2, "s"), ("body", 16, 24, 3, 4, 12, 2, "s"), ("body", -3, 14, -3, 6, 6, 1, "a")],
}
