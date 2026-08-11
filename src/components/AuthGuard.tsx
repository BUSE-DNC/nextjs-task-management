"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "../store/store"; // store klasör yapına göre gerekirse yolunu kontrol et (../../store de olabilir)

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  
  // Kontrolü tamamen merkezi Redux store'a devrediyoruz
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);

  useEffect(() => {
    // Eğer kullanıcı giriş yapmadıysa ve /login sayfası dışındaki güvenli bir sayfaya gitmeye çalışıyorsa
    if (!isLoggedIn && pathname !== "/login") {
      router.replace("/login");
    }
    // Eğer kullanıcı zaten giriş yapmışsa ve tekrar /login sayfasına girmeye çalışıyorsa, onu ana merkeze geri at
    else if (isLoggedIn && pathname === "/login") {
      router.replace("/users");
    }
  }, [isLoggedIn, pathname, router]);

  // Eğer kullanıcı giriş yapmadıysa ve korumalı bir sayfadaysa içeriği hiç render etme (Flaş çakmasını önler)
  if (!isLoggedIn && pathname !== "/login") {
    return null;
  }

  return <>{children}</>;
}