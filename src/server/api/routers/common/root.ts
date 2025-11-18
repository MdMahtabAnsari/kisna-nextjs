import { router } from "@/server/api/trpc";
import { userRouter } from "@/server/api/routers/common/user";
import { cardRouter } from "@/server/api/routers/common/card";
import {rechargeRouter} from "@/server/api/routers/common/recharge";

export const commonRouter = router({
    user: userRouter,
    card: cardRouter,
    recharge: rechargeRouter,
});