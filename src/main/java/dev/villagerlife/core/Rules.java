package dev.villagerlife.core;

public final class Rules {
    public static final int PROPOSE_AT = 70;
    public static final int BREAKUP_BELOW = 10;
    public static final int QUEST_AT = 40;
    public static final int WAGE = 6;
    public static final int BILL = 8;
    public static final int BILL_EVERY = 7;

    private Rules() {
    }

    /** Positive raises prices, negative is a discount. */
    public static double priceChange(int score, boolean married, boolean owesBills) {
        double change = 0;
        if (married) change = -0.4;
        else if (score >= 70) change = -0.3;
        else if (score >= 40) change = -0.15;
        else if (score <= -40) change = 0.5;
        else if (score <= -10) change = 0.2;
        return owesBills ? change + 0.1 : change;
    }

    /** Daily work needed to get paid, or 0 for an unknown job. */
    public static int jobTarget(String job) {
        return switch (job) {
            case "farmer" -> 16;
            case "miner" -> 10;
            case "lumberjack" -> 20;
            case "guard" -> 6;
            default -> 0;
        };
    }
}
