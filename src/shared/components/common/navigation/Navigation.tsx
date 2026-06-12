import "./Navigation.css"
import type { NavigationProps } from "./types"
import { withBase } from "../../../lib/withBase"

export function Navigation({
    siteTitle,
    logoImageSrc,
    items
}: NavigationProps) {
    return (
        <nav className="site-nav" aria-label="Main navigation">
            <div className="site-nav__inner">
                {(siteTitle || logoImageSrc) && (
                    <a href={withBase("/")} className="site-nav__brand" aria-label={`${siteTitle} home`}>
                        <span className="site-nav__brand-logo" aria-hidden="true">
                            <img
                                src={withBase(logoImageSrc)}
                                alt=""
                                className="site-nav__brand-logo-image"
                            />
                        </span>
                    </a>
                )}

                <ul className="site-nav__menu">
                    {items.map((item) => (
                        <li key={item.href} className="site-nav__menu-item">
                            <a
                                href={withBase(item.href)}
                                className={`site-nav__link ${item.isActive ? "is-active" : ""}`}
                                aria-current={item.isActive ? "page" : undefined}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}