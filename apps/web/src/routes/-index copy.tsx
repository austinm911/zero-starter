import { faker } from '@faker-js/faker'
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
import { createFileRoute, useRouteContext } from '@tanstack/react-router'
import { queries } from '@/zero/queries'

export const Route = createFileRoute('/index copy')({
	component: HomeComponent,
})

function HomeComponent() {
	const [users, status] = useQuery(queries.users())

	if (status.type !== 'complete') {
		return <div>Loading...</div>
	}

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
													? new Date(user.createdAt).toLocaleDateString()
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
	const { zero } = useRouteContext({ from: Route.id })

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

function RemoveUserButton({ users }: { users: Array<{ id: string }> }) {
	const { zero } = useRouteContext({ from: Route.id })

	const handleRemoveUser = () => {
		const userId = users[0]?.id
		if (userId) {
			zero.mutate.user.delete(userId)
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
