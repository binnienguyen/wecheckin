import React from 'react';

interface FlagIconProps {
    size?: number;
    style?: React.CSSProperties;
}

// Vietnam Flag Icon
export const VietnamFlag: React.FC<FlagIconProps> = ({ size = 24, style }) => (
    <svg
        width={size}
        height={size * 0.67}
        viewBox="0 0 30 20"
        style={{ borderRadius: 2, ...style }}
    >
        <rect width="30" height="20" fill="#da251d" />
        <polygon
            points="15,4 16.76,9.41 22.5,9.41 17.87,12.59 19.63,18 15,14.82 10.37,18 12.13,12.59 7.5,9.41 13.24,9.41"
            fill="#ffff00"
        />
    </svg>
);

// USA Flag Icon
export const USAFlag: React.FC<FlagIconProps> = ({ size = 24, style }) => (
    <svg
        width={size}
        height={size * 0.53}
        viewBox="0 0 30 16"
        style={{ borderRadius: 2, ...style }}
    >
        {/* Red and white stripes */}
        <rect width="30" height="16" fill="#bf0a30" />
        <rect y="1.23" width="30" height="1.23" fill="#fff" />
        <rect y="3.69" width="30" height="1.23" fill="#fff" />
        <rect y="6.15" width="30" height="1.23" fill="#fff" />
        <rect y="8.62" width="30" height="1.23" fill="#fff" />
        <rect y="11.08" width="30" height="1.23" fill="#fff" />
        <rect y="13.54" width="30" height="1.23" fill="#fff" />
        {/* Blue canton */}
        <rect width="12" height="8.62" fill="#002868" />
        {/* Stars (simplified) */}
        <g fill="#fff" fontSize="2">
            <text x="1" y="2">★</text>
            <text x="3.5" y="2">★</text>
            <text x="6" y="2">★</text>
            <text x="8.5" y="2">★</text>
            <text x="11" y="2">★</text>
            <text x="2.25" y="3.5">★</text>
            <text x="4.75" y="3.5">★</text>
            <text x="7.25" y="3.5">★</text>
            <text x="9.75" y="3.5">★</text>
            <text x="1" y="5">★</text>
            <text x="3.5" y="5">★</text>
            <text x="6" y="5">★</text>
            <text x="8.5" y="5">★</text>
            <text x="11" y="5">★</text>
            <text x="2.25" y="6.5">★</text>
            <text x="4.75" y="6.5">★</text>
            <text x="7.25" y="6.5">★</text>
            <text x="9.75" y="6.5">★</text>
            <text x="1" y="8">★</text>
            <text x="3.5" y="8">★</text>
            <text x="6" y="8">★</text>
            <text x="8.5" y="8">★</text>
            <text x="11" y="8">★</text>
        </g>
    </svg>
);
