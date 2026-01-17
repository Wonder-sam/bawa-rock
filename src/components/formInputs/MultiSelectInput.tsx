import type { GroupBase } from "react-select";
import CreatableSelect, { type CreatableProps } from "react-select/creatable";

interface option {
    id: string;
    name: string;
}

type textInputInterface = CreatableProps<option, true, GroupBase<option>> & {
    label?: string;
    errorText?: string;
    placeholder?: string;
    data?: any;
    values?: any;
    disabled?: boolean;
    wrapperClassName?: string;
    rightIcon?: any;
    leftIcon?: any;
}


export default function MultiSelectInput(props: textInputInterface) {
    const {
        label,
        errorText,
        data,
        values,
        placeholder,
        wrapperClassName = "",
        rightIcon,
        leftIcon,
        ...rest
    } = props;

    return (
        <div className={`w-full flex flex-col gap-y-1 ${wrapperClassName}`}>
            {
                label &&
                <p className="capitalize text-sm text-dark-background">{label}</p>
            }
            <CreatableSelect
                {...rest}
                options={data}
                getOptionLabel={(data) => data?.name}
                getOptionValue={(data) => data?.id}
                value={values}
                isClearable
                styles={{
                    input: (styles) => ({
                        ...styles,
                        fontSize: 14,
                        paddingTop: 1.5,
                        paddingBottom: 1.5,
                    }),
                    control: (styles) => ({
                        ...styles,
                        borderRadius: 8,
                        // marginBottom: 12,
                        fontSize: 14,
                        ":focus-within": {
                            borderColor: "#821A2E",
                            borderWidth: 2,
                            boxShadow: 'none'
                        }
                    }),
                    multiValue: (styles) => ({
                        ...styles,
                        backgroundColor: '#F6E9EB',
                        color: "#821A2E",
                    }),
                    multiValueLabel: (styles) => ({
                        ...styles,
                        color: "#821A2E",
                    }),
                    option: (styles, { isFocused, isDisabled }) => (
                        {
                            ...styles,
                            color: isDisabled ? "#686465" : "#686465",
                            backgroundColor: isFocused ? "#F6E9EB" : isDisabled ? 'transparent' : undefined
                        }
                    )
                }}
            />
            {
                errorText &&
                <p className="text-red-600 text-xs">{errorText}</p>
            }
        </div>
    )
}
