const db = require("../models");
const { v4: uuidv4 } = require('uuid');

const moviesData = [
  { id: uuidv4(), title: "The Shawshank Redemption", director: "Frank Darabont", releaseYear: 1994, genre: "Drama", rating: 9.3, synopsis: "Two imprisoned men bond over a number of years..." },
  { id: uuidv4(), title: "The Godfather", director: "Francis Ford Coppola", releaseYear: 1972, genre: "Crime", rating: 9.2, synopsis: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son." },
  { id: uuidv4(), title: "The Dark Knight", director: "Christopher Nolan", releaseYear: 2008, genre: "Action", rating: 9.0, synopsis: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice." },
  { id: uuidv4(), title: "Pulp Fiction", director: "Quentin Tarantino", releaseYear: 1994, genre: "Crime", rating: 8.9, synopsis: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption." },
  { id: uuidv4(), title: "Schindler's List", director: "Steven Spielberg", releaseYear: 1993, genre: "Biography", rating: 8.9, synopsis: "In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis." },
  { id: uuidv4(), title: "Inception", director: "Christopher Nolan", releaseYear: 2010, genre: "Sci-Fi", rating: 8.8, synopsis: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O." },
  { id: uuidv4(), title: "Fight Club", director: "David Fincher", releaseYear: 1999, genre: "Drama", rating: 8.8, synopsis: "An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more." },
  { id: uuidv4(), title: "Forrest Gump", director: "Robert Zemeckis", releaseYear: 1994, genre: "Drama", rating: 8.8, synopsis: "The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate and other historical events unfold through the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart." },
  { id: uuidv4(), title: "The Matrix", director: "Lana Wachowski, Lilly Wachowski", releaseYear: 1999, genre: "Sci-Fi", rating: 8.7, synopsis: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers." },
  { id: uuidv4(), title: "Goodfellas", director: "Martin Scorsese", releaseYear: 1990, genre: "Crime", rating: 8.7, synopsis: "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito in the Italian-American crime syndicate." },
  { id: uuidv4(), title: "Interstellar", director: "Christopher Nolan", releaseYear: 2014, genre: "Sci-Fi", rating: 8.6, synopsis: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival." },
  { id: uuidv4(), title: "City of God", director: "Fernando Meirelles, Kátia Lund", releaseYear: 2002, genre: "Crime", rating: 8.6, synopsis: "In the slums of Rio, two kids' paths diverge as one struggles to become a photographer and the other a kingpin." },
  { id: uuidv4(), title: "Spirited Away", director: "Hayao Miyazaki", releaseYear: 2001, genre: "Animation", rating: 8.6, synopsis: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts." },
  { id: uuidv4(), title: "Saving Private Ryan", director: "Steven Spielberg", releaseYear: 1998, genre: "Drama", rating: 8.6, synopsis: "Following the Normandy Landings, a group of U.S. soldiers go behind enemy lines to retrieve a paratrooper whose brothers have been killed in action." },
  { id: uuidv4(), title: "The Green Mile", director: "Frank Darabont", releaseYear: 1999, genre: "Crime", rating: 8.6, synopsis: "The lives of guards on Death Row are affected by one of their charges: a black man accused of child murder and rape, yet who has a mysterious gift." },
  { id: uuidv4(), title: "Parasite", director: "Bong Joon Ho", releaseYear: 2019, genre: "Thriller", rating: 8.6, synopsis: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan." },
  { id: uuidv4(), title: "Léon: The Professional", director: "Luc Besson", releaseYear: 1994, genre: "Action", rating: 8.5, synopsis: "Mathilda, a 12-year-old girl, is reluctantly taken in by Léon, a professional assassin, after her family is murdered." },
  { id: uuidv4(), title: "The Lion King", director: "Roger Allers, Rob Minkoff", releaseYear: 1994, genre: "Animation", rating: 8.5, synopsis: "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself." },
  { id: uuidv4(), title: "Gladiator", director: "Ridley Scott", releaseYear: 2000, genre: "Action", rating: 8.5, synopsis: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery." },
  { id: uuidv4(), title: "The Pianist", director: "Roman Polanski", releaseYear: 2002, genre: "Biography", rating: 8.5, synopsis: "A Polish Jewish musician struggles to survive the destruction of the Warsaw ghetto of World War II." },
  { id: uuidv4(), title: "The Terminator", director: "James Cameron", releaseYear: 1984, genre: "Action", rating: 8.0, synopsis: "A human soldier is sent from 2029 to 1984 to stop an almost indestructible cyborg killing machine, sent from the same year, which has been programmed to execute a young woman whose unborn son is the key to humanity's future salvation." },
  { id: uuidv4(), title: "Back to the Future", director: "Robert Zemeckis", releaseYear: 1985, genre: "Adventure", rating: 8.5, synopsis: "Marty McFly, a 17-year-old high school student, is accidentally sent thirty years into the past in a time-traveling DeLorean invented by his close friend, the eccentric scientist Doc Brown." },
  { id: uuidv4(), title: "Terminator 2: Judgment Day", director: "James Cameron", releaseYear: 1991, genre: "Action", rating: 8.5, synopsis: "A cyborg, identical to the one who failed to kill Sarah Connor, must now protect her ten-year-old son, John Connor, from a more advanced and powerful cyborg." },
  { id: uuidv4(), title: "Psycho", director: "Alfred Hitchcock", releaseYear: 1960, genre: "Horror", rating: 8.5, synopsis: "A Phoenix secretary embezzles $40,000 from her employer's client, goes on the run, and checks into a remote motel run by a young man under the domination of his mother." },
  { id: uuidv4(), title: "The Silence of the Lambs", director: "Jonathan Demme", releaseYear: 1991, genre: "Crime", rating: 8.6, synopsis: "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer, a madman who skins his victims." },
  { id: uuidv4(), title: "Seven", director: "David Fincher", releaseYear: 1995, genre: "Crime", rating: 8.6, synopsis: "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives." },
  { id: uuidv4(), title: "The Lord of the Rings: The Return of the King", director: "Peter Jackson", releaseYear: 2003, genre: "Adventure", rating: 9.0, synopsis: "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring." },
  { id: uuidv4(), title: "The Lord of the Rings: The Fellowship of the Ring", director: "Peter Jackson", releaseYear: 2001, genre: "Adventure", rating: 8.8, synopsis: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron." },
  { id: uuidv4(), title: "Star Wars: Episode V - The Empire Strikes Back", director: "Irvin Kershner", releaseYear: 1980, genre: "Action", rating: 8.7, synopsis: "After the Rebels are brutally overpowered by the Empire on the ice planet Hoth, Luke Skywalker begins Jedi training with Yoda." },
  { id: uuidv4(), title: "Star Wars: Episode IV - A New Hope", director: "George Lucas", releaseYear: 1977, genre: "Action", rating: 8.6, synopsis: "Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, a Wookiee and two droids to save the galaxy from the Empire's world-destroying battle station." },
  { id: uuidv4(), title: "Whiplash", director: "Damien Chazelle", releaseYear: 2014, genre: "Drama", rating: 8.5, synopsis: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential." },
  { id: uuidv4(), title: "The Prestige", director: "Christopher Nolan", releaseYear: 2006, genre: "Mystery", rating: 8.5, synopsis: "After a tragic accident, two stage magicians in 1890s London engage in a battle to create the ultimate illusion while sacrificing everything they have to outwit each other." },
  { id: uuidv4(), title: "The Departed", director: "Martin Scorsese", releaseYear: 2006, genre: "Crime", rating: 8.5, synopsis: "An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in South Boston." },
  { id: uuidv4(), title: "Memento", director: "Christopher Nolan", releaseYear: 2000, genre: "Mystery", rating: 8.4, synopsis: "A man with short-term memory loss attempts to track down his wife's murderer." },
  { id: uuidv4(), title: "Apocalypse Now", director: "Francis Ford Coppola", releaseYear: 1979, genre: "Drama", rating: 8.4, synopsis: "A U.S. Army officer serving in Vietnam is tasked with assassinating a renegade Special Forces Colonel who sees himself as a god." },
  { id: uuidv4(), title: "Alien", director: "Ridley Scott", releaseYear: 1979, genre: "Horror", rating: 8.5, synopsis: "The crew of a commercial spacecraft encounter a deadly lifeform after investigating an unknown transmission." },
  { id: uuidv4(), title: "Django Unchained", director: "Quentin Tarantino", releaseYear: 2012, genre: "Western", rating: 8.4, synopsis: "With the help of a German bounty-hunter, a freed slave sets out to rescue his wife from a brutal plantation owner in Mississippi." },
  { id: uuidv4(), title: "WALL·E", director: "Andrew Stanton", releaseYear: 2008, genre: "Animation", rating: 8.4, synopsis: "In the distant future, a small waste-collecting robot inadvertently embarks on a space journey that will ultimately decide the fate of mankind." },
  { id: uuidv4(), title: "The Shining", director: "Stanley Kubrick", releaseYear: 1980, genre: "Horror", rating: 8.4, synopsis: "A family heads to an isolated hotel for the winter where a sinister presence influences the father into violence." },
  { id: uuidv4(), title: "Avengers: Infinity War", director: "Anthony Russo, Joe Russo", releaseYear: 2018, genre: "Action", rating: 8.4, synopsis: "The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation and ruin puts an end to the universe." },
  { id: uuidv4(), title: "Spider-Man: Into the Spider-Verse", director: "Bob Persichetti, Peter Ramsey", releaseYear: 2018, genre: "Animation", rating: 8.4, synopsis: "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat for all realities." },
  { id: uuidv4(), title: "Joker", director: "Todd Phillips", releaseYear: 2019, genre: "Crime", rating: 8.4, synopsis: "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime." },
  { id: uuidv4(), title: "The Dark Knight Rises", director: "Christopher Nolan", releaseYear: 2012, genre: "Action", rating: 8.4, synopsis: "Eight years after the Joker's reign of anarchy, Batman, with the help of the enigmatic Catwoman, is forced from his exile to save Gotham City from the brutal guerrilla terrorist Bane." },
  { id: uuidv4(), title: "Aliens", director: "James Cameron", releaseYear: 1986, genre: "Action", rating: 8.4, synopsis: "Fifty-seven years after surviving an apocalyptic attack aboard her space vessel by merciless space creatures, Officer Ripley awakens from hyper-sleep and tries to warn anyone who will listen about the predators." },
  { id: uuidv4(), title: "Oldboy", director: "Park Chan-wook", releaseYear: 2003, genre: "Action", rating: 8.4, synopsis: "After being kidnapped and imprisoned for fifteen years, Oh Dae-Su is released, only to find that he must find his captor in five days." },
  { id: uuidv4(), title: "Amélie", director: "Jean-Pierre Jeunet", releaseYear: 2001, genre: "Comedy", rating: 8.3, synopsis: "Amélie is an innocent and naive girl in Paris with her own sense of justice. She decides to help those around her and, along the way, discovers love." },
  { id: uuidv4(), title: "Toy Story", director: "John Lasseter", releaseYear: 1995, genre: "Animation", rating: 8.3, synopsis: "A cowboy doll is profoundly threatened and jealous when a new spaceman action figure supplants him as top toy in a boy's bedroom." },
  { id: uuidv4(), title: "Braveheart", director: "Mel Gibson", releaseYear: 1995, genre: "Biography", rating: 8.3, synopsis: "Scottish warrior William Wallace leads his countrymen in a rebellion to free his homeland from the tyranny of King Edward I of England." },
  { id: uuidv4(), title: "Reservoir Dogs", director: "Quentin Tarantino", releaseYear: 1992, genre: "Crime", rating: 8.3, synopsis: "When a simple jewelry heist goes horribly wrong, the surviving criminals begin to suspect that one of them is a police informant." },
  { id: uuidv4(), title: "The Matrix Reloaded", director: "Lana Wachowski, Lilly Wachowski", releaseYear: 2003, genre: "Sci-Fi", rating: 7.2, synopsis: "Neo and the rebel leaders estimate that they have 72 hours until 250,000 probes discover Zion and destroy it and its inhabitants." }
];

async function seed() {
  try {
    await db.sequelize.authenticate();
    console.log("Connected to DB, syncing tables...");
    
    // Sync table automatically
    await db.sequelize.sync({ alter: true });
    
    // Hapus data lama agar tidak duplikat
    await db.Movie.destroy({ where: {} });
    console.log("Deleted old movies.");

    await db.Movie.bulkCreate(moviesData);
    console.log("Seeding complete! 50 movies added.");
    
    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
}

seed();
