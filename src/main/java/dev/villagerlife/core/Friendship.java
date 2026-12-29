package dev.villagerlife.core;

/** How one villager feels about one player. Plain Java, so it can be tested without Minecraft. */
public final class Friendship {
    public static final int MIN = -100;
    public static final int MAX = 100;
    public static final int CHAT_GAIN = 2;
    public static final int HURT_LOSS = 10;
    private static final long NEVER = -1;

    private int score;
    private long lastChatDay;

    public Friendship() {
        this(0, NEVER);
    }

    public Friendship(int score, long lastChatDay) {
        this.score = clamp(score);
        this.lastChatDay = lastChatDay;
    }

    /** Only the first chat of each Minecraft day raises the score. Returns the points gained. */
    public int chat(long day) {
        if (day == lastChatDay) {
            return 0;
        }
        lastChatDay = day;
        int before = score;
        score = clamp(score + CHAT_GAIN);
        return score - before;
    }

    /** Returns the (negative or zero) change. */
    public int hurt() {
        int before = score;
        score = clamp(score - HURT_LOSS);
        return score - before;
    }

    public int score() {
        return score;
    }

    public long lastChatDay() {
        return lastChatDay;
    }

    public String tier() {
        if (score <= -40) return "Enemy";
        if (score <= -10) return "Unfriendly";
        if (score < 10) return "Stranger";
        if (score < 40) return "Acquaintance";
        if (score < 70) return "Friend";
        return "Best Friend";
    }

    private static int clamp(int value) {
        return Math.max(MIN, Math.min(MAX, value));
    }
}
