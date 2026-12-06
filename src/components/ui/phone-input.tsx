import * as React from 'react'
import PhoneInputBase from 'react-phone-number-input'
import type { Country, Value } from 'react-phone-number-input'
import flags from 'react-phone-number-input/flags'
import frLabels from 'react-phone-number-input/locale/fr'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const ShadcnPhoneNumberField = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<'input'>
>(({ className, ...props }, ref) => (
  <Input
    ref={ref}
    {...props}
    className={cn(
      'h-full rounded-none border-0 bg-transparent px-3 py-0 shadow-none hover:border-transparent focus-visible:border-transparent focus-visible:outline-none',
      className,
    )}
  />
))
ShadcnPhoneNumberField.displayName = 'ShadcnPhoneNumberField'

export interface PhoneInputProps {
  id?: string
  name?: string
  value: Value | undefined
  onChange: (value: Value | undefined) => void
  defaultCountry?: Country
  placeholder?: string
  required?: boolean
  disabled?: boolean
  className?: string
  'aria-label'?: string
}

export function PhoneInput({
  id,
  name,
  value,
  onChange,
  defaultCountry = 'BF',
  placeholder = '+226 66 60 74 50',
  required = false,
  disabled = false,
  className,
  'aria-label': ariaLabel,
}: PhoneInputProps) {
  return (
    <PhoneInputBase
      id={id}
      name={name}
      value={value}
      onChange={(nextValue) => onChange(nextValue)}
      defaultCountry={defaultCountry}
      flags={flags}
      labels={frLabels}
      placeholder={placeholder}
      disabled={disabled}
      inputComponent={ShadcnPhoneNumberField}
      numberInputProps={{
        required,
        'aria-label': ariaLabel,
      }}
      countrySelectProps={{
        'aria-label': 'Indicatif pays',
      }}
      className={cn('p-phone-input', className)}
    />
  )
}
