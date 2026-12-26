'use client'
import { usePlanContext } from '@/context/PlanContext';

import Link from 'next/link';
import React from 'react';

const NavbarButton = () => {
    const {plan,saved   } = usePlanContext();
    
    return (
        <div>
            <Link href={'/myplan'}><button className="btn">Plan({plan.length})</button></Link>
            <Link href={'/myplan'}><button className="btn">Saved({saved.length})</button></Link>
        </div>
    );
};

export default NavbarButton;