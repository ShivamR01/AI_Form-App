import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";

import {
  ChevronDown,
  Plus,
  Layers,
  Wand2,
  Settings,
  LogOut,
} from "lucide-react";

interface Form {
  id: string;
  title: string;
}

const Navbar: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [recentForms, setRecentForms] = useState<Form[]>([]);

  useEffect(() => {
    if (!user) return;

    const fetchForms = async () => {
      const { data, error } = await supabase
        .from("forms")
        .select("id,title")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(3);

      if (!error && data) setRecentForms(data);
    };

    fetchForms();
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "Pricing", path: "/pricing" },
  ];

  const DropdownLink: React.FC<{
    to: string;
    icon: React.ElementType;
    children: React.ReactNode;
  }> = ({ to, icon: Icon, children }) => (
    <Link
      to={to}
      className="group flex items-center px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
    >
      <Icon className="w-5 h-5 mr-3 text-slate-400 group-hover:text-blue-500 transition" />
      {children}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/90 shadow-sm border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors"
          >
            <Wand2 className="w-6 h-6 text-blue-600" />
            AIFormGen
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="px-4 py-2 rounded-md text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-3">
            {user ? (
              <div className="relative group">
                <button className="flex items-center p-1 rounded-full bg-white border border-slate-200 hover:shadow-md transition-all focus:ring-2 focus:ring-blue-500">
                  {user.user_metadata?.avatar_url ? (
                    <img
                      src={user.user_metadata.avatar_url}
                      alt="avatar"
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {user.email?.[0].toUpperCase()}
                    </div>
                  )}
                  <ChevronDown className="w-4 h-4 ml-1 text-slate-500" />
                </button>

                {/* Dropdown */}
                <div
                  className="absolute right-0 mt-2 w-72 origin-top-right bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden
                             opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                             translate-y-2 group-hover:translate-y-0 transition-all duration-200 z-50"
                >
                  <div className="p-2">
                    {/* User Info */}
                    <div className="px-2 py-1 mb-1">
                      <p className="text-sm font-medium text-slate-800">
                        {user.email}
                      </p>
                      <p className="text-xs text-slate-500">Personal Account</p>
                    </div>

                    <div className="border-t border-slate-100 my-1"></div>

                    <h3 className="px-3 pt-2 pb-1 text-xs font-semibold text-slate-500 uppercase">
                      Quick Links
                    </h3>

                    <div className="grid grid-cols-1 gap-1 p-1">
                      <DropdownLink to="/dashboard" icon={Layers}>
                        Dashboard
                      </DropdownLink>

                      <DropdownLink to="/generator" icon={Plus}>
                        Create Form
                      </DropdownLink>

                      <DropdownLink to="/settings" icon={Settings}>
                        Settings
                      </DropdownLink>
                    </div>

                    <div className="border-t border-slate-100 my-1"></div>

                    <h3 className="px-3 pt-2 pb-1 text-xs font-semibold text-slate-500 uppercase">
                      Recent Forms
                    </h3>

                    <div className="p-1">
                      {recentForms.length > 0 ? (
                        recentForms.map((form) => (
                          <Link
                            key={form.id}
                            to={`/form/${form.id}`}
                            className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 truncate"
                          >
                            {form.title}
                          </Link>
                        ))
                      ) : (
                        <p className="px-3 py-2 text-slate-400 text-sm">
                          No forms yet
                        </p>
                      )}
                    </div>

                    <div className="border-t border-slate-100 my-1"></div>

                    <button
                      onClick={handleSignOut}
                      className="w-full text-left flex items-center p-3 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition"
                    >
                      <LogOut className="w-5 h-5 mr-3 text-red-500" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                >
                  Sign Up Free
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-slate-600 hover:text-blue-600 hover:bg-slate-100 transition"
              >
                {isMobileMenuOpen ? (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-16 left-0 w-full bg-white border-t border-slate-200 shadow-lg z-40 transition-all duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-4"
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
            >
              {link.name}
            </Link>
          ))}

          <div className="border-t border-slate-200 pt-4 mt-4 space-y-2">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-blue-50"
                >
                  <Layers className="w-5 h-5 mr-3 text-slate-500" />
                  Dashboard
                </Link>

                <Link
                  to="/generator"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-blue-50"
                >
                  <Plus className="w-5 h-5 mr-3 text-slate-500" />
                  Create Form
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-blue-50"
                >
                  <Settings className="w-5 h-5 mr-3 text-slate-500" />
                  Settings
                </Link>

                <button
                  onClick={() => {
                    handleSignOut();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-5 h-5 mr-3 text-red-500" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-blue-50"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-center rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700"
                >
                  Sign Up Free
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
