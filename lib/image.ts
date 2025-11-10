"use client"

export async function fileToDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = (e) => reject(e)
    reader.readAsDataURL(file)
  })
}

export function getDefaultImageForType(type: "agri-products" | "machinery" | "labour"): string {
  if (type === "machinery") return "/farm-machinery-equipment.png"
  if (type === "labour") return "/agricultural-workers-team.png"
  return "/agricultural-products-produce.png"
}
