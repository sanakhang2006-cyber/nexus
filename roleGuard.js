export const ROLES = {
  INVESTOR: "Investor",
  ENTREPRENEUR: "Entrepreneur",
};

export function isInvestor(user)     { return user?.role === ROLES.INVESTOR; }
export function isEntrepreneur(user) { return user?.role === ROLES.ENTREPRENEUR; }

export function getNavForRole(role) {
  const common = [
    { id: "dashboard",  label: "Dashboard",  icon: "🏠" },
    { id: "calendar",   label: "Calendar",   icon: "📅" },
    { id: "video",      label: "Video Call", icon: "📹" },
    { id: "documents",  label: "Documents",  icon: "📄" },
    { id: "payments",   label: "Payments",   icon: "💳" },
    { id: "security",   label: "Security",   icon: "🔐" },
    { id: "messages",   label: "Messages",   icon: "💬" },
    { id: "settings",   label: "Settings",   icon: "⚙️" },
  ];
  if (role === ROLES.INVESTOR)     return [...common, { id: "portfolio", label: "Portfolio", icon: "📊" }];
  if (role === ROLES.ENTREPRENEUR) return [...common, { id: "pitch",     label: "My Pitch",  icon: "🚀" }];
  return common;
}