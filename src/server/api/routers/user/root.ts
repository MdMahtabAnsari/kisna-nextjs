import { router } from "@/server/api/trpc";
import { cardRouter } from "@/server/api/routers/user/card";
import { rechargeRouter } from "@/server/api/routers/user/recharge";
import { transactionRouter } from "@/server/api/routers/user/transaction";
import {productRouter} from "@/server/api/routers/user/product";
import {negotiationRouter} from "@/server/api/routers/user/negotiation";
import { addressRouter } from "@/server/api/routers/user/address";
import { orderRouter } from "@/server/api/routers/user/order";
import { orderStatusRouter } from "@/server/api/routers/user/order-status";


export const userRouter = router({
    card: cardRouter,
    recharge: rechargeRouter,
    transaction: transactionRouter,
    product: productRouter,
    negotiation: negotiationRouter,
    address: addressRouter,
    order: orderRouter,
    orderStatus: orderStatusRouter
});