export type Player = {
 id: string;
 name: string;
 rating: number;
};

export type Team = {
 players: Player[];
 totalRating: number;
};

export function balanceTeams(players: Player[]): { teamA: Team; teamB: Team } {
 const sorted = [...players].sort((a, b) => b.rating - a.rating);
 const teamA: Player[] = [];
 const teamB: Player[] = [];

 for (const p of sorted) {
 const ratingA = teamA.reduce((s, x) => s + x.rating, 0);
 const ratingB = teamB.reduce((s, x) => s + x.rating, 0);
 if (ratingA <= ratingB) teamA.push(p);
 else teamB.push(p);
 }

 return {
 teamA: { players: teamA, totalRating: teamA.reduce((s, x) => s + x.rating, 0) },
 teamB: { players: teamB, totalRating: teamB.reduce((s, x) => s + x.rating, 0) }
 };
}
