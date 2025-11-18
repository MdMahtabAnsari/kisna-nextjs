import {
    router,
    adminProcedure
} from "@/server/api/trpc";
import { startOfToday, endOfDay } from 'date-fns'

export const registrationRouter = router({
    getTodayRegistrations: adminProcedure.query(async ({ ctx }) => {
        const prisma = ctx.prisma;
        try {
            const now = new Date();
            const todayStart = startOfToday();
            const todayEnd = endOfDay(now);
            const totalRegistrations = await prisma.user.count({
                where: {
                    createdAt: {
                        gte: todayStart,
                        lt: todayEnd
                    }
                }
            });
            const totalCards = await prisma.card.count({
                where: {
                    createdAt: {
                        gte: todayStart,
                        lt: todayEnd
                    }
                }
            });
            const totalShops = await prisma.shop.count({
                where: {
                    createdAt: {
                        gte: todayStart,
                        lt: todayEnd
                    }
                }
            });
            return {
                totalRegistrations: totalRegistrations + totalCards + totalShops,
            }
        } catch (error) {
            console.error("Error fetching today's registrations:", error);
            throw error;
        }
    }),
});