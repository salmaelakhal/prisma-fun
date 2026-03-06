import { prisma } from "./lib/prisma";

async function main() {
  //prisma queries here
  // //create a user
  // const user = await prisma.user.create({
  //     data: {
  //         name: "abir",
  //         email: "abir@example.com"
  //     }
  // });

  //fetch all users
  // const user = await prisma.user.findMany();

  //create article and associate it with a user
  // const article = await prisma.article.create({
  //     data: {
  //         title: "My first article",
  //         body: "This is the content of my first article",
  //         author: {
  //             connect: {
  //                 id: 3
  //             }
  //         }
  //     }
  // });

  //get all articles with their authors
  // const article = await prisma.article.findMany({
  //     include: {
  //         author: true
  //     }
  // });

  // create user and article and associate them in one query
  // const user = await prisma.user.create({
  // data: {
  //     name: "sara",
  //     email: "sara@example.com",
  //     articles: {
  //         create: {
  //             title: "My second article",
  //             body: "This is the content of my second article"
  //         }
  //     }
  // }
  // });

//   // fetch users with their articles
//   const user = await prisma.user.findUnique({
//     where: {
//       id: 1,
//     },
//     include: {
//       articles: true,
//     },
//   });

  // fetch user with their articles
  const users = await prisma.user.findMany({
    include: {
      articles: true,
    },
  });

  // loop through sara and print her articles
//   users.forEach((user) => {
//     console.log(`User: ${user.name}, Email: ${user.email}`);
//     console.log("Articles:");
//     user.articles.forEach((article) => {
//       console.log(`- ${article.title}: ${article.body}`);
//     });
//     console.log("\n");
//   });
        
// update data
// const user = await prisma.user.update({
//     where: {
//         id: 1
//     },
//     data: {
//         name: "alma",
//     }
// });
// console.log(user);

// }

// delete data
const article = await prisma.article.delete({
    where: {
        id: 4
    }
});
console.log(article);
}

// Expected output:
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

export default prisma;
