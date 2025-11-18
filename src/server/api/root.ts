// import { teacherRouter } from "@/server/api/routers/teacher/root";
import { createCallerFactory, router } from "@/server/api/trpc";
import {adminRouter} from "@/server/api/routers/admin/root";
import {commonRouter} from "@/server/api/routers/common/root";
import {shopOwnerRouter} from "@/server/api/routers/shop-owner/root";
import {userRouter} from "@/server/api/routers/user/root";


export const appRouter = router({
    admin: adminRouter,
    common: commonRouter,
    shopOwner: shopOwnerRouter,
    user: userRouter,
});


export type AppRouter = typeof appRouter;


export const createCaller = createCallerFactory(appRouter);
