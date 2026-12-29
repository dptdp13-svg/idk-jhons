package dev.villagerlife;

import com.mojang.serialization.Codec;
import com.mojang.serialization.codecs.RecordCodecBuilder;
import java.util.Optional;
import net.fabricmc.fabric.api.attachment.v1.AttachmentRegistry;
import net.fabricmc.fabric.api.attachment.v1.AttachmentType;
import net.minecraft.core.BlockPos;
import net.minecraft.core.UUIDUtil;
import net.minecraft.resources.Identifier;
import net.minecraft.server.level.ServerPlayer;
import java.util.UUID;

/** Everything about one player's village life. Saved with the player and kept after death. */
public final class PlayerLife {
    public Optional<UUID> partner = Optional.empty();
    public String partnerName = "";
    public boolean married;
    public String job = "";
    public int jobProgress;
    public boolean paidToday;
    public Optional<BlockPos> home = Optional.empty();
    public long billDay;
    public int debt;
    public long lastDay = -1;
    public Optional<Quest> quest = Optional.empty();

    private static final Codec<PlayerLife> CODEC = RecordCodecBuilder.create(i -> i.group(
            UUIDUtil.STRING_CODEC.optionalFieldOf("partner").forGetter(l -> l.partner),
            Codec.STRING.optionalFieldOf("partner_name", "").forGetter(l -> l.partnerName),
            Codec.BOOL.optionalFieldOf("married", false).forGetter(l -> l.married),
            Codec.STRING.optionalFieldOf("job", "").forGetter(l -> l.job),
            Codec.INT.optionalFieldOf("job_progress", 0).forGetter(l -> l.jobProgress),
            Codec.BOOL.optionalFieldOf("paid_today", false).forGetter(l -> l.paidToday),
            BlockPos.CODEC.optionalFieldOf("home").forGetter(l -> l.home),
            Codec.LONG.optionalFieldOf("bill_day", 0L).forGetter(l -> l.billDay),
            Codec.INT.optionalFieldOf("debt", 0).forGetter(l -> l.debt),
            Codec.LONG.optionalFieldOf("last_day", -1L).forGetter(l -> l.lastDay),
            Quest.CODEC.optionalFieldOf("quest").forGetter(l -> l.quest)
    ).apply(i, PlayerLife::new));

    private static final AttachmentType<PlayerLife> TYPE = AttachmentRegistry.create(
            Identifier.fromNamespaceAndPath(VillagerLife.ID, "life"),
            builder -> builder.persistent(CODEC).copyOnDeath());

    public PlayerLife() {
    }

    private PlayerLife(Optional<UUID> partner, String partnerName, boolean married, String job, int jobProgress,
            boolean paidToday, Optional<BlockPos> home, long billDay, int debt, long lastDay,
            Optional<Quest> quest) {
        this.partner = partner;
        this.partnerName = partnerName;
        this.married = married;
        this.job = job;
        this.jobProgress = jobProgress;
        this.paidToday = paidToday;
        this.home = home;
        this.billDay = billDay;
        this.debt = debt;
        this.lastDay = lastDay;
        this.quest = quest;
    }

    static void register() {
    }

    /** The live object: changes to it are saved with the player. */
    public static PlayerLife of(ServerPlayer player) {
        return player.getAttachedOrCreate(TYPE, PlayerLife::new);
    }
}
