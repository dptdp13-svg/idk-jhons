package dev.villagerlife.mixin;

import dev.villagerlife.FriendshipStore;
import dev.villagerlife.PlayerLife;
import dev.villagerlife.core.Rules;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.entity.npc.villager.Villager;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.trading.MerchantOffer;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

/** Adds friend discounts and enemy mark-ups on top of the game's own price changes. */
@Mixin(Villager.class)
public abstract class VillagerPriceMixin {
    @Inject(method = "updateSpecialPrices", at = @At("TAIL"))
    private void villagerlife$prices(Player player, CallbackInfo info) {
        if (!(player instanceof ServerPlayer serverPlayer)) {
            return;
        }
        Villager villager = (Villager) (Object) this;
        PlayerLife life = PlayerLife.of(serverPlayer);
        boolean married = life.married && life.partner.filter(villager.getUUID()::equals).isPresent();
        double change = Rules.priceChange(FriendshipStore.get(villager, player.getUUID()).score(),
                married, life.debt > 0);
        if (change == 0) {
            return;
        }
        for (MerchantOffer offer : villager.getOffers()) {
            int diff = (int) Math.round(offer.getBaseCostA().getCount() * change);
            offer.addToSpecialPriceDiff(diff != 0 ? diff : (int) Math.signum(change));
        }
    }
}
