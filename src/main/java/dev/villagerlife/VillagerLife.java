package dev.villagerlife;

import dev.villagerlife.core.Friendship;
import dev.villagerlife.core.VillagerNames;
import net.fabricmc.api.ModInitializer;
import net.fabricmc.fabric.api.command.v2.CommandRegistrationCallback;
import net.fabricmc.fabric.api.entity.event.v1.ServerEntityCombatEvents;
import net.fabricmc.fabric.api.entity.event.v1.ServerLivingEntityEvents;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerEntityEvents;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerTickEvents;
import net.fabricmc.fabric.api.event.player.PlayerBlockBreakEvents;
import net.fabricmc.fabric.api.event.player.UseBlockCallback;
import net.fabricmc.fabric.api.event.player.UseEntityCallback;
import net.minecraft.ChatFormatting;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.tags.BlockTags;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.entity.monster.Enemy;
import net.minecraft.world.entity.npc.villager.Villager;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.item.SpawnEggItem;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.CropBlock;

public class VillagerLife implements ModInitializer {
    public static final String ID = "villagerlife";

    @Override
    public void onInitialize() {
        ModItems.register();
        FriendshipStore.register();
        PlayerLife.register();

        ServerEntityEvents.ENTITY_LOAD.register((entity, level) -> {
            if (entity instanceof Villager villager && !villager.hasCustomName()) {
                villager.setCustomName(Component.literal(VillagerNames.nameFor(villager.getUUID())));
                villager.setCustomNameVisible(true);
            }
        });

        // Sneak + right-click: empty hand chats, a held item is offered. A normal right-click still trades.
        UseEntityCallback.EVENT.register((player, level, hand, entity, hit) -> {
            if (!(entity instanceof Villager villager) || hand != InteractionHand.MAIN_HAND
                    || player.isSpectator() || !player.isShiftKeyDown() || !villager.isAlive()) {
                return InteractionResult.PASS;
            }
            ItemStack held = player.getMainHandItem();
            if (held.is(Items.NAME_TAG) || held.is(Items.LEAD) || held.getItem() instanceof SpawnEggItem) {
                return InteractionResult.PASS;
            }
            if (player instanceof ServerPlayer serverPlayer) {
                if (held.isEmpty()) {
                    Social.chat(serverPlayer, villager);
                } else {
                    Social.offer(serverPlayer, villager, held);
                }
            }
            return InteractionResult.SUCCESS;
        });

        // Ringing a bell holds the wedding. PASS lets the bell ring as usual.
        UseBlockCallback.EVENT.register((player, level, hand, hit) -> {
            if (hand == InteractionHand.MAIN_HAND && !player.isShiftKeyDown()
                    && player instanceof ServerPlayer serverPlayer && level instanceof ServerLevel serverLevel
                    && level.getBlockState(hit.getBlockPos()).is(Blocks.BELL)) {
                Social.ceremony(serverPlayer, serverLevel, hit.getBlockPos());
            }
            return InteractionResult.PASS;
        });

        ServerLivingEntityEvents.AFTER_DAMAGE.register((entity, source, baseDamage, damageTaken, blocked) -> {
            if (entity instanceof Villager villager && !blocked && source.getEntity() instanceof ServerPlayer player) {
                Friendship friendship = FriendshipStore.get(villager, player.getUUID());
                int change = friendship.hurt();
                Social.save(player, villager, friendship);
                player.sendOverlayMessage(Component.literal(Social.name(villager) + " is hurt! Friendship " + change)
                        .withStyle(ChatFormatting.RED));
            }
        });

        ServerLivingEntityEvents.AFTER_DEATH.register((entity, source) -> {
            if (entity instanceof Villager villager && FriendshipStore.partner(villager) != null) {
                ServerPlayer player = ((ServerLevel) villager.level()).getServer().getPlayerList()
                        .getPlayer(FriendshipStore.partner(villager));
                if (player != null) {
                    Social.endRelationship(PlayerLife.of(player));
                    Social.say(player, Social.name(villager) + " has died.", ChatFormatting.DARK_RED);
                }
            }
        });

        ServerEntityCombatEvents.AFTER_KILLED_OTHER_ENTITY.register((level, killer, killed, source) -> {
            if (killer instanceof ServerPlayer player && killed instanceof Enemy) {
                Daily.work(player, "guard");
                PlayerLife life = PlayerLife.of(player);
                life.quest = life.quest.map(q -> q.isHunt() && q.progress() < q.count()
                        ? new Quest(q.giver(), q.giverName(), q.type(), q.item(), q.count(), q.progress() + 1, q.day())
                        : q);
            }
        });

        PlayerBlockBreakEvents.AFTER.register((level, player, pos, state, blockEntity) -> {
            if (!(player instanceof ServerPlayer serverPlayer)) {
                return;
            }
            if (state.getBlock() instanceof CropBlock crop && crop.isMaxAge(state)) {
                Daily.work(serverPlayer, "farmer");
            } else if (state.is(BlockTags.LOGS)) {
                Daily.work(serverPlayer, "lumberjack");
            } else if (state.getBlock().getDescriptionId().endsWith("_ore")) {
                Daily.work(serverPlayer, "miner");
            }
        });

        ServerTickEvents.END_SERVER_TICK.register(server -> {
            if (server.getTickCount() % 20 == 0) {
                server.getPlayerList().getPlayers().forEach(player -> Daily.newDay(player, Social.day(player)));
            }
        });

        CommandRegistrationCallback.EVENT.register((dispatcher, access, environment) -> Daily.commands(dispatcher));
    }
}
