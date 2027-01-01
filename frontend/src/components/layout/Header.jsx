import { Search } from "lucide-react";

function Header() {
    return (
        <header className="header">
            <div className="header-title">
                <h1>Sejm Rzeczypospolitej Polskiej</h1>
                <p>Interaktywna sala sejmowa</p>
            </div>

            <div className="search-box">
                <Search size={20} />
                <input
                    type="text"
                    placeholder="Szukaj posła..."
                />
            </div>
        </header>
    );
}

export default Header;