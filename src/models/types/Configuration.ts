export type Configuration = {
  id: number
  configuration: {
    deliveryFee: number
    storeStatus: "automatic" | "open" | "closed"
    whatsappKey: string
    geminiApiKey: string
    restaurantName: string
    whatsappPhoneId: string
    whatsappAccountId: string
  }
  updatedAt: string
}
