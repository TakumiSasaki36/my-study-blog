import type { ReactNode } from "react";
import type { HeaderProps } from "../../common/header";
import type { NavigationProps } from "../../common/navigation";

export type MainLayoutProps = {
    children: ReactNode;
    headerProps: HeaderProps;
    navigationProps: NavigationProps
}