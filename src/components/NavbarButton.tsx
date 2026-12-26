import Link from 'next/link';
import React from 'react';

const NavbarButton = () => {
    return (
        <div>
            <Link href={'/myplan'}><button className="btn">Plan(0)</button></Link>
            <Link href={'/myplan'}><button className="btn">Saved(0)</button></Link>
        </div>
    );
};

export default NavbarButton;