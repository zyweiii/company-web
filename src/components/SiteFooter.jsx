import { Link } from "react-router";
import { BrandMark } from "./BrandMark";
import { ArrowIcon } from "./Icons";

const footerLabels = {
  "zh-TW": { company: "公司資訊", brands: "品牌入口", privacy: "隱私權政策", summary: "旗下品牌：有籽義麵、芝麻有籽、有好多籽" },
  en: { company: "Company", brands: "Brand links", privacy: "Privacy policy", summary: "Brands: Yoozi Pasta, Zhimayouzi, and 有好多籽" },
  ja: { company: "会社情報", brands: "ブランド", privacy: "プライバシーポリシー", summary: "ブランド：有籽義麵、芝麻有籽、有好多籽" },
  ko: { company: "회사 정보", brands: "브랜드", privacy: "개인정보 처리 안내", summary: "브랜드: 有籽義麵, 芝麻有籽, 有好多籽" },
  vi: { company: "Thông tin công ty", brands: "Thương hiệu", privacy: "Chính sách quyền riêng tư", summary: "Thương hiệu: 有籽義麵, 芝麻有籽 và 有好多籽" },
  id: { company: "Informasi perusahaan", brands: "Merek", privacy: "Kebijakan privasi", summary: "Merek: 有籽義麵, 芝麻有籽, dan 有好多籽" },
};

function FooterExternalLink({ href, label, newWindowLabel }) {
  return (
    <a href={href} rel="noreferrer" target="_blank">
      <span>{label}</span>
      <span className="sr-only">（{newWindowLabel}）</span>
      <ArrowIcon />
    </a>
  );
}

export function SiteFooter({ companyName, locale, newWindowLabel, route }) {
  const labels = footerLabels[locale] ?? footerLabels["zh-TW"];
  const year = new Date().getFullYear();

  return (
    <footer className="group-footer">
      <div className="group-footer__top section-shell">
        <div className="group-footer__identity">
          <Link aria-label={`${companyName} ${route.nav.home}`} className="wordmark" to="/">
            <BrandMark className="wordmark__mark" />
            <span>{companyName}</span>
          </Link>
          <p>{route.pageIntro.about.body}</p>
        </div>

        <nav aria-label={labels.company} className="group-footer__nav">
          <h2>{labels.company}</h2>
          <Link to="/about">{route.nav.about}</Link>
          <Link to="/locations">{route.nav.locations}</Link>
          <Link to="/news">{route.nav.news}</Link>
          <Link to="/careers">{route.nav.careers}</Link>
          <Link to="/contact">{route.nav.contact}</Link>
        </nav>

        <div className="group-footer__brands">
          <h2>{labels.brands}</h2>
          {route.contact.brandWebsites.map((link) => (
            <FooterExternalLink href={link.href} key={link.href} label={link.label} newWindowLabel={newWindowLabel} />
          ))}
        </div>
      </div>

      <div className="group-footer__bottom section-shell">
        <p>© {year} {companyName}. {labels.summary}</p>
        <Link to="/privacy">{labels.privacy}</Link>
      </div>
    </footer>
  );
}
