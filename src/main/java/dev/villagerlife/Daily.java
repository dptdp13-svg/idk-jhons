package dev.villagerlife;

import dev.villagerlife.core.GameCalendar;
import dev.villagerlife.core.Rules;
import java.util.Optional;
import net.minecraft.ChatFormatting;
import net.minecraft.commands.CommandSourceStack;
import net.minecraft.commands.Commands;
import net.minecraft.core.BlockPos;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.tags.BlockTags;
import net.minecraft.world.entity.npc.villager.Villager;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.level.Level;
import net.minecraft.world.phys.AABB;
import com.mojang.brigadier.CommandDispatcher;

/** Jobs, the house and its bills, festivals, birthdays and the /villagerlife command. */
public final class Daily {
    private Daily() {
    }

    public static void newDay(ServerPlayer player, long day) {
        PlayerLife life = PlayerLife.of(player);
        if (life.lastDay == day) {
            return;
        }
        life.lastDay = day;
        life.jobProgress = 0;
        life.paidToday = false;
        if (GameCalendar.isFestival(day)) {
            Social.say(player, "It's festival day! Chats and good gifts count double. Cheers!", ChatFormatting.GOLD);
        }
        player.level().getEntitiesOfClass(Villager.class, new AABB(player.blockPosition()).inflate(48),
                        v -> GameCalendar.isBirthday(v.getUUID(), day))
                .forEach(v -> Social.say(player, "Today is " + Social.name(v) + "'s birthday!", ChatFormatting.GOLD));
        if (life.home.isPresent() && day - life.billDay >= Rules.BILL_EVERY) {
            life.billDay = day;
            life.debt += Rules.BILL;
            Social.say(player, "House bill: " + Rules.BILL + " emeralds. You owe " + life.debt
                    + ". Use /villagerlife pay", ChatFormatting.RED);
        }
        if (life.married) {
            bringHome(player, life);
        }
    }

    static void bringHome(ServerPlayer player, PlayerLife life) {
        if (life.home.isEmpty() || life.partner.isEmpty()) {
            return;
        }
        if (player.level().getServer().overworld().getEntity(life.partner.get()) instanceof Villager spouse
                && !spouse.isSleeping()) {
            BlockPos home = life.home.get();
            spouse.teleportTo(home.getX() + 0.5, home.getY(), home.getZ() + 0.5);
        }
    }

    /** Counts one unit of work towards today's wage. */
    public static void work(ServerPlayer player, String job) {
        PlayerLife life = PlayerLife.of(player);
        if (!life.job.equals(job) || life.paidToday) {
            return;
        }
        if (++life.jobProgress < Rules.jobTarget(job)) {
            return;
        }
        life.paidToday = true;
        int toBills = Math.min(life.debt, Rules.WAGE);
        life.debt -= toBills;
        if (Rules.WAGE > toBills) {
            Social.give(player, Items.EMERALD, Rules.WAGE - toBills);
        }
        Social.say(player, "Payday! " + Rules.WAGE + " emeralds" + (toBills > 0 ? ", " + toBills
                + " of them went to your bills." : "."), ChatFormatting.GOLD);
    }

    static void pay(ServerPlayer player) {
        PlayerLife life = PlayerLife.of(player);
        for (int slot = 0; slot < player.getInventory().getContainerSize() && life.debt > 0; slot++) {
            ItemStack stack = player.getInventory().getItem(slot);
            if (stack.getItem() == Items.EMERALD) {
                int paid = Math.min(stack.getCount(), life.debt);
                stack.shrink(paid);
                life.debt -= paid;
            }
        }
        Social.say(player, life.debt == 0 ? "Your bills are paid." : "You still owe " + life.debt + " emeralds.",
                ChatFormatting.GOLD);
    }

    static void setHome(ServerPlayer player) {
        BlockPos here = player.blockPosition();
        boolean bed = BlockPos.betweenClosedStream(here.offset(-5, -2, -5), here.offset(5, 2, 5))
                .anyMatch(pos -> player.level().getBlockState(pos).is(BlockTags.BEDS));
        if (!bed || player.level().dimension() != Level.OVERWORLD) {
            Social.say(player, "Stand near a bed in the overworld to claim a house.", ChatFormatting.GRAY);
            return;
        }
        PlayerLife life = PlayerLife.of(player);
        if (life.home.isEmpty()) {
            life.billDay = Social.day(player);
        }
        life.home = Optional.of(here.immutable());
        Social.say(player, "This is home now. Bills are " + Rules.BILL + " emeralds every " + Rules.BILL_EVERY
                + " days.", ChatFormatting.GOLD);
    }

    static void status(ServerPlayer player) {
        PlayerLife life = PlayerLife.of(player);
        long day = Social.day(player);
        Social.say(player, "Day " + day + ". Next festival in " + GameCalendar.daysToFestival(day) + " days.",
                ChatFormatting.GOLD);
        Social.say(player, life.job.isEmpty() ? "No job. /villagerlife job farmer|miner|lumberjack|guard"
                : "Job: " + life.job + ", " + life.jobProgress + "/" + Rules.jobTarget(life.job) + " today.",
                ChatFormatting.GRAY);
        Social.say(player, life.home.isEmpty() ? "No house. Stand by a bed: /villagerlife home"
                : "House claimed. You owe " + life.debt + " emeralds.", ChatFormatting.GRAY);
        Social.say(player, life.partner.isEmpty() ? "Single."
                : (life.married ? "Married to " : "Engaged to ") + life.partnerName + ".", ChatFormatting.GRAY);
        life.quest.ifPresent(q -> Social.say(player, "Quest: " + q.describe(), ChatFormatting.AQUA));
    }

    static void commands(CommandDispatcher<CommandSourceStack> dispatcher) {
        var jobs = Commands.literal("job");
        for (String job : new String[] {"farmer", "miner", "lumberjack", "guard"}) {
            jobs.then(Commands.literal(job).executes(c -> {
                takeJob(c.getSource().getPlayerOrException(), job);
                return 1;
            }));
        }
        dispatcher.register(Commands.literal("villagerlife")
                .executes(c -> {
                    status(c.getSource().getPlayerOrException());
                    return 1;
                })
                .then(Commands.literal("home").executes(c -> {
                    setHome(c.getSource().getPlayerOrException());
                    return 1;
                }))
                .then(Commands.literal("pay").executes(c -> {
                    pay(c.getSource().getPlayerOrException());
                    return 1;
                }))
                .then(jobs));
    }

    private static void takeJob(ServerPlayer player, String job) {
        PlayerLife life = PlayerLife.of(player);
        if (!life.job.equals(job)) {
            life.job = job;
            life.jobProgress = 0;
        }
        Social.say(player, "You're a " + job + ". Do " + Rules.jobTarget(job)
                + " units of work a day to get paid.", ChatFormatting.GOLD);
    }
}
