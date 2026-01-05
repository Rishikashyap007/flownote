import { useEffect } from "react";

export const useDebounce = <T>(key: string, delay: 500, value: T) => {


    useEffect(() => {
        const timer = setTimeout(() => {
            localStorage.setItem(key, JSON.stringify(value))
        }, delay)
        return () => clearTimeout(timer)
    }, [value, delay, key])

}