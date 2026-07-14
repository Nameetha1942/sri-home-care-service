"use client"

import React, { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"

const indianPhoneRegex = /^[6-9]\d{9}$/

const formSchema = z.object({
  clientName: z.string().min(3, { message: "Name must be at least 3 characters" }),
  clientPhone: z.string().regex(indianPhoneRegex, {
    message: "Please enter a valid 10-digit mobile number",
  }),
  clientEmail: z.string().email({ message: "Please enter a valid email address" }).optional().or(z.literal("")),
  requiredService: z.string().min(1, { message: "Please select a service" }),
  patientStatus: z.string().optional(),
  termsCheck: z.boolean().refine((val) => val === true, {
    message: "Consent is required to contact you",
  }),
})

type FormData = z.infer<typeof formSchema>

const serviceOptions = [
  { value: "Elderly Care", label: "Elderly Care" },
  { value: "Injection (IM/SC)", label: "Injection (IM/SC)" },
  { value: "Catheterization", label: "Catheterization" },
  { value: "Vitals Monitoring", label: "Vitals Monitoring" },
  { value: "Wound Care", label: "Wound Care" },
  { value: "Ryle's Tube Care", label: "Ryle's Tube Care" },
  { value: "Emergency Care", label: "Emergency Care" },
  { value: "ICU Patient Care", label: "ICU Patient Care" },
  { value: "IV Cannula Insertion", label: "IV Cannula Insertion" },
  { value: "Tracheostomy Care", label: "Tracheostomy Care" },
  { value: "Emergency Nurse Services", label: "Emergency Nurse Services" },
  { value: "Other", label: "Other Care / Nursing Services" },
]

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clientName: "",
      clientPhone: "",
      clientEmail: "",
      requiredService: "",
      patientStatus: "",
      termsCheck: false,
    },
  })

  // Listen for custom service pre-selection event from service card clicks
  useEffect(() => {
    const handleSelectService = (e: Event) => {
      const customEvent = e as CustomEvent<string>
      if (customEvent.detail) {
        setValue("requiredService", customEvent.detail)
      }
    }

    window.addEventListener("preselect-service", handleSelectService)
    return () => window.removeEventListener("preselect-service", handleSelectService)
  }, [setValue])

  const onSubmit = (data: FormData) => {
    setIsSubmitting(true)
    
    // Simulate API request latency
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      reset()
    }, 1000)
  }

  return (
    <div className="bg-white border border-border shadow-lg rounded-2xl p-6 md:p-10 transition-all duration-300">
      {!isSuccess ? (
        <>
          <h3 className="font-headings text-2xl font-bold mb-2">Book a Care Consultation</h3>
          <p className="text-sm text-gray mb-8">
            Tell us your patient&apos;s clinical needs and we will get back to you within 30 minutes with a customized care proposal.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
            
            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="clientName">Your Full Name <span className="text-rose-500">*</span></Label>
              <Input
                id="clientName"
                placeholder="Enter your name"
                className={errors.clientName ? "border-rose-500 bg-rose-50/20 focus:ring-rose-200" : ""}
                {...register("clientName")}
              />
              {errors.clientName && (
                <p className="text-xs font-semibold text-rose-500 mt-1">{errors.clientName.message}</p>
              )}
            </div>

            {/* Phone & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Phone Number */}
              <div className="space-y-2">
                <Label htmlFor="clientPhone">Phone Number <span className="text-rose-500">*</span></Label>
                <Input
                  id="clientPhone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  className={errors.clientPhone ? "border-rose-500 bg-rose-50/20 focus:ring-rose-200" : ""}
                  {...register("clientPhone")}
                />
                {errors.clientPhone && (
                  <p className="text-xs font-semibold text-rose-500 mt-1">{errors.clientPhone.message}</p>
                )}
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <Label htmlFor="clientEmail">Email Address</Label>
                <Input
                  id="clientEmail"
                  type="email"
                  placeholder="name@domain.com"
                  className={errors.clientEmail ? "border-rose-500 bg-rose-50/20 focus:ring-rose-200" : ""}
                  {...register("clientEmail")}
                />
                {errors.clientEmail && (
                  <p className="text-xs font-semibold text-rose-500 mt-1">{errors.clientEmail.message}</p>
                )}
              </div>

            </div>

            {/* Required Service Dropdown */}
            <div className="space-y-2">
              <Label htmlFor="requiredService">Service Required <span className="text-rose-500">*</span></Label>
              <Select
                id="requiredService"
                placeholder="-- Select a Home Healthcare Service --"
                options={serviceOptions}
                className={errors.requiredService ? "border-rose-500 bg-rose-50/20" : ""}
                {...register("requiredService")}
              />
              {errors.requiredService && (
                <p className="text-xs font-semibold text-rose-500 mt-1">{errors.requiredService.message}</p>
              )}
            </div>

            {/* Patient Status Description */}
            <div className="space-y-2">
              <Label htmlFor="patientStatus">Brief Description of Patient Condition</Label>
              <Textarea
                id="patientStatus"
                placeholder="Mention age, clinical history, prescription details, or specific care timing needed..."
                {...register("patientStatus")}
              />
            </div>

            {/* Consent Agreement Checkbox */}
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="termsCheck"
                  className="mt-1 h-4.5 w-4.5 rounded-sm border-border accent-primary cursor-pointer"
                  {...register("termsCheck")}
                />
                <Label htmlFor="termsCheck" className="text-xs leading-normal font-normal text-gray cursor-pointer">
                  I agree to receive a callback on my number from Sri Home Care Service coordinators.
                </Label>
              </div>
              {errors.termsCheck && (
                <p className="text-xs font-semibold text-rose-500 mt-1">{errors.termsCheck.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full text-base py-6 rounded-xl font-bold cursor-pointer"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting Request..." : "Submit Consultation Request"}
            </Button>
            
          </form>
        </>
      ) : (
        <div className="text-center py-10 animate-fade-in">
          <div className="inline-flex items-center justify-center bg-secondary-light text-secondary w-16 h-16 rounded-full mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="font-headings text-2xl font-bold text-dark mb-4">
            Consultation Request Submitted!
          </h3>
          <p className="text-gray text-base leading-relaxed max-w-md mx-auto mb-8">
            Thank you for reaching out to <strong>Sri Home Care Service</strong>. A care supervisor is reviewing your requirements and will call you on your provided number within 30 minutes.
          </p>
          <Button
            variant="outline"
            className="rounded-xl"
            onClick={() => setIsSuccess(false)}
          >
            Submit Another Request
          </Button>
        </div>
      )}
    </div>
  )
}
