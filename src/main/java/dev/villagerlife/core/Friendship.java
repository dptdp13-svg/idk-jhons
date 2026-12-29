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
    private long lastGiftDay;

    public Friendship() {
        this(0, NEVER, NEVER);
    }

    public Friendship(int score, long lastChatDay, long lastGiftDay) {
        this.score = clamp(score);
        this.lastChatDay = lastChatDay;
        this.lastGiftDay = lastGiftDay;
    }

    /** Only the first chat of each Minecraft day raises the score. Returns the points gained. */
    public int chat(long day) {
        if (day == lastChatDay) {
            return 0;
        }
        lastChatDay = day;
        return change(GameCalendar.isFestival(day) ? CHAT_GAIN * 2 : CHAT_GAIN);
    }

    public boolean canGift(long day) {
        return day != lastGiftDay;
    }

    /** One gift counts per day. Returns the change. */
    public int gift(long day, int points) {
        if (!canGift(day)) {
            return 0;
        }
        lastGiftDay = day;
        return change(points);
    }

    /** Returns the (negative or zero) change. */
    public int hurt() {
        return change(-HURT_LOSS);
    }

    /** Returns how much the score actually moved. */
    public int change(int points) {
        int before = score;
        score = clamp(score + points);
        return score - before;
    }

    public int score() {
        return score;
    }

    public long lastChatDay() {
        return lastChatDay;
    }

    public long lastGiftDay() {
        return lastGiftDay;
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
