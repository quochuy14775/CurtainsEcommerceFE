import React from "react";

interface InputFieldProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    leftIcon?: React.ReactNode;
    error?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
                                                          leftIcon,
                                                          error,
                                                          className = "",
                                                          ...props
                                                      }) => {
    return (
        <div className="w-full">
            <div className="relative group">

                {leftIcon && (
                    <span
                        className="
            absolute left-3 top-1/2 -translate-y-1/2
            text-gray-400
            group-focus-within:text-indigo
            transition-colors
            "
                    >
            {leftIcon}
          </span>
                )}

                <input
                    {...props}
                    className={`
            w-full
            rounded-xl
            border
            ${error ? "border-red focus:ring-red focus:border-red" : "border-gray-300 focus:ring-indigo focus:border-indigo"}
            ${leftIcon ? "pl-10" : "pl-4"}
            pr-4
            py-2.5
            text-sm
            outline-none
            focus:ring-1
            transition-all
            ${className}
          `}
                />
            </div>

            {error && (
                <p className="mt-1 text-xs text-red">
                    {error}
                </p>
            )}
        </div>
    );
};