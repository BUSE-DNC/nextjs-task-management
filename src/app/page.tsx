"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store"; // @/ alias kullanımı önerilir
import { Box, CircularProgress } from "@mui/material";

export default function RootPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  // Redux store'dan giriş durumunu kontrol ediyoruz
  const isLoggedIn = useSelector((state: RootState) => state.auth?.isLoggedIn);

  // İstemci tarafında sayfanın mount olduğunu doğruluyoruz
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (isLoggedIn) {
      // Giriş yapılmışsa direkt kullanıcılar sayfasına yönlendir
      router.replace("/users");
    } else {
      // Giriş yapılmadıysa login sayfasına yönlendir
      router.replace("/login");
    }
  }, [isLoggedIn, router, mounted]);

  // Sayfa yönlenene kadar kısa bir yüklenme ekranı göstererek beyaz ekran/404 anomalisini engelliyoruz
  return (
    <Box 
      sx={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        minHeight: "100vh", 
        bgcolor: "#0a0a0a" 
      }}
    >
      <CircularProgress size={40} sx={{ color: "#0070f3" }} />
    </Box>
  );
}