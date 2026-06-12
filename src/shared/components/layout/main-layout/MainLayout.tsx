import "./MainLayout.css";
import type { MainLayoutProps } from "./types";
import { Header } from "../../common/header";
import { Navigation } from "../../common/navigation";

export function MainLayout({ 
    children,
    headerProps,
    navigationProps
}: MainLayoutProps) {
    return (
        <div className="main-layout">
            <Header {...headerProps}/>
            <Navigation {...navigationProps}/>
            
            <main className="main-layout__content">{children}</main>
        </div>
    );
}