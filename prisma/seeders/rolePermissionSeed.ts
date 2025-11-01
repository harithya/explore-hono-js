import type { PrismaClient } from "@prisma/client";
import rolePermissions from './data/role-permissions.json' with {type: 'json'}

export const rolePermissionSeed = async (prisma: PrismaClient) => {

    for (const rolePermission of rolePermissions) {
        const role = await prisma.role.findFirst({ where: { key: rolePermission.role } })
        if (!role) continue

        for (const permissionKey of rolePermission.permissions) {
            const permission = await prisma.permission.findFirst({ where: { key: permissionKey } })
            if (!permission) continue

            const findRolePermission = await prisma.rolePermission.findFirst({ where: { roleId: role.id, permissionId: permission.id } })
            if (findRolePermission) continue

            await prisma.rolePermission.create({
                data: {
                    roleId: role.id,
                    permissionId: permission.id
                }
            })
        }
    }

    console.log('Role Permission seeding finished.');
}