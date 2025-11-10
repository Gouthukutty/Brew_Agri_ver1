"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MessageSquare } from "lucide-react"

type Props = {
  open?: boolean
  onOpenChange?: (v: boolean) => void
  title?: string
  contactPref?: "Phone" | "WhatsApp" | "Email"
  contactValue?: string
  location?: string
}

export function ContactSellerDialog({
  open = false,
  onOpenChange = () => {},
  title = "Contact Seller",
  contactPref = "Phone",
  contactValue = "",
  location = "",
}: Props) {
  const isPhone = contactPref === "Phone"
  const isWhatsApp = contactPref === "WhatsApp"
  const isEmail = contactPref === "Email"

  const href = isEmail
    ? `mailto:${contactValue}`
    : isWhatsApp
      ? `https://wa.me/${contactValue.replace(/\D/g, "")}`
      : `tel:${contactValue}`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {location ? <DialogDescription>{location}</DialogDescription> : null}
        </DialogHeader>
        <div className="space-y-3">
          <div className="text-sm text-neutral-700">
            Preferred contact:{" "}
            <span className="font-medium">
              {contactPref} {contactValue ? `• ${contactValue}` : ""}
            </span>
          </div>
          <Button asChild className="bg-[#2F6D3A] hover:bg-[#25582f]">
            <a href={href} target="_blank" rel="noopener noreferrer">
              {isEmail ? (
                <Mail className="h-4 w-4 mr-2" />
              ) : isWhatsApp ? (
                <MessageSquare className="h-4 w-4 mr-2" />
              ) : (
                <Phone className="h-4 w-4 mr-2" />
              )}
              Contact via {contactPref}
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
