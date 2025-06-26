"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Phone, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import Image from "next/image";
import JobWinnerLogo from "@/public/job-winner-logo.svg";
import { useSession, signOut } from "next-auth/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DEFAULT_AVATAR } from "@/constants";
import { userService } from "@/services";

export default function Header() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  // State để lưu url avatar
  const [avatarUrl, setAvatarUrl] = useState<string>(DEFAULT_AVATAR);

  useEffect(() => {
    const fetchProfileAvatar = async () => {
      if (status === "authenticated" && session?.user?.id) {
        try {
          const profile = await userService.getUserProfile(session.user.id);
          setAvatarUrl(profile.profilePicture || DEFAULT_AVATAR);
        } catch {
          setAvatarUrl(DEFAULT_AVATAR);
        }
      } else {
        setAvatarUrl(DEFAULT_AVATAR);
      }
    };
    fetchProfileAvatar();
  }, [status, session]);

  console.log("Session status:", status);
  console.log("Session data:", session);

  const handleLogout = async () => {
    await signOut({ 
      callbackUrl: "/auth/login",
      redirect: true
    });
  };

  return (
    <header className="bg-white dark:bg-black border-b px-4 md:px-8">
      <div className="flex justify-between items-center py-2 text-sm text-gray-600 dark:text-gray-300">
        <ul className="flex space-x-6">
          <li>
            <Link
              href="/"
              className={pathname === "/" ? "text-blue-600 font-semibold" : ""}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about-us"
              className={
                pathname === "/about-us" ? "text-blue-600 font-semibold" : ""
              }
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/jobs"
              className={
                pathname === "/jobs" ? "text-blue-600 font-semibold" : ""
              }
            >
             Jobs
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/job-seeker/my-profile"
              className={
                pathname === "/dashboard/job-seeker/my-profile"
                  ? "text-blue-600 font-semibold"
                  : ""
              }
            >
              Profile
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/recruiter"
              className={
                pathname === "/dashboard/recruiter"
                  ? "text-blue-600 font-semibold"
                  : ""
              }
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              href="/generate-cv"
              className={
                pathname === "/generate-cv" ? "text-blue-600 font-semibold" : ""
              }
            >
              CV Builder
            </Link>
          </li>
          <li>
            <Link
              href="/upload-cv"
              className={
                pathname === "/upload-cv" ? "text-blue-600 font-semibold" : ""
              }
            >
              CV Reader
            </Link>
          </li>
          <li>
            <Link
              href="/contact-us"
              className={
                pathname === "/contact-us" ? "text-blue-600 font-semibold" : ""
              }
            >
              Customer Supports
            </Link>
          </li>
          <li>
            <Link
              href="/blog"
              className={
                pathname === "/blog" ? "text-blue-600 font-semibold" : ""
              }
            >
             Blogs
            </Link>
          </li>
        </ul>
        <div className="flex items-center space-x-2">
          <Phone className="h-4 w-4" />
          <span className="text-xs">+84 7890135</span>
        </div>
      </div>

      <div className="flex items-center justify-between py-4">
        <Link href={"/"} >
          <div className="flex items-center space-x-2">
            <Image
              src={JobWinnerLogo}
              alt="Logo"
              className="w-6 h-6 text-blue-600"
            />
            <span className="text-xl font-semibold text-black dark:text-white">
              WXS
            </span>
          </div>
        </Link>
        <div className="w-full md:w-1/2 mt-2 md:mt-0">
          <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-md px-3 py-2">
            <Search className="h-4 w-4 text-gray-500 dark:text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search, test, business real test experience..."
              className="bg-transparent focus:outline-none w-full text-sm text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4 mt-2 md:mt-0">
          {status === "authenticated" && session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={avatarUrl} alt={session.user?.name || ""} />
                    <AvatarFallback>{session.user?.name?.[0] || "U"}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{session.user?.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {session.user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href="/auth/login">
                <Button
                  variant="ghost"
                  className="text-sm text-gray-700 dark:text-white"
                >
                  Login
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button className="text-sm bg-blue-500 hover:bg-blue-600 text-white">
                  Sign up
                </Button>
              </Link>
            </>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
