package dev.villagerlife;

import com.mojang.serialization.Codec;
import com.mojang.serialization.codecs.RecordCodecBuilder;
import java.util.UUID;
import net.minecraft.core.UUIDUtil;

/** A favour ("fetch" items) from a friend, or a challenge ("hunt" monsters) from an enemy. */
public record Quest(UUID giver, String giverName, String type, String item, int count, int progress, long day) {
    static final Codec<Quest> CODEC = RecordCodecBuilder.create(i -> i.group(
            UUIDUtil.STRING_CODEC.fieldOf("giver").forGetter(Quest::giver),
            Codec.STRING.fieldOf("giver_name").forGetter(Quest::giverName),
            Codec.STRING.fieldOf("type").forGetter(Quest::type),
            Codec.STRING.fieldOf("item").forGetter(Quest::item),
            Codec.INT.fieldOf("count").forGetter(Quest::count),
            Codec.INT.fieldOf("progress").forGetter(Quest::progress),
            Codec.LONG.fieldOf("day").forGetter(Quest::day)
    ).apply(i, Quest::new));

    public boolean isHunt() {
        return type.equals("hunt");
    }

    public String describe() {
        return isHunt()
                ? "defeat " + count + " monsters (" + progress + "/" + count + "), then talk to " + giverName
                : "bring " + giverName + " " + count + " x " + item.replace("minecraft:", "").replace('_', ' ');
    }
}
