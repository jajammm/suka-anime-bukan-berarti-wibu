import React from "react";

interface LayoutProps {
    children: React.ReactNode;
}

const PageLayout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-base-200">
            <main className="container mx-auto px-4">{children}</main>
        </div>
    );
};

export default PageLayout;
