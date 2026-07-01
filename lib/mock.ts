// Fake submissions to simulate the photo wall and meter
export const MOCK_SUBMISSIONS = [
  { id: "1", nickname: "GoalKing99",  city: "Madrid",    country: "Spain",   team: "Real Madrid", selfieUrl: "https://i.pravatar.cc/150?img=1", createdAt: Date.now() },
  { id: "2", nickname: "UltraFan",    city: "London",    country: "England", team: "Arsenal",     selfieUrl: "https://i.pravatar.cc/150?img=2", createdAt: Date.now() },
  { id: "3", nickname: "TifosiBoss",  city: "Milan",     country: "Italy",   team: "AC Milan",    selfieUrl: "https://i.pravatar.cc/150?img=3", createdAt: Date.now() },
  { id: "4", nickname: "CurvaSud",    city: "Naples",    country: "Italy",   team: "Napoli",      selfieUrl: "https://i.pravatar.cc/150?img=4", createdAt: Date.now() },
  { id: "5", nickname: "KopEndLad",   city: "Liverpool", country: "England", team: "Liverpool",   selfieUrl: "https://i.pravatar.cc/150?img=5", createdAt: Date.now() },
  { id: "6", nickname: "BarcaFever",  city: "Barcelona", country: "Spain",   team: "Barcelona",   selfieUrl: "https://i.pravatar.cc/150?img=6", createdAt: Date.now() },
]

export const MOCK_STATS = {
  count:    10000,  // ← set to capacity to trigger celebration
  capacity: 10000,
}

// Toggle this to true once Firebase is connected
export const USE_FIREBASE = false