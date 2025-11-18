import { router } from "@/server/api/trpc";
import {cardRouter} from '@/server/api/routers/shop-owner/card';
import {rechargeRouter} from '@/server/api/routers/shop-owner/recharge';
import {shopRouter} from '@/server/api/routers/shop-owner/shop';
import {transactionRouter} from '@/server/api/routers/shop-owner/transaction';
import {userRouter} from '@/server/api/routers/shop-owner/user';

export const shopOwnerRouter = router({
    card: cardRouter,
    recharge: rechargeRouter,
    shop: shopRouter,
    transaction: transactionRouter,
    user: userRouter,
});