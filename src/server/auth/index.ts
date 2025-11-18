import NextAuth from "next-auth";
import { cache } from "react";

import { authOptions } from "@/app/api/auth/[...nextauth]/options";

const { auth: uncachedAuth, handlers, signIn, signOut } = NextAuth(authOptions);

const auth = cache(uncachedAuth);

export { auth, handlers, signIn, signOut };
