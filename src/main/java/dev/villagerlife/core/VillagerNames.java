package dev.villagerlife.core;

import java.util.List;
import java.util.UUID;

/** Picks a name from the villager's permanent id, so the same villager always has the same name. */
public final class VillagerNames {
    static final List<String> NAMES = List.of(
            "Alder", "Bramble", "Clem", "Dottie", "Edwin", "Fern", "Gus", "Hazel",
            "Ivy", "Jasper", "Kit", "Lottie", "Milo", "Nell", "Otto", "Pippa",
            "Quill", "Rosie", "Silas", "Tansy", "Ula", "Victor", "Wren", "Yara");

    private VillagerNames() {
    }

    public static String nameFor(UUID id) {
        return NAMES.get(Math.floorMod(id.hashCode(), NAMES.size()));
    }
}
