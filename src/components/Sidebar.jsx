import { Link } from "react-router-dom";
import { AiOutlineDashboard } from "react-icons/ai"; // icône dashboard
import { FaHotel } from "react-icons/fa";           // icône hôtel
import { GiHamburgerMenu } from "react-icons/gi";

function Sidebar({ isOpen, setIsOpen, isMobile }) {
  return (
    <>
      {/* Hamburger visible seulement sur mobile */}
      {isMobile && (
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <GiHamburgerMenu size={28} color="#000" />
        </div>
      )}

      {/* Sidebar */}
      <div className={`sidebar ${isMobile && isOpen ? "open" : ""}`}>
        <h2>Principal</h2>
        <ul>
          <li>
            <Link to="/" onClick={() => isMobile && setIsOpen(false)}>
              <AiOutlineDashboard size={20} /> {/* icône dashboard */}
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/hotels" onClick={() => isMobile && setIsOpen(false)}>
              <FaHotel size={20} /> {/* icône hôtel */}
              Liste des hôtels
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Sidebar;
