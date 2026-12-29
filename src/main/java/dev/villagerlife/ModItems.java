package dev.villagerlife;

import net.minecraft.core.Registry;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.Identifier;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.item.Item;

public final class ModItems {
    private static final ResourceKey<Item> RING_KEY = ResourceKey.create(Registries.ITEM,
            Identifier.fromNamespaceAndPath(VillagerLife.ID, "wedding_ring"));
    public static final Item WEDDING_RING = Registry.register(BuiltInRegistries.ITEM, RING_KEY,
            new Item(new Item.Properties().setId(RING_KEY).stacksTo(1)));

    private ModItems() {
    }

    static void register() {
    }
}
