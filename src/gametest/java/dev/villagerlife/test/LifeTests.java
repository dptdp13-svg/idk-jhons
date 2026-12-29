package dev.villagerlife.test;

import dev.villagerlife.Daily;
import dev.villagerlife.FriendshipStore;
import dev.villagerlife.ModItems;
import dev.villagerlife.PlayerLife;
import dev.villagerlife.core.Friendship;
import dev.villagerlife.core.Profile;
import net.fabricmc.fabric.api.event.player.UseBlockCallback;
import net.fabricmc.fabric.api.event.player.UseEntityCallback;
import net.fabricmc.fabric.api.gametest.v1.GameTest;
import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.gametest.framework.GameTestHelper;
import net.minecraft.network.chat.Component;
import net.minecraft.resources.Identifier;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.entity.EntityTypes;
import net.minecraft.world.entity.npc.villager.Villager;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.item.trading.ItemCost;
import net.minecraft.world.item.trading.MerchantOffer;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.phys.BlockHitResult;
import net.minecraft.world.phys.EntityHitResult;
import net.minecraft.world.phys.Vec3;

public class LifeTests {
    private static void click(GameTestHelper helper, ServerPlayer player, Villager villager, ItemStack held) {
        player.setShiftKeyDown(true);
        player.setItemInHand(InteractionHand.MAIN_HAND, held);
        UseEntityCallback.EVENT.invoker().interact(player, helper.getLevel(), InteractionHand.MAIN_HAND,
                villager, new EntityHitResult(villager));
    }

    private static int score(Villager villager, ServerPlayer player) {
        return FriendshipStore.get(villager, player.getUUID()).score();
    }

    private static void set(Villager villager, ServerPlayer player, int score) {
        FriendshipStore.put(villager, player.getUUID(), new Friendship(score, -1, -1));
    }

    private static int emeralds(ServerPlayer player) {
        int total = 0;
        for (int i = 0; i < player.getInventory().getContainerSize(); i++) {
            ItemStack s = player.getInventory().getItem(i);
            if (s.is(Items.EMERALD)) total += s.getCount();
        }
        return total;
    }

    private static int priceDiff(Villager villager, ServerPlayer player) throws Exception {
        MerchantOffer offer = villager.getOffers().get(0);
        offer.resetSpecialPriceDiff();
        var method = Villager.class.getDeclaredMethod("updateSpecialPrices",
                net.minecraft.world.entity.player.Player.class);
        method.setAccessible(true);
        method.invoke(villager, player);
        return offer.getSpecialPriceDiff();
    }

    @GameTest
    public void giftsPricesAndQuests(GameTestHelper helper) throws Exception {
        Villager villager = helper.spawn(EntityTypes.VILLAGER, new BlockPos(1, 1, 1));
        ServerPlayer player = helper.makeMockServerPlayerInLevel();
        Profile profile = Profile.of(villager.getUUID());
        ItemStack loved = new ItemStack(BuiltInRegistries.ITEM.getValue(Identifier.parse(profile.loves())));

        int stacked = loved.getCount();
        click(helper, player, villager, loved);
        int after = score(villager, player);
        helper.assertTrue(after >= 10 && loved.getCount() == stacked - 1, "loved gift is taken and counts");
        ItemStack second = new ItemStack(Items.BREAD, 2);
        click(helper, player, villager, second);
        helper.assertTrue(score(villager, player) == after && second.getCount() == 2, "one gift a day");

        villager.getOffers().clear();
        villager.getOffers().add(new MerchantOffer(new ItemCost(Items.EMERALD, 20),
                new ItemStack(Items.BREAD), 10, 1, 0.05F));
        set(villager, player, 0);
        int neutral = priceDiff(villager, player);
        set(villager, player, 80);
        helper.assertTrue(priceDiff(villager, player) == neutral - 6, "friends get a discount");
        set(villager, player, -50);
        helper.assertTrue(priceDiff(villager, player) == neutral + 10, "enemies pay more");

        click(helper, player, villager, ItemStack.EMPTY);
        helper.assertTrue(PlayerLife.of(player).quest.map(q -> q.isHunt()).orElse(false), "enemy challenges");

        PlayerLife.of(player).quest = java.util.Optional.empty();
        set(villager, player, 50);
        click(helper, player, villager, ItemStack.EMPTY);
        var quest = PlayerLife.of(player).quest.orElseThrow();
        ItemStack goods = new ItemStack(BuiltInRegistries.ITEM.getValue(Identifier.parse(quest.item())), quest.count());
        int before = score(villager, player);
        click(helper, player, villager, goods);
        helper.assertTrue(goods.isEmpty() && score(villager, player) == before + 8 && emeralds(player) == 4,
                "friend quest pays out");

        player.connection.disconnect(Component.literal("done"));
        helper.succeed();
    }

    @GameTest
    public void marriageJobsAndBills(GameTestHelper helper) {
        Villager partner = helper.spawn(EntityTypes.VILLAGER, new BlockPos(1, 1, 1));
        helper.spawn(EntityTypes.VILLAGER, new BlockPos(2, 1, 1));
        helper.spawn(EntityTypes.VILLAGER, new BlockPos(1, 1, 2));
        ServerPlayer player = helper.makeMockServerPlayerInLevel();
        PlayerLife life = PlayerLife.of(player);

        ItemStack ring = new ItemStack(ModItems.WEDDING_RING);
        set(partner, player, 50);
        click(helper, player, partner, ring);
        helper.assertTrue(life.partner.isEmpty() && !ring.isEmpty(), "too early to propose");
        set(partner, player, 75);
        partner.setBaby(true);
        click(helper, player, partner, ring);
        helper.assertTrue(life.partner.isEmpty(), "only adults marry");
        partner.setBaby(false);
        click(helper, player, partner, ring);
        helper.assertTrue(life.partner.isPresent() && !life.married && ring.isEmpty(), "engaged");

        helper.setBlock(new BlockPos(2, 1, 2), Blocks.BELL);
        BlockPos bell = helper.absolutePos(new BlockPos(2, 1, 2));
        player.setShiftKeyDown(false);
        player.setItemInHand(InteractionHand.MAIN_HAND, ItemStack.EMPTY);
        UseBlockCallback.EVENT.invoker().interact(player, helper.getLevel(), InteractionHand.MAIN_HAND,
                new BlockHitResult(Vec3.atCenterOf(bell), Direction.UP, bell, false));
        helper.assertTrue(life.married, "bell ceremony marries");

        set(partner, player, 15);
        partner.hurtServer(helper.getLevel(), helper.getLevel().damageSources().playerAttack(player), 0.5F);
        helper.assertTrue(life.partner.isEmpty() && !life.married, "mistreatment ends the marriage");

        life.job = "lumberjack";
        life.debt = 2;
        for (int i = 0; i < 25; i++) Daily.work(player, "lumberjack");
        helper.assertTrue(emeralds(player) == 4 && life.debt == 0, "wage pays bills first, once a day");

        life.home = java.util.Optional.of(player.blockPosition());
        life.billDay = 100;
        Daily.newDay(player, 107);
        helper.assertTrue(life.debt == 8 && !life.paidToday, "weekly bill");

        player.connection.disconnect(Component.literal("done"));
        helper.succeed();
    }
}
