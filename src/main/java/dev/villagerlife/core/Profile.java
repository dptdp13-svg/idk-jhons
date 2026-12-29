package dev.villagerlife.core;

import java.util.List;
import java.util.UUID;

/** Personality and tastes, fixed for life by the villager's id. */
public record Profile(String personality, String hello, String loves, String likes, String dislikes) {
    public enum Reaction {
        LOVE(10), LIKE(5), NEUTRAL(1), DISLIKE(-5);

        public final int points;

        Reaction(int points) {
            this.points = points;
        }
    }

    private static final String[][] PERSONALITIES = {
            {"Cheerful", "What a lovely day to see you!"},
            {"Grumpy", "Hmph. You again."},
            {"Shy", "Oh! Um... hi."},
            {"Bold", "Ha! Come to see the best in the village?"},
            {"Dreamy", "Sorry, I was watching the clouds."},
            {"Crude", "Well bugger me, look what crawled in."},
            {"Flirty", "Well, hello there, handsome trouble."},
            {"Boozy", "Pull up a stool. It's always time for a drink."}};
    private static final List<String> LOVED = List.of("diamond", "cake", "golden_apple", "amethyst_shard",
            "honey_bottle", "pumpkin_pie");
    private static final List<String> LIKED = List.of("bread", "apple", "cookie", "poppy", "cooked_beef",
            "sweet_berries", "book");
    private static final List<String> DISLIKED = List.of("rotten_flesh", "spider_eye", "dirt",
            "poisonous_potato", "bone", "gravel");

    public static Profile of(UUID id) {
        long bits = id.getMostSignificantBits() ^ id.getLeastSignificantBits();
        String[] p = PERSONALITIES[pick(bits, 0, PERSONALITIES.length)];
        return new Profile(p[0], p[1], "minecraft:" + LOVED.get(pick(bits, 8, LOVED.size())),
                "minecraft:" + LIKED.get(pick(bits, 16, LIKED.size())),
                "minecraft:" + DISLIKED.get(pick(bits, 24, DISLIKED.size())));
    }

    private static int pick(long bits, int shift, int size) {
        return Math.floorMod((int) (bits >>> shift), size);
    }

    public Reaction reactionTo(String itemId) {
        if (itemId.equals(loves)) return Reaction.LOVE;
        if (itemId.equals(likes)) return Reaction.LIKE;
        if (itemId.equals(dislikes) || DISLIKED.contains(itemId.replace("minecraft:", ""))) return Reaction.DISLIKE;
        return Reaction.NEUTRAL;
    }
}
