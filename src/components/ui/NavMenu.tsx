import { useTranslation } from "react-i18next";
import { cn } from "cn";
import { NavItem } from "@/components/ui/NavItem";
import LanguageSwitcher from "@/components/LanguageSwitcher";


type NavMenuProps = {
  mobile?: boolean;
  onClick?: () => void;
}

export const NavMenu = ({ mobile, onClick }: NavMenuProps) => {
  const { t } = useTranslation();

  const internalLinks = [
    { id: "about", label: t("navbar.about"), path: "#about" },
    { id: "projects", label: t("navbar.projects"), path: "#projects" },
    { id: "certifications", label: t("navbar.certifications"), path: "#certifications" },
    { id: "contact", label: t("navbar.contact"), path: "#contact" },
  ];

  return (
    <nav 
      className={cn(
        "flex",
        mobile 
          ? "flex-col gap-4 py-4" 
          : "gap-6 py-1"
      )}
    >
      {internalLinks.map(link => (
        <NavItem 
          key={link.id} 
          text={link.label} 
          href={link.path} 
          onClick={() => {onClick && onClick()}} 
        />
      ))}
      <LanguageSwitcher />
    </nav>
  )
}
