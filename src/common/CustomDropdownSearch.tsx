import React, { useEffect, useRef, useState } from "react";

interface DropdownOption<T> {
    label: string;
    value: T;
    icon?: React.ReactNode;
    selectedClass?: string;
    hoverClass?: string;
}

interface CustomDropdownSearchProps<T> {
    label?: string;
    value: T;
    options: DropdownOption<T>[];
    onChange: (value: T) => void;
    onSearch?: (keyword: string) => void;
    loading?: boolean;
    placeholder?: string;
    searchPlaceholder?: string;
}

export default function CustomDropdownSearch<T>({
                                                    label,
                                                    value,
                                                    options,
                                                    onChange,
                                                    placeholder = "Select...",
                                                    searchPlaceholder = "Search..."
                                                }: CustomDropdownSearchProps<T>) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(opt => opt.value === value);

    // 🔥 Filter options
    const filteredOptions = options.filter(opt =>
        opt.label.toLowerCase().includes(search.toLowerCase())
    );

    // Close when click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="space-y-2" ref={dropdownRef}>
            {label && (
                <label className="block text-sm font-medium text-gray-600">
                    {label}
                </label>
            )}

            <div className="relative">
                {/* Button */}
                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    className="w-full rounded-lg border border-gray-300
                     pl-4 pr-10 py-2.5 bg-white
                     focus:ring-2 focus:ring-indigo-500
                     focus:border-indigo-500
                     outline-none transition-all duration-150
                     hover:border-gray-400
                     text-gray-700 text-left
                     flex items-center gap-2"
                >
                    {selectedOption?.icon}
                    <span className="text-sm font-medium">
                        {selectedOption?.label || placeholder}
                    </span>

                    <svg
                        className={`absolute right-3 w-4 h-4 text-gray-400 transition-transform ${
                            open ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.8}
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>
                </button>

                {/* Dropdown */}
                {open && (
                    <div
                        className="absolute z-20 w-full mt-2
                        bg-white border border-gray-200
                        rounded-lg shadow-md overflow-hidden"
                    >
                        {/* 🔍 Search input */}
                        <div className="p-2 border-b">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder={searchPlaceholder}
                                className="w-full px-3 py-2 text-sm border rounded-md
                                focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        {/* Options */}
                        <div className="max-h-60 overflow-y-auto">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map(option => {
                                    const isSelected = option.value === value;

                                    return (
                                        <div
                                            key={String(option.value)}
                                            onClick={() => {
                                                onChange(option.value);
                                                setOpen(false);
                                                setSearch(""); // reset search
                                            }}
                                            className={`
                                                flex items-center gap-2 px-4 py-2.5
                                                cursor-pointer transition-colors duration-150
                                                ${option.hoverClass ?? "hover:bg-gray-100"}
                                                ${isSelected ? option.selectedClass ?? "" : ""}
                                            `}
                                        >
                                            {option.icon}
                                            <span className="text-sm">{option.label}</span>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="px-4 py-3 text-sm text-gray-400">
                                    No results found
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}