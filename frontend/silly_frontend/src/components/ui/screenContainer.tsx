import type { ReactNode } from "react";
import Navbar from "./navbar";

interface setProps{
    children?: ReactNode
    style?: string
    centerContent?: boolean
    excludeNavbar?: boolean

}

export default function ScreenContainer({children, style, centerContent, excludeNavbar}:setProps){
    return (
        <div className={`bg-gray-600 min-h-screen ${style}`}>
            {!excludeNavbar && <Navbar/>}

            <div className={`${centerContent && "flex justify-center items-center flex-col"}`}>
                {children}
            </div>
        </div>
    )
}