package dev.villagerlife;

import dev.villagerlife.core.Friendship;
import dev.villagerlife.core.GameCalendar;
import dev.villagerlife.core.Profile;
import dev.villagerlife.core.Rules;
import java.util.List;
import java.util.UUID;
import net.minecraft.ChatFormatting;
import net.minecraft.core.BlockPos;
import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.sounds.SoundEvents;
import net.minecraft.sounds.SoundSource;
import net.minecraft.world.entity.npc.villager.Villager;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.phys.AABB;

/** Chats, gifts, quests and marriage. */
public final class Social {
    private static final String[][] FAVOURS = {
            {"minecraft:wheat", "12"}, {"minecraft:oak_log", "16"}, {"minecraft:coal", "10"},
            {"minecraft:cod", "4"}, {"minecraft:egg", "6"}, {"minecraft:iron_ingot", "4"}};

    private Social() {
    }

    static long day(ServerPlayer player) {
        return player.level().getOverworldClockTime() / 24000L;
    }

    static void say(ServerPlayer player, String text, ChatFormatting colour) {
        player.sendSystemMessage(Component.literal(text).withStyle(colour));
    }

    static String name(Villager villager) {
        return villager.getDisplayName().getString();
    }

    private static String pretty(String itemId) {
        return itemId.replace("minecraft:", "").replace('_', ' ');
    }

    static void give(ServerPlayer player, Item item, int count) {
        ItemStack stack = new ItemStack(item, count);
        if (!player.getInventory().add(stack)) {
            player.spawnAtLocation((net.minecraft.server.level.ServerLevel) player.level(), stack);
        }
    }

    /** Saves a changed friendship and ends the relationship if it has soured. */
    static void save(ServerPlayer player, Villager villager, Friendship friendship) {
        FriendshipStore.put(villager, player.getUUID(), friendship);
        PlayerLife life = PlayerLife.of(player);
        if (friendship.score() < Rules.BREAKUP_BELOW && life.partner.filter(villager.getUUID()::equals).isPresent()) {
            say(player, name(villager) + (life.married ? " has left you." : " has called off the engagement."),
                    ChatFormatting.RED);
            endRelationship(life);
            FriendshipStore.setPartner(villager, null);
        }
    }

    static void endRelationship(PlayerLife life) {
        life.partner = java.util.Optional.empty();
        life.partnerName = "";
        life.married = false;
    }

    private static void report(ServerPlayer player, Villager villager, Friendship f, int change) {
        String note = change == 0 ? "" : " (" + (change > 0 ? "+" : "") + change + ")";
        say(player, "Friendship with " + name(villager) + ": " + f.score() + " - " + f.tier() + note,
                ChatFormatting.GREEN);
    }

    static void chat(ServerPlayer player, Villager villager) {
        long day = day(player);
        PlayerLife life = PlayerLife.of(player);
        Friendship friendship = FriendshipStore.get(villager, player.getUUID());
        Profile profile = Profile.of(villager.getUUID());
        boolean firstToday = friendship.lastChatDay() != day;
        int gained = friendship.chat(day);
        boolean spouse = life.married && life.partner.filter(villager.getUUID()::equals).isPresent();

        String line = switch (friendship.tier()) {
            case "Enemy" -> "You've got some nerve coming here.";
            case "Unfriendly" -> "What do you want?";
            default -> spouse ? "There's my love. Come here, you." : profile.hello();
        };
        say(player, "<" + name(villager) + "> " + line, ChatFormatting.YELLOW);
        report(player, villager, friendship, gained);
        say(player, "Personality: " + profile.personality() + ". Birthday in "
                + GameCalendar.daysToBirthday(villager.getUUID(), day) + " days.", ChatFormatting.GRAY);
        if (friendship.score() >= 10) {
            say(player, "Likes " + pretty(profile.likes()) + ", dislikes " + pretty(profile.dislikes())
                    + (friendship.score() >= Rules.QUEST_AT ? ", loves " + pretty(profile.loves()) : "") + ".",
                    ChatFormatting.GRAY);
        }
        if (spouse && firstToday) {
            give(player, Items.BREAD, 3);
            say(player, name(villager) + " packed you some bread.", ChatFormatting.LIGHT_PURPLE);
        }
        quest(player, villager, friendship, life, day);
        save(player, villager, friendship);
    }

    /** Finishes a hunt, reminds about an open quest, or offers a new one. */
    private static void quest(ServerPlayer player, Villager villager, Friendship friendship, PlayerLife life, long day) {
        life.quest = life.quest.filter(q -> day - q.day() <= 2);
        if (life.quest.isPresent()) {
            Quest q = life.quest.get();
            if (!q.giver().equals(villager.getUUID())) {
                return;
            }
            if (q.isHunt() && q.progress() >= q.count()) {
                life.quest = java.util.Optional.empty();
                give(player, Items.EMERALD, 3);
                say(player, "Challenge complete! " + name(villager) + " grudgingly respects you.", ChatFormatting.AQUA);
                report(player, villager, friendship, friendship.change(15));
            } else {
                say(player, "Quest: " + q.describe(), ChatFormatting.AQUA);
            }
            return;
        }
        UUID id = villager.getUUID();
        if (friendship.score() <= -10) {
            life.quest = java.util.Optional.of(new Quest(id, name(villager), "hunt", "", 5, 0, day));
            say(player, "Challenge: " + life.quest.get().describe(), ChatFormatting.RED);
        } else if (friendship.score() >= Rules.QUEST_AT) {
            String[] favour = FAVOURS[Math.floorMod(id.hashCode() + (int) day, FAVOURS.length)];
            life.quest = java.util.Optional.of(
                    new Quest(id, name(villager), "fetch", favour[0], Integer.parseInt(favour[1]), 0, day));
            say(player, "Quest: " + life.quest.get().describe(), ChatFormatting.AQUA);
        }
    }

    /** Sneak-click while holding something: a quest delivery, a proposal or a gift. */
    static void offer(ServerPlayer player, Villager villager, ItemStack stack) {
        long day = day(player);
        PlayerLife life = PlayerLife.of(player);
        Friendship friendship = FriendshipStore.get(villager, player.getUUID());
        String itemId = BuiltInRegistries.ITEM.getKey(stack.getItem()).toString();

        Quest quest = life.quest.orElse(null);
        if (quest != null && !quest.isHunt() && quest.giver().equals(villager.getUUID())
                && quest.item().equals(itemId) && day - quest.day() <= 2) {
            if (stack.getCount() < quest.count()) {
                say(player, "Hold all " + quest.count() + " in your hand at once.", ChatFormatting.AQUA);
                return;
            }
            stack.shrink(quest.count());
            life.quest = java.util.Optional.empty();
            give(player, Items.EMERALD, 4);
            say(player, "Quest complete! +4 emeralds.", ChatFormatting.AQUA);
            report(player, villager, friendship, friendship.change(8));
            save(player, villager, friendship);
            return;
        }
        if (stack.getItem() == ModItems.WEDDING_RING) {
            propose(player, villager, stack, friendship, life);
            return;
        }
        if (!friendship.canGift(day)) {
            say(player, name(villager) + " has had a gift from you today.", ChatFormatting.GRAY);
            return;
        }
        Profile.Reaction reaction = Profile.of(villager.getUUID()).reactionTo(itemId);
        int points = reaction.points;
        if (points > 0 && (GameCalendar.isFestival(day) || GameCalendar.isBirthday(villager.getUUID(), day))) {
            points *= 2;
        }
        stack.shrink(1);
        String thanks = switch (reaction) {
            case LOVE -> "I LOVE this! How did you know?";
            case LIKE -> "Oh, I like these. Thank you!";
            case NEUTRAL -> "Er, thanks.";
            case DISLIKE -> "Why would you give me that?";
        };
        say(player, "<" + name(villager) + "> " + thanks, ChatFormatting.YELLOW);
        report(player, villager, friendship, friendship.gift(day, points));
        save(player, villager, friendship);
    }

    private static void propose(ServerPlayer player, Villager villager, ItemStack ring, Friendship friendship,
            PlayerLife life) {
        String no = null;
        if (villager.isBaby()) no = "Only adults can marry.";
        else if (life.partner.isPresent()) no = "You are already promised to " + life.partnerName + ".";
        else if (FriendshipStore.partner(villager) != null) no = name(villager) + " is already spoken for.";
        else if (friendship.score() < Rules.PROPOSE_AT) {
            no = name(villager) + " isn't ready. You need " + Rules.PROPOSE_AT + " friendship.";
        }
        if (no != null) {
            say(player, no, ChatFormatting.GRAY);
            return;
        }
        ring.shrink(1);
        life.partner = java.util.Optional.of(villager.getUUID());
        life.partnerName = name(villager);
        FriendshipStore.setPartner(villager, player.getUUID());
        hearts(player.level(), villager);
        say(player, name(villager) + " said yes! For the ceremony, ring a bell with them and two guests nearby.",
                ChatFormatting.LIGHT_PURPLE);
    }

    static void ceremony(ServerPlayer player, ServerLevel level, BlockPos bell) {
        PlayerLife life = PlayerLife.of(player);
        if (life.married || life.partner.isEmpty()) {
            return;
        }
        List<Villager> near = level.getEntitiesOfClass(Villager.class, new AABB(bell).inflate(8), Villager::isAlive);
        Villager partner = near.stream().filter(v -> v.getUUID().equals(life.partner.get())).findFirst().orElse(null);
        if (partner == null || partner.isBaby() || near.size() < 3) {
            say(player, "The ceremony needs " + life.partnerName + " and two other villagers near the bell.",
                    ChatFormatting.GRAY);
            return;
        }
        life.married = true;
        near.forEach(v -> hearts(level, v));
        level.playSound(null, bell, SoundEvents.FIREWORK_ROCKET_BLAST, SoundSource.PLAYERS, 1.0F, 1.0F);
        say(player, "You and " + life.partnerName + " are married! The village cheers, drinks are poured.",
                ChatFormatting.LIGHT_PURPLE);
        Daily.bringHome(player, life);
    }

    private static void hearts(ServerLevel level, Villager v) {
        level.sendParticles(ParticleTypes.HEART, v.getX(), v.getY() + 2, v.getZ(), 8, 0.5, 0.3, 0.5, 0.0);
    }
}
