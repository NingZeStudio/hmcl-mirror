export interface Asset {
  name: string
  size: number
  url: string
}

export interface Release {
  name: string
  tag_name: string
  published_at: string
  assets: Asset[]
}

export interface HMCLData {
  hmcl: Release[]
}
