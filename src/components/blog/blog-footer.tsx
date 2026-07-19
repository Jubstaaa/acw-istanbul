// Legacy blog #colophon — a thin solid yellow band with centered dark copyright.
export function BlogFooter() {
    return (
        <footer className="bg-[#ffe900] p-5 text-center text-xs text-[#231f20]">
            Copyright © {new Date().getFullYear()} ACW İSTANBUL REKLAM AJANSI -
            All rights reserved.
        </footer>
    )
}
