
const teams = [
  {
    id: 1,
    name: "Real Madrid",
    country: "Spain",
    founded: 1902,
    trophies: 98
  },
  {
    id: 2,
    name: "Manchester City",
    country: "England",
    founded: 1880,
    trophies: 36
  },
  {
    id: 3,
    name: "Bayern Munich",
    country: "Germany",
    founded: 1900,
    trophies: 83
  },
  {
    id: 4,
    name: "Barcelona",
    country: "Spain",
    founded: 1899,
    trophies: 97
  },
  {
    id: 5,
    name: "Juventus",
    country: "Italy",
    founded: 1897,
    trophies: 70
  },
  {
    id: 6,
    name: "Liverpool",
    country: "England",
    founded: 1892,
    trophies: 68
  },
  {
    id: 7,
    name: "Paris Saint-Germain",
    country: "France",
    founded: 1970,
    trophies: 52
  },
  {
    id: 8,
    name: "Ajax",
    country: "Netherlands",
    founded: 1900,
    trophies: 76
  }
];
// 1 masala

function getSuccessfulTeams(teams) {
  return teams
    .filter(team => team.trophies >= 70)
    .map(team => team.name.toUpperCase());
}
console.log(getSuccessfulTeams(teams));

// 2 masala

function searchTeam(word) {
  return teams.filter(team =>
    team.name.toLowerCase().includes(word.toLowerCase())
  );
}
console.log(searchTeam("man"));


// 3 masala

function sortByTrophies() {
  return teams.sort((a, b) => b.trophies - a.trophies);
}

console.log(sortByTrophies());


// 4 masala

function calculateAverageTrophies() {
  const total = teams.reduce((sum, team) => sum + team.trophies, 0);
  return Number((total / teams.length).toFixed(2));
}

console.log(calculateAverageTrophies());

// 5 masala

function SpanishTeam(teams){
    let country = teams.filter(i => i.country == "Spain")
    return  country
}
console.log(SpanishTeam(teams));
