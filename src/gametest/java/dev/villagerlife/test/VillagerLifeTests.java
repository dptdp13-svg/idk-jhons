package dev.villagerlife.test;

import dev.villagerlife.FriendshipStore;
import net.fabricmc.fabric.api.event.player.UseEntityCallback;
import net.fabricmc.fabric.api.gametest.v1.GameTest;
import net.minecraft.core.BlockPos;
import net.minecraft.gametest.framework.GameTestHelper;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.util.ProblemReporter;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.entity.EntityTypes;
import net.minecraft.world.entity.npc.villager.Villager;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.level.storage.TagValueInput;
import net.minecraft.world.level.storage.TagValueOutput;
import net.minecraft.world.phys.EntityHitResult;

public class VillagerLifeTests {
    private static InteractionResult use(GameTestHelper helper, ServerPlayer player, Villager villager) {
        return UseEntityCallback.EVENT.invoker().interact(player, helper.getLevel(), InteractionHand.MAIN_HAND,
                villager, new EntityHitResult(villager));
    }

    private static int score(Villager villager, ServerPlayer player) {
        return FriendshipStore.get(villager, player.getUUID()).score();
    }

    @GameTest
    public void talkingHittingAndSaving(GameTestHelper helper) {
        Villager villager = helper.spawn(EntityTypes.VILLAGER, new BlockPos(1, 1, 1));
        ServerPlayer player = helper.makeMockServerPlayerInLevel();

        helper.assertTrue(villager.hasCustomName(), "villager gets a name");

        helper.assertTrue(use(helper, player, villager) == InteractionResult.PASS, "normal click still trades");
        helper.assertTrue(score(villager, player) == 0, "normal click is not a chat");

        player.setShiftKeyDown(true);
        player.setItemInHand(InteractionHand.MAIN_HAND, new ItemStack(Items.NAME_TAG));
        helper.assertTrue(use(helper, player, villager) == InteractionResult.PASS, "name tags keep their use");
        player.setItemInHand(InteractionHand.MAIN_HAND, ItemStack.EMPTY);

        helper.assertTrue(use(helper, player, villager) == InteractionResult.SUCCESS, "sneak click chats");
        use(helper, player, villager);
        helper.assertTrue(score(villager, player) == 2, "one gain per day");

        villager.hurtServer(helper.getLevel(), helper.getLevel().damageSources().playerAttack(player), 1.0F);
        helper.assertTrue(score(villager, player) == -8, "hitting lowers friendship");

        TagValueOutput out = TagValueOutput.createWithContext(ProblemReporter.DISCARDING,
                helper.getLevel().registryAccess());
        villager.saveWithoutId(out);
        Villager loaded = helper.spawn(EntityTypes.VILLAGER, new BlockPos(2, 1, 2));
        loaded.load(TagValueInput.create(ProblemReporter.DISCARDING, helper.getLevel().registryAccess(),
                out.buildResult()));
        helper.assertTrue(score(loaded, player) == -8, "score survives save and load");

        player.connection.disconnect(net.minecraft.network.chat.Component.literal("done"));
        helper.succeed();
    }
}
