import { useState, useEffect } from 'react';

const useIsDesktop = (breakpoint = 768) => {
    const [isDesktop, setIsDesktop] = useState(
        typeof window !== 'undefined' ? window.innerWidth >= breakpoint : false
    );

    useEffect(() => {
        const check = () => setIsDesktop(window.innerWidth >= breakpoint);
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, [breakpoint]);

    return isDesktop;
};

export default useIsDesktop;
