package dev.villagerlife.core;

import java.util.UUID;

public final class GameCalendar {
    public static final int FESTIVAL_EVERY = 10;
    public static final int YEAR = 30;

    private GameCalendar() {
    }

    public static boolean isFestival(long day) {
        return day > 0 && day % FESTIVAL_EVERY == 0;
    }

    public static long daysToFestival(long day) {
        return FESTIVAL_EVERY - day % FESTIVAL_EVERY;
    }

    public static int birthday(UUID id) {
        return Math.floorMod(id.hashCode() / 31, YEAR);
    }

    public static boolean isBirthday(UUID id, long day) {
        return Math.floorMod(day, (long) YEAR) == birthday(id);
    }

    public static long daysToBirthday(UUID id, long day) {
        return Math.floorMod(birthday(id) - day, (long) YEAR);
    }
}
