import {
    router,
    shopOwnerProcedure
} from "@/server/api/trpc";
import { createUserSchema } from "@/lib/schema/shop-owner/user";
import { hash } from "bcryptjs";
import { DocumentTypeEnum } from "@/lib/schema/document";
import * as React from "react";
import { render } from "@react-email/components";
import { sendEmail } from "@/lib/mail";
import { WelcomeEmail } from '../../../../../emails/welcome-email';
import {prisma} from "@/lib/db/prisma";

export const userRouter = router({
    createUser: shopOwnerProcedure
        .input(createUserSchema)
        .mutation(async ({ ctx, input }) => {
            const { user, documents } = input;
            try {
                const hashedPassword = await hash(user.password, 10);
                const newUser = await prisma.user.create({
                    data: {
                        ...user,
                        createdById: ctx.session?.user.id as string,
                        password: hashedPassword
                    }
                });
                if (!newUser) {
                    throw new Error("Failed to create user");
                }
                const arrayOfDocs: { userId: string, type: DocumentTypeEnum, url: string }[] = Object.entries(documents).map(([key, value]) => ({
                    userId: newUser.id,
                    type: key === "photo" ? "PHOTO" : key === "aadhaarFront" ? "AADHAAR_FRONT" : "AADHAAR_BACK",
                    url: value
                }));
                await prisma.document.createMany({
                    data: arrayOfDocs
                });

                await prisma.log.create({
                    data: {
                        entityId: newUser.id,
                        entityType: "USER",
                        logType: "CREATE",
                        performedById: ctx.session?.user.id as string,
                        afterChange: JSON.stringify(newUser),
                        description: `user ${newUser.id} created by ${ctx.session?.user.userId}`
                    }
                });

                const html = await render(React.createElement(WelcomeEmail, { name: newUser.name, email: newUser.email }));
                await sendEmail({
                    to: newUser.email,
                    subject: "Welcome to Kisna",
                    html: html
                });
                const { password, ...userWithoutPassword } = newUser;
                return userWithoutPassword;
            } catch (error) {
                console.error("Error creating user:", error);
                throw error;


            }
        })
});