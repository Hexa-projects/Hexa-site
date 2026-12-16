import { Link } from "react-router-dom";
import type { NavItem } from "@/data/navigation";

/** Link de um item do menu: itens externos (outro site ou domínio) viram <a href>, os demais <Link>. */
const NavAnchor = ({ item, ...rest }: { item: Pick<NavItem, "href" | "external"> } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) =>
  item.external ? <a href={item.href} {...rest} /> : <Link to={item.href} {...rest} />;

export default NavAnchor;
