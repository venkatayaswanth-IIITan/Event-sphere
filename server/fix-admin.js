import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function fixAdmin() {
    try {
        // Check if admin exists
        const existingAdmin = await prisma.admin.findUnique({
            where: { username: 'admin' }
        })

        if (existingAdmin) {
            console.log('✓ Admin user found in database')
            console.log('  Username:', existingAdmin.username)

            // Test the password
            const testPassword = 'admin123'
            const isValid = await bcrypt.compare(testPassword, existingAdmin.password)

            if (isValid) {
                console.log('✓ Password "admin123" is correct')
                console.log('\n✅ Admin login should work with:')
                console.log('   Username: admin')
                console.log('   Password: admin123')
            } else {
                console.log('✗ Password hash is incorrect, recreating admin user...')

                // Delete old admin
                await prisma.admin.delete({
                    where: { username: 'admin' }
                })

                // Create new admin with correct password
                const newPassword = await bcrypt.hash('admin123', 10)
                await prisma.admin.create({
                    data: {
                        username: 'admin',
                        password: newPassword
                    }
                })

                console.log('✓ Admin user recreated with password: admin123')
                console.log('\n✅ Admin login should now work with:')
                console.log('   Username: admin')
                console.log('   Password: admin123')
            }
        } else {
            console.log('✗ No admin user found, creating one...')

            const newPassword = await bcrypt.hash('admin123', 10)
            await prisma.admin.create({
                data: {
                    username: 'admin',
                    password: newPassword
                }
            })

            console.log('✓ Admin user created')
            console.log('\n✅ Admin login credentials:')
            console.log('   Username: admin')
            console.log('   Password: admin123')
        }

    } catch (error) {
        console.error('Error:', error.message)
    } finally {
        await prisma.$disconnect()
    }
}

fixAdmin()
