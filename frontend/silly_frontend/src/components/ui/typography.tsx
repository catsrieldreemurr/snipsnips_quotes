import type { ReactNode } from "react";

interface TypographyProps {
    children?: ReactNode
    isBold?: boolean
    isCentered?: boolean
    variant?: 'h1' | 'h2' | 'h3' | 'p' | 'subtitle'
    style?: string
    isDark?: boolean
    customTextColor?: string
}

export default function Typography({ children, isBold, isCentered, variant, style , isDark, customTextColor}: TypographyProps) {
    const variableStyles = `${isBold && 'font-bold'} ${isCentered && 'text-center'}${style}`
    
    let commonStyles;
    if(customTextColor === undefined || customTextColor === ""){
      commonStyles = !isDark ? 'text-white' : 'text-black';
    }
    else {
      commonStyles = customTextColor
    }
    

    switch (variant) {
        case 'h1':
            return <h1 className={`${commonStyles} ${variableStyles} text-2xl sm:text-4xl`}>{children}</h1>
        case 'h2':
            return <h2 className={`${commonStyles} ${variableStyles} text-xl sm:text-3xl`}>{children}</h2>
        case 'h3':
            return <h3 className={`${commonStyles} ${variableStyles} text-lg sm:text-2xl`}>{children}</h3>
        case 'p':
            return <p className={`${commonStyles} ${variableStyles} text-sm sm:text-md`}>{children}</p>
        case 'subtitle':
            return <p className={`${variableStyles} text-md text-gray-400`}>{children}</p>
        default:
            return <p className={`${commonStyles} ${variableStyles}`}>{children}</p>
    }
}