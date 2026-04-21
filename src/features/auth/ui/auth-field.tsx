"use client"

import { useState } from "react"
import { Controller, type FieldValues, type UseFormReturn } from "react-hook-form"
import { Button, Field, Tooltip, TooltipContent, TooltipTrigger } from "@/shared/shadcn/ui"
import { Icon, MyInput } from "@/shared/ui"
import type { FormField } from "@/features/auth/model/auth-schema"

type Props<T extends FieldValues> = {
    formField: FormField<T>
    form: UseFormReturn<T>
}

export function AuthField<T extends FieldValues>({
                                                     formField,
                                                     form,
                                                 }: Props<T>) {
    const [show, setShow] = useState(formField.type !== "password")

    return (
        <Controller
            name={formField.name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field>
                    <Tooltip open={fieldState.invalid}>
                        <TooltipTrigger asChild>
                            <div className="relative">
                                <MyInput
                                    {...field}
                                    id={formField.id}
                                    aria-invalid={fieldState.invalid}
                                    placeholder={formField.placeholder}
                                    type={show ? "text" : "password"}
                                />
                                {fieldState.isDirty &&
                                    formField.type === "password" && (
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            tabIndex={-1}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                                            onClick={() => setShow(!show)}
                                        >
                                            <Icon size={5} name="eye" />
                                        </Button>
                                    )}
                            </div>
                        </TooltipTrigger>
                        <TooltipContent
                            side="right"
                            className="rounded-xl px-2 py-1.5 h-7.5"
                        >
                            {fieldState.error?.message}
                        </TooltipContent>
                    </Tooltip>
                </Field>
            )}
        />
    )
}
