const prisma = require('./prismaClient.js'); 
const bcrypt = require('bcrypt');  

async function main() {
  const users = [
    {
      name: "John Doe",
      email: "johndoe@example.com",
      password: "password123",
    },
    {
      name: "Jane Smith",
      email: "janesmith@example.com",
      password: "password123",
    },
    {
      name: "Michael Johnson",
      email: "michael@example.com",
      password: "password123",
    },
    {
      name: "Emily Davis",
      email: "emily@example.com",
      password: "password123",
    },
    {
      name: "Chris Brown",
      email: "chris@example.com",
      password: "password123",
    },
  ];


  for (let user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);

    await prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: hashedPassword,  
      },
    });
  }

  console.log("Data dummy berhasil dimasukkan!");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();  
  });
