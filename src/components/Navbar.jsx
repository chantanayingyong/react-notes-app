import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <nav>
      <ul className="flex justify-end px-10 items-center w-full bg-rose-500 h-14 border-b-2 border-black gap-x-6 text-2xl text-white ">
        <li>
          <Link to="/" className="hover:text-gray-500">
            Home
          </Link>
        </li>
      </ul>
    </nav>
  );
}
