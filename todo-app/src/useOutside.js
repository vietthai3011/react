import { useEffect } from "react";

/**
 * Dùng để detect click ngoài 1 element (vd sidebar, modal, dropdown)
 * @param {React.RefObject} ref - ref của element cần theo dõi
 * @param {Function} handler - callback khi click bên ngoài
 */
export function useClickOutside(ref, handler) {
    useEffect(() => {
        function handleClickOutSide(event) {
            console.log(ref.current && !ref.current.contains(event.target));
            if (ref.current && !ref.current.contains(event.target)) handler();
        }

        document.addEventListener("mousedown", handleClickOutSide);
        document.addEventListener("touchstart", handleClickOutSide);

        return () => {
            document.removeEventListener("mousedown", handleClickOutSide);
            document.removeEventListener("touchstart", handleClickOutSide);
        };
    });
}
