export interface Submission {
  id:        string
  nickname:  string
  city:      string
  country:   string
  team:      string
  selfieUrl: string
  createdAt: number
}

export interface Stats {
  count:    number
  capacity: number
}