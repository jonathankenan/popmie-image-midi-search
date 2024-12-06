import AlbumPage from '../app/album/page';
import MusicPage from '../app/music/page';
import React from 'react';
import Link from "next/link";
export default function TopBar() {
    return (
      <nav className="flex bg-transparent items-center py-2 px-5 w-full">
        <ul className="flex bg-transparent ml-5 justify-center w-full">
          <Link href ="/album">
            <li className=" text-white font-[family-name:var(--font-futura)] cursor-pointer"> Album </li>  
          </Link>
          <Link href ="/music">
            <li className="mr-6 text-white font-[family-name:var(--font-futura)] cursor-pointer"> Music </li>
          </Link>
        </ul>
      </nav>
    );
  }