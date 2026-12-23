import { NavLink } from "react-router-dom";
import "./Menu.scss";

type MenuProps = {
  closeMenu: () => void;
  mobile?: boolean;
  compact?: boolean;
};

const links = [
  { to: "/support-communication", label: "Supports de communication" },
  { to: "/broderie", label: "Personnalisation textile" },
  { to: "/community-management", label: "Community management" },
  { to: "/identite-visuelle", label: "Identité visuelle" },
  { to: "/consulting", label: "Consulting" },
  { to: "/votre-projet", label: "Votre projet" },
];

export default function Menu({ closeMenu, mobile = false, compact = false }: MenuProps) {
  return (
    <nav aria-label="Navigation principale">
      <ul className={`menu ${compact ? "menu--compact" : ""}`}>
        {mobile && (
          <li className="menu__item" onClick={closeMenu} style={{ animationDelay: "0s" }}>
            <NavLink to="/">Accueil</NavLink>
          </li>
        )}
        {links.map((link, i) => (
          <li key={link.to} onClick={closeMenu} className="menu__item" style={{ animationDelay: `${(i + 1) * 0.07}s` }}>
            <NavLink to={link.to}>{link.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
