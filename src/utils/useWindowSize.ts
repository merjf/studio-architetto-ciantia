import { useEffect, useState } from "react";

const getSize = () => ({
    width: window.innerWidth,
    portrait: window.matchMedia("(orientation: portrait)").matches,
});

// Single resize listener per component, removed on unmount and
// throttled to one update per animation frame.
export const useWindowSize = () => {
    const [size, setSize] = useState(getSize);

    useEffect(() => {
        let frame = 0;
        const onResize = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => setSize(getSize()));
        };
        window.addEventListener("resize", onResize);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", onResize);
        };
    }, []);

    return size;
};
