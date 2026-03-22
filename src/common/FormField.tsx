// common/FormField.tsx
import React from "react";

interface FormFieldProps {
    label: string;
    required?: boolean;
    icon?: React.ReactNode;
    children: React.ReactNode;
    colSpan?: string;
    centered?: boolean;
}

export const FormField: React.FC<FormFieldProps> = ({
                                                        label,
                                                        required,
                                                        icon,
                                                        children,
                                                        centered = false,
                                                        colSpan = "",
                                                    }) => {
    return (
        <div className={`${colSpan} ${centered ? "flex justify-center" : ""}`}>
            <div className={centered ? "" : "w-full"}>
                <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-600">
                    {icon && (
                        <span className="text-gray-400">
              {icon}
            </span>
                    )}
                    <span>
            {label}
                        {required && (
                            <span className="text-red-500 ml-1">*</span>
                        )}
          </span>
                </label>

                {children}
            </div>
        </div>
    );
};


