"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { logoutSuccess } from "../store/store";
import { useDeleteTodoMutation, useCreateTodoMutation } from "../services/todoSlice";
import MessageDlg from "../components/MessageDlg";
import ThemeToggleSwitch from "../components/ThemeToggleSwitch";// 1. Tema butonunu içeri aktardık
import { Typography, Button, Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, useTheme } from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import { useDeleteUserMutation } from "../services/userSlice";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const theme = useTheme(); // MUI tema erişimi

  const isAuthenticated = useSelector((state: any) => state.auth?.isAuthenticated);
  const currentUser = useSelector((state: any) => state.auth?.user);

  const isAdmin = currentUser?.role === "Admin" || currentUser?.isAdmin || currentUser?.role === "admin";

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      const localLoggedIn = localStorage.getItem("isLoggedIn") === "true";
      
      if (!isAuthenticated && !localLoggedIn && pathname !== "/login") {
        router.push("/login");
      }
    }
  }, [mounted, isAuthenticated, pathname, router]);

  const [deleteTodo] = useDeleteTodoMutation();
  const [createTodo] = useCreateTodoMutation();
  const [deleteUser] = useDeleteUserMutation();

  if (!mounted) {
    return null; 
  }

  if (pathname === "/login") {
    return <>{children}</>;
  }

  const handleGlobalConfirm = async (key: string, targetId: any) => {
    try {
      if (key === "delete_todo") {
        await deleteTodo(targetId).unwrap();
      } else if (key === "delete_user") {
        await deleteUser(targetId).unwrap();
      } else if (key === "create_todo") {
        await createTodo({
          id: Date.now(),
          userId: targetId.userId,
          title: targetId.title,
          completed: false
        }).unwrap();
        
        console.log("Yeni görev başarıyla sunucuya eklendi.");
      }
    } catch (error) {
      console.error("Global onay işlemi yürütülürken hata oluştu:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    dispatch(logoutSuccess()); 
    router.push("/login");
  };

  const navItems = [
    ...(isAdmin ? [{ text: "Kullanıcılar", path: "/users", icon: <PeopleIcon /> }] : []),
    ...(currentUser?.id ? [{ text: "Sayfam", path: `/users/${currentUser.id}`, icon: <AccountBoxIcon /> }] : []),
    { text: "Panel", path: "/dashboard", icon: <DashboardIcon /> },
    { text: "Profil", path: "/profile", icon: <AccountCircleIcon /> },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary", display: "flex" }}>
      
      {/* SOL PANEL (SIDEBAR) */}
      <Box 
        component="aside"
        sx={{ 
          width: { xs: "100%", md: "20%" }, 
          minWidth: { md: "240px" },
          bgcolor: "background.paper", 
          borderRight: "1px solid",
          borderColor: "divider",
          display: "flex",
          flexDirection: "column",
          justify: "space-between",
          p: 3,
          height: "100vh",
          position: "sticky",
          top: 0
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
          
          {/* Üst Kısım: Logo ve Menü Linkleri */}
          <Box>
            <Typography
              variant="h6"
              sx={{ 
                fontWeight: "bold", 
                color: theme.palette.primary.main, 
                cursor: "pointer",
                mb: 4,
                textAlign: "center",
                letterSpacing: "0.5px"
              }}
              onClick={() => router.push(isAdmin ? "/users" : "/dashboard")}
            >
              RTK-Management
            </Typography>

            <Divider sx={{ mb: 3 }} />

            {/* Menü Linkleri */}
            <List sx={{ p: 0, display: "flex", flexDirection: "column", gap: 1 }}>
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <ListItem key={item.path} disablePadding>
                    <ListItemButton
                      onClick={() => router.push(item.path)}
                      sx={{
                        borderRadius: 2,
                        bgcolor: isActive ? (theme.palette.mode === 'dark' ? 'rgba(0, 112, 243, 0.15)' : 'rgba(0, 112, 243, 0.08)') : 'transparent',
                        color: isActive ? theme.palette.primary.main : 'text.secondary',
                        "&:hover": {
                          bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
                          color: 'text.primary'
                        },
                        px: 2,
                        py: 1.5
                      }}
                    >
                      <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                        {item.icon}
                      </ListItemIcon>
                      <ListItemText 
                        primary={item.text} 
                        sx={{
                          "& .MuiListItemText-primary": {
                            fontWeight: isActive ? 700 : 500,
                            fontSize: "0.95rem"
                          }
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
          </Box>

          {/* Alt Kısım: Tema Butonu ve Çıkış Yap */}
          <Box sx={{ mt: "auto", pt: 2 }}>
            <Divider sx={{ mb: 2 }} />

            {/* 🌙 ☀️ TEMA SWITCH BUTONU */}
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
              <ThemeToggleSwitch />
            </Box>

            <Button
              fullWidth
              variant="outlined"
              color="error"
              startIcon={<ExitToAppIcon />}
              onClick={handleLogout}
              sx={{ 
                textTransform: "none", 
                fontWeight: "bold",
                py: 1.2,
                borderRadius: 2
              }}
            >
              Çıkış Yap
            </Button>
          </Box>

        </Box>
      </Box>

      {/* SAĞ PANEL (İÇERİK ALANI) */}
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          p: { xs: 3, md: 5 }, 
          overflowY: "auto",
          height: "100vh"
        }}
      >
        {children}
      </Box>

      {/* Global Onay Kutusu */}
      <MessageDlg onConfirm={handleGlobalConfirm} />

    </Box>
  );
}