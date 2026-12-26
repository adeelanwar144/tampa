export const NEIGHBORHOOD_COPY: Record<string, string> = {
  "ybor-city":
    "Ybor City is Tampa's historic Latin Quarter, east of downtown. Seventh Avenue still holds the cigar-era buildings, and the streets around Centro Ybor mix restaurants, bars, and late nights. I walk it for the brick streets and the food, then use the streetcar when I want to get back toward downtown without driving.",
  "downtown-tampa":
    "Downtown Tampa sits on the Hillsborough River, with the Riverwalk, Curtis Hixon Park, and the towers around Water Street. It is the easiest part of the city to cover on foot. I stay oriented by the river, then branch out to the Straz Center, the museums, and the restaurants along Franklin and Water Street.",
  "channel-district":
    "The Channel District is the waterfront neighborhood south of downtown, next to the cruise terminals and Sparkman Wharf. Amalie Arena and the aquarium sit on this side of the river. It is a practical base if you want to walk to a game or a waterfront dinner without crossing the whole city.",
  "tampa-heights":
    "Tampa Heights is the neighborhood just north of downtown, around Tampa Heights Junior Civic Association streets and the river. Armature Works sits on the water here, and the residential blocks climb the hill above it. Listings for this neighborhood are still being grouped, so use the downtown and Seminole Heights pages nearby while this page fills in.",
  "davis-islands":
    "Davis Islands is a pair of islands just south of downtown, reached by the bridge from downtown or Bayshore. The village center has restaurants and a small beach on the east side. It feels quieter than downtown, and it is a short drive from Hyde Park and Harbour Island.",
  "hyde-park":
    "Hyde Park is the historic neighborhood west of downtown, around Hyde Park Village and Swann Avenue. The streets are shaded, the village has shops and restaurants, and Bayshore is a short walk or bike ride south. I use it as a base for South Tampa errands and evenings that do not need a downtown parking garage.",
  "bayshore-ballast-point":
    "Bayshore Boulevard runs along Hillsborough Bay from downtown toward Ballast Point. The sidewalk is one of the longest continuous waterfront walks in the city. Ballast Point Park sits at the south end, and the neighborhoods just inland hold a lot of the everyday restaurants and services I actually used.",
  "beach-park-macdill":
    "Beach Park and the MacDill area cover southwest Tampa, from the residential streets near MacDill Air Force Base up toward Kennedy Boulevard. South MacDill Avenue is the practical spine for shops and services. It is a drive from downtown, so I treat it as its own part of the city rather than a downtown side trip.",
  westshore:
    "Westshore is the business and shopping district west of downtown, around WestShore Plaza, International Plaza, and the streets near the airport. Hotels cluster here because TPA is close. If you are flying in or out, this is the part of Tampa where a lot of the practical errands happen.",
  "west-tampa":
    "West Tampa sits west of the Hillsborough River, between downtown and Westshore. Armenia and Howard Avenues carry a lot of the restaurants, and the neighborhood still has a strong Cuban and Latin food history. It is close enough to downtown to visit without making a day of the drive.",
  "seminole-heights":
    "Seminole Heights is north of Tampa Heights, along Florida Avenue and Nebraska Avenue. The bungalow streets and the independent restaurants are the reason people come up here. It is a different night out from Ybor or downtown, and the drive is short if you are staying near the river.",
  "sulphur-springs":
    "Sulphur Springs is north of Seminole Heights, around the old spring tower and the Hillsborough River. It is a residential neighborhood with a handful of local stops rather than a visitor strip. I keep this page for the places that actually sit here, and I point people to Seminole Heights when they want a longer restaurant list.",
  "new-tampa":
    "New Tampa is the northern part of the city, around Bruce B. Downs Boulevard, toward Wesley Chapel. It is suburban, car-oriented, and a long drive from downtown or Ybor. Listings for this neighborhood are still being grouped, so start with the citywide directory if you need a specific shop or restaurant today.",
  "east-tampa":
    "East Tampa covers the neighborhoods east of downtown and north of Ybor, including stretches along Hillsborough Avenue and 40th Street. It is a large residential area with local restaurants and services rather than a single visitor district. Use this page for the places grouped here, then check Ybor or downtown if you want a denser evening.",
};

export function neighborhoodCopy(slug: string): string {
  return NEIGHBORHOOD_COPY[slug] ?? "";
}
