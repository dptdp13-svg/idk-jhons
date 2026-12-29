package dev.villagerlife;

import com.mojang.serialization.Codec;
import com.mojang.serialization.codecs.RecordCodecBuilder;
import dev.villagerlife.core.Friendship;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import net.fabricmc.fabric.api.attachment.v1.AttachmentRegistry;
import net.fabricmc.fabric.api.attachment.v1.AttachmentType;
import net.minecraft.core.UUIDUtil;
import net.minecraft.resources.Identifier;
import net.minecraft.world.entity.npc.villager.Villager;

/** Saves each player's friendship, and any engagement, on the villager so it is kept with the world. */
public final class FriendshipStore {
    private static final Codec<Friendship> FRIENDSHIP = RecordCodecBuilder.create(i -> i.group(
            Codec.INT.fieldOf("score").forGetter(Friendship::score),
            Codec.LONG.fieldOf("last_chat_day").forGetter(Friendship::lastChatDay),
            Codec.LONG.optionalFieldOf("last_gift_day", -1L).forGetter(Friendship::lastGiftDay)
    ).apply(i, Friendship::new));

    private static final AttachmentType<Map<UUID, Friendship>> FRIENDSHIPS = AttachmentRegistry.createPersistent(
            Identifier.fromNamespaceAndPath(VillagerLife.ID, "friendships"),
            Codec.unboundedMap(UUIDUtil.STRING_CODEC, FRIENDSHIP));

    private static final AttachmentType<UUID> PARTNER = AttachmentRegistry.createPersistent(
            Identifier.fromNamespaceAndPath(VillagerLife.ID, "partner"), UUIDUtil.STRING_CODEC);

    private FriendshipStore() {
    }

    static void register() {
        // Loading this class registers the saved data types before any world is opened.
    }

    /** Returns a copy; call {@link #put} to save changes. */
    public static Friendship get(Villager villager, UUID player) {
        Friendship saved = villager.getAttachedOrElse(FRIENDSHIPS, Map.of()).get(player);
        return saved == null ? new Friendship()
                : new Friendship(saved.score(), saved.lastChatDay(), saved.lastGiftDay());
    }

    public static void put(Villager villager, UUID player, Friendship friendship) {
        Map<UUID, Friendship> all = new HashMap<>(villager.getAttachedOrElse(FRIENDSHIPS, Map.of()));
        all.put(player, friendship);
        villager.setAttached(FRIENDSHIPS, all);
    }

    public static UUID partner(Villager villager) {
        return villager.getAttached(PARTNER);
    }

    static void setPartner(Villager villager, UUID player) {
        villager.setAttached(PARTNER, player);
    }
}
