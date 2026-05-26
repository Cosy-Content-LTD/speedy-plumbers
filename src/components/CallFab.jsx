import Icon from "./Icon";
import { site } from "../data/site";
import "./CallFab.css";

export default function CallFab() {
  return (
    <a href={site.phoneHref} className="call-fab" aria-label={`Call ${site.phone}`}>
      <span className="call-fab__ring" aria-hidden="true" />
      <Icon name="phone" size={22} />
      <span className="call-fab__label">Call now</span>
    </a>
  );
}
