import React from "react";

interface IconProps {
    className?: string;
}

const baseProps = {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "w-4 h-4"
};

/* Customer → User */
export const CustomerIcon = () => (
    <svg {...baseProps}>
        <path d="M20 21a8 8 0 0 0-16 0" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

/* Manager → Briefcase */
export const ManagerIcon = () => (
    <svg {...baseProps}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a4 4 0 0 1 8 0v2" />
    </svg>
);

/* Admin → Shield Check */
export const AdminIcon = () => (
    <svg {...baseProps}>
        <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
        <path d="M9 12l2 2 4-4" />
    </svg>
);

export const FullNameIcon: React.FC<IconProps> = ({ className }) => (
    <svg {...baseProps} className={className}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="8" cy="12" r="2" />
        <path d="M13 10h4M13 14h4" />
    </svg>
);

export const EmailIcon: React.FC<IconProps> = ({ className }) => (
    <svg {...baseProps} className={className}>
        <path d="M4 4h16v16H4z" />
        <path d="M22 6l-10 7L2 6" />
    </svg>
);

export const PasswordIcon: React.FC<IconProps> = ({ className }) => (
    <svg {...baseProps} className={className}>
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ className }) => (
    <svg {...baseProps} className={className}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2
      19.79 19.79 0 0 1-8.63-3.07
      19.5 19.5 0 0 1-6-6
      19.79 19.79 0 0 1-3.07-8.67
      A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72
      c.12.9.33 1.77.63 2.61
      a2 2 0 0 1-.45 2.11L8.09 9.91
      a16 16 0 0 0 6 6l1.47-1.47
      a2 2 0 0 1 2.11-.45
      c.84.3 1.71.51 2.61.63
      A2 2 0 0 1 22 16.92z" />
    </svg>
);


export const StatusOptions = [
    {
        label: "Active",
        value: true,
        selectedClass: "bg-emerald-50 text-emerald-600",
        hoverClass: "hover:bg-green hover:text-white",
        icon: (
            <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                />
            </svg>
        )
    },
    {
        label: "Inactive",
        value: false,
        selectedClass: "bg-red-50 text-red-600",
        hoverClass: "hover:bg-red hover:text-white",
        icon: (
            <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                />
            </svg>
        )
    }
];

export const CustomSizeOptions = [
    {
        label: "Custom Size",
        value: true,
        selectedClass: "bg-green-light-1 text-red",
        hoverClass: "hover:bg-gray-5 hover:text-white",
        icon: (
            <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
            >
                {/* thước đo */}
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 7l10-4 6 6-10 4-6-6z"
                />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 3l6 6"
                />
            </svg>
        )
    },
    {
        label: "Fixed Size",
        value: false,
        selectedClass: "bg-green-light-1 text-red",
        hoverClass: "hover:bg-gray-5 hover:text-white",
        icon: (
            <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
            >
                {/* box cố định */}
                <rect
                    x="4"
                    y="4"
                    width="16"
                    height="16"
                    rx="2"
                    ry="2"
                />
            </svg>
        )
    }
];


