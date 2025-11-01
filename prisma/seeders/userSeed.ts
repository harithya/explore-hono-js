import { faker } from '@faker-js/faker';
import type { PrismaClient } from '@prisma/client';
import bcrypt from "bcryptjs";

export const userSeed = async (prisma: PrismaClient) => {
    for (let i = 0; i < 100; i++) {
        const roles = await prisma.role.findMany();
        await prisma.user.create({
            data: {
                name: faker.person.fullName(),
                email: faker.internet.email(),
                password: bcrypt.hashSync('password', 10),
                phoneNumber: faker.phone.number(),
                roleId: roles[Math.floor(Math.random() * roles.length)].id,
            }
        })
    }

    console.log('User seeding finished.');
}