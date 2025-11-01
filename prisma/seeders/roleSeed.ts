import type { PrismaClient } from "@prisma/client"
import roles from './data/roles.json' with {type: 'json'}

export const roleSeed = async (prisma: PrismaClient) => {
    for (const role of roles) {
        await prisma.role.upsert({
            where: { key: role.key },
            update: {},
            create: role
        });
    }

    console.log('Role seeding finished.')
}