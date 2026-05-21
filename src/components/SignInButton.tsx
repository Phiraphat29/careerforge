"use client";

import { Button } from "@heroui/react";
import { supabase } from "@/lib/supabase/client";

export default function SignInButton() {
    const handleSignInWithGoogle = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${location.origin}/auth/callback`,
            },
        });
        if (error) {
            console.log("Error logging in:", error.message);
        }
    };

    return (
        <Button
            onPress={handleSignInWithGoogle}
            variant='outline'
            className="w-full h-10 mt-4 border-2 border-blue-600 text-blue-700 hover:bg-linear-to-r from-blue-700 via-blue-600 to-blue-500 hover:text-white transition-all duration-300"
        >
            ดำเนินการต่อด้วย
            <i className="fa-brands fa-google"></i>
        </Button>
    );
}