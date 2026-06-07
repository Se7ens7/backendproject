


export enum Role {
  User = "User",
  Editor = "Editor",
  Admin = "Admin",
}

export enum EquipmentType {
  Firearm = "Firearm",
  Sword = "Sword",
  Spike = "Spike",
  Tool = "Tool",
  HeavyWeaponry = "HeavyWeaponry",
  Munition = "Munition",
  Armor = "Armor",
}

export enum RegimentType {
  LineInfantry = "LineInfantry",
  LightInfantry = "LightInfantry",
  Artillery = "Artillery",
  Cavalry = "Cavalry",
  Navy = "Navy",
}

export interface User {
  id: string
  email: string
  password: string
  username: string
  role: Role
  sessions: Session[]
  favorites: Regiment[]
}

export interface Session {
  id: string
  activeFrom: Date
  activeUntil: Date
  userId: string
  user: User
}


export interface Nation {
  id: string
  name: string
  leader: string
  imageURL?: string | null
  capital: string
  major: boolean
  nationTypeId: string
  nationType: NationType
  regiments: Regiment[]
  campaignsAsAttacker: Campaign[]
  campaignsAsDefender: Campaign[]
}

export interface Regiment {
  id: string
  name: string
  nickname?: string | null
  yearFormed?: Date | null
  imageURL?: string | null
  imageCOA?: string | null
  manPower?: number | null
  type: RegimentType
  description?: string | null
  nationId: string
  nation: Nation
  equipment: Equipment[]
  campaigns: Campaign[]
  battlesAsAttacker: Battle[]
  battlesAsDefender: Battle[]
  favoritedBy: User[]
}


export interface Equipment {
  id: string
  name: string
  description?: string | null
  imageURL?: string | null
  type: EquipmentType
  regiment: Regiment[]
}


export interface Campaign {
  id: string
  name: string
  imageURL?: string | null
  description?: string | null
  descriptionLong: string
  startDate: Date
  endDate: Date
  attackers: Nation[]
  defenders: Nation[]
  regiments: Regiment[]
  battle: Battle[]
}


export interface Battle {
  id: string
  name: string
  description?: string | null
  startDate: Date
  imageURL?: string | null
  attackerVictory: boolean
  attackerRegiments: Regiment[]
  defenderRegiments: Regiment[]
  casualtiesAttackers?: number | null
  casualtiesDefenders?: number | null
  campaignId: string
  campaign: Campaign
}


export interface NationType {
  id: string
  name: string
  description?: string | null
  nation: Nation[]
}
