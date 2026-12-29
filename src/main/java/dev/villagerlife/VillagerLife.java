package dev.villagerlife;

import dev.villagerlife.core.Friendship;
import dev.villagerlife.core.VillagerNames;
import net.fabricmc.api.ModInitializer;
import net.fabricmc.fabric.api.entity.event.v1.ServerLivingEntityEvents;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerEntityEvents;
import net.fabricmc.fabric.api.event.player.UseEntityCallback;
import net.minecraft.ChatFormatting;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.entity.npc.villager.Villager;

public class VillagerLife implements ModInitializer {
    public static final String ID = "villagerlife";

    @Override
    public void onInitialize() {
        FriendshipStore.register();

        ServerEntityEvents.ENTITY_LOAD.register((entity, level) -> {
            if (entity instanceof Villager villager && !villager.hasCustomName()) {
                villager.setCustomName(Component.literal(VillagerNames.nameFor(villager.getUUID())));
                villager.setCustomNameVisible(true);
            }
        });

        // Sneak + right-click with an empty hand chats. Everything else keeps its normal behaviour.
        UseEntityCallback.EVENT.register((player, level, hand, entity, hit) -> {
            if (!(entity instanceof Villager villager) || hand != InteractionHand.MAIN_HAND
                    || player.isSpectator() || !player.isShiftKeyDown()
                    || !player.getMainHandItem().isEmpty() || !villager.isAlive()) {
                return InteractionResult.PASS;
            }
            if (player instanceof ServerPlayer serverPlayer) {
                chat(serverPlayer, villager);
            }
            return InteractionResult.SUCCESS;
        });

        ServerLivingEntityEvents.AFTER_DAMAGE.register((entity, source, baseDamage, damageTaken, blocked) -> {
            if (entity instanceof Villager villager && !blocked && source.getEntity() instanceof ServerPlayer player) {
                Friendship friendship = FriendshipStore.get(villager, player.getUUID());
                int change = friendship.hurt();
                FriendshipStore.put(villager, player.getUUID(), friendship);
                player.sendOverlayMessage(Component.literal(
                                villager.getDisplayName().getString() + " is hurt! Friendship " + change)
                        .withStyle(ChatFormatting.RED));
            }
        });
    }

    private static void chat(ServerPlayer player, Villager villager) {
        Friendship friendship = FriendshipStore.get(villager, player.getUUID());
        long day = player.level().getOverworldClockTime() / 24000L;
        int gained = friendship.chat(day);
        FriendshipStore.put(villager, player.getUUID(), friendship);

        String name = villager.getDisplayName().getString();
        player.sendSystemMessage(Component.literal("<" + name + "> " + greeting(friendship.tier()))
                .withStyle(ChatFormatting.YELLOW));
        String note = gained > 0 ? " (+" + gained + ")" : "";
        player.sendSystemMessage(Component.literal(
                        "Friendship with " + name + ": " + friendship.score() + " - " + friendship.tier() + note)
                .withStyle(ChatFormatting.GREEN));
    }

    private static String greeting(String tier) {
        return switch (tier) {
            case "Enemy" -> "You've got some nerve coming here.";
            case "Unfriendly" -> "What do you want?";
            case "Stranger" -> "Oh, hello. I don't think we've really met.";
            case "Acquaintance" -> "Nice to see you again!";
            case "Friend" -> "There you are! I was hoping you'd stop by.";
            default -> "My favourite person! Come, sit, tell me everything.";
        };
    }
}
