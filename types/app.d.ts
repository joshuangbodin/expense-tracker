import { ReactNode } from "react"

export interface user{
    name: string 
    pin: string
    dateCreated: any
    avatar?: number
    title?: string
}

export interface transaction{
    
}

export interface category{
    name: string 
    color: string
    logo: () => ReactNode
}