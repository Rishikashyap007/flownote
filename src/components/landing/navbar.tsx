"use client";

import { Menu, User, X, LogOut, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Logo } from "../common/logo";
import { useAppSelector, useAppDispatch } from "@/store/hook";
import Link from "next/link";
import { Button } from "../ui/button";
import { AuthUser } from "@/types/user";
import { logoutThunk } from "@/slices/authSlice";
import { useRouter } from "next/navigation";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const desktopMenus = isAuthenticated
    ? ["Dashboard", "Tasks", "Notes"]
    : ["Features", "Security", "Pricing"];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-8xl">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Logo />
          <DesktopMenu
            menus={desktopMenus}
            isAuthenticated={isAuthenticated}
            user={user as AuthUser}
          />
          <MobileMenuButton
            isOpen={isMobileMenuOpen}
            setIsOpen={setIsMobileMenuOpen}
          />
        </div>
      </div>
      <MobileMenu
        isOpen={isMobileMenuOpen}
        isAuthenticated={isAuthenticated}
        user={user as AuthUser}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </nav>
  );
};

const menuRoutes: Record<string, string> = {
  Dashboard: "/dashboard",
  Tasks: "/tasks",
  Notes: "/notes",
  Features: "#features",
  Security: "#security",
  Pricing: "#pricing",
};

const DesktopMenu = ({
  menus,
  isAuthenticated,
  user,
}: {
  menus: string[];
  isAuthenticated: boolean;
  user: AuthUser ;
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogout = async () => {
    await dispatch(logoutThunk());
    router.push("/");
    setShowUserMenu(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showUserMenu]);

  return (
    <div className="hidden md:flex items-center space-x-8">
      {menus.map((item) => (
        <Link
          key={item}
          href={menuRoutes[item]}
          className="text-slate-700 hover:text-emerald-600 transition-colors font-medium"
        >
          {item}
        </Link>
      ))}

      {!isAuthenticated ? (
        <>
          <Link
            href="/login"
            className="text-slate-700 hover:text-emerald-600 transition-colors font-medium"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all shadow-md hover:shadow-lg font-semibold"
          >
            Get Started
          </Link>
        </>
      ) : (
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {user?.username?.charAt(0).toUpperCase() || "U"}
            </div>
            <span className="text-slate-700 font-medium">{user?.username}</span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 transition-transform ${
                showUserMenu ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-900">
                  {user?.username}
                </p>
                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
              </div>

              <div className="py-1">
                {/* <Link
                  href="/profile"
                  className="flex items-center space-x-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                  onClick={() => setShowUserMenu(false)}
                >
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </Link> */}

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
type MobileMenuButton = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};
const MobileMenuButton = ({ isOpen, setIsOpen }: MobileMenuButton) => (
  <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
    {isOpen ? (
      <X className="w-6 h-6 text-slate-800" />
    ) : (
      <Menu className="w-6 h-6 text-slate-800" />
    )}
  </button>
);

type MobileMenu = {
  isOpen: boolean;
  isAuthenticated: boolean;
  user: AuthUser;
  onClose: () => void;
};

const MobileMenu = ({ isOpen, isAuthenticated, user, onClose }: MobileMenu) => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogout = async () => {
    await dispatch(logoutThunk());
    router.push("/");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
      <div className="px-4 py-4 space-y-3">
        {isAuthenticated ? (
          <>
            {/* User Info */}
            <div className="pb-3 border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-full flex items-center justify-center text-white font-semibold">
                  {user?.username?.charAt(0).toUpperCase() || "U"}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    {user?.username}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {user?.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <Link
              href="/dashboard"
              className="block py-2 text-slate-700 hover:text-emerald-600 font-medium"
              onClick={onClose}
            >
              Dashboard
            </Link>
            <Link
              href="/tasks"
              className="block py-2 text-slate-700 hover:text-emerald-600 font-medium"
              onClick={onClose}
            >
              Tasks
            </Link>
            <Link
              href="/notes"
              className="block py-2 text-slate-700 hover:text-emerald-600 font-medium"
              onClick={onClose}
            >
              Notes
            </Link>
            {/* <Link
              href="/profile"
              className="block py-2 text-slate-700 hover:text-emerald-600 font-medium"
              onClick={onClose}
            >
              Profile
            </Link> */}

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="w-full py-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-semibold flex items-center justify-center space-x-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <a
              href="#features"
              className="block py-2 text-slate-700 hover:text-emerald-600 font-medium"
            >
              Features
            </a>
            <a
              href="#security"
              className="block py-2 text-slate-700 hover:text-emerald-600 font-medium"
            >
              Security
            </a>
            <a
              href="#pricing"
              className="block py-2 text-slate-700 hover:text-emerald-600 font-medium"
            >
              Pricing
            </a>
            <Link
              href="/login"
              className="block py-2 text-slate-700 hover:text-emerald-600 font-medium"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="block w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg text-center font-semibold"
            >
              Get Started
            </Link>
          </>
        )}
      </div>
    </div>
  );
};
