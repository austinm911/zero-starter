import { faker } from '@faker-js/faker'
import type { User } from '@repo/core/zero/schema.gen.ts'
import { Button } from '@repo/ui/features/ui/button'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@repo/ui/features/ui/table'
import { useQuery } from '@rocicorp/zero/react'
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { queries } from '@/zero/queries'

export const Route = createFileRoute('/_app/')({
	component: HomeComponent,
})

function HomeComponent() {
	const [users] = useQuery(queries.users())

	return (
		<div className='container mx-auto max-w-6xl px-4 py-2'>
			<div className='grid gap-6'>
				<section className='rounded-lg border p-6'>
					<h2 className='mb-4 font-semibold text-xl'>User Management</h2>

					{/* Action buttons */}
					<div className='mb-4 flex gap-2'>
						<AddUserButton />
						<RemoveUserButton users={users} />
					</div>

					{/* Users table */}
					<div className='rounded-md border'>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Name</TableHead>
									<TableHead>Email</TableHead>
									<TableHead>Email Verified</TableHead>
									<TableHead>Created</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{users.length === 0 ? (
									<TableRow>
										<TableCell
											colSpan={4}
											className='text-center text-muted-foreground'
										>
											No users found. Click "Add User" to create one.
										</TableCell>
									</TableRow>
								) : (
									users.map((user) => (
										<TableRow key={user.id}>
											<TableCell className='font-medium'>{user.name}</TableCell>
											<TableCell>{user.email}</TableCell>
											<TableCell>
												{user.emailVerified ? (
													<span className='text-green-600'>✓ Verified</span>
												) : (
													<span className='text-gray-400'>Not verified</span>
												)}
											</TableCell>
											<TableCell>
												{user.createdAt
													? new Date(
															Number(user.createdAt),
														).toLocaleDateString()
													: 'N/A'}
											</TableCell>
										</TableRow>
									))
								)}
							</TableBody>
						</Table>
					</div>

					{/* User count */}
					<p className='mt-4 text-muted-foreground text-sm'>
						Total users: {users.length}
					</p>
				</section>
			</div>
		</div>
	)
}

function AddUserButton() {
	const { zero } = useRouter().options.context

	const handleAddUser = () => {
		zero.mutate.user.create({
			id: faker.string.uuid(),
			name: faker.person.fullName(),
			email: faker.internet.email(),
			emailVerified: faker.datatype.boolean(),
			image: faker.image.avatar(),
			createdAt: Date.now(),
			updatedAt: Date.now(),
		})
	}

	return (
		<Button onClick={handleAddUser} variant='default'>
			Add User
		</Button>
	)
}

function RemoveUserButton({ users }: { users: User[] }) {
	const { zero } = useRouter().options.context

	const handleRemoveUser = () => {
		const userId = users[0]?.id
		if (userId) {
			zero.mutate.user.delete(String(userId))
		}
	}

	return (
		<Button
			onClick={handleRemoveUser}
			variant='destructive'
			disabled={users.length === 0}
		>
			Remove User
		</Button>
	)
}
