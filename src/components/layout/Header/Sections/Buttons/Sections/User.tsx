"use client";
import { useEffect, useState } from "react";
import { FiUser } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";

import { onAuthStateChanged, User as FirebaseUser, } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function User() {
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(
            auth,
            (currentUser) => {
                setUser(currentUser);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    return (
        <Link href="/user" 
        className="p-2 rounded-xl bg-background text-black hover:bg-beige/50 hover:text-black transition-all duration-200 group flex items-center justify-center min-w-10 min-h-10 overflow-hidden border border-black/5"> 
            {!loading && user?.photoURL ? (
                <div className="relative w-7 h-7 rounded-full overflow-hidden border border-green/30 transition-transform group-hover:scale-105">
                    <Image
                        src={user.photoURL}
                        alt={`Foto de ${user.displayName || "Usuário"}`}
                        fill
                        unoptimized
                        className="object-cover"
                        sizes="28px"
                    />
                </div>
            ) : (
                <FiUser size={22} className="group-hover:scale-105 transition-transform text-black"
                />
            )}
        </Link>
    );
}