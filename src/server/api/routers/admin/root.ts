import { router } from "@/server/api/trpc";
import {userRouter} from '@/server/api/routers/admin/user';
import {shopRouter} from '@/server/api/routers/admin/shop';
import {categoryRouter} from '@/server/api/routers/admin/category';
import { cardRouter } from "@/server/api/routers/admin/card";
import { rechargeRouter } from "@/server/api/routers/admin/recharge";
import { transactionRouter } from "@/server/api/routers/admin/transaction";
import {billingRouter} from "@/server/api/routers/admin/billing";
import {registrationRouter} from "@/server/api/routers/admin/ragistration";

export const adminRouter = router({
    user: userRouter,
    shop: shopRouter,
    category: categoryRouter,
    transaction: transactionRouter,
    recharge: rechargeRouter,
    card: cardRouter,
    billing: billingRouter,
    registration: registrationRouter,
});