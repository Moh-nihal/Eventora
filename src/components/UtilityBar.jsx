import { site } from '../data/site.js';

export default function UtilityBar() {
  return (
    <div className="utility">
      <div className="wrap utility__inner">
        <span className="utility__address">{site.address.oneLine}</span>
        <a href={site.phoneHref}>{site.phoneDisplay}</a>
      </div>
    </div>
  );
}
