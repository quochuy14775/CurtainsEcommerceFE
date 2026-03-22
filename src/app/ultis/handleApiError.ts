import toast from "react-hot-toast";

export const handleApiError = (error: any) => {
    const response = error?.response?.data;

    // FluentValidation dạng array
    if (Array.isArray(response)) {
        const errors: Record<string, string> = {};

        response.forEach((err: any) => {
            const field =
                err.propertyName.charAt(0).toLowerCase() +
                err.propertyName.slice(1);

            if (!errors[field]) {
                errors[field] = err.errorMessage;
            }
        });

        return errors; // trả về cho form
    }

    // BE message (toast)
    if (response?.message) {
        toast.error(response.message);
        return null;
    }

    // FluentValidation dạng object
    if (response?.errors) {
        const firstError = Object.values(response.errors)[0] as string[];
        toast.error(firstError[0]);
        return null;
    }

    toast.error("Something went wrong");
    return null;
};