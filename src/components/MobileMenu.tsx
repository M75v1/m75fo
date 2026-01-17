import { useState } from "react";
import { Authenticated, Unauthenticated } from "convex/react";

interface MobileMenuProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isAdmin: boolean;
  userEmail?: string;
}

export default function MobileMenu({ currentPage, onNavigate, isAdmin, userEmail }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { key: "home", label: "الرئيسية", public: true },
    { key: "products", label: "المنتجات", public: true },
    { key: "orders", label: "طلباتي", public: false },
    { key: "admin", label: "لوحة التحكم", public: false, adminOnly: true },
    { key: "terms", label: "الشروط", public: true },
    { key: "contact", label: "اتصل بنا", public: true },
  ];

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-300 hover:text-white p-2"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bg-black/95 backdrop-blur-sm border-b border-purple-500/20 z-40">
          <div className="px-4 py-6 space-y-4">
            {menuItems.map((item) => {
              if (!item.public) {
                return (
                  <Authenticated key={item.key}>
                    {(!item.adminOnly || isAdmin) && (
                      <button
                        onClick={() => {
                          onNavigate(item.key);
                          setIsOpen(false);
                        }}
                        className={`block w-full text-right px-3 py-2 rounded-md text-base font-medium transition-colors ${
                          currentPage === item.key
                            ? "text-purple-400 bg-purple-400/10"
                            : "text-gray-300 hover:text-purple-400"
                        }`}
                      >
                        {item.label}
                      </button>
                    )}
                  </Authenticated>
                );
              }

              return (
                <button
                  key={item.key}
                  onClick={() => {
                    onNavigate(item.key);
                    setIsOpen(false);
                  }}
                  className={`block w-full text-right px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    currentPage === item.key
                      ? "text-purple-400 bg-purple-400/10"
                      : "text-gray-300 hover:text-purple-400"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="border-t border-gray-700 pt-4">
              <Authenticated>
                <div className="text-gray-300 text-sm mb-2">
                  مرحباً، {userEmail}
                </div>
              </Authenticated>
              <Unauthenticated>
                <button
                  onClick={() => {
                    onNavigate("login");
                    setIsOpen(false);
                  }}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  تسجيل الدخول
                </button>
              </Unauthenticated>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
