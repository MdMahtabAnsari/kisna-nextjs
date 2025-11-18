import { router } from "@/server/api/trpc";
import { cardRouter } from "@/server/api/routers/user/card";
import { rechargeRouter } from "@/server/api/routers/user/recharge";
import { transactionRouter } from "@/server/api/routers/user/transaction";


export const userRouter = router({
    card: cardRouter,
    recharge: rechargeRouter,
    transaction: transactionRouter
});