import { PrismaClient } from '@prisma/client'
import { roleSeed } from './roleSeed.js'
import { permissionSeed } from './permissionSeed.js';
import { rolePermissionSeed } from './rolePermissionSeed.js';
import { userSeed } from './userSeed.js';

const prisma = new PrismaClient()

async function main() {
    console.log('Start seeding ...')

    await Promise.all([
        roleSeed(prisma),
        permissionSeed(prisma),
        rolePermissionSeed(prisma),
        userSeed(prisma)
    ])

    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })