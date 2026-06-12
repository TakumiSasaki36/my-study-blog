import { useEffect, useMemo, useState } from "react";
import "./Header.css"
import type { HeaderProps } from "./types";
import { withBase } from "../../../lib/withBase";

// image がない時のデフォルト設定
const DEFAULT_IMAGES = [
    ""
]

export function Header({
    siteTitle,
    subtitle,
    backgroundImages,
    logoImageSrc,
    primaryButtonLabel,
    primaryButtonHref,
    secondaryButtonLabel,
    secondaryButtonHref,
    rotateIntervalMs = 5000
}: HeaderProps) {
    const images = useMemo(() => {
        const list = backgroundImages?.filter(Boolean) ?? [];
        return list.length > 0 ? list : DEFAULT_IMAGES;
    }, [backgroundImages]);

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (images.length <= 1) return;

        const timerId = window.setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, rotateIntervalMs);

        return () => window.clearInterval(timerId);
    }, [images, rotateIntervalMs]);

    const currentBg = withBase(images[currentIndex]);

    return (
        <header
            className="hero-header"
            style={{
                backgroundImage:`
                    linear-gradient(
                        to bottom,
                        rgba(6,22,18,0.58),
                        rgba(6,22,18,0.42)
                    ),
                    url("${currentBg}")
                    `
            }}
        >
            <div className="hero-header__inner">
                <div className="hero-header__content">
                    <div className="hero-header__title-row">
                        {logoImageSrc ? (
                            <div className="hero-header__logo">
                                <img
                                    src={withBase(logoImageSrc)}
                                    alt=""
                                    className="hero-header__logo-image"
                                    aria-hidden="true"
                                />
                            </div>
                        ) : null}

                        <h1 className="hero-header__title">{siteTitle}</h1>
                    </div>

                    {subtitle ? (
                        <p className="hero-header__subtitle">{subtitle}</p>
                    ) : null}

                    <div className="hero-header__actions">
                        <a
                            href={withBase(primaryButtonHref)}
                            className="hero-header__button hero-header__button--primary"
                        >
                            {primaryButtonLabel}
                        </a>
                        <a
                            href={withBase(secondaryButtonHref)}
                            className="hero-header__button hero-header__button--secondary"
                        >
                            {secondaryButtonLabel}
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
}