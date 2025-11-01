import type { PrismaClient } from "@prisma/client";
import permissions from './data/permissions.json' with {type: 'json'}

export const permissionSeed = async (prisma: PrismaClient) => {
    for (const permission of permissions) {
        await prisma.permission.upsert({
            where: { key: permission.key },
            update: {},
            create: permission
        });
    }

    console.log('Permission seeding finished.')
}