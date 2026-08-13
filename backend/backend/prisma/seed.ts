import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const movies = [
  { title: 'Blade Runner 2049', year: 2017, genre: 'Sci-Fi / Noir', synopsis: 'A young blade runner uncovers a buried secret that could plunge what\'s left of society into chaos, leading him to hunt down a former blade runner missing for thirty years.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjM3NjcxNDM4Ml5BMl5BanBnXkFtZTgwMjI4NDIzMzI@._V1_FMjpg_UY2048_.jpg' },
  { title: 'Parasite', year: 2019, genre: 'Drama / Thriller', synopsis: 'Greed and class discrimination threaten the newly formed symbiotic relationship between a wealthy family and a destitute clan of con artists.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_FMjpg_UY3556_.jpg' },
  { title: 'No Country for Old Men', year: 2007, genre: 'Thriller / Crime', synopsis: 'A hunter stumbles onto a drug deal gone wrong and the two million dollars left behind, drawing a relentless killer and an aging sheriff into his path.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjA5Njk3MjM4OV5BMl5BanBnXkFtZTcwMTc5MTE1MQ@@._V1_FMjpg_UX555_.jpg' },
  { title: 'Her', year: 2013, genre: 'Sci-Fi / Romance', synopsis: 'A lonely writer develops an unlikely relationship with an operating system designed to meet his every need.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjA1Nzk0OTM2OF5BMl5BanBnXkFtZTgwNjU2NjEwMDE@._V1_FMjpg_UX510_.jpg' },
  { title: 'Rocky', year: 1976, genre: 'Sports / Drama', synopsis: 'A small-time Philadelphia boxer gets a once-in-a-lifetime shot to fight the heavyweight champion, and finds a reason to go the distance for his own self-respect.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BZDEyY2M2MGMtYjg5OC00ZWFjLWFkZDQtNmQzZTdiYmYzZTBkXkEyXkFqcGc@._V1_FMjpg_UX658_.jpg' },
  { title: 'The Godfather', year: 1972, genre: 'Crime / Drama', synopsis: 'The aging patriarch of an organized crime dynasty transfers control of his empire to his reluctant son.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_FMjpg_UY1982_.jpg' },
  { title: 'Inglourious Basterds', year: 2009, genre: 'War / Adventure', synopsis: 'In Nazi-occupied France, a squad of Jewish-American soldiers plots to assassinate the Nazi high command while a cinema owner pursues her own revenge.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BODZhMWJlNjYtNDExNC00MTIzLTllM2ItOGQ2NGVjNDQ3MzkzXkEyXkFqcGc@._V1_FMjpg_UY3000_.jpg' },
  { title: 'Spider-Man', year: 2002, genre: 'Action / Superhero', synopsis: 'A shy high schooler bitten by a genetically modified spider gains extraordinary abilities and must learn what it means to be a hero.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BZWM0OWVmNTEtNWVkOS00MzgyLTkyMzgtMmE2ZTZiNjY4MmFiXkEyXkFqcGc@._V1_FMjpg_UX511_.jpg' },
  { title: 'The Dark Knight', year: 2008, genre: 'Action / Crime', synopsis: 'Batman raises the stakes in his war on crime as the Joker plunges Gotham City into anarchy.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UY2048_.jpg' },
  { title: 'Forrest Gump', year: 1994, genre: 'Drama / Comedy', synopsis: 'Decades of American history unfold through the eyes of a kind-hearted, slow-witted man from Alabama who keeps ending up at the center of it.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BZGY1NDllYjgtMzg1NS00YWMwLTkxYzgtM2I1MjU0MmMyNzA2XkEyXkFqcGc@._V1_FMjpg_UX500_.jpg' },
  { title: 'Interstellar', year: 2014, genre: 'Sci-Fi / Adventure', synopsis: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UY3600_.jpg' },
];

async function main() {
  for (const movie of movies) {
    await prisma.movie.create({ data: movie });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
