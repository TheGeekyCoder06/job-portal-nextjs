
import Header from "../header/index.js";
export function CommonLayout({children}){
    return (
        <div className="mx-auto max-w-7xl p-6 lg:px-8">
            {/* Header Componenet */}
            <Header />
            {/* Main component */}
            <main>{children}</main>
        </div>
    )
}